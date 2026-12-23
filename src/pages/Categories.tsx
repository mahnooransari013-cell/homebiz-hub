import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
import SmartImage from '../components/SmartImage'
import { supabase } from '../lib/supabase'
import type { Category } from '../types'

const intro: Record<string, string> = {
  bakery: 'Find a home bakery in Multan for custom birthday cakes, cupcakes and cookies, baked fresh to order.',
  boutique: 'Browse a home based boutique in Multan for cotton kurtas, embroidered dresses and linen shirts, stitched with care.',
  catering: 'Book home catering in Multan for biryani, BBQ platters and dessert trays for family events and parties.',
  crafts: 'Shop handmade candles in Multan, plus handmade ceramic mugs and woven baskets from local makers.',
  tutoring: 'Find a home tutor in Multan for maths, Quran reading and coding basics, taught at your own place.',
  photography: 'Hire a wedding photographer in Multan, or book a birthday and product photography session.',
  'salon-beauty': 'Book bridal makeup at home in Multan, along with hair spa, facials and party makeup.'
}

export default function Categories() {
  const [cats, setCats] = useState<Category[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  useEffect(() => {
    supabase.from('categories').select('*').order('name').then(({ data }) => setCats((data as Category[]) ?? []))
    supabase.from('businesses').select('category_id').eq('status', 'approved').then(({ data }) => {
      const m: Record<string, number> = {}
      ;(data ?? []).forEach((r: any) => { m[r.category_id] = (m[r.category_id] ?? 0) + 1 })
      setCounts(m)
    })
  }, [])
  return (<>
    <Seo title="Home Businesses in Multan by Category" path="/categories" description="Browse home-based bakeries, boutiques, caterers, tutors, photographers, salons and handmade crafts in Multan. Order and book online." />
    <PageHead title="Home businesses in Multan by category" sub="Find the kind of home business you're looking for." />
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
      {cats.map(c => (
        <Link key={c.id} to={`/explore?category=${c.id}`} className="group relative block h-56 overflow-hidden rounded-xl">
          <SmartImage src={c.image_url} alt={`${c.name} businesses in Multan`} className="h-full w-full transition group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 to-transparent" />
          <div className="absolute bottom-4 left-4 text-cream"><p className="font-display text-xl">{c.name}</p><p className="text-sm">{counts[c.id] ?? 0} businesses</p></div>
        </Link>))}
      {cats.length === 0 && <p>No categories yet.</p>}
    </div>
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <h2 className="text-2xl">What you can find in Multan</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {cats.map(c => (
          <div key={c.id}>
            <h3 className="text-lg">{c.name} in Multan</h3>
            <p className="mt-1 text-forest/80">{intro[c.slug] ?? ''}</p>
            <Link to={`/explore?category=${c.id}`} className="mt-2 inline-block text-sm underline">Browse {c.name.toLowerCase()} businesses in Multan</Link>
          </div>))}
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-4 pb-16">
  <h2 className="text-2xl">Helpful guides</h2>
  <ul className="mt-3 list-disc pl-5">
    <li><Link to="/guides/custom-birthday-cake-multan" className="underline">How to order a custom birthday cake from a home baker in Multan</Link></li>
    <li><Link to="/guides/bridal-makeup-at-home-multan" className="underline">How to choose a bridal makeup artist at home in Multan</Link></li>
  </ul>
</section>
  </>)
}