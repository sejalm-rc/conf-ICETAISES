export default function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      {tag && (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold tracking-widest uppercase mb-4 bg-brand-50 text-brand-700 border border-brand-100">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
          {tag}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-950 leading-tight mb-5">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-7">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-300" />
        <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
        <div className="h-px w-24 bg-brand-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-300" />
      </div>
    </div>
  )
}
