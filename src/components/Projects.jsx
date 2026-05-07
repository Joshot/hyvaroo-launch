'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, Users, Zap } from 'lucide-react';

const projects = [
  {
    name: 'Hyvaroo Analytics',
    desc: 'A real-time business intelligence platform with AI-powered insights, custom dashboards, and predictive analytics for growth-stage startups.',
    type: 'SaaS Platform',
    metrics: [{ icon: TrendingUp, val: '+340%', label: 'Revenue Growth' }, { icon: Users, val: '12K+', label: 'Active Users' }],
    tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    color: 'from-blue-600 to-violet-600',
    bg: 'from-blue-500/10 to-violet-500/5',
    emoji: '📊',
  },
  {
    name: 'Hyvaroo Commerce',
    desc: 'High-conversion e-commerce infrastructure with headless architecture, real-time inventory, and AI-driven product recommendations.',
    type: 'E-Commerce',
    metrics: [{ icon: Zap, val: '0.8s', label: 'Load Time' }, { icon: TrendingUp, val: '+180%', label: 'Conversion' }],
    tags: ['Next.js', 'Stripe', 'Redis', 'Vercel'],
    color: 'from-emerald-500 to-teal-600',
    bg: 'from-emerald-500/10 to-teal-500/5',
    emoji: '🛒',
  },
  {
    name: 'Hyvaroo Finance',
    desc: 'Enterprise-grade financial dashboard with multi-currency support, automated reconciliation, and compliance-ready reporting.',
    type: 'Fintech',
    metrics: [{ icon: Users, val: '50K+', label: 'Transactions/day' }, { icon: TrendingUp, val: '99.9%', label: 'Uptime' }],
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind'],
    color: 'from-orange-500 to-rose-600',
    bg: 'from-orange-500/10 to-rose-500/5',
    emoji: '💳',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-gray-50 dark:bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-accent-blue mb-4">Featured Work</div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
              Products that<br /><span className="gradient-text">perform</span>
            </h2>
          </div>
          <a href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-text-muted hover:text-gray-900 dark:hover:text-white transition-colors">
            All Projects <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <div className="space-y-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="group relative rounded-3xl border border-black/[0.06] dark:border-white/[0.07] bg-white dark:bg-deep overflow-hidden cursor-default transition-shadow hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-accent-blue/5"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-0">
                {/* Left content */}
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{p.emoji}</span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-text-muted">{p.type}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">{p.name}</h3>
                  <p className="text-gray-500 dark:text-text-muted leading-relaxed mb-6 max-w-xl">{p.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.tags.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-black/5 dark:bg-white/[0.07] text-gray-600 dark:text-text-muted">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    {p.metrics.map(({ icon: Icon, val, label }) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(79,140,255,0.1)' }}>
                          <Icon size={14} className="text-accent-blue" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">{val}</div>
                          <div className="text-xs text-gray-400 dark:text-text-muted">{label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right visual */}
                <div className="lg:col-span-2 flex items-center justify-center p-8 lg:p-10">
                  <div className="w-full aspect-square max-w-[200px] rounded-2xl flex items-center justify-center text-7xl"
                    style={{ background: `linear-gradient(135deg,${p.color.replace('from-','').replace(' to-',',')})`, opacity: 0.15 }}>
                    <span style={{ filter: 'saturate(0) brightness(2)' }}>{p.emoji}</span>
                  </div>
                  <div className="absolute" style={{ background: `linear-gradient(135deg,${p.color.replace('from-','').replace(' to-',',')})`, borderRadius: '50%', width: 120, height: 120, filter: 'blur(60px)', opacity: 0.3 }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
