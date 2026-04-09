import { Link } from 'react-router-dom'

export default function AuthLayout({ children, titleLines, desc, features }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-bg">

      {/* ══ LEFT PANEL ══ */}
      <div
        className="hidden lg:flex flex-col justify-center px-14 py-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(155deg,#0b1800 0%,#0d0d0d 55%,#111 100%)' }}>

        {/* Grid BG */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(168,255,62,0.025) 1px,transparent 1px),' +
              'linear-gradient(90deg,rgba(168,255,62,0.025) 1px,transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

        {/* Accent glow */}
        <div className="absolute top-0 left-0 w-[420px] h-[420px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 15% 25%,rgba(168,255,62,0.06) 0%,transparent 65%)' }} />

        {/* Deco ring */}
        <div className="absolute right-[-110px] bottom-[-110px] w-[340px] h-[340px]
          rounded-full border border-accent/[0.09] pointer-events-none">
          <div className="absolute inset-[48px] rounded-full border border-accent/[0.05]" />
        </div>

        <div className="relative z-10">
          {/* Logo */}
          <Link to="/"
            className="inline-flex items-center gap-[3px] mb-12 font-display text-[1.5rem] tracking-[2px]">
            <span className="text-white">POWER</span>
            <span className="text-accent text-[0.7rem] leading-none">●</span>
            <span className="text-accent">POTENTIAL</span>
          </Link>

          {/* Big stacked title */}
          <h1 className="font-display leading-[0.87] tracking-[2px] mb-8"
            style={{ fontSize: 'clamp(3.2rem,5.5vw,5.5rem)' }}>
            {titleLines.map((line, i) => (
              <span key={i} className="block"
                style={
                  line.outline
                    ? { color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.45)' }
                    : line.accent
                    ? { color: '#A8FF3E' }
                    : { color: '#fff' }
                }>
                {line.text}
              </span>
            ))}
          </h1>

          <p className="text-muted text-[0.93rem] leading-[1.85] max-w-[360px] mb-10">
            {desc}
          </p>

          {/* Feature list */}
          <ul className="flex flex-col gap-3.5">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-[0.87rem] text-muted">
                <span className="w-[26px] h-[26px] flex-shrink-0 rounded-full
                  bg-accent/[0.08] border border-accent/[0.2]
                  flex items-center justify-center text-accent text-[0.72rem] font-bold">
                  {f.icon ?? '✓'}
                </span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ══ RIGHT PANEL ══ */}
      <div className="flex flex-col justify-center items-center
        px-6 sm:px-12 py-16 bg-[#111] min-h-screen relative">

        {/* Back link */}
        <Link to="/"
          className="absolute top-6 left-6 flex items-center gap-2
            font-cond font-semibold text-[0.8rem] tracking-[1px] uppercase
            text-muted hover:text-accent transition-colors duration-200">
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Home
        </Link>

        <div className="w-full max-w-[440px]">
          {children}
        </div>
      </div>
    </div>
  )
}
