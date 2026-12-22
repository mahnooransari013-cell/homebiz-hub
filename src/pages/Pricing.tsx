import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
const plans = [
  { name: 'Free', price: 'Rs 0', note: 'For getting started', cta: 'Start free', to: '/register', f: ['Business profile and listing', 'Up to 10 products', 'Order management', 'Customer reviews'] },
  { name: 'Premium', price: 'Rs 1,500 / month', note: 'Online payments are not enabled yet. Contact us to join the waiting list.', cta: 'Contact us', to: '/contact', f: ['Everything in Free', 'Unlimited products and services', 'Appointment booking', 'Analytics', 'Featured placement'] }
]
export default function Pricing() {
  return (<>
    <Seo title="Pricing" path="/pricing" description="Simple pricing for home-based businesses: start free and upgrade when you grow." />
    <PageHead title="Simple pricing" sub="Start free. Upgrade when your business grows." />
    <div className="mx-auto grid max-w-4xl gap-6 px-4 py-12 md:grid-cols-2">
      {plans.map(p => <section key={p.name} className="rounded-xl bg-white p-6 ring-1 ring-forest/10">
        <h2 className="text-2xl">{p.name}</h2><p className="mt-1 text-xl">{p.price}</p><p className="mt-1 text-sm text-forest/70">{p.note}</p>
        <ul className="my-6 space-y-2 text-sm">{p.f.map(x => <li key={x} className="flex gap-2"><Check size={16} />{x}</li>)}</ul>
        <Link to={p.to} className="btn w-full">{p.cta}</Link></section>)}
    </div></>)
}
