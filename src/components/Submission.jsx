import Icon from './Icon'
import SectionHeader from './SectionHeader'

function Guidelines() {
  const reqs = [
    'Original, unpublished research not currently under review elsewhere',
    'Length: 8–10 pages including figures, tables, and references',
    'Citation: IEEE (preferred) or APA — applied consistently throughout',
    'Structured abstract: 200–300 words (background, methods, results, conclusion)',
    '5–8 descriptive keywords immediately below the abstract',
    'Language: English with rigorous academic terminology',
  ]
  const fmt = [
    { l:'Font',         v:'Times New Roman' },
    { l:'Body Size',    v:'12pt'            },
    { l:'Headings',     v:'14pt Bold'       },
    { l:'Line Spacing', v:'1.5 lines'       },
    { l:'Margins',      v:'1 inch all sides'},
    { l:'File Format',  v:'PDF or DOCX'     },
  ]

  return (
    <div className="space-y-6">
      {/* Manuscript */}
      <div className="bg-white rounded-2xl border border-slate-100 p-7 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-950 mb-5 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(37,99,235,0.1)' }}>
            <Icon name="file" className="w-4 h-4 text-brand-600" />
          </div>
          Manuscript Requirements
        </h3>
        <div className="space-y-3">
          {reqs.map(r => (
            <div key={r} className="flex items-start gap-3 text-sm font-sans text-slate-600">
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background:'rgba(13,148,136,0.1)' }}>
                <Icon name="check" className="w-3 h-3 text-teal-600" />
              </div>
              {r}
            </div>
          ))}
        </div>
      </div>

      {/* Formatting */}
      <div className="bg-white rounded-2xl border border-slate-100 p-7 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-950 mb-5 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(37,99,235,0.1)' }}>
            <Icon name="book" className="w-4 h-4 text-brand-600" />
          </div>
          Formatting Requirements
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {fmt.map(f => (
            <div key={f.l} className="bg-[#F8FAFC] border border-slate-100 rounded-xl p-3.5">
              <div className="font-sans text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{f.l}</div>
              <div className="font-display text-sm font-semibold text-brand-900">{f.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Plagiarism */}
      <div className="bg-white rounded-2xl border border-red-100 p-7 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-950 mb-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50">
            <Icon name="shield" className="w-4 h-4 text-red-500" />
          </div>
          Plagiarism Policy
        </h3>
        <div className="flex items-center gap-5 p-5 rounded-2xl bg-red-50 border border-red-100 mb-4">
          <div className="font-display text-5xl font-black text-red-500 leading-none">15%</div>
          <p className="font-sans text-sm text-red-700 leading-snug">
            Maximum allowable similarity index. Submissions above this threshold are rejected immediately without review.
          </p>
        </div>
        {[
          'iThenticate or equivalent screening is applied to every manuscript before peer review',
          'Self-plagiarism and redundant publication are treated with equal severity',
          'Authors confirmed in breach may be permanently excluded from SIARE events',
        ].map(p => (
          <div key={p} className="flex items-start gap-2.5 text-sm font-sans text-slate-600 mb-2.5">
            <Icon name="chevR" className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            {p}
          </div>
        ))}
      </div>
    </div>
  )
}

function Process() {
  const steps = [
    { n:1, title:'Create Portal Account',      desc:'Register a verified author account on the ICETAISES submission portal with full institutional profile.',         color:'#2563eb', light:'#eff6ff' },
    { n:2, title:'Prepare & Anonymise',         desc:'Format your manuscript to specifications. Remove all identifying author/affiliation data for double-blind review.',  color:'#7c3aed', light:'#f5f3ff' },
    { n:3, title:'Upload Manuscript',           desc:'Submit PDF or DOCX through the portal. Complete abstract, keywords, and primary track selection.',                    color:'#0d9488', light:'#f0fdfa' },
    { n:4, title:'Double-Blind Peer Review',    desc:'Every paper is reviewed by at least two Technical Programme Committee domain experts using rigorous criteria.',        color:'#0369a1', light:'#f0f9ff' },
    { n:5, title:'Acceptance Notification',     desc:'Receive editorial decision with full reviewer feedback by June 1, 2026. Revision guidance provided.',                 color:'#b45309', light:'#fffbeb' },
    { n:6, title:'Camera-Ready Submission',     desc:'Incorporate reviewer comments, submit the final version and signed copyright transfer form.',                         color:'#be185d', light:'#fff1f2' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-card h-full">
      <h3 className="font-display text-lg font-bold text-brand-950 mb-8 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:'rgba(37,99,235,0.1)' }}>
          <Icon name="upload" className="w-4 h-4 text-brand-600" />
        </div>
        Submission Process
      </h3>
      <div>
        {steps.map((s, i) => (
          <div key={s.n} className="flex gap-4 group">
            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0 shadow-md group-hover:scale-110 transition-transform"
                style={{ background: `linear-gradient(135deg,${s.color},${s.color}cc)` }}>
                {s.n}
              </div>
              {i < steps.length - 1 && (
                <div className="w-0.5 flex-1 my-1.5 rounded-full" style={{ background:`linear-gradient(to bottom,${s.color}40,${steps[i+1].color}40)`, minHeight:'1.5rem' }} />
              )}
            </div>
            <div className={`${i < steps.length-1 ? 'pb-7' : ''} min-w-0`}>
              <h4 className="font-display font-semibold text-brand-950 mb-1">{s.title}</h4>
              <p className="font-sans text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Publication() {
  const pubs = [
    { icon:'star',  title:'Scopus-Indexed Journals',   badge:'Select Papers',  color:'#2563eb', light:'#eff6ff', desc:'Outstanding submissions nominated for partner Scopus-indexed journals through an expedited extended peer review pathway.' },
    { icon:'book',  title:'Conference Proceedings',    badge:'All Accepted',   color:'#0d9488', light:'#f0fdfa', desc:'All accepted, presented papers published in the official ICETAISES 2026 Proceedings volume with registered ISBN.' },
    { icon:'file',  title:'Extended Journal Versions', badge:'Optional',       color:'#7c3aed', light:'#f5f3ff', desc:'Submit extended versions (30%+ new content) to affiliated journals through a dedicated fast-track editorial pathway.' },
  ]

  return (
    <div className="mt-16">
      <SectionHeader
        tag="Publication"
        title="Publication Opportunities"
        subtitle="Three high-impact pathways to maximise the reach of your research contribution"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {pubs.map(p => (
          <div key={p.title}
            className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="h-1.5 w-full" style={{ background:`linear-gradient(90deg,${p.color},${p.color}88)` }} />
            <div className="p-7 flex flex-col flex-1">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                style={{ background: p.light }}>
                <Icon name={p.icon} className="w-6 h-6" style={{ color:p.color }} />
              </div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-sans font-semibold mb-3 w-fit"
                style={{ background:p.light, color:p.color }}>
                {p.badge}
              </span>
              <h3 className="font-display font-bold text-brand-950 mb-2">{p.title}</h3>
              <p className="font-sans text-slate-500 text-sm leading-relaxed flex-1">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Submission() {
  return (
    <section id="submission" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Paper Submission"
          title="Submission Guidelines"
          subtitle="Everything you need to prepare and submit a high-quality manuscript to ICETAISES 2026"
        />
        <div className="grid lg:grid-cols-2 gap-10">
          <Guidelines />
          <Process />
        </div>
        <Publication />
      </div>
    </section>
  )
}
