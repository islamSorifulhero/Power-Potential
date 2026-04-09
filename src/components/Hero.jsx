import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const STATS = [
  { num: '10K+', label: 'Members' },
  { num: '50+',  label: 'Programs' },
  { num: '98%',  label: 'Success Rate' },
]

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current)
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.2}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-[70px]"
      style={{ background: 'linear-gradient(148deg,#091200 0%,#0d0d0d 42%,#0d0d0d 100%)' }}>

      {/* Parallax grid */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(168,255,62,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(168,255,62,0.022) 1px,transparent 1px)',
          backgroundSize: '52px 52px',
        }} />

      {/* Right green glow */}
      <div className="absolute top-0 right-0 w-[680px] h-[680px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 75% 38%, rgba(168,255,62,0.08) 0%, transparent 62%)' }} />
      {/* Bottom left soft glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 10% 100%, rgba(168,255,62,0.04) 0%, transparent 65%)' }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full
        grid grid-cols-1 lg:grid-cols-2 items-center gap-8
        min-h-[calc(100vh-70px)] py-12">

        {/* ── LEFT: TEXT ── */}
        <div className="flex flex-col items-start order-2 lg:order-1">

          {/* Tag pill */}
          <div className="animate-fadeUp mb-5" style={{ animationDelay: '0.05s' }}>
            <span className="inline-flex items-center gap-2 font-cond font-semibold
              text-[0.72rem] tracking-[4px] uppercase text-accent
              bg-accent/[0.09] border border-accent/[0.22] px-4 py-[5px] rounded-full">
              <span className="w-[5px] h-[5px] rounded-full bg-accent inline-block
                animate-pulse" />
              ELITE FITNESS TRAINING
            </span>
          </div>

          {/* Hero title — Figma exact typography */}
          <div className="animate-fadeUp mb-7" style={{ animationDelay: '0.15s' }}>
            <h1 style={{ fontFamily: '"Bebas Neue",cursive', lineHeight: 0.87, letterSpacing: 3 }}>
              <span className="block text-white"
                style={{ fontSize: 'clamp(4.8rem, 9.5vw, 9rem)' }}>POWER</span>
              <span className="block text-transparent"
                style={{
                  fontSize: 'clamp(4.8rem, 9.5vw, 9rem)',
                  WebkitTextStroke: '2px rgba(255,255,255,0.48)',
                }}>POTEN</span>
              <span className="block text-accent"
                style={{ fontSize: 'clamp(4.8rem, 9.5vw, 9rem)' }}>TIALE</span>
            </h1>
          </div>

          {/* Sub-text */}
          <p className="animate-fadeUp text-muted text-[1.05rem] leading-[1.85] max-w-[420px] mb-9"
            style={{ animationDelay: '0.25s' }}>
            Transform your body, elevate your mind.<br />
            Elite training programs designed for champions.
          </p>

          {/* CTA buttons */}
          <div className="animate-fadeUp flex flex-wrap gap-4 mb-12"
            style={{ animationDelay: '0.35s' }}>
            <button
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-accent text-[0.93rem] tracking-[2px] px-9 py-[14px] font-cond font-bold">
              SHOP NOW →
            </button>
            <Link to="/register"
              className="btn-outline text-[0.93rem] tracking-[2px] px-9 py-[14px] font-cond font-bold">
              JOIN NOW
            </Link>
          </div>

          {/* Stats bar */}
          <div className="animate-fadeUp flex items-center gap-8"
            style={{ animationDelay: '0.45s' }}>
            {STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                <div className="flex flex-col">
                  <span style={{ fontFamily: '"Bebas Neue",cursive', fontSize: '2rem', color: '#A8FF3E', lineHeight: 1, letterSpacing: 1 }}>
                    {s.num}
                  </span>
                  <span className="font-cond font-semibold text-[0.7rem] tracking-[2.5px] uppercase text-muted mt-1">
                    {s.label}
                  </span>
                </div>
                {i < STATS.length - 1 && (
                  <div className="w-px h-10 bg-white/[0.1]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: ATHLETE IMAGE ── */}
        <div className="animate-fadeRight relative flex justify-center items-end
          min-h-[360px] lg:min-h-[540px] order-1 lg:order-2"
          style={{ animationDelay: '0.2s' }}>
          {/* Glow blob under image */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: 400, height: 220,
              background: 'radial-gradient(ellipse,rgba(168,255,62,0.15) 0%,transparent 68%)',
              filter: 'blur(40px)',
              borderRadius: '50%',
            }} />

          {/* Ring decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[380px] h-[380px] rounded-full border border-accent/[0.06] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[480px] h-[480px] rounded-full border border-accent/[0.03] pointer-events-none" />

          {/* Athlete image */}
          <img
            src="/hero-athletes.png"
            alt="PowerPotential Elite Athletes"
            className="relative z-10 w-full object-contain select-none animate-float"
            style={{
              maxWidth: 580,
              filter: 'drop-shadow(0 24px 64px rgba(0,0,0,0.58))',
            }}
            draggable={false}
          />

          {/* Floating accent badge */}
          <div className="absolute top-8 right-4 lg:-right-4 z-20
            bg-card border border-accent/20 rounded-xl px-4 py-3
            shadow-[0_8px_24px_rgba(0,0,0,0.4)] flex items-center gap-3
            animate-badge">
            <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/25
              flex items-center justify-center text-accent text-sm">⚡</div>
            <div>
              <p className="font-display text-[1.1rem] text-accent leading-none">ELITE</p>
              <p className="font-cond text-[0.65rem] tracking-[1.5px] uppercase text-muted mt-0.5">Training</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5
        animate-fadeUp" style={{ animationDelay: '0.8s' }}>
        <span className="font-cond text-[0.6rem] tracking-[4px] uppercase text-muted2">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent animate-scrollPulse" />
      </div>
    </section>
  )
}
