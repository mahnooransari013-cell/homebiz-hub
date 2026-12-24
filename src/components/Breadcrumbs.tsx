import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function Breadcrumbs({ items }: { items: { name: string; to: string }[] }) {
  const site = window.location.origin
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site + it.to }))
  }
  return (<>
    <Helmet><script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
    <nav aria-label="Breadcrumb" className="mb-3 text-sm text-forest/70">
      <ol className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={it.to} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? <Link to={it.to} className="underline">{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>))}
      </ol>
    </nav></>)
}