import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Seo from '../../components/Seo'
import { supabase } from '../../lib/supabase'

interface O { id: string; total: number; status: string; created_at: string; businesses: { name: string } | null }
export default function CustomerOrders() {
  const [rows, setRows] = useState<O[]>([])
  const load = () => supabase.from('orders').select('id,total,status,created_at,businesses(name)').order('created_at', { ascending: false }).then(({ data }) => setRows((data as unknown as O[]) ?? []))
  useEffect(() => { load() }, [])
  const cancel = async (id: string) => {
    if (!confirm('Cancel this order?')) return
    const { error } = await supabase.from('orders').update({ status: 'cancelled' }).eq('id', id)
    error ? toast.error(error.message) : (toast.success('Order cancelled'), load())
  }
  return (<div className="mx-auto max-w-4xl px-4 py-10"><Seo title="My orders" noindex description="Your orders." />
    <h1 className="text-3xl">My orders</h1>
    <ul className="mt-6 divide-y divide-forest/10 rounded-xl bg-white ring-1 ring-forest/10">
      {rows.length === 0 && <li className="p-6 text-forest/70">No orders yet. Browse businesses to place your first order.</li>}
      {rows.map(o => <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
        <span>{o.businesses?.name} · Rs {o.total} · {new Date(o.created_at).toLocaleDateString()}</span>
        <span className="flex items-center gap-3"><b className="capitalize">{o.status}</b>{o.status === 'pending' && <button className="btn-ghost px-3 py-1" onClick={() => cancel(o.id)}>Cancel</button>}</span></li>)}
    </ul></div>)
}
