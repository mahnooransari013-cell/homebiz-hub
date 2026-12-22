import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Seo from '../components/Seo'
import { supabase } from '../lib/supabase'

const schema = z.object({
  full_name: z.string().min(2, 'Enter your name'), email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters'), role: z.enum(['customer', 'owner'])
})
type F = z.infer<typeof schema>

export default function Register() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<F>({ resolver: zodResolver(schema), defaultValues: { role: 'customer' } })
  const nav = useNavigate()
  const onSubmit = async (v: F) => {
    const { error } = await supabase.auth.signUp({ email: v.email, password: v.password, options: { data: { full_name: v.full_name, role: v.role } } })
    if (error) return toast.error(error.message)
    toast.success('Account created. Check your email if confirmation is enabled.'); nav('/login')
  }
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Seo title="Create account" noindex description="Join HomeBiz Hub as a customer or business owner." />
      <h1 className="text-3xl">Create your account</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <fieldset className="flex gap-4 text-sm"><legend className="mb-1">I am a</legend>
          <label><input type="radio" value="customer" {...register('role')} /> Customer</label>
          <label><input type="radio" value="owner" {...register('role')} /> Business owner</label></fieldset>
        {(['full_name', 'email', 'password'] as const).map(f => (
          <div key={f}><label htmlFor={f} className="text-sm capitalize">{f.replace('_', ' ')}</label>
            <input id={f} type={f === 'password' ? 'password' : f === 'email' ? 'email' : 'text'} className="input" {...register(f)} />
            {errors[f] && <p role="alert" className="text-sm text-red-700">{errors[f]?.message}</p>}</div>))}
        <button className="btn w-full" disabled={isSubmitting}>Create account</button>
      </form>
      <p className="mt-4 text-sm">Already registered? <Link to="/login" className="underline">Log in</Link></p>
    </div>
  )
}
