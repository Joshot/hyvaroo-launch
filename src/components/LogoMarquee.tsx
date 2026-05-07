'use client'
import { motion } from 'framer-motion'

const partners = [
  { name: 'Veritas AI', icon: '◆' },
  { name: 'NovaSaaS', icon: '⬡' },
  { name: 'Qinetic', icon: '◉' },
  { name: 'Meridian', icon: '▲' },
  { name: 'Axelion', icon: '⬟' },
  { name: 'Stratum', icon: '◈' },
  { name: 'Propellr', icon: '⟡' },
  { name: 'Influxio', icon: '◎' },
]

export default function LogoMarquee() {
  const doubled = [...partners, ...partners]
  return (
    <section className="py-16 border-y border-black/5 dark:border-white/[0.05] bg-gray-50 dark:bg-surface/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 dark:text-text-muted">
          Trusted by forward-thinking companies worldwide
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #F9FAFB, transparent)' }}
          />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #F9FAFB, transparent)' }}
          />
        <div className="dark:hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #F9FAFB, transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, #F9FAFB, transparent)' }} />
        </div>
        <div className="hidden dark:block">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, rgba(15,23,42,0.4), transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, rgba(15,23,42,0.4), transparent)' }} />
        </div>
        <div className="flex animate-scroll" style={{ width: 'max-content' }}>
          {doubled.map((p, i) => (
            <div key={i} className="flex items-center gap-2.5 mx-8 opacity-40 hover:opacity-80 transition-opacity cursor-default select-none">
              <span className="text-lg gradient-text font-bold">{p.icon}</span>
              <span className="text-sm font-semibold text-gray-600 dark:text-text-muted whitespace-nowrap">{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-4xl mx-auto px-6 mt-12 grid grid-cols-3 gap-8">
        {[
          { val: '120+', label: 'Projects Delivered', sub: 'Across 14 countries' },
          { val: '98%', label: 'Client Satisfaction', sub: 'Average NPS score of 72' },
          { val: '$40M+', label: 'Revenue Generated', sub: 'For our clients combined' },
        ].map(({ val, label, sub }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <div className="text-3xl md:text-4xl font-bold gradient-text">{val}</div>
            <div className="text-sm font-semibold text-gray-700 dark:text-white mt-1">{label}</div>
            <div className="text-xs text-gray-400 dark:text-text-muted mt-0.5">{sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
