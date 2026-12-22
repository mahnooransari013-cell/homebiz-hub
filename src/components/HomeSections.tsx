import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Store, ShoppingBag, CalendarCheck } from 'lucide-react'
import SmartImage from './SmartImage'
import { supabase } from '../lib/supabase'
import type { Category } from '../types'

const steps = [[Store, 'Discover', 'Browse local businesses by category, rating and city.'], [ShoppingBag, 'Order', 'Add products to your cart and place an order in a minute.'], [CalendarCheck, 'Stay updated', 'Track every order from pending to completed.']] as const
export default function HomeSections() {
  const [cats, setCats] = useState<Category[]>([])
  useEffect(() => { supabase.from('categories').select('*').order('name').then(({ data }) => setCats((data as Category[]) ?? [])) }, [])
  return (<>
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <h2 className="mb-6 text-2xl">Popular categories</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{cats.slice(0, 4).map(c =>
        <Link key={c.id} to={`/explore?category=${c.id}`} className="group relative block h-40 overflow-hidden rounded-xl">
          <SmartImage src={c.image_url} alt={c.name} className="h-full w-full transition group-hover:scale-105" />
          <div className="absolute inset-0 bg-forest/50" /><span className="absolute bottom-3 left-3 font-display text-lg text-cream">{c.name}</span></Link>)}</div>
    </section>
    <section className="bg-white py-16"><div className="mx-auto max-w-6xl px-4">
      <h2 className="text-2xl">How it works</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">{steps.map(([Icon, t, d]) => <div key={t}><Icon size={28} /><h3 className="mt-3 text-lg">{t}</h3><p className="mt-1 text-forest/80">{d}</p></div>)}</div>
    </div></section></>)
}
