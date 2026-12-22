# HomeBiz Hub

Marketplace and business-management platform for home-based businesses.
React + TypeScript + Vite, Tailwind CSS, Framer Motion, React Router, React Hook Form + Zod, Recharts, Supabase (Postgres, Auth, Storage, RLS).

## Setup
1. `npm install`
2. Create a project at supabase.com. Copy `.env.example` to `.env` and fill in the Project URL and anon key (Settings > API). Never use the service_role key in the frontend.
3. In the Supabase SQL Editor run `supabase/migrations/001_schema.sql`.
4. Run `npm run dev`, register a **business owner** at `/register`, then run `supabase/seed.sql` (demo data, assigned to the first owner).
5. Create an admin: register normally, then run `update profiles set role='admin' where id='<user uuid>';` in the SQL editor (the app cannot grant admin).
6. For image uploads create public Storage buckets `business-images` and `product-images`.

## Build and deploy
`npm run build` outputs `dist/`. On Netlify/Vercel set the build command to `npm run build`, publish directory `dist`, add the env vars, and add an SPA rewrite (`/* -> /index.html`). Replace `homebiz-hub.vercel.app` in `public/robots.txt` and `public/sitemap.xml`.

## SEO note
This is a client-rendered SPA. Per-page titles, canonical, Open Graph and JSON-LD are set with react-helmet-async, but some crawlers read them unreliably. For production indexing of `/business/:id`, add prerendering (e.g. Prerender.io) or migrate to Next.js/Remix.

## Status
Implemented: routing/layout, auth + role-protected routes, Explore (search/filter/sort/load more), business details with cart and order creation, owner product CRUD, full schema with RLS, seed data, SEO component, sitemap/robots.
Not yet built: the remaining pages (about, contact, pricing, FAQ, categories, forgot-password, customer/admin dashboards, owner business/services/orders/appointments/analytics/settings), image uploads, reviews UI, notifications UI, booking flow.
