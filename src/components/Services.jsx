'use client';
import { motion } from 'framer-motion';
import { Globe, Cpu, Sparkles, Zap, Layers, Rocket } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'SaaS Development',
    desc: 'End-to-end SaaS products built for scale. From architecture to launch — we craft platforms your users love.',
    tag: 'Full-Stack',
    color: 'from-blue-500/20 to-blue-600/5',
    iconColor: '#4F8CFF',
  },
  {
    icon: Cpu,
    title: 'Frontend Engineering',
    desc: 'Pixel-perfect interfaces with obsessive attention to detail. React, Next.js, and motion-rich interactions.',
    tag: 'React / Next.js',
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: '#7C3AED',
  },
  {
    icon: Sparkles,
    title: 'UI/UX Systems',
    desc: 'Design systems that scale. Cohesive visual language, component libraries, and user-tested flows.',
    tag: 'Design Systems',
    color: 'from-pink-500/20 to-pink-600/5',
    iconColor: '#EC4899',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    desc: 'Sub-second load times. Perfect Lighthouse scores. We eliminate every millisecond of unnecessary delay.',
    tag: 'Core Web Vitals',
    color: 'from-yellow-500/20 to-orange-500/5',
    iconColor: '#F59E0B',
  },
  {
    icon: Layers,
    title: 'Startup Product Design',
    desc: 'From zero to MVP and beyond. Strategy, design, and engineering aligned to your growth goals.',
    tag: 'Product Strategy',
    color: 'from-emerald-500/20 to-teal-500/5',
    iconColor: '#10B981',
  },
  {
    icon: Rocket,
    title: 'Launch & Scale',
    desc: 'Ship fast without sacrificing quality. CI/CD pipelines, monitoring, and post-launch optimization.',
    tag: 'DevOps',
    color: 'from-cyan-500/20 to-sky-500/5',
    iconColor: '#06B6D4',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white dark:bg-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-blue mb-4">What We Do</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
            Services built for<br /><span className="gradient-text">modern startups</span>
          </h2>
          <p className="mt-5 text-gray-500 dark:text-text-muted text-lg leading-relaxed">
            Every service we offer is crafted with the same obsessive attention to detail we apply to our own work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative p-7 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-gray-50 dark:bg-surface overflow-hidden cursor-default transition-shadow hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-accent-blue/5"
            >
              {/* BG gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${s.iconColor}18` }}>
                  <s.icon size={20} style={{ color: s.iconColor }} />
                </div>
                <div className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold mb-3"
                  style={{ background: `${s.iconColor}14`, color: s.iconColor }}>
                  {s.tag}
                </div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2.5">{s.title}</h3>
                <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
