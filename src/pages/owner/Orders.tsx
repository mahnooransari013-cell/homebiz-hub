import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Seo from '../../components/Seo'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'

interface O { id: string; total: number; status: string; created_at: string; businesses: { name: string } | null }
export default function OwnerOrders() {
  const { session } = useAuth()
  const [rows, setRows] = useState<O[]>([])
  const load = () => supabase.from('orders').select('id,total,status,created_at,businesses!inner(name,owner_id)').eq('businesses.owner_id', session!.user.id)
    .order('created_at', { ascending: false }).then(({ data }) => setRows((data as unknown as O[]) ?? []))
  useEffect(() => { if (session) load() }, [session])
  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    error ? toast.error(error.message) : (toast.success('Status updated'), load())
  }
  return (<div className="mx-auto max-w-4xl px-4 py-10"><Seo title="Manage orders" noindex description="Orders." />
    <h1 className="text-3xl">Orders</h1>
    <ul className="mt-6 divide-y divide-forest/10 rounded-xl bg-white ring-1 ring-forest/10">
      {rows.length === 0 && <li className="p-6 text-forest/70">No orders yet. They appear here when customers order from your businesses.</li>}
      {rows.map(o => <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
        <span>#{o.id.slice(0, 6)} · {o.businesses?.name} · Rs {o.total}</span>
        <select aria-label="Order status" className="input w-auto" value={o.status} onChange={e => setStatus(o.id, e.target.value)}>
          {['pending', 'confirmed', 'completed', 'cancelled'].map(s => <option key={s}>{s}</option>)}</select></li>)}
    </ul></div>)
}
