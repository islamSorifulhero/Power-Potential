import { useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import toast from 'react-hot-toast'

/* ── NEWSLETTER ── */
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { ref, visible } = useScrollReveal()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setEmail('')
    toast.success('You\'re subscribed! Welcome to the community. 🎉')
  }

  return (
    <section style={{ background: 'linear-gradient(135deg,#091200 0%,#0d0d0d 50%,#091200 100%)' }}
      className="relative py-20 overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%,rgba(168,255,62,0.065) 0%,transparent 62%)' }} />
      {/* Decorative rings */}
      <div className="absolute left-[-80px] top-1/2 -translate-y-1/2 w-[260px] h-[260px]
        rounded-full border border-accent/[0.06] pointer-events-none" />
      <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[200px] h-[200px]
        rounded-full border border-accent/[0.04] pointer-events-none" />

      <div ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} relative z-10
          max-w-[600px] mx-auto text-center px-6`}>
        <div className="section-tag">JOIN OUR COMMUNITY</div>
        <h2 className="font-display mb-4" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', lineHeight: 1.05 }}>
          Subscribe to our <span className="text-accent">newsletter</span>
        </h2>
        <p className="text-muted text-[0.93rem] leading-[1.85] mb-9">
          Get the latest training tips, nutrition guides, and exclusive offers delivered straight to your inbox every week.
        </p>
        <form onSubmit={handleSubmit}
          className="flex rounded-lg overflow-hidden border border-accent/[0.2]
            focus-within:border-accent/[0.4] transition-colors duration-200">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            required
            className="flex-1 bg-white/[0.04] border-none outline-none px-5 py-3.5
              font-body text-[0.93rem] text-white placeholder:text-muted2 min-w-0"
          />
          <button type="submit" disabled={loading}
            className="font-cond font-bold text-[0.85rem] tracking-[1.5px] uppercase
              text-bg bg-accent px-7 py-3.5 flex-shrink-0
              hover:bg-accent2 transition-colors duration-200 disabled:opacity-70 flex items-center gap-2">
            {loading
              ? <><span className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" /> Sending</>
              : 'SUBMIT'}
          </button>
        </form>
      </div>
    </section>
  )
}

/* ── FOOTER ── */
const QUICK_LINKS = ['Home', 'Our Speciality', 'Products', 'Training', 'Clients']
const HREF_MAP    = { 'Home':'#home', 'Our Speciality':'#speciality', 'Products':'#products', 'Training':'#training', 'Clients':'#clients' }

export default function Footer() {
  const sc = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-[#080808] border-t border-white/[0.06]">
      {/* Main grid */}
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-10
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand col */}
        <div>
          <a href="#home" onClick={e => { e.preventDefault(); sc('home') }}
            className="inline-flex items-center gap-[3px] mb-4
              font-display text-[1.35rem] tracking-[2px]">
            <span className="text-white">POWER</span>
            <span className="text-accent text-[0.68rem] leading-none">●</span>
            <span className="text-accent">POTENTIAL</span>
          </a>
          <p className="text-[0.85rem] text-muted leading-[1.82] mb-6 max-w-[250px]">
            Elite fitness training for those who refuse to settle for ordinary.
            Transform your body, elevate your life.
          </p>
          <div className="flex gap-2.5">
            {['FB','IG','TW','YT'].map(s => (
              <a key={s} href="#"
                className="w-9 h-9 bg-card border border-white/[0.08] rounded flex items-center
                  justify-center font-cond font-bold text-[0.68rem] text-muted
                  hover:border-accent hover:text-accent hover:-translate-y-0.5
                  transition-all duration-200">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h5 className="font-cond font-bold text-[0.85rem] tracking-[2px] uppercase mb-5">Quick Links</h5>
          <ul className="flex flex-col gap-2.5">
            {QUICK_LINKS.map(l => (
              <li key={l}>
                <a href={HREF_MAP[l]}
                  onClick={e => { e.preventDefault(); sc(HREF_MAP[l].replace('#','')) }}
                  className="text-[0.85rem] text-muted hover:text-accent hover:pl-1
                    transition-all duration-200 inline-block">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Get started */}
        <div>
          <h5 className="font-cond font-bold text-[0.85rem] tracking-[2px] uppercase mb-5">Get Started</h5>
          <ul className="flex flex-col gap-2.5">
            {[
              { label: 'Register Now', to: '/register' },
              { label: 'Login',        to: '/login' },
              { label: 'Training Programs', href: '#' },
              { label: 'Nutrition Plans',   href: '#' },
              { label: 'Community',         href: '#' },
            ].map(item => (
              <li key={item.label}>
                {item.to ? (
                  <Link to={item.to}
                    className="text-[0.85rem] text-muted hover:text-accent hover:pl-1
                      transition-all duration-200 inline-block">
                    {item.label}
                  </Link>
                ) : (
                  <a href={item.href}
                    className="text-[0.85rem] text-muted hover:text-accent hover:pl-1
                      transition-all duration-200 inline-block">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h5 className="font-cond font-bold text-[0.85rem] tracking-[2px] uppercase mb-5">Contact Us</h5>
          <ul className="flex flex-col gap-3.5">
            {[
              { icon: '📍', text: '123 Fitness Avenue, New York, NY' },
              { icon: '📞', text: '+1 (800) 123-4567' },
              { icon: '✉',  text: 'hello@powerpotential.com' },
              { icon: '🕐', text: 'Mon – Sat: 6am – 10pm' },
            ].map(({ icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="text-[0.9rem] flex-shrink-0 mt-0.5">{icon}</span>
                <span className="text-[0.84rem] text-muted leading-[1.5]">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.05] py-5 px-6 text-center">
        <p className="text-[0.78rem] text-muted2">
          © 2024 PowerPotential. All rights reserved. Designed with ❤️ for champions.
        </p>
      </div>
    </footer>
  )
}
