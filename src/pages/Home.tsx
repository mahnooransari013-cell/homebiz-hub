import { useEffect, useState, FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import Seo from '../components/Seo'
import HomeSections from '../components/HomeSections'
import BusinessCard from '../components/BusinessCard'
import { supabase } from '../lib/supabase'
import type { Business } from '../types'

export default function Home() {
  const [q, setQ] = useState('')
  const [featured, setFeatured] = useState<Business[]>([])
  const nav = useNavigate()
  useEffect(() => {
    supabase.from('businesses_with_rating').select('*, categories(name)').eq('status', 'approved')
      .order('avg_rating', { ascending: false }).limit(3).then(({ data }) => setFeatured((data as Business[]) ?? []))
  }, [])
  const submit = (e: FormEvent) => { e.preventDefault(); nav(`/explore?q=${encodeURIComponent(q)}`) }
  return (
    <>
      <Seo title="Home-Based Businesses in Multan" path="/" description="Discover home bakeries, boutiques, caterers, tutors, photographers and salons in Multan. Order products and book appointments online with HomeBiz Hub." />
      <section className="relative">
                <img src="/images/hero.webp" alt="Baker preparing fresh pastries in a home kitchen" className="absolute inset-0 h-full w-full object-cover" />uild

        <div className="absolute inset-0 bg-forest/70" />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-6xl px-4 py-24 text-cream md:py-36">
          <h1 className="max-w-2xl text-4xl leading-tight md:text-5xl">Buy from the neighbours who bake, stitch and style.</h1>
          <p className="mt-4 max-w-xl text-cream/85">Order products and book appointments with local home-based businesses, all in one place.</p>
          <form onSubmit={submit} className="mt-8 flex max-w-xl gap-2" role="search">
            <input value={q} onChange={e => setQ(e.target.value)} aria-label="Search businesses" placeholder="Cakes, makeup, tutoring…" className="input text-forest" />
            <button className="btn bg-clay hover:bg-clay/90"><Search size={16} />Search</button>
          </form>
        </motion.div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-6 flex items-end justify-between"><h2 className="text-2xl">Top-rated businesses</h2><Link to="/explore" className="text-sm underline">See all businesses</Link></div>
        {featured.length === 0 ? <p className="text-forest/70">No businesses yet. Run supabase/seed.sql to load demo data.</p>
          : <div className="grid gap-6 md:grid-cols-3">{featured.map(b => <BusinessCard key={b.id} b={b} />)}</div>}
      </section>
      <HomeSections />
      <section className="bg-beige py-16 text-center">
        <h2 className="text-2xl">Run a business from home?</h2>
        <p className="mx-auto mt-2 max-w-md text-forest/80">List your products and services, take orders and manage bookings from one dashboard.</p>
        <Link to="/register" className="btn mt-6">Create your business profile</Link>
      </section>
    </>
  )
}
