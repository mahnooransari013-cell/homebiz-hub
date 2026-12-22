-- HomeBiz Hub core schema + RLS. Run in Supabase SQL Editor.
create extension if not exists "pgcrypto";
create type user_role as enum ('customer','owner','admin');

create table profiles (id uuid primary key references auth.users on delete cascade, full_name text, role user_role not null default 'customer', is_active boolean not null default true, created_at timestamptz default now());
create table categories (id uuid primary key default gen_random_uuid(), name text unique not null, slug text unique not null, image_url text);
create table businesses (id uuid primary key default gen_random_uuid(), owner_id uuid not null references profiles on delete cascade, category_id uuid references categories, name text not null, slug text unique, description text, city text, address text, phone text, logo_url text, cover_url text, status text not null default 'pending' check (status in ('pending','approved','rejected')), created_at timestamptz default now());
create table products (id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses on delete cascade, name text not null, description text, price numeric(10,2) not null check (price>=0), stock int not null default 0 check (stock>=0), image_url text, is_available boolean default true, created_at timestamptz default now());
create table services (id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses on delete cascade, name text not null, description text, price numeric(10,2) not null check (price>=0), duration_minutes int not null check (duration_minutes>0), is_available boolean default true);
create table orders (id uuid primary key default gen_random_uuid(), customer_id uuid not null references profiles, business_id uuid not null references businesses, total numeric(10,2) not null, status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')), created_at timestamptz default now());
create table order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders on delete cascade, product_id uuid not null references products, quantity int not null check (quantity>0), unit_price numeric(10,2) not null);
create table appointments (id uuid primary key default gen_random_uuid(), customer_id uuid not null references profiles, business_id uuid not null references businesses, service_id uuid not null references services, starts_at timestamptz not null, status text not null default 'pending' check (status in ('pending','confirmed','rejected','completed','cancelled')), created_at timestamptz default now(), unique (service_id, starts_at));
create table reviews (id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses on delete cascade, customer_id uuid not null references profiles, rating int not null check (rating between 1 and 5), comment text, is_visible boolean default true, created_at timestamptz default now(), unique (business_id, customer_id));
create table favourites (customer_id uuid references profiles on delete cascade, business_id uuid references businesses on delete cascade, primary key (customer_id, business_id));
create table notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles on delete cascade, message text not null, is_read boolean default false, created_at timestamptz default now());
create table contact_messages (id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text not null, message text not null, created_at timestamptz default now());
create table subscriptions (id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses on delete cascade, plan text not null default 'free' check (plan in ('free','premium')), started_at timestamptz default now());

create index on businesses (status, category_id); create index on products (business_id); create index on orders (customer_id); create index on orders (business_id); create index on appointments (business_id, starts_at);

create view businesses_with_rating with (security_invoker = true) as
  select b.*, coalesce((select avg(rating)::numeric(3,2) from reviews r where r.business_id=b.id and r.is_visible),0) as avg_rating from businesses b;

-- Profile on signup: role limited to customer/owner. Admin can only be set in SQL.
create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into profiles (id, full_name, role) values (new.id, new.raw_user_meta_data->>'full_name',
    case when new.raw_user_meta_data->>'role' = 'owner' then 'owner'::user_role else 'customer'::user_role end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

create function is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from profiles where id=auth.uid() and role='admin') $$;
create function owns_business(bid uuid) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from businesses where id=bid and owner_id=auth.uid()) $$;

-- Block self-escalation of role / is_active
create function protect_profile() returns trigger language plpgsql as $$
begin
  if (new.role <> old.role or new.is_active <> old.is_active) and not is_admin() then raise exception 'Not allowed'; end if;
  return new;
end $$;
create trigger protect_profile_t before update on profiles for each row execute function protect_profile();

do $$ declare t text; begin
  foreach t in array array['profiles','categories','businesses','products','services','orders','order_items','appointments','reviews','favourites','notifications','contact_messages','subscriptions']
  loop execute format('alter table %I enable row level security', t); end loop; end $$;

create policy "profile self/admin read" on profiles for select using (id=auth.uid() or is_admin());
create policy "profile self update" on profiles for update using (id=auth.uid() or is_admin());
create policy "categories public read" on categories for select using (true);
create policy "categories admin write" on categories for all using (is_admin()) with check (is_admin());
create policy "biz public approved" on businesses for select using (status='approved' or owner_id=auth.uid() or is_admin());
create policy "biz owner insert" on businesses for insert with check (owner_id=auth.uid() and status='pending');
create policy "biz owner update" on businesses for update using (owner_id=auth.uid() or is_admin()) with check (is_admin() or (owner_id=auth.uid() and status='pending') or owner_id=auth.uid());
create policy "biz delete" on businesses for delete using (owner_id=auth.uid() or is_admin());
create policy "products read" on products for select using (true);
create policy "products owner write" on products for all using (owns_business(business_id)) with check (owns_business(business_id));
create policy "services read" on services for select using (true);
create policy "services owner write" on services for all using (owns_business(business_id)) with check (owns_business(business_id));
create policy "orders read" on orders for select using (customer_id=auth.uid() or owns_business(business_id) or is_admin());
create policy "orders customer insert" on orders for insert with check (customer_id=auth.uid() and status='pending');
create policy "orders update" on orders for update using (owns_business(business_id) or (customer_id=auth.uid() and status='pending'));
create policy "items read" on order_items for select using (exists(select 1 from orders o where o.id=order_id and (o.customer_id=auth.uid() or owns_business(o.business_id))));
create policy "items insert" on order_items for insert with check (exists(select 1 from orders o where o.id=order_id and o.customer_id=auth.uid()));
create policy "appt read" on appointments for select using (customer_id=auth.uid() or owns_business(business_id) or is_admin());
create policy "appt insert" on appointments for insert with check (customer_id=auth.uid() and status='pending');
create policy "appt update" on appointments for update using (owns_business(business_id) or customer_id=auth.uid());
create policy "reviews read" on reviews for select using (is_visible or customer_id=auth.uid() or is_admin());
create policy "reviews insert (completed order only)" on reviews for insert with check (customer_id=auth.uid() and exists(select 1 from orders o where o.customer_id=auth.uid() and o.business_id=reviews.business_id and o.status='completed'));
create policy "reviews admin moderate" on reviews for update using (is_admin());
create policy "fav own" on favourites for all using (customer_id=auth.uid()) with check (customer_id=auth.uid());
create policy "notif own" on notifications for select using (user_id=auth.uid());
create policy "notif mark read" on notifications for update using (user_id=auth.uid());
create policy "contact insert any" on contact_messages for insert with check (true);
create policy "contact admin read" on contact_messages for select using (is_admin());
create policy "subs owner" on subscriptions for select using (owns_business(business_id) or is_admin());
