import Icon from './Icon'
import SectionHeader from './SectionHeader'

const tracks = [
  {
    icon: 'net',
    title: 'Interdisciplinary Research Methodologies',
    desc: 'Convergence science, mixed-methods frameworks, and cross-domain data integration.',
    topics: ['Systems Thinking', 'Mixed Methods', 'Meta-Analysis'],
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=75&auto=format&fit=crop',
    color: '#2563eb',
    light: '#eff6ff',
  },
  {
    icon: 'leaf',
    title: 'Sustainable Engineering & Green Technologies',
    desc: 'Renewable energy systems, circular economy engineering, and lifecycle assessment.',
    topics: ['Renewable Energy', 'Net-Zero Design', 'Green Materials'],
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=75&auto=format&fit=crop',
    color: '#0d9488',
    light: '#f0fdfa',
  },
  {
    icon: 'cpu',
    title: 'Artificial Intelligence & Machine Learning',
    desc: 'Deep learning architectures, explainable AI, and reinforcement learning for control.',
    topics: ['Deep Learning', 'Explainable AI', 'Federated ML'],
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=75&auto=format&fit=crop',
    color: '#7c3aed',
    light: '#f5f3ff',
  },
  {
    icon: 'building',
    title: 'Smart Cities & Intelligent Infrastructure',
    desc: 'IoT sensor networks, digital twin modelling, and resilient critical infrastructure.',
    topics: ['Digital Twins', 'Smart Grids', 'Urban Resilience'],
    img: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=600&q=75&auto=format&fit=crop',
    color: '#0369a1',
    light: '#f0f9ff',
  },
  {
    icon: 'pie',
    title: 'Social Impact & Policy Innovation',
    desc: 'Technology governance, ethical AI frameworks, and inclusive innovation policy.',
    topics: ['AI Ethics', 'Digital Equity', 'Tech Governance'],
    img: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=600&q=75&auto=format&fit=crop',
    color: '#b45309',
    light: '#fffbeb',
  },
  {
    icon: 'zap',
    title: 'Digital Transformation & Society',
    desc: 'Platform economics, automation, data sovereignty, and human-computer interaction.',
    topics: ['Automation', 'Data Sovereignty', 'HCI at Scale'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75&auto=format&fit=crop',
    color: '#be185d',
    light: '#fff1f2',
  },
]

export default function Tracks() {
  return (
    <section id="tracks" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Research Tracks"
          title="Conference Tracks"
          subtitle="Six interconnected domains spanning the frontier of emerging technologies and smart systems"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map(t => (
            <div key={t.title}
              className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-400 flex flex-col">

              {/* Image area */}
              <div className="relative h-44 overflow-hidden">
                <img src={t.img} alt={t.title} loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0" style={{
                  background: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)`
                }} />
                {/* Icon badge */}
                <div className="absolute top-4 left-4 w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-sm"
                  style={{ background: `${t.color}cc`, boxShadow: `0 4px 12px ${t.color}66` }}>
                  <Icon name={t.icon} className="w-5 h-5 text-white" />
                </div>
                {/* Track number */}
                <div className="absolute bottom-3 right-4 font-display font-black text-5xl text-white/20 leading-none select-none">
                  {String(tracks.indexOf(t)+1).padStart(2,'0')}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display font-bold text-brand-950 mb-2 text-base leading-snug">{t.title}</h3>
                <p className="font-sans text-slate-500 text-sm leading-relaxed flex-1 mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-50">
                  {t.topics.map(tp => (
                    <span key={tp} className="px-3 py-1 rounded-lg text-xs font-sans font-medium"
                      style={{ background: t.light, color: t.color }}>
                      {tp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
