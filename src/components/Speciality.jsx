import useScrollReveal from '../hooks/useScrollReveal'

const ITEMS = [
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
        <rect x="4" y="17" width="36" height="10" rx="5" stroke="#A8FF3E" strokeWidth="2"/>
        <circle cx="11" cy="22" r="6" stroke="#A8FF3E" strokeWidth="2"/>
        <circle cx="33" cy="22" r="6" stroke="#A8FF3E" strokeWidth="2"/>
      </svg>
    ),
    title: 'Strength Training',
    desc: 'Build raw power with advanced periodization programs designed by elite coaches for maximum gains.',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
        <path d="M22 6C13.163 6 6 13.163 6 22s7.163 16 16 16 16-7.163 16-16" stroke="#A8FF3E" strokeWidth="2"/>
        <path d="M14 28l16-14" stroke="#A8FF3E" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="34" cy="12" r="3" stroke="#A8FF3E" strokeWidth="2"/>
      </svg>
    ),
    title: 'Yoga & Flexibility',
    desc: 'Enhance mobility and recovery with precision yoga flows curated specifically for high-performance athletes.',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
        <path d="M22 6L30 30H14L22 6Z" stroke="#A8FF3E" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 24h12" stroke="#A8FF3E" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 38h24" stroke="#A8FF3E" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Powerlifting',
    desc: 'Master the big three lifts with smart programming tailored to break your personal records every session.',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
        <path d="M6 34l9-14 7 9 6-8 10 13" stroke="#A8FF3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="37" cy="12" r="4" stroke="#A8FF3E" strokeWidth="2"/>
      </svg>
    ),
    title: 'Cardio Blast',
    desc: 'Torch calories and build endurance with HIIT circuits engineered for maximum output and rapid fat loss.',
  },
  {
    icon: (
      <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
        <path d="M22 7v30M7 22h30" stroke="#A8FF3E" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="22" cy="22" r="11" stroke="#A8FF3E" strokeWidth="2"/>
      </svg>
    ),
    title: 'Nutrition Plans',
    desc: 'Fuel elite performance with science-backed meal plans personalized to your body type and goals.',
  },
]

function Card({ icon, title, desc, delay }) {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group
        bg-card border border-white/[0.07] rounded-xl p-6 text-center
        hover:border-accent/[0.38] hover:-translate-y-2
        hover:shadow-[0_22px_44px_rgba(0,0,0,0.42)]
        hover:bg-accent/[0.03] cursor-default`}
      style={{ transitionDelay: `${delay}ms`, transition: 'opacity 0.7s ease, transform 0.7s ease, border-color 0.3s, box-shadow 0.3s, background 0.3s' }}>
      {/* Icon */}
      <div className="w-[52px] h-[52px] mx-auto mb-5 rounded-full
        bg-accent/[0.08] border border-accent/[0.18] p-3
        flex items-center justify-center
        group-hover:bg-accent/[0.15] group-hover:scale-110
        transition-all duration-300">
        {icon}
      </div>
      <h3 className="font-cond font-bold text-[0.93rem] tracking-[1px] uppercase mb-2.5">
        {title}
      </h3>
      <p className="text-[0.82rem] text-muted leading-[1.78]">{desc}</p>
    </div>
  )
}

export default function Speciality() {
  const { ref: hRef, visible: hVis } = useScrollReveal()
  return (
    <section id="speciality" className="bg-bg2 py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={hRef} className={`reveal ${hVis ? 'is-visible' : ''} text-center mb-14`}>
          <div className="section-tag">WHAT WE OFFER</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4.5vw,3rem)' }}>
            Our <span className="text-accent">Speciality</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {ITEMS.map((item, i) => (
            <Card key={i} {...item} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
