import Icon from './Icon'
import SectionHeader from './SectionHeader'

/* ── SIARE ───────────────────────────────────────────────────────── */
function AboutSiare() {
  const pillars = [
    { icon:'globe',   label:'50+ Nations',         sub:'Worldwide participation'   },
    { icon:'cpu',     label:'AI & Engineering',    sub:'Core technology focus'     },
    { icon:'leaf',    label:'Sustainability',       sub:'Green-tech research'       },
    { icon:'award',   label:'Indexed Publications',sub:'High-impact proceedings'   },
  ]
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="SIARE Series"
          title="A Global Research Initiative"
          subtitle="The SIARE Conference Series connects the world's brightest minds across disciplines and borders"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&auto=format&fit=crop"
                alt="International conference"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0"
                style={{ background:'linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 60%)' }} />
              {/* Floating card on image */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 p-4 rounded-2xl backdrop-blur-md"
                style={{ background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.2)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:'linear-gradient(135deg,#2563eb,#0d9488)' }}>
                  <Icon name="sparkles" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-white text-sm">June–March Series</div>
                  <div className="font-sans text-white/70 text-xs">Monthly thematic conferences</div>
                </div>
              </div>
            </div>
            {/* Decorative blob */}
            <div className="absolute -top-6 -left-6 w-28 h-28 rounded-2xl -z-10"
              style={{ background:'linear-gradient(135deg,#eff6ff,#dbeafe)' }} />
            <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-xl -z-10"
              style={{ background:'linear-gradient(135deg,#f0fdfa,#ccfbf1)' }} />
          </div>

          {/* Text side */}
          <div>
            <p className="font-sans text-slate-600 leading-relaxed mb-5 text-base">
              The <strong className="text-brand-800">SIARE (Scientific and Interdisciplinary Academic Research Exchange)</strong> Conference Series is a globally acclaimed initiative spanning June through March. Each monthly event is thematically focused, creating a continuous academic ecosystem that generates lasting collaborations, breakthrough publications, and measurable societal impact.
            </p>
            <p className="font-sans text-slate-600 leading-relaxed mb-8 text-base">
              SIARE events are distinguished by world-class peer-review standards, keynote programmes featuring Nobel laureates and industry luminaries, and a vibrant early-career researcher programme that has launched hundreds of internationally recognised research careers.
            </p>

            {/* Pillar grid */}
            <div className="grid grid-cols-2 gap-4">
              {pillars.map(p => (
                <div key={p.label} className="group flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 hover:bg-brand-50 transition-all duration-200 cursor-default">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background:'linear-gradient(135deg,rgba(37,99,235,0.12),rgba(13,148,136,0.1))' }}>
                    <Icon name={p.icon} className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-slate-800 text-sm">{p.label}</div>
                    <div className="font-sans text-slate-500 text-xs">{p.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── About Conference ─────────────────────────────────────────────── */
function AboutConference() {
  const audience = [
    'AI & Machine Learning Researchers',
    'Smart Systems Engineers',
    'Green Technology Scientists',
    'PhD Candidates & Postdoctoral Fellows',
    'Industry R&D Leaders & CTOs',
    'Technology Policy Analysts',
  ]

  const objectives = [
    { icon:'net',      title:'Interdisciplinary Collaboration',  text:'Bridge AI, engineering, and social science for holistic research outcomes.'      },
    { icon:'leaf',     title:'Sustainable Innovation',           text:'Champion research that embeds environmental and societal responsibility.'          },
    { icon:'globe',    title:'Global Challenge Response',        text:'Address the UN SDGs through smart engineering and technology-driven solutions.'   },
    { icon:'building', title:'Academia–Industry Partnerships',   text:'Accelerate technology transfer and commercialisation of scholarly discoveries.'   },
    { icon:'book',     title:'Research Visibility',              text:'Provide indexed publication pathways to maximise research impact and reach.'       },
    { icon:'pie',      title:'Evidence-Based Policy',            text:'Translate engineering insights into actionable recommendations for governments.'   },
  ]

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Conference overview */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="section-tag mb-5">About the Conference</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-950 leading-tight mb-6">
              ICETAISES 2026<br />
              <span className="text-gradient">Engineering Tomorrow</span>
            </h2>
            <p className="font-sans text-slate-600 leading-relaxed mb-5">
              ICETAISES 2026 is a world-class academic conference that convenes the global research community at the intersection of emerging technologies, artificial intelligence, and smart engineering systems. Scheduled for <strong className="text-brand-700">August 20–22, 2026</strong>, the three-day programme features keynote addresses, competitive paper sessions, workshops, and a dedicated doctoral colloquium.
            </p>
            <p className="font-sans text-slate-600 leading-relaxed mb-8">
              A core principle of ICETAISES is that technological progress must be measured not only by engineering excellence but also by its contribution to equity, sustainability, and human wellbeing — ensuring research creates lasting positive change.
            </p>

            {/* Audience */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-card">
              <h4 className="font-display font-semibold text-brand-900 mb-4 flex items-center gap-2">
                <Icon name="users" className="w-4 h-4 text-teal-500" />
                Who Should Attend
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {audience.map(a => (
                  <div key={a} className="flex items-center gap-2.5 text-sm font-sans text-slate-600">
                    <div className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background:'rgba(37,99,235,0.1)' }}>
                      <Icon name="check" className="w-2.5 h-2.5 text-brand-600" />
                    </div>
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lab image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80&auto=format&fit=crop"
                alt="Research lab"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            {/* Floating motto card */}
            <div className="absolute -bottom-6 -left-6 p-5 rounded-2xl shadow-xl max-w-xs"
              style={{ background:'linear-gradient(135deg,#1e3a8a,#1d4ed8)' }}>
              <Icon name="sparkles" className="w-5 h-5 text-teal-300 mb-2" />
              <p className="font-display font-semibold text-white text-sm">
                "Engineering Intelligence, Enabling Futures"
              </p>
            </div>
          </div>
        </div>

        {/* Objectives */}
        <div>
          <SectionHeader
            tag="Objectives"
            title="What We Aim to Achieve"
            subtitle="Six strategic commitments driving the ICETAISES 2026 agenda"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((o, i) => (
              <div key={o.title}
                className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-default">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ background:'linear-gradient(135deg,rgba(37,99,235,0.1),rgba(13,148,136,0.08))' }}>
                    <Icon name={o.icon} className="w-6 h-6 text-brand-600" />
                  </div>
                  <span className="font-display text-5xl font-black text-slate-100 leading-none">
                    {String(i+1).padStart(2,'0')}
                  </span>
                </div>
                <h3 className="font-display font-bold text-brand-950 mb-2 text-base">{o.title}</h3>
                <p className="font-sans text-slate-500 text-sm leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (<><AboutSiare /><AboutConference /></>)
}
