import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
export default function NotFound() {
  return <div className="px-4 py-24 text-center"><Seo title="Page not found" noindex description="Page not found." />
    <h1 className="text-4xl">Page not found</h1><p className="mt-2">That address doesn't exist.</p><Link to="/" className="btn mt-6">Back to home</Link></div>
}
