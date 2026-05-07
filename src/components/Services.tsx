'use client'
import { motion } from 'framer-motion'
import { Code2, Layers, Palette, Gauge, Rocket, Cpu } from 'lucide-react'

const services = [
  {
    Icon: Rocket,
    title: 'SaaS Development',
    desc: 'Full-stack SaaS platforms engineered for scale. From authentication to billing — we architect products built to grow.',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    glow: 'rgba(79,140,255,0.15)',
  },
  {
    Icon: Code2,
    title: 'Frontend Engineering',
    desc: 'Precision-crafted interfaces with meticulous attention to detail, performance, and interaction quality.',
    tags: ['React', 'TypeScript', 'Framer'],
    glow: 'rgba(124,58,237,0.15)',
  },
  {
    Icon: Palette,
    title: 'UI/UX Systems',
    desc: 'Cohesive design systems that scale. Every component is intentional, accessible, and conversion-optimized.',
    tags: ['Figma', 'Design Tokens', 'A11y'],
    glow: 'rgba(236,72,153,0.12)',
  },
  {
    Icon: Gauge,
    title: 'Performance Optimization',
    desc: 'From 60 to 100 Lighthouse scores. Deep performance audits and engineering for sub-second load experiences.',
    tags: ['Core Web Vitals', 'CDN', 'Caching'],
    glow: 'rgba(16,185,129,0.12)',
  },
  {
    Icon: Layers,
    title: 'Startup Product Design',
    desc: 'From idea to launch-ready product in weeks. We move fast without cutting corners on quality or experience.',
    tags: ['MVP', 'Rapid Iteration', 'Launch'],
    glow: 'rgba(245,158,11,0.12)',
  },
  {
    Icon: Cpu,
    title: 'AI Integration',
    desc: 'Embed AI capabilities into your product. LLM integrations, intelligent automation, and AI-first feature design.',
    tags: ['OpenAI', 'LangChain', 'Vectors'],
    glow: 'rgba(79,140,255,0.15)',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white dark:bg-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/5 text-accent-blue text-xs font-semibold uppercase tracking-widest mb-5">
            Services
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-[-0.03em] mb-5">
            What we <span className="gradient-text">build</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-text-muted leading-relaxed">
            End-to-end digital solutions engineered for performance, scalability, and lasting product impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ Icon, title, desc, tags, glow }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative p-7 rounded-2xl gradient-border bg-gray-50 dark:bg-white/[0.03] cursor-default transition-shadow duration-300"
              style={{ '--glow': glow } as React.CSSProperties}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `inset 0 0 60px ${glow}` }} />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-blue/15 to-accent-purple/10 border border-white/10 flex items-center justify-center mb-5 group-hover:shadow-glow-blue transition-shadow">
                  <Icon size={22} className="text-accent-blue" />
                </div>
                <h3 className="font-bold text-[17px] text-gray-900 dark:text-white mb-3">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed mb-5">{desc}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/[0.06] text-xs font-medium text-gray-500 dark:text-text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
