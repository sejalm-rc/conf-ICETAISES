import Icon from './Icon'
import SectionHeader from './SectionHeader'

const dates = [
  { label:'Abstract Submission Opens',      date:'March 1, 2026',      icon:'file',   color:'#6366f1', note:'Early submissions encouraged'         },
  { label:'Full Paper Deadline',            date:'May 15, 2026',       icon:'upload', color:'#2563eb', note:'Hard deadline — no extensions'          },
  { label:'Notification of Acceptance',     date:'June 1, 2026',       icon:'mail',   color:'#0d9488', note:'With full reviewer feedback'            },
  { label:'Registration Deadline',          date:'June 15, 2026',      icon:'cal',    color:'#7c3aed', note:'Early bird rates apply until June 1'    },
  { label:'Camera-Ready Submission',        date:'July 10, 2026',      icon:'book',   color:'#be185d', note:'Final version + copyright form'         },
  { label:'Conference Dates',               date:'August 20–22, 2026', icon:'star',   color:'#059669', note:'Main event — three full days'           },
]

export default function Dates() {
  return (
    <section id="dates" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          tag="Important Dates"
          title="Key Deadlines & Milestones"
          subtitle="Mark your calendar and plan your ICETAISES 2026 journey well in advance"
        />

        {/* Desktop alternating timeline */}
        <div className="hidden md:block relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-px"
            style={{ background:'linear-gradient(to bottom,transparent,#e2e8f0 10%,#e2e8f0 90%,transparent)' }} />

          <div className="space-y-10">
            {dates.map((d, i) => (
              <div key={d.label} className={`flex items-center gap-10 ${i%2===0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Card */}
                <div className="flex-1">
                  <div className={`bg-white border border-slate-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all max-w-sm ${i%2===0 ? 'ml-auto' : 'mr-auto'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-sans text-xs text-slate-400 font-medium uppercase tracking-wider">{d.label}</span>
                    </div>
                    <div className="font-display text-2xl font-bold mb-1" style={{ color:d.color }}>{d.date}</div>
                    <div className="font-sans text-xs text-slate-400 italic">{d.note}</div>
                  </div>
                </div>

                {/* Centre node */}
                <div className="w-14 h-14 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center flex-shrink-0 z-10"
                  style={{ background:`linear-gradient(135deg,${d.color},${d.color}cc)` }}>
                  <Icon name={d.icon} className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile list */}
        <div className="md:hidden space-y-4">
          {dates.map(d => (
            <div key={d.label} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-start gap-4 shadow-card hover:-translate-y-0.5 transition-transform">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background:`linear-gradient(135deg,${d.color},${d.color}cc)` }}>
                <Icon name={d.icon} className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-sans text-xs text-slate-400 uppercase tracking-wider font-medium">{d.label}</div>
                <div className="font-display text-xl font-bold mt-0.5" style={{ color:d.color }}>{d.date}</div>
                <div className="font-sans text-xs text-slate-400 mt-0.5 italic">{d.note}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner with image background */}
        <div className="mt-14 relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=75&auto=format&fit=crop"
            alt="Conference hall"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0" style={{ background:'linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,58,138,0.85))' }} />
          <div className="relative px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1">Submission closes May 15, 2026</h3>
              <p className="font-sans text-slate-300 text-sm">All papers undergo rigorous double-blind peer review. Early submission is strongly encouraged.</p>
            </div>
            <a href="#submission"
              onClick={e => {
                e.preventDefault()
                const el = document.getElementById('submission')
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior:'smooth' })
              }}
              className="flex-shrink-0 flex items-center gap-2 px-8 py-3.5 rounded-xl font-display font-semibold text-sm text-white shadow-xl hover:-translate-y-0.5 transition-all"
              style={{ background:'linear-gradient(135deg,#2563eb,#0d9488)' }}>
              <Icon name="upload" className="w-4 h-4" />
              Submit Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
