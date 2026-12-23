import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
import { supabase } from '../lib/supabase'

const schema = z.object({ name: z.string().min(2, 'Enter your name'), email: z.string().email('Enter a valid email'), subject: z.string().min(3, 'Add a subject'), message: z.string().min(10, 'Write at least 10 characters') })
type F = z.infer<typeof schema>
export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<F>({ resolver: zodResolver(schema) })
  const onSubmit = async (v: F) => {
    const { error } = await supabase.from('contact_messages').insert(v)
    if (error) return toast.error('Message not sent. Please try again.')
    toast.success('Message sent. We will reply by email.'); reset()
  }
  return (<>
    <Seo title="Contact HomeBiz Hub" path="/contact" description="Questions about listing your home business in Multan or ordering from one? Send HomeBiz Hub a message and we will reply by email as soon as we can." />
    <PageHead title="Contact us" sub="Questions about listing your business or using the platform? Write to us." />
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto max-w-xl space-y-4 px-4 py-12">
      {(['name', 'email', 'subject'] as const).map(f => <div key={f}><label htmlFor={f} className="text-sm capitalize">{f}</label>
        <input id={f} className="input" {...register(f)} />{errors[f] && <p role="alert" className="text-sm text-red-700">{errors[f]?.message}</p>}</div>)}
      <div><label htmlFor="message" className="text-sm">Message</label><textarea id="message" rows={5} className="input" {...register('message')} />
        {errors.message && <p role="alert" className="text-sm text-red-700">{errors.message.message}</p>}</div>
      <button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'}</button>
    </form></>)
}
