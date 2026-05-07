'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react'

const floatingCards = [
  { icon: TrendingUp, label: 'Revenue', value: '+248%', color: 'from-blue-500/20 to-blue-600/5', glow: 'rgba(79,140,255,0.2)', delay: 0 },
  { icon: Zap, label: 'Performance', value: '99 / 100', color: 'from-purple-500/20 to-purple-600/5', glow: 'rgba(124,58,237,0.2)', delay: 0.15 },
  { icon: Shield, label: 'Uptime', value: '99.97%', color: 'from-emerald-500/20 to-emerald-600/5', glow: 'rgba(16,185,129,0.2)', delay: 0.3 },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-deep pt-[72px]">
      {/* Ambient backgrounds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[70vh]"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(79,140,255,0.12) 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(79,140,255,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{ backgroundImage: 'linear-gradient(#4F8CFF 1px,transparent 1px),linear-gradient(90deg,#4F8CFF 1px,transparent 1px)', backgroundSize: '72px 72px' }} />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-72px)] py-20">

            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-accent-blue/20 bg-accent-blue/5 text-accent-blue text-sm font-medium mb-8">
                  <Sparkles size={13} />
                  <span>Premium Software Studio</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-[52px] md:text-[68px] lg:text-[72px] font-bold text-gray-900 dark:text-white leading-[1.02] tracking-[-0.03em] mb-6"
              >
                Engineering{' '}
                <span className="gradient-text">High-Value</span>
                <br />Digital Experiences
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg md:text-xl text-gray-500 dark:text-text-muted max-w-lg leading-relaxed mb-10"
              >
                We help startups and modern businesses build scalable, high-performance products with premium user experiences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold text-[15px] btn-glow"
                >
                  Start a Project <ArrowRight size={17} />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white font-semibold text-[15px] hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all"
                >
                  View Portfolio
                </a>
              </motion.div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-14 flex items-center gap-8"
              >
                {[['120+', 'Projects'], ['98%', 'Satisfaction'], ['5.0', 'Rating']].map(([val, label], i) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{val}</div>
                    <div className="text-xs text-gray-500 dark:text-text-muted mt-0.5">{label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Floating cards */}
            <div className="relative hidden lg:flex items-center justify-center">
              {/* Central glow orb */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-80 h-80 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(79,140,255,0.15) 0%, rgba(124,58,237,0.1) 50%, transparent 70%)' }}
              />

              {/* Main dashboard card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[320px] rounded-2xl glass gradient-border p-5 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xs text-text-muted mb-1">Total Revenue</div>
                    <div className="text-2xl font-bold text-white">$2,847,920</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue/30 to-accent-purple/20 flex items-center justify-center">
                    <TrendingUp size={18} className="text-accent-blue" />
                  </div>
                </div>
                {/* Mini chart bars */}
                <div className="flex items-end gap-1.5 h-16 mt-2">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 88, 75, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.6 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-1 rounded-sm origin-bottom"
                      style={{
                        height: `${h}%`,
                        background: i === 11
                          ? 'linear-gradient(to top, #4F8CFF, #7C3AED)'
                          : 'rgba(79,140,255,0.25)',
                      }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400">
                  <TrendingUp size={12} /> +24.8% this month
                </div>
              </motion.div>

              {/* Floating metric cards */}
              {floatingCards.map(({ icon: Icon, label, value, color, glow, delay: d }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.6 + d, ease: [0.22, 1, 0.36, 1] }}
                  className="animate-float absolute glass gradient-border rounded-2xl px-4 py-3 flex items-center gap-3"
                  style={{
                    top: i === 0 ? '-15%' : i === 1 ? '60%' : '20%',
                    right: i === 0 ? '-5%' : i === 2 ? '-10%' : undefined,
                    left: i === 1 ? '-10%' : undefined,
                    animationDelay: `${d * 2}s`,
                    boxShadow: `0 8px 32px ${glow}`,
                  }}
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted">{label}</div>
                    <div className="text-sm font-bold text-white">{value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
