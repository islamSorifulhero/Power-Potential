import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home',           href: '#home' },
  { label: 'Our Speciality', href: '#speciality' },
  { label: 'Products',       href: '#products' },
  { label: 'Training',       href: '#training' },
  { label: 'Clients',        href: '#clients' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active,   setActive]   = useState('#home')

  const scrollTo = useCallback((href) => {
    setMenuOpen(false)
    document.body.style.overflow = ''
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const sections = document.querySelectorAll('section[id]')
      const pos = window.scrollY + 100
      sections.forEach(s => {
        if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight)
          setActive('#' + s.id)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (window.innerWidth >= 1024) setMenuOpen(false)
    const onResize = () => { if (window.innerWidth >= 1024) { setMenuOpen(false); document.body.style.overflow = '' } }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── NAV BAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-[1000] border-b border-white/[0.06]
        transition-all duration-300
        ${scrolled ? 'bg-bg/[0.97] shadow-[0_4px_40px_rgba(0,0,0,0.65)]' : 'bg-bg/[0.78]'}
        backdrop-blur-[24px]`}>
        <div className="max-w-[1200px] mx-auto px-6 flex items-center h-[70px] gap-10">

          {/* Logo */}
          <a href="#home" onClick={e => { e.preventDefault(); scrollTo('#home') }}
            className="font-display text-[1.45rem] tracking-[2px] flex items-center gap-[3px] flex-shrink-0 hover:opacity-90 transition-opacity">
            <span className="text-white">POWER</span>
            <span className="text-accent text-[0.68rem] leading-none">●</span>
            <span className="text-accent">POTENTIAL</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7 flex-1 list-none">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href}
                  onClick={e => { e.preventDefault(); scrollTo(href) }}
                  className={`font-cond font-semibold text-[0.87rem] tracking-[1.2px] uppercase
                    relative pb-1 transition-colors duration-200
                    ${active === href ? 'text-white' : 'text-muted hover:text-white'}`}>
                  {label}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-accent rounded-full
                    transition-all duration-300
                    ${active === href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop auth */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <Link to="/login"
              className="font-cond font-semibold text-[0.82rem] tracking-[1px] uppercase text-white
                px-[18px] py-2 rounded border border-white/[0.12]
                hover:border-accent hover:text-accent transition-all duration-200">
              Login
            </Link>
            <Link to="/register"
              className="font-cond font-bold text-[0.82rem] tracking-[1.5px] uppercase
                text-bg bg-accent px-[22px] py-[9px] rounded
                hover:bg-accent2 hover:-translate-y-px
                hover:shadow-[0_5px_18px_rgba(168,255,62,0.38)]
                transition-all duration-200">
              REGISTER
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden ml-auto flex flex-col gap-[5px] bg-transparent border-none p-1"
            onClick={() => setMenuOpen(p => !p)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300
              origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300
              ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300
              origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] z-[999]
          bg-bg/[0.98] backdrop-blur-2xl flex flex-col"
          style={{ animation: 'mobileMenuIn 0.28s ease' }}>
          <nav className="flex flex-col flex-1">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={href} href={href}
                onClick={e => { e.preventDefault(); scrollTo(href) }}
                className={`font-cond font-bold text-[1.4rem] tracking-[3px] uppercase
                  px-8 py-4 border-b border-white/[0.05] transition-colors duration-200
                  ${active === href ? 'text-accent' : 'text-muted hover:text-white'}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="p-6 flex flex-col gap-3">
            <Link to="/login" onClick={() => { setMenuOpen(false) }}
              className="block text-center font-cond font-semibold text-base tracking-[2px]
                uppercase text-white py-3.5 rounded border border-white/15
                hover:border-accent hover:text-accent transition-all">
              Login
            </Link>
            <Link to="/register" onClick={() => { setMenuOpen(false) }}
              className="block text-center font-cond font-bold text-base tracking-[2px]
                uppercase text-bg bg-accent py-3.5 rounded
                hover:bg-accent2 transition-colors">
              Register
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}
