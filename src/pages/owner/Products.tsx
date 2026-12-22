import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Trash2 } from 'lucide-react'
import Seo from '../../components/Seo'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import type { Product } from '../../types'

export default function OwnerProducts() {
  const { session } = useAuth()
  const [bizId, setBizId] = useState<string | null>(null)
  const [items, setItems] = useState<Product[]>([])
  const { register, handleSubmit, reset } = useForm<{ name: string; price: number; stock: number; description: string }>()

  const load = async (id: string) => { const { data } = await supabase.from('products').select('*').eq('business_id', id).order('created_at', { ascending: false }); setItems((data as Product[]) ?? []) }
  useEffect(() => {
    if (!session) return
    supabase.from('businesses').select('id').eq('owner_id', session.user.id).order('created_at').limit(1).maybeSingle().then(({ data }) => { if (data) { setBizId(data.id); load(data.id) } })
  }, [session])

  const add = async (v: { name: string; price: number; stock: number; description: string }) => {
    const { error } = await supabase.from('products').insert({ ...v, business_id: bizId })
    if (error) return toast.error(error.message)
    toast.success('Product added'); reset(); load(bizId!)
  }
  const del = async (p: Product) => {
    if (!confirm(`Delete ${p.name}?`)) return
    const { error } = await supabase.from('products').delete().eq('id', p.id)
    error ? toast.error(error.message) : (toast.success('Product deleted'), load(bizId!))
  }
  if (!bizId) return <p className="p-10">Create your business profile first (Manage Business page).</p>
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Seo title="Manage products" noindex description="Manage products." />
      <h1 className="text-3xl">Products</h1>
      <form onSubmit={handleSubmit(add)} className="mt-6 grid gap-3 md:grid-cols-4">
        <input className="input" placeholder="Name" required {...register('name')} />
        <input className="input" type="number" step="0.01" min="0" placeholder="Price" required {...register('price', { valueAsNumber: true })} />
        <input className="input" type="number" min="0" placeholder="Stock" required {...register('stock', { valueAsNumber: true })} />
        <button className="btn">Add product</button>
        <input className="input md:col-span-4" placeholder="Description" {...register('description')} />
      </form>
      <ul className="mt-8 divide-y divide-forest/10 rounded-xl bg-white ring-1 ring-forest/10">
        {items.length === 0 && <li className="p-6 text-forest/70">No products yet. Add your first one above.</li>}
        {items.map(p => <li key={p.id} className="flex items-center justify-between p-4"><span>{p.name} · Rs {p.price} · {p.stock} in stock</span>
          <button aria-label={`Delete ${p.name}`} onClick={() => del(p)}><Trash2 size={16} /></button></li>)}
      </ul>
    </div>
  )
}
