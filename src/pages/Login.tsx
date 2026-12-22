import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Seo from '../components/Seo'
import { supabase } from '../lib/supabase'
import { homeFor } from '../contexts/AuthContext'

const schema = z.object({ email: z.string().email('Enter a valid email'), password: z.string().min(6, 'At least 6 characters') })
type F = z.infer<typeof schema>

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<F>({ resolver: zodResolver(schema) })
  const [show, setShow] = useState(false)
  const nav = useNavigate()
  const onSubmit = async (v: F) => {
    const { data, error } = await supabase.auth.signInWithPassword(v)
    if (error) return toast.error(error.message)
    const { data: p } = await supabase.from('profiles').select('role').eq('id', data.user.id).single()
    nav(homeFor(p?.role))
  }
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Seo title="Log in" noindex description="Log in to HomeBiz Hub." />
      <h1 className="text-3xl">Welcome back</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <div><label htmlFor="email" className="text-sm">Email</label><input id="email" type="email" className="input" {...register('email')} />
          {errors.email && <p role="alert" className="text-sm text-red-700">{errors.email.message}</p>}</div>
        <div><label htmlFor="password" className="text-sm">Password</label>
          <div className="relative"><input id="password" type={show ? 'text' : 'password'} className="input pr-10" {...register('password')} />
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-3" onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
          {errors.password && <p role="alert" className="text-sm text-red-700">{errors.password.message}</p>}</div>
        <button className="btn w-full" disabled={isSubmitting}>{isSubmitting ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="mt-4 text-sm"><Link to="/forgot-password" className="underline">Forgot password?</Link> · <Link to="/register" className="underline">Create an account</Link></p>
    </div>
  )
}
