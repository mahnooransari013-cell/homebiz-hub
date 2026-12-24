import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Seo from '../components/Seo'
import SmartImage from '../components/SmartImage'
import Breadcrumbs from '../components/Breadcrumbs'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import type { Business, Product } from '../types'

export default function BusinessDetails() {
  const { id } = useParams()
  const nav = useNavigate()
  const { session } = useAuth()
  const [b, setB] = useState<Business | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      supabase.from('businesses_with_rating').select('*, categories(name)').eq('id', id).maybeSingle(),
      supabase.from('products').select('*').eq('business_id', id).eq('is_available', true)
    ]).then(([bz, pr]) => { setB(bz.data as Business | null); setProducts((pr.data as Product[]) ?? []); setLoading(false) })
  }, [id])

  const total = products.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0)
  const change = (p: Product, d: number) => setCart(c => ({ ...c, [p.id]: Math.min(p.stock, Math.max(0, (c[p.id] ?? 0) + d)) }))

  const placeOrder = async () => {
    if (!session) { toast('Log in to place an order'); return nav('/login') }
    const items = products.filter(p => cart[p.id] > 0)
    const { data: order, error } = await supabase.from('orders')
      .insert({ customer_id: session.user.id, business_id: id, total }).select().single()
    if (error || !order) return toast.error('Could not place order. Please try again.')
    const { error: e2 } = await supabase.from('order_items').insert(items.map(p => ({ order_id: order.id, product_id: p.id, quantity: cart[p.id], unit_price: p.price })))
    if (e2) return toast.error('Order items failed to save.')
    toast.success('Order placed'); setCart({}); nav('/customer/orders')
  }

  if (loading) return <div className="mx-auto h-72 max-w-6xl animate-pulse bg-beige" />
  if (!b) return <p className="p-16 text-center">Business not found.</p>
  return (
    <>
      <Seo title={`${b.name} in ${b.city ?? 'Multan'}`} path={`/business/${b.id}`} image={b.cover_url ?? undefined} description={(b.description ?? '').slice(0, 155)}
        jsonLd={{ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: b.name, image: b.cover_url, telephone: b.phone, description: b.description, address: { '@type': 'PostalAddress', streetAddress: b.address ?? undefined, addressLocality: b.city ?? 'Multan',addressRegion: 'Punjab', postalCode: '60000', addressCountry: 'PK' }, ...(products.length ? { priceRange: `Rs ${Math.min(...products.map(p => p.price))} - Rs ${Math.max(...products.map(p => p.price))}` } : {}) }} />
      <SmartImage src={b.cover_url} alt={`${b.name} cover`} className="h-60 w-full md:h-80" />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs items={[{ name: 'Home', to: '/' }, { name: 'Explore', to: '/explore' }, { name: b.name, to: `/business/${b.id}` }]} />
        <h1 className="text-3xl">{b.name}</h1>
        <p className="mt-1 text-sm text-forest/70">{b.categories?.name} · {b.city} · {b.phone}</p>
        <p className="mt-4 max-w-2xl">{b.description}</p>
        <h2 className="mt-10 text-2xl">Products</h2>
        {products.length === 0 && <p className="mt-3 text-forest/70">This business has no products listed yet.</p>}
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {products.map(p => (
            <li key={p.id} className="flex gap-4 rounded-xl bg-white p-3 ring-1 ring-forest/10">
              <SmartImage src={p.image_url} alt={p.name} className="h-24 w-24 rounded-lg" />
              <div className="flex-1"><h3>{p.name}</h3><p className="text-sm text-forest/70">Rs {p.price}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button className="btn-ghost px-3 py-1" aria-label={`Remove one ${p.name}`} onClick={() => change(p, -1)}>−</button>
                  <span>{cart[p.id] ?? 0}</span>
                  <button className="btn-ghost px-3 py-1" aria-label={`Add one ${p.name}`} onClick={() => change(p, 1)}>+</button>
                </div></div>
            </li>))}
        </ul>
        {total > 0 && <div className="sticky bottom-4 mt-8 flex items-center justify-between rounded-xl bg-forest p-4 text-cream">
          <span>Total: Rs {total}</span><button className="btn bg-clay" onClick={placeOrder}>Place order</button></div>}
      </div>
    </>
  )
}
