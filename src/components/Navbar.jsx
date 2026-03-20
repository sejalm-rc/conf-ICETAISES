import { useState, useEffect } from 'react'
import Icon from './Icon'

export const NAV_LINKS = [
  { label: 'About',        href: '#about'        },
  { label: 'Tracks',       href: '#tracks'       },
  { label: 'Submission',   href: '#submission'   },
  { label: 'Registration', href: '#registration' },
  { label: 'Dates',        href: '#dates'        },
  { label: 'Committee',    href: '#committee'    },
  { label: 'Contact',      href: '#contact'      },
]

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('')

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const obs = NAV_LINKS.map(({ href }) => {
      const el = document.getElementById(href.slice(1))
      if (!el) return null
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(href) },
        { rootMargin: '-36% 0px -58% 0px' }
      )
      o.observe(el); return o
    })
    return () => obs.forEach(o => o?.disconnect())
  }, [])

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  const handleNav = (e, href) => { e.preventDefault(); setOpen(false); scrollTo(href) }

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-brand-950/8 border-b border-slate-100'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }) }}
            className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg,#1e3a8a,#2563eb,#14b8a6)' }}>
              <Icon name="cpu" className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className={`font-display font-bold text-sm leading-none ${scrolled ? 'text-brand-900' : 'text-white'}`}>
                ICETAISES
              </div>
              <div className={`text-[10px] font-sans mt-0.5 leading-none ${scrolled ? 'text-teal-600' : 'text-teal-300'}`}>
                2026 · August
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={e => handleNav(e, l.href)}
                className={`relative px-3.5 py-2 text-sm font-sans font-medium rounded-lg transition-all duration-200 ${
                  active === l.href
                    ? scrolled ? 'text-brand-700 bg-brand-50' : 'text-white bg-white/10'
                    : scrolled ? 'text-slate-600 hover:text-brand-700 hover:bg-brand-50' : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}>
                {l.label}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#registration" onClick={e => handleNav(e,'#registration')}
              className={`px-4 py-2 text-sm font-sans font-medium rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                scrolled ? 'border-brand-200 text-brand-700 hover:bg-brand-50' : 'border-white/30 text-white hover:bg-white/10'
              }`}>
              Register
            </a>
            <a href="#submission" onClick={e => handleNav(e,'#submission')}
              className="px-5 py-2.5 text-sm font-display font-semibold text-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)' }}>
              Submit Paper
            </a>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(o => !o)}
            className={`lg:hidden p-2.5 rounded-xl transition-all ${
              scrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu">
            <Icon name={open ? 'x' : 'menu'} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-white border-t border-slate-100 px-4 py-3 space-y-1 shadow-xl">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={e => handleNav(e, l.href)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-sans transition-all ${
                active === l.href
                  ? 'text-brand-700 bg-brand-50 font-semibold'
                  : 'text-slate-600 hover:text-brand-700 hover:bg-slate-50'
              }`}>
              {active === l.href && <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />}
              {l.label}
            </a>
          ))}
          <div className="pt-3 pb-1 border-t border-slate-100 flex flex-col gap-2">
            <a href="#registration" onClick={e => handleNav(e,'#registration')}
              className="py-3 text-center text-sm font-sans font-medium text-brand-700 border border-brand-200 rounded-xl">
              Register Now
            </a>
            <a href="#submission" onClick={e => handleNav(e,'#submission')}
              className="py-3 text-center text-sm font-display font-semibold text-white rounded-xl"
              style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)' }}>
              Submit Paper
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
