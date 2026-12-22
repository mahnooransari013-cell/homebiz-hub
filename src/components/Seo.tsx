import { Helmet } from 'react-helmet-async'
interface P { title: string; description: string; path?: string; image?: string; noindex?: boolean; jsonLd?: object }
export default function Seo({ title, description, path = '', image, noindex, jsonLd }: P) {
  const site = import.meta.env.VITE_SITE_URL ?? ''
  const url = site + path
  return (
    <Helmet>
      <title>{title} | HomeBiz Hub</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} />
      <meta property="og:url" content={url} />{image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
