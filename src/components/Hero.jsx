import Icon from './Icon'

const scrollTo = href => {
  const el = document.querySelector(href)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Full-width background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=80&auto=format&fit=crop"
          alt="Conference audience"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Multi-layer overlay for depth and readability */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,58,138,0.85) 50%, rgba(15,23,42,0.90) 100%)'
        }} />
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59,130,246,0.25) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(45,212,191,0.15) 0%, transparent 40%)',
          }} />
      </div>

      {/* Floating badges */}
      <div className="absolute top-1/4 right-12 hidden xl:flex flex-col gap-3 animate-pulse-slow">
        {[
          { label: '50+ Countries', icon: 'globe' },
          { label: '200+ Papers',   icon: 'file'  },
          { label: '6 Tracks',      icon: 'cpu'   },
        ].map(b => (
          <div key={b.label} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-sans text-white backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <Icon name={b.icon} className="w-4 h-4 text-teal-400" />
            {b.label}
          </div>
        ))}
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center pt-24 pb-16">

        {/* Top badge */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full mb-8 backdrop-blur-sm"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)' }}>
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping absolute" style={{ animationDuration:'2s' }} />
          <span className="w-2 h-2 rounded-full bg-teal-400 relative" />
          <span className="font-sans text-teal-200 text-sm tracking-wide">SIARE International Series · August 2026</span>
        </div>

        {/* Main headline */}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
          style={{ letterSpacing: '-0.025em', textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
          International Conference on{' '}
          <span className="relative inline-block">
            <span style={{
              background: 'linear-gradient(90deg, #60a5fa, #2dd4bf)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Emerging Technologies,
            </span>
          </span>
          <br />
          <span className="text-white/90">AI &amp; Smart Engineering</span>
        </h1>

        <p className="font-sans text-slate-300 text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
          A premier international forum bridging artificial intelligence, smart engineering,
          and sustainable innovation for global societal impact.
        </p>
        <p className="font-display font-semibold text-teal-300 text-base mb-10 tracking-wide">
          August 20–22, 2026 · New Delhi, India
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button onClick={() => scrollTo('#submission')}
            className="group flex items-center gap-2.5 px-8 py-4 rounded-xl font-display font-semibold text-base text-white shadow-2xl hover:-translate-y-1 transition-all duration-200 w-full sm:w-auto"
            style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)', boxShadow: '0 8px 32px rgba(37,99,235,0.45)' }}>
            <Icon name="upload" className="w-4 h-4" />
            Submit Your Paper
            <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => scrollTo('#registration')}
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-display font-semibold text-base text-white border-2 hover:-translate-y-1 hover:bg-white/10 transition-all duration-200 w-full sm:w-auto"
            style={{ borderColor: 'rgba(255,255,255,0.35)' }}>
            Register Now
          </button>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {[
            { v: 'Aug 20–22', l: 'Conference Dates',  icon: 'cal'   },
            { v: '6 Tracks',  l: 'Research Domains',  icon: 'net'   },
            { v: '50+',       l: 'Countries',          icon: 'globe' },
            { v: '200+',      l: 'Expected Papers',    icon: 'file'  },
          ].map(s => (
            <div key={s.l} className="flex flex-col items-center py-5 px-3 rounded-2xl backdrop-blur-sm hover:-translate-y-0.5 transition-transform"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <Icon name={s.icon} className="w-4 h-4 text-teal-400 mb-2" />
              <div className="font-display text-2xl font-bold text-white">{s.v}</div>
              <div className="font-sans text-xs text-slate-400 mt-0.5 text-center">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400">
        <span className="font-sans text-xs tracking-widest uppercase">Discover More</span>
        <div className="w-5 h-9 rounded-full border border-slate-500/50 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2.5 rounded-full bg-teal-400 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
