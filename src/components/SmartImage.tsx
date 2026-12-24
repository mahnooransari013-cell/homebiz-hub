import { useState } from 'react'
export default function SmartImage({ src, alt, className = '', priority = false }: { src?: string | null; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(!src)
  if (failed) return <div role="img" aria-label={alt} className={`bg-beige ${className}`} />
 return <img src={src!} alt={alt} loading={priority ? 'eager' : 'lazy'} {...(priority ? { fetchpriority: 'high' } : {})} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}