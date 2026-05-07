'use client'
import { motion } from 'framer-motion'
import { Search, Figma, Code2, Rocket, LifeBuoy } from 'lucide-react'

const steps = [
  { num: '01', Icon: Search, title: 'Discovery & Strategy', desc: 'We dive deep into your business goals, user needs, and technical constraints. No assumptions — just rigorous research that informs everything we build.' },
  { num: '02', Icon: Figma, title: 'Design Systems', desc: 'From wireframes to high-fidelity prototypes, we craft every interaction with intention. Design tokens, component libraries, and atomic design principles.' },
  { num: '03', Icon: Code2, title: 'Engineering', desc: 'Production-grade code with clean architecture. TypeScript, automated testing, CI/CD pipelines, and infrastructure that scales from day one.' },
  { num: '04', Icon: Rocket, title: 'Launch & Scale', desc: 'We manage deployments, performance monitoring, and launch strategies. Smooth rollouts with zero-downtime deployments and real-time observability.' },
  { num: '05', Icon: LifeBuoy, title: 'Long-term Support', desc: 'We don\'t disappear after launch. Ongoing maintenance, performance optimization, and iterative feature development to keep you ahead.' },
]

export default function Process() {
  return (
    <section id="process" className="py-32 bg-white dark:bg-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: sticky title */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-32"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/5 text-accent-blue text-xs font-semibold uppercase tracking-widest mb-6">
              Our Process
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-[-0.03em] mb-6">
              Built with{' '}
              <span className="gradient-text">intention</span>
            </h2>
            <p className="text-gray-500 dark:text-text-muted leading-relaxed text-lg max-w-sm">
              Every engagement follows a deliberate process designed to minimize risk, maximize quality, and deliver on time.
            </p>

            {/* Visual card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 p-6 rounded-2xl gradient-border bg-gray-50 dark:bg-white/[0.03]"
            >
              <div className="space-y-3">
                {['Clean, maintainable codebase', 'Scalable cloud architecture', 'Transparent communication', 'On-time, on-budget delivery'].map((item, i) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center flex-shrink-0">
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: timeline */}
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/50 via-accent-purple/30 to-transparent" />
            <div className="space-y-2">
              {steps.map(({ num, Icon, title, desc }, i) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-16 py-7 group"
                >
                  <div className="absolute left-0 top-7 w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-blue transition-shadow">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div className="absolute left-5 top-[72px] text-[10px] font-mono text-accent-blue/40">{num}</div>
                  <h3 className="font-bold text-[17px] text-gray-900 dark:text-white mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
