import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Seo from '../components/Seo'
import { supabase } from '../lib/supabase'
export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/login' })
    error ? toast.error(error.message) : toast.success('Reset link sent. Check your email.')
  }
  return (<div className="mx-auto max-w-md px-4 py-16"><Seo title="Reset password" noindex description="Reset your password." />
    <h1 className="text-3xl">Reset your password</h1>
    <form onSubmit={submit} className="mt-6 space-y-4"><label htmlFor="email" className="text-sm">Email</label>
      <input id="email" type="email" required className="input" value={email} onChange={e => setEmail(e.target.value)} />
      <button className="btn w-full">Send reset link</button></form>
    <p className="mt-4 text-sm"><Link to="/login" className="underline">Back to log in</Link></p></div>)
}
