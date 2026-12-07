import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [
  { label: 'Selected work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          Siti Norathirah<span>.</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a className="nav-cta" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
      </nav>
    </header>
  )
}
