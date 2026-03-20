import Icon from './Icon'
import SectionHeader from './SectionHeader'

const tiers = [
  { cat:'Listener', price:50,  note:'Attend without presenting',       featured:false, perks:['Full Conference Access','Digital Kit','Networking Sessions','Session Recordings'] },
  { cat:'Student',  price:100, note:'Undergraduate / PhD Candidate',   featured:false, perks:['All Listener Perks','Participation Certificate','Publication Eligibility','Career Forum'] },
  { cat:'Academic', price:150, note:'Faculty / Postdoctoral Researcher',featured:true,  perks:['All Student Perks','Paper Presentation Slot','Reviewer Credit Letter','Networking Dinner','Workshop Priority'] },
  { cat:'Industry', price:250, note:'Corporate / R&D Professional',    featured:false, perks:['All Academic Perks','Exhibition Opportunity','Sponsor Branding','VIP Lounge','B2B Matching'] },
]

const benefits = [
  { icon:'book',   title:'Conference Kit',  text:'Digital and print programme, branded materials, delegate handbook' },
  { icon:'award',  title:'Certificate',     text:'Digitally verifiable, institution-stamped participation certificate' },
  { icon:'file',   title:'Publication',     text:'Eligible papers in indexed proceedings and affiliated journals' },
  { icon:'users',  title:'Networking',      text:'Structured sessions, roundtables, and conference social events' },
]

export default function Registration() {
  return (
    <section id="registration" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Registration"
          title="Registration Information"
          subtitle="Choose the category that matches your profile and secure your place at ICETAISES 2026"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {tiers.map(r => (
            <div key={r.cat}
              className={`rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                r.featured
                  ? 'ring-2 ring-brand-500 ring-offset-2 shadow-2xl'
                  : 'border border-slate-200 bg-white hover:shadow-card-hover hover:border-brand-200'
              }`}
              style={r.featured ? { background:'linear-gradient(160deg,#0f172a,#1e3a8a,#1d4ed8)' } : {}}>

              {r.featured && (
                <div className="py-2 text-center text-xs font-sans font-bold tracking-widest uppercase text-teal-300"
                  style={{ background:'rgba(0,0,0,0.3)' }}>
                  ★ Most Popular
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                <h3 className={`font-display text-xl font-bold mb-1 ${r.featured ? 'text-white' : 'text-brand-950'}`}>{r.cat}</h3>
                <p className={`font-sans text-xs mb-6 ${r.featured ? 'text-slate-400' : 'text-slate-400'}`}>{r.note}</p>

                <div className={`font-display text-5xl font-black mb-1 ${r.featured ? 'text-teal-300' : 'text-brand-700'}`}>
                  ${r.price}
                </div>
                <div className={`font-sans text-xs mb-7 ${r.featured ? 'text-slate-400' : 'text-slate-400'}`}>USD · Early Bird</div>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {r.perks.map(p => (
                    <li key={p} className={`flex items-center gap-2.5 text-xs font-sans ${r.featured ? 'text-slate-300' : 'text-slate-500'}`}>
                      <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: r.featured ? 'rgba(45,212,191,0.2)' : 'rgba(37,99,235,0.1)' }}>
                        <Icon name="check" className="w-2.5 h-2.5" style={{ color: r.featured ? '#2dd4bf' : '#2563eb' }} />
                      </div>
                      {p}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl text-sm font-display font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                  r.featured
                    ? 'bg-teal-400 text-brand-950 hover:bg-teal-300 shadow-lg'
                    : 'text-white hover:opacity-90 shadow-md'
                }`}
                style={!r.featured ? { background:'linear-gradient(135deg,#2563eb,#0d9488)' } : {}}>
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits strip */}
        <div className="rounded-3xl border border-slate-100 p-8 shadow-card bg-[#F8FAFC]">
          <h3 className="font-display text-xl font-bold text-brand-950 mb-7 text-center">Included With Every Registration</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map(b => (
              <div key={b.title}
                className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-slate-100 hover:border-brand-200 hover:bg-brand-50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background:'linear-gradient(135deg,rgba(37,99,235,0.1),rgba(13,148,136,0.08))' }}>
                  <Icon name={b.icon} className="w-7 h-7 text-brand-600" />
                </div>
                <h4 className="font-display font-semibold text-brand-950 mb-1 text-sm">{b.title}</h4>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
