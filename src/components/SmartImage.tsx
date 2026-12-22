import { useState } from 'react'
export default function SmartImage({ src, alt, className = '' }: { src?: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(!src)
  if (failed) return <div role="img" aria-label={alt} className={`bg-beige ${className}`} />
  return <img src={src!} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
