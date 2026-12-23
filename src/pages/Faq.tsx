import { ChevronDown } from 'lucide-react'
import Seo from '../components/Seo'
import PageHead from '../components/PageHead'
const qa = [
  ['How do I list my business?', 'Register as a business owner, then create your business profile. Listings are reviewed before they appear publicly.'],
  ['Is it free to join?', 'Yes. The Free plan includes your listing, products and order management.'],
  ['How do customers pay?', 'Payment is arranged directly between customer and business. Online payments are not enabled yet.'],
  ['Can I cancel an order?', 'Customers can cancel an order while it is still pending, from My Orders.'],
  ['Who can leave a review?', 'Only customers with a completed order from that business.']
]
export default function Faq() {
  return (<>
   <Seo title="FAQ: Listing and Ordering from Home Businesses" path="/faq" description="Answers to common questions about listing a home business, ordering products, paying, cancelling orders and leaving reviews on HomeBiz Hub in Multan." jsonLd={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
    <PageHead title="Frequently asked questions" />
    <div className="mx-auto max-w-2xl space-y-3 px-4 py-12">
      {qa.map(([q, a]) => <details key={q} className="group rounded-xl bg-white p-4 ring-1 ring-forest/10">
        <summary className="flex cursor-pointer list-none items-center justify-between font-medium">{q}<ChevronDown size={16} className="transition group-open:rotate-180" /></summary>
        <p className="mt-3 text-sm text-forest/80">{a}</p></details>)}
    </div></>)
}
