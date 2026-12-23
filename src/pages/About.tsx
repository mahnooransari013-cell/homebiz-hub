import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
const blocks = [
  ['Our mission', 'Give home-based entrepreneurs the same digital tools that large businesses use, without the cost or complexity.'],
  ['Our vision', 'A neighbourhood economy where every talented home business can be found, booked and paid with confidence.'],
  ['What we do', 'Customers discover businesses, order products and request appointments. Owners manage products, orders and customers from one dashboard.']
]
export default function About() {
  return (<>
    <Seo title="About HomeBiz Hub: Home Businesses in Multan" path="/about" description="HomeBiz Hub helps home-based businesses in Multan get discovered, take orders and manage bookings online. Learn about our mission and how the platform works." />
    <PageHead title="About HomeBiz Hub" sub="A marketplace and management platform built for small home-based businesses." />
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-3">
      {blocks.map(([t, d]) => <section key={t}><h2 className="text-xl">{t}</h2><p className="mt-2 text-forest/80">{d}</p></section>)}
    </div></>)
}
