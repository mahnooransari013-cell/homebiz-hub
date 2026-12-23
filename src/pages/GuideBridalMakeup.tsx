import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'

const title = 'How to Choose a Bridal Makeup Artist at Home in Multan'

export default function GuideBridalMakeup() {
  return (<>
    <Seo title={title} path="/guides/bridal-makeup-at-home-multan"
      description="A practical guide to choosing a bridal makeup artist at home in Multan: portfolio, trial, products, timing, price and what to ask before booking."
      jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: title, datePublished: '2026-12-23',
        author: { '@type': 'Organization', name: 'HomeBiz Hub' }, publisher: { '@type': 'Organization', name: 'HomeBiz Hub' } }} />
    <PageHead title={title} sub="What to check before you book your wedding makeup." />
    <article className="mx-auto max-w-2xl space-y-6 px-4 py-12 leading-relaxed text-forest/90">
      <p>Bridal makeup has to last through a long day, so the choice of artist matters. A home-based artist can offer a personal service, and these questions help you pick well.</p>
      <h2 className="text-2xl">1. Look at real portfolio photos</h2>
      <p>Ask to see photos of past brides, ideally in natural light. Check that the skin tone and style match what you want.</p>
      <h2 className="text-2xl">2. Book a trial</h2>
      <p>A trial lets you test the look and tell the artist what to change. Ask whether it costs extra and when it should happen before the wedding.</p>
      <h2 className="text-2xl">3. Ask about products and skin</h2>
      <p>Tell the artist about sensitive skin or allergies, and ask which products they use and whether they are suitable for you.</p>
      <h2 className="text-2xl">4. Plan the timing</h2>
      <p>Ask how long the makeup takes and whether the artist can arrive early on the day. Allow extra time for hair, dressing and photos.</p>
      <h2 className="text-2xl">5. Agree price and what is included</h2>
      <p>Confirm the full price, any deposit, and whether travel and touch-ups are included. Keep the agreement in writing.</p>
      <p>Looking for an artist? <Link to="/categories" className="underline">Browse home salon and beauty businesses in Multan</Link> or <Link to="/explore" className="underline">explore all home businesses</Link>.</p>
    </article>
  </>)
}