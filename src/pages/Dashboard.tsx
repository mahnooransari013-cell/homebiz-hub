import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { profile } = useAuth()
  const [stats, setStats] = useState<[string, string | number][]>([])
  useEffect(() => {
    if (!profile) return
    const count = (t: string) => supabase.from(t).select('*', { count: 'exact', head: true })
    ;(async () => {
      if (profile.role === 'admin') {
        const [u, b, o] = await Promise.all([count('profiles'), count('businesses'), count('orders')])
        setStats([['Users', u.count ?? 0], ['Businesses', b.count ?? 0], ['Orders', o.count ?? 0]])
      } else {
        const { data } = await supabase.from('orders').select('total,status')
        const o = data ?? []
        const rev = o.filter(x => x.status !== 'cancelled').reduce((a, x) => a + Number(x.total), 0)
        setStats([['Orders', o.length], ['Pending', o.filter(x => x.status === 'pending').length], [profile.role === 'owner' ? 'Revenue (Rs)' : 'Spent (Rs)', rev]])
      }
    })()
  }, [profile])
  const links = profile?.role === 'owner' ? [['/owner/orders', 'Manage orders'], ['/owner/products', 'Manage products']]
    : profile?.role === 'customer' ? [['/customer/orders', 'My orders'], ['/explore', 'Find businesses']] : [['/explore', 'View marketplace']]
  return (
    <div className="mx-auto max-w-4xl px-4 py-10"><Seo title="Dashboard" noindex description="Your dashboard." />
      <h1 className="text-3xl">Welcome, {profile?.full_name ?? 'there'}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">{stats.map(([l, v]) =>
        <div key={l} className="rounded-xl bg-white p-5 ring-1 ring-forest/10"><p className="text-sm text-forest/70">{l}</p><p className="mt-1 font-display text-3xl">{v}</p></div>)}</div>
      <div className="mt-8 flex flex-wrap gap-3">{links.map(([to, l]) => <Link key={to} to={to} className="btn">{l}</Link>)}</div>
    </div>)
}
