import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import BusinessCard from '../components/BusinessCard'
import { supabase } from '../lib/supabase'
import type { Business, Category } from '../types'

const PAGE = 9
export default function Explore() {
  const [params, setParams] = useSearchParams()
  const [rows, setRows] = useState<Business[]>([])
  const [cats, setCats] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const q = params.get('q') ?? ''; const cat = params.get('category') ?? ''; const sort = params.get('sort') ?? 'avg_rating'
  const set = (k: string, v: string) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p); setPage(1) }

  useEffect(() => { supabase.from('categories').select('*').order('name').then(({ data }) => setCats((data as Category[]) ?? [])) }, [])
  useEffect(() => {
    setLoading(true)
    let query = supabase.from('businesses_with_rating').select('*, categories(name)').eq('status', 'approved')
    if (q) query = query.ilike('name', `%${q}%`)
    if (cat) query = query.eq('category_id', cat)
    query.order(sort, { ascending: sort === 'name' }).order(sort, { ascending: sort === 'name' }).order('name').range(0, page * PAGE - 1)
      .then(({ data }) => { setRows((data as Business[]) ?? []); setLoading(false) })
  }, [q, cat, sort, page])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Seo title="Explore Home Businesses in Multan" path="/explore" description="Search home bakeries, boutiques, caterers, tutors, photographers and salons in Multan. Filter by category, rating and name, then order or book online." />
      <h1 className="text-3xl">Explore businesses</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <input className="input" aria-label="Search by name" placeholder="Search by name" defaultValue={q} onKeyDown={e => e.key === 'Enter' && set('q', e.currentTarget.value)} onBlur={e => set('q', e.target.value)} />
        <select className="input" aria-label="Category" value={cat} onChange={e => set('category', e.target.value)}>
          <option value="">All categories</option>{cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className="input" aria-label="Sort" value={sort} onChange={e => set('sort', e.target.value)}>
          <option value="avg_rating">Highest rated</option><option value="created_at">Newest</option><option value="name">Name A–Z</option>
        </select>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-64 animate-pulse rounded-xl bg-beige" />)
          : rows.map((b, i) => <BusinessCard key={b.id} b={b} priority={i < 3} />)}
      </div>
      {!loading && rows.length === 0 && <p className="mt-10 text-center text-forest/70">No businesses match. Try clearing a filter.</p>}
      {rows.length === page * PAGE && <div className="mt-8 text-center"><button className="btn-ghost" onClick={() => setPage(page + 1)}>Load more</button></div>}
    </div>
  )
}
