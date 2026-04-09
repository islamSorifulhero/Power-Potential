import useScrollReveal from '../hooks/useScrollReveal'

const REVIEWS = [
  {
    initials: 'MH',
    name: 'Mike Harland',
    role: 'Powerlifter',
    stars: 5,
    text: 'This program completely transformed my physique in just 12 weeks. The coaches are incredibly knowledgeable and the nutrition plans actually deliver real results.',
  },
  {
    initials: 'AW',
    name: 'Anna Wright',
    role: 'Fitness Athlete',
    stars: 5,
    text: 'Lost 15kg and gained serious muscle definition in 8 weeks. The HIIT programs are intense but so incredibly effective. A truly life-changing experience.',
  },
  {
    initials: 'JT',
    name: 'James Torres',
    role: 'Former Athlete',
    stars: 5,
    text: 'As a former collegiate athlete, I needed something to push me again. PowerPotential delivered way beyond my expectations. I am back at my peak performance.',
  },
  {
    initials: 'RS',
    name: 'Ryan Saunders',
    role: 'Competitive Lifter',
    stars: 5,
    text: 'The powerlifting program got me to my first 400lb squat. Coaches track your progress weekly and adjust programming perfectly based on real data.',
  },
  {
    initials: 'PK',
    name: 'Priya Kumar',
    role: 'Yoga Practitioner',
    stars: 5,
    text: 'Yoga plus strength training combo changed my entire life. I am more flexible, stronger, mentally sharper. The supplement plans complement everything perfectly.',
  },
  {
    initials: 'DM',
    name: 'David Morin',
    role: 'CrossFit Athlete',
    stars: 5,
    text: 'Best investment I have ever made in my health and fitness. The community here motivates you to push through your toughest days. Absolutely pure gold.',
  },
]

function ReviewCard({ initials, name, role, stars, text, delay }) {
  const { ref, visible } = useScrollReveal(delay)
  return (
    <div ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group
        bg-card border border-white/[0.07] rounded-xl p-6
        hover:border-accent/[0.28] hover:-translate-y-1.5
        hover:shadow-[0_18px_44px_rgba(0,0,0,0.42)] cursor-default`}
      style={{
        transitionDelay: `${delay}ms`,
        transition: 'opacity 0.65s ease, transform 0.65s ease, border-color 0.3s, box-shadow 0.3s',
      }}>

      {/* Top badge */}
      <span className="inline-block font-cond font-bold text-[0.65rem] tracking-[1px]
        uppercase text-accent bg-accent/[0.08] border border-accent/[0.2]
        px-3 py-[3px] rounded-full mb-4">
        The Best Training Program
      </span>

      {/* Review text */}
      <p className="text-[0.87rem] text-muted leading-[1.85] mb-5 italic">
        "{text}"
      </p>

      {/* Reviewer info */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
        <div className="w-[42px] h-[42px] rounded-full flex-shrink-0
          flex items-center justify-center
          font-cond font-bold text-[0.82rem] text-accent
          bg-gradient-to-br from-accent/20 to-accent/[0.04]
          border border-accent/[0.28]">
          {initials}
        </div>
        <div>
          <p className="font-cond font-bold text-[0.9rem] tracking-[0.3px]">{name}</p>
          <p className="text-muted text-[0.72rem] mb-0.5">{role}</p>
          <div className="flex gap-[2px]">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`text-[0.72rem] ${i < stars ? 'text-accent' : 'text-muted2'}`}>★</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Clients() {
  const { ref: hRef, visible: hVis } = useScrollReveal()
  return (
    <section id="clients" className="bg-bg py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={hRef} className={`reveal ${hVis ? 'is-visible' : ''} text-center mb-14`}>
          <div className="section-tag">TESTIMONIALS</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4.5vw,3rem)' }}>
            What Our <span className="text-accent">Clients Are Saying</span>
          </h2>
          <p className="text-muted text-[0.9rem]">
            Find Groups · Real People · Stay True · Find Your Athletes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.name} {...r} delay={(i % 3) * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
