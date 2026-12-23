import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'

const title = 'How to Order a Custom Birthday Cake from a Home Baker in Multan'

export default function GuideCustomCake() {
  return (<>
    <Seo title={title} path="/guides/custom-birthday-cake-multan"
      description="A simple guide to ordering a custom birthday cake from a home baker in Multan: size, flavour, allergies, lead time, price and delivery."
     jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: title, datePublished: '2026-12-23T09:00:00+05:00', dateModified: '2026-12-23T09:00:00+05:00', image: ['https://homebiz-hub.vercel.app/images/hero.webp'], author: { '@type': 'Organization', name: 'HomeBiz Hub', url: 'https://homebiz-hub.vercel.app/about' }, publisher: { '@type': 'Organization', name: 'HomeBiz Hub' } }} />
    <PageHead title={title} sub="Six questions to settle before you place an order." />
    <article className="mx-auto max-w-2xl space-y-6 px-4 py-12 leading-relaxed text-forest/90">
      <p>Ordering from a home baker is different from buying a cake off a shelf. Each cake is made to order, so a little planning gives you a better result. Here is what to decide and ask before you order.</p>
      <h2 className="text-2xl">1. Decide the size</h2>
      <p>A 1 kg cake serves roughly 8 to 10 people, but slices vary. Tell the baker how many guests you expect and ask what size they recommend.</p>
      <h2 className="text-2xl">2. Choose the flavour and design</h2>
      <p>Popular choices include chocolate fudge and vanilla buttercream. Share a photo of the design you like, and ask what the baker can realistically make.</p>
      <h2 className="text-2xl">3. Order early</h2>
      <p>Custom designs take time, and many home bakers take a limited number of orders per day. Ask for the lead time and book several days ahead, especially around weddings and holidays.</p>
      <h2 className="text-2xl">4. Mention allergies and diet</h2>
      <p>Tell the baker about nut, egg or dairy allergies before you order. Ask which ingredients are used and whether a home kitchen can meet your needs safely.</p>
      <h2 className="text-2xl">5. Confirm price, deposit and delivery</h2>
      <p>Ask for the full price, whether a deposit is needed, and whether the baker delivers or you collect. Get the details in writing, even if it is only a message.</p>
      <h2 className="text-2xl">6. Check reviews and past work</h2>
      <p>Look at the baker's photos and any customer reviews before you decide.</p>
      <p>Ready to start? <Link to="/categories" className="underline">Browse home businesses in Multan by category</Link> or <Link to="/explore" className="underline">explore all home bakeries and other businesses</Link>.</p>
    </article>
  </>)
}