import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
import SmartImage from '../components/SmartImage'
import { supabase } from '../lib/supabase'
import type { Category } from '../types'

export default function Categories() {
  const [cats, setCats] = useState<Category[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  useEffect(() => {
    supabase.from('categories').select('*').order('name').then(({ data }) => setCats((data as Category[]) ?? []))
    supabase.from('businesses').select('category_id').eq('status', 'approved').then(({ data }) => {
      const m: Record<string, number> = {}; (data ?? []).forEach((r: any) => { m[r.category_id] = (m[r.category_id] ?? 0) + 1 }); setCounts(m)
    })
  }, [])
  return (<>
    <Seo title="Business Categories" path="/categories" description="Browse home-based businesses by category: bakeries, salons, boutiques, crafts, photography, tutoring and catering." />
    <PageHead title="Business categories" sub="Find the kind of home business you're looking for." />
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
      {cats.map(c => (
        <Link key={c.id} to={`/explore?category=${c.id}`} className="group relative block h-56 overflow-hidden rounded-xl">
          <SmartImage src={c.image_url} alt={c.name} className="h-full w-full transition group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 to-transparent" />
          <div className="absolute bottom-4 left-4 text-cream"><h2 className="text-xl">{c.name}</h2><p className="text-sm">{counts[c.id] ?? 0} businesses</p></div>
        </Link>))}
      {cats.length === 0 && <p>No categories yet. Run supabase/seed.sql.</p>}
    </div></>)
}
