import Icon from './Icon'
import { NAV_LINKS } from './Navbar'

const scrollTo = href => {
  const el = document.querySelector(href)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}

const resources = [
  { label: 'Call for Papers',       href: '#submission'   },
  { label: 'Manuscript Guidelines', href: '#submission'   },
  { label: 'Registration Fees',     href: '#registration' },
  { label: 'Publication Info',      href: '#submission'   },
  { label: 'Important Dates',       href: '#dates'        },
  { label: 'Contact Secretariat',   href: '#contact'      },
]

export default function Footer() {
  return (
    <footer className="text-slate-400" style={{ background: 'linear-gradient(160deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%)' }}>
      {/* Top gradient border */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg,transparent 0%,#2563eb 30%,#14b8a6 60%,transparent 100%)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#1e3a8a,#2563eb,#14b8a6)' }}>
                <Icon name="cpu" className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm tracking-wide">ICETAISES 2026</div>
                <div className="font-sans text-teal-500 text-xs mt-0.5">SIARE Conference Series</div>
              </div>
            </div>

            <p className="font-sans text-sm leading-relaxed text-slate-500 mb-6">
              International Conference on Emerging Technologies, Artificial Intelligence, and Smart Engineering Systems. Shaping the future through interdisciplinary research.
            </p>

            {/* Quick info */}
            <div className="space-y-2.5 mb-7">
              <div className="flex items-center gap-2.5 text-sm">
                <Icon name="cal" className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span className="font-sans text-slate-400">August 20–22, 2026</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Icon name="pin" className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span className="font-sans text-slate-400">New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Icon name="globe" className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span className="font-sans text-slate-400">50+ Countries</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {['twitter', 'linkedin', 'mail'].map(s => (
                <button key={s} aria-label={s}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 border border-white/8 hover:text-white hover:border-brand-500/50 hover:bg-brand-500/10 transition-all duration-200"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  <Icon name={s} className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(l => (
                <li key={l.href}>
                  <a href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}
                    className="font-sans text-sm flex items-center gap-2 text-slate-500 hover:text-teal-400 transition-colors duration-200 group">
                    <Icon name="chevR" className="w-3 h-3 text-slate-700 group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Resources */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map(l => (
                <li key={l.label}>
                  <a href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}
                    className="font-sans text-sm flex items-center gap-2 text-slate-500 hover:text-teal-400 transition-colors duration-200 group">
                    <Icon name="chevR" className="w-3 h-3 text-slate-700 group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              Contact
            </h4>
            <ul className="space-y-4 text-sm mb-8">
              <li className="flex items-start gap-3">
                <Icon name="mail" className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                <div className="font-sans">
                  <div className="text-slate-400">submissions@icetaises2026.org</div>
                  <div className="text-slate-400">info@icetaises2026.org</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="phone" className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                <div className="font-sans text-slate-400">
                  <div>+1 (800) 555-0183</div>
                  <div>+91 98765 67890</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="pin" className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                <div className="font-sans text-slate-400">
                  International Technology Convention Centre, New Delhi – 110 001, India
                </div>
              </li>
            </ul>

            {/* Newsletter */}
            <h4 className="font-display font-semibold text-white text-xs uppercase tracking-widest mb-3">
              Get Updates
            </h4>
            <div className="flex gap-2">
              <input type="email" placeholder="your@email.com"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl font-sans text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-teal-500/40 transition-colors"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }} />
              <button
                className="px-4 py-2.5 rounded-xl font-display font-semibold text-xs text-white flex-shrink-0 hover:opacity-90 transition-all hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)' }}>
                Go
              </button>
            </div>
          </div>
        </div>

        {/* Divider + bottom bar */}
        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="font-sans text-xs text-slate-600 text-center sm:text-left">
            © 2026 ICETAISES. Part of the{' '}
            <span className="text-teal-500 font-semibold">SIARE Global Conference Series</span>.
            All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-sans text-xs text-slate-700">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <span className="text-slate-800">·</span>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Use</a>
            <span className="text-slate-800">·</span>
            <a href="#" className="hover:text-slate-400 transition-colors">Ethics Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
