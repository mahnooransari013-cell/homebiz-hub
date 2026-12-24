import { Link } from 'react-router-dom'
import { MapPin, Star } from 'lucide-react'
import SmartImage from './SmartImage'
import type { Business } from '../types'

export default function BusinessCard({ b, priority = false }: { b: Business; priority?: boolean }) {
  return (
    <Link to={`/business/${b.id}`} className="group block overflow-hidden rounded-xl bg-white ring-1 ring-forest/10 transition hover:ring-forest/40">
      <SmartImage src={b.cover_url?.replace('w=1000', 'w=600')} alt={`${b.name} cover`} priority={priority} className="h-44 w-full transition group-hover:scale-[1.02]" />
      <div className="p-4">
        <p className="font-display text-lg">{b.name}</p>
        <p className="mt-1 text-sm text-forest/70">{b.categories?.name}</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1"><MapPin size={14} />{b.city ?? 'Online'}</span>
          <span className="flex items-center gap-1"><Star size={14} className="fill-clay text-clay" />{(b.avg_rating ?? 0).toFixed(1)}</span>
        </div>
      </div>
    </Link>
  )
}
