import { useState, useEffect } from 'react'
import Icon from './Icon'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  if (!show) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-200 group"
      style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)', boxShadow: '0 8px 24px rgba(37,99,235,0.4)' }}
    >
      <Icon name="arrowUp" className="w-5 h-5 group-hover:scale-110 transition-transform" />
    </button>
  )
}
