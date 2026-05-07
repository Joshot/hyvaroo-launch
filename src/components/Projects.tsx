'use client'
import { motion } from 'framer-motion'
import { ArrowUpRight, BarChart3, ShoppingBag, DollarSign } from 'lucide-react'

const projects = [
  {
    name: 'Hyvaroo Analytics',
    category: 'SaaS Platform',
    description: 'A real-time business intelligence platform that transforms raw data into actionable insight dashboards. Built for growth-stage startups handling millions of daily events.',
    impact: ['3.2M events/day processed', '98ms avg response time', 'Raised $4.2M Series A'],
    icon: BarChart3,
    gradient: 'from-blue-600 via-indigo-600 to-violet-700',
    accent: '#4F8CFF',
    tags: ['React', 'ClickHouse', 'Kafka', 'Next.js'],
    year: '2024',
  },
  {
    name: 'Hyvaroo Commerce',
    category: 'E-Commerce Engine',
    description: 'Headless commerce infrastructure with AI-powered recommendations, multi-region inventory, and a checkout conversion rate that outperforms industry benchmarks by 3x.',
    impact: ['$12M GMV in first year', '4.8% conversion rate', '140ms TTFB globally'],
    icon: ShoppingBag,
    gradient: 'from-violet-600 via-purple-600 to-pink-600',
    accent: '#7C3AED',
    tags: ['Next.js', 'Shopify API', 'Vercel', 'Stripe'],
    year: '2024',
  },
  {
    name: 'Hyvaroo Finance',
    category: 'FinTech Dashboard',
    description: 'Institutional-grade financial operations platform with multi-entity accounting, real-time reconciliation, and automated compliance reporting for modern finance teams.',
    impact: ['SOC 2 Type II compliant', '50K+ monthly transactions', 'Reduced close time by 80%'],
    icon: DollarSign,
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    accent: '#10B981',
    tags: ['TypeScript', 'Supabase', 'Plaid', 'Vercel'],
    year: '2025',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-gray-50 dark:bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/5 text-accent-blue text-xs font-semibold uppercase tracking-widest mb-5">
              Featured Work
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-[-0.03em]">
              Products that <span className="gradient-text">ship</span>
            </h2>
          </div>
          <p className="text-gray-500 dark:text-text-muted max-w-xs leading-relaxed text-[15px]">
            A selection of high-impact digital products we've architected and engineered from concept to scale.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map(({ name, category, description, impact, icon: Icon, gradient, accent, tags, year }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.005 }}
              className="group relative rounded-3xl overflow-hidden border border-black/5 dark:border-white/[0.06] bg-white dark:bg-white/[0.03] cursor-default"
              style={{ boxShadow: '0 2px 1px rgba(0,0,0,0.03), 0 8px 24px rgba(0,0,0,0.06)' }}
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Visual side */}
                <div className={`relative h-64 lg:h-auto bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden ${ i % 2 === 1 ? 'lg:order-2' : '' }`}>
                  <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 60%)' }} />
                  {/* Mock UI */}
                  <div className="relative w-56 space-y-2">
                    <div className="h-8 rounded-lg bg-white/20 backdrop-blur-sm" />
                    <div className="grid grid-cols-3 gap-2">
                      {[70, 45, 90].map((h, j) => (
                        <div key={j} className="rounded-lg overflow-hidden bg-white/10">
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 + j * 0.1 }}
                            style={{ background: 'rgba(255,255,255,0.4)', minHeight: 40 }}
                            className="rounded-lg"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="h-4 rounded-md bg-white/20 w-3/4" />
                    <div className="h-4 rounded-md bg-white/15 w-1/2" />
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4 text-xs font-mono text-white/50">{year}</div>
                </div>

                {/* Content side */}
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${ i % 2 === 1 ? 'lg:order-1' : '' }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-text-muted">{category}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 tracking-[-0.02em]">{name}</h3>
                  <p className="text-gray-500 dark:text-text-muted leading-relaxed mb-7">{description}</p>

                  {/* Impact */}
                  <div className="space-y-2.5 mb-8">
                    {impact.map(item => (
                      <div key={item} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-white/[0.06] text-xs font-medium text-gray-500 dark:text-text-muted">{tag}</span>
                    ))}
                  </div>

                  <button className="self-start flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white group-hover:gap-3 transition-all">
                    View Case Study <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
