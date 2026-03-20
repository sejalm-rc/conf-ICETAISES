import Icon from './Icon'
import SectionHeader from './SectionHeader'

const leadership = [
  {
    role: 'Chief Patron',
    name: 'Prof. Dr. Nadia Kowalczyk',
    affil: 'President, IEEE Technical Activities Board, International Division',
    country: 'Poland',
    color: '#1e3a8a',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80&auto=format&fit=crop&crop=face',
  },
  {
    role: 'Conference Chair',
    name: 'Prof. Dr. Rajesh Venkataraman',
    affil: 'Director, Centre for Intelligent Systems, IIT Madras',
    country: 'India',
    color: '#0d9488',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80&auto=format&fit=crop&crop=face',
  },
  {
    role: 'Co-Chair',
    name: 'Prof. Dr. Yuki Hashimoto',
    affil: 'Tokyo Institute of Technology',
    country: 'Japan',
    color: '#7c3aed',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80&auto=format&fit=crop&crop=face',
  },
  {
    role: 'Co-Chair',
    name: 'Prof. Dr. Fatima Al-Mansouri',
    affil: 'Khalifa University, Abu Dhabi',
    country: 'UAE',
    color: '#be185d',
    img: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=200&q=80&auto=format&fit=crop&crop=face',
  },
]

const committees = [
  {
    title: 'Organizing Committee',
    color: '#2563eb',
    members: [
      { name:'Dr. Amara Diallo',       role:'Secretary General',    inst:'École Polytechnique, Senegal' },
      { name:'Dr. Sun Wei-Ling',       role:'Programme Director',   inst:'Tsinghua University, China'   },
      { name:'Dr. Patricia Okafor',    role:'Sponsorship Chair',    inst:'University of Lagos, Nigeria' },
      { name:'Dr. Ivan Petrov',        role:'Venue & Logistics',    inst:'St. Petersburg Polytechnic'   },
      { name:'Dr. Ana Lima-Santos',    role:'Publications Chair',   inst:'Universidade de São Paulo'    },
      { name:'Dr. Mia Andersson',      role:'Outreach Coordinator', inst:'KTH Royal Institute, Sweden'  },
    ],
  },
  {
    title: 'Technical Programme Committee',
    color: '#0d9488',
    members: [
      { name:'Prof. James Osei-Bonsu', role:'AI & ML Track Lead',          inst:'University of Cape Town'       },
      { name:'Dr. Priya Krishnan',     role:'Smart Engineering Lead',      inst:'IISc Bangalore, India'         },
      { name:'Dr. Thomas Eckhardt',    role:'Sustainable Tech Lead',       inst:'Fraunhofer Institute, Germany' },
      { name:'Dr. Elena Vassiliev',    role:'Smart Cities Track Lead',     inst:'MIPT, Russia'                  },
      { name:'Dr. Kevin Achterberg',   role:'Digital Transformation Lead', inst:'MIT Media Lab, USA'            },
      { name:'Dr. Mei-Lin Zhang',      role:'Social Impact Track Lead',    inst:'National Univ. of Singapore'   },
    ],
  },
]

const ini = n => n.split(' ').filter(w => w.length > 2).slice(-2).map(w => w[0]).join('')

export default function Committee() {
  return (
    <section id="committee" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Leadership"
          title="Conference Committee"
          subtitle="Distinguished academics and industry leaders steering ICETAISES 2026 with vision and rigour"
        />

        {/* Leadership profile cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {leadership.map(l => (
            <div key={l.name}
              className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 text-center">
              {/* Photo */}
              <div className="relative h-48 overflow-hidden">
                <img src={l.img} alt={l.name} loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0" style={{ background:`linear-gradient(to top,${l.color}cc 0%,transparent 60%)` }} />
                <div className="absolute bottom-3 left-0 right-0 px-3">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-sans font-bold text-white tracking-widest uppercase"
                    style={{ background:'rgba(255,255,255,0.2)', backdropFilter:'blur(8px)' }}>
                    {l.role}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-brand-950 text-sm mb-1">{l.name}</h3>
                <p className="font-sans text-xs text-slate-500 leading-snug mb-2">{l.affil}</p>
                <div className="flex items-center justify-center gap-1 text-xs text-slate-400">
                  <Icon name="globe" className="w-3 h-3" />
                  {l.country}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Organizing + Technical */}
        <div className="grid lg:grid-cols-2 gap-8">
          {committees.map(g => (
            <div key={g.title} className="bg-white border border-slate-100 rounded-2xl p-7 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 rounded-full" style={{ background:`linear-gradient(to bottom,${g.color},${g.color}66)` }} />
                <h3 className="font-display text-lg font-bold text-brand-950">{g.title}</h3>
              </div>
              <div className="space-y-3">
                {g.members.map(m => (
                  <div key={m.name}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F8FAFC] border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-sm transition-all duration-200">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white flex-shrink-0 group-hover:scale-105 transition-transform"
                      style={{ background:`linear-gradient(135deg,${g.color},${g.color}99)` }}>
                      {ini(m.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-brand-950 text-sm truncate">{m.name}</div>
                      <div className="font-sans text-xs font-medium truncate" style={{ color:g.color }}>{m.role}</div>
                      <div className="font-sans text-xs text-slate-400 truncate">{m.inst}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-sans text-sm text-slate-400 italic mt-10">
          Additional advisory board members and keynote speakers will be announced by April 2026.
        </p>
      </div>
    </section>
  )
}
