import { useState } from 'react'
import Icon from './Icon'
import SectionHeader from './SectionHeader'

const info = [
  { icon:'mail',  title:'Email',       lines:['submissions@icetaises2026.org','info@icetaises2026.org'],               note:'Response within 2 business days'  },
  { icon:'phone', title:'Phone',       lines:['+1 (800) 555-0183','+91 98765 67890'],                                   note:'Mon–Fri, 9 AM – 6 PM IST'         },
  { icon:'pin',   title:'Secretariat', lines:['ICETAISES 2026 Organizing Secretariat','International Technology Convention Centre','New Delhi – 110 001, India'], note:'Visits by appointment only' },
]

const subjects = ['Paper Submission Query','Registration & Payment','Sponsorship & Exhibition','Reviewer Application','Technical Issue','General Enquiry']

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', institution:'', subject:'', message:'' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())                               e.name    = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim())                            e.message = 'Message is required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({}); setSent(true)
  }

  const field = key => ({
    value: form[key],
    onChange: ev => {
      setForm(f => ({ ...f, [key]: ev.target.value }))
      if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }))
    },
  })

  const cls = key =>
    `w-full px-4 py-3 rounded-xl border text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-all bg-white ${
      errors[key] ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'
    }`

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:'radial-gradient(ellipse at 70% 50%, rgba(37,99,235,0.04) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeader
          tag="Contact Us"
          title="Get in Touch"
          subtitle="Our secretariat team is ready to assist with any conference-related queries"
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info side */}
          <div className="lg:col-span-2 space-y-5">
            {/* Map/Visual card */}
            <div className="relative rounded-2xl overflow-hidden h-52 shadow-card">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=75&auto=format&fit=crop"
                alt="New Delhi"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0" style={{ background:'linear-gradient(to top,rgba(15,23,42,0.75) 0%,rgba(15,23,42,0.2) 100%)' }} />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background:'rgba(255,255,255,0.15)', backdropFilter:'blur(8px)' }}>
                  <Icon name="pin" className="w-4 h-4 text-teal-300" />
                </div>
                <div>
                  <div className="font-display font-bold text-white text-sm">New Delhi, India</div>
                  <div className="font-sans text-white/70 text-xs">International Technology Convention Centre</div>
                </div>
              </div>
            </div>

            {info.map(c => (
              <div key={c.title}
                className="bg-white border border-slate-100 rounded-2xl p-5 flex gap-4 items-start shadow-card hover:-translate-y-0.5 transition-transform group">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background:'linear-gradient(135deg,rgba(37,99,235,0.1),rgba(13,148,136,0.08))' }}>
                  <Icon name={c.icon} className="w-5 h-5 text-brand-600" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-brand-950 mb-1">{c.title}</h4>
                  {c.lines.map(l => <p key={l} className="font-sans text-slate-600 text-sm">{l}</p>)}
                  <p className="font-sans text-xs text-slate-400 italic mt-1">{c.note}</p>
                </div>
              </div>
            ))}

            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-card">
              <h4 className="font-display font-semibold text-brand-950 mb-3">Follow the Conference</h4>
              <div className="flex items-center gap-3">
                {['twitter','linkedin'].map(s => (
                  <button key={s}
                    className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-700 hover:border-brand-300 hover:bg-brand-50 transition-all duration-200"
                    aria-label={s}>
                    <Icon name={s} className="w-4 h-4" />
                  </button>
                ))}
                <span className="font-sans text-xs text-slate-400">@ICETAISES2026</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-8 shadow-card">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-14 text-center">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background:'linear-gradient(135deg,rgba(37,99,235,0.1),rgba(13,148,136,0.1))' }}>
                  <Icon name="check" className="w-10 h-10 text-teal-500" />
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-950 mb-2">Message Sent!</h3>
                <p className="font-sans text-slate-500 text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out. Our secretariat will respond within 2 business days.
                </p>
                <button onClick={() => { setSent(false); setForm({ name:'', email:'', institution:'', subject:'', message:'' }) }}
                  className="mt-8 px-7 py-2.5 rounded-xl text-sm font-sans font-medium text-brand-700 border border-brand-200 hover:bg-brand-50 transition-all">
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-xl font-bold text-brand-950 mb-6">Send Us a Message</h3>
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input className={cls('name')} placeholder="Prof. Jane Smith" {...field('name')} />
                      {errors.name && <p className="font-sans text-xs text-red-500 mt-1.5">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input type="email" className={cls('email')} placeholder="jane@university.edu" {...field('email')} />
                      {errors.email && <p className="font-sans text-xs text-red-500 mt-1.5">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Institution / Organisation</label>
                    <input className={cls('institution')} placeholder="University or company name" {...field('institution')} />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subject</label>
                    <select className={cls('subject')} {...field('subject')}>
                      <option value="">Select a topic</option>
                      {subjects.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea rows={5} className={cls('message')} placeholder="How can we assist you?" style={{ resize:'none' }} {...field('message')} />
                    {errors.message && <p className="font-sans text-xs text-red-500 mt-1.5">{errors.message}</p>}
                  </div>
                  <button onClick={handleSubmit}
                    className="w-full py-3.5 rounded-xl text-sm font-display font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                    style={{ background:'linear-gradient(135deg,#2563eb,#0d9488)' }}>
                    Send Message
                  </button>
                  <p className="font-sans text-xs text-slate-400 text-center">
                    Your information is kept strictly confidential and never shared with third parties.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
