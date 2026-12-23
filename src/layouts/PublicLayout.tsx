import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Menu, X, Home } from 'lucide-react'
import { useAuth, homeFor } from '../contexts/AuthContext'

const links = [['Explore', '/explore'], ['Categories', '/categories'], ['Pricing', '/pricing'], ['FAQ', '/faq'], ['Contact', '/contact']]

export default function PublicLayout() {
  const [open, setOpen] = useState(false)
  const { session, profile, signOut } = useAuth()
  const nav = useNavigate()
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-forest/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-display text-xl"><Home size={20} />HomeBiz Hub</Link>
          <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Main">
            {links.map(([l, to]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'font-semibold' : 'hover:underline'}>{l}</NavLink>)}
            {session
              ? <><Link className="btn" to={homeFor(profile?.role)}>Dashboard</Link><button className="btn-ghost" onClick={async () => { await signOut(); nav('/') }}>Log out</button></>
              : <><Link className="btn-ghost" to="/login">Log in</Link><Link className="btn" to="/register">Join free</Link></>}
          </nav>
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && <nav className="flex flex-col gap-3 border-t border-forest/10 px-4 py-4 md:hidden" onClick={() => setOpen(false)}>
          {links.map(([l, to]) => <Link key={to} to={to}>{l}</Link>)}
          <Link to={session ? homeFor(profile?.role) : '/login'}>{session ? 'Dashboard' : 'Log in'}</Link>
        </nav>}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="bg-forest py-10 text-sm text-cream/80">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 md:flex-row">
          <p>© {new Date().getFullYear()} HomeBiz Hub. Built for home-based businesses.</p>
          <div className="flex gap-4"><Link to="/about">About</Link><Link to="/pricing">Pricing</Link><Link to="/faq">FAQ</Link><Link to="/guides/custom-birthday-cake-multan">Cake guide</Link><Link to="/guides/bridal-makeup-at-home-multan">Bridal guide</Link><Link to="/contact">Contact</Link></div>
        </div>
      </footer>
    </div>
  )
}
