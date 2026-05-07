'use client';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Users, Star } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-white dark:bg-deep">
        <div className="orb w-[600px] h-[600px] top-[-100px] left-1/2 -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(79,140,255,0.12) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)' }} />
        <div className="orb w-[400px] h-[400px] top-1/2 left-[-100px]"
          style={{ background: 'rgba(79,140,255,0.06)' }} />
        <div className="orb w-[300px] h-[300px] bottom-0 right-0"
          style={{ background: 'rgba(124,58,237,0.08)' }} />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{ backgroundImage: 'linear-gradient(rgba(79,140,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(79,140,255,1) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div {...fadeUp(0.1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase mb-8"
              style={{ background: 'rgba(79,140,255,0.1)', border: '1px solid rgba(79,140,255,0.2)', color: '#4F8CFF' }}>
              <Sparkles size={12} /> Premium Software Studio
            </motion.div>

            <motion.h1 {...fadeUp(0.2)}
              className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.06] text-gray-900 dark:text-white mb-6">
              Engineering
              <br />
              <span className="gradient-text">High-Value</span>
              <br />
              Digital Experiences
            </motion.h1>

            <motion.p {...fadeUp(0.35)}
              className="text-base lg:text-lg text-gray-500 dark:text-text-muted leading-relaxed max-w-lg mb-10">
              We help startups and modern businesses build scalable, high-performance products with premium user experiences that convert and retain.
            </motion.p>

            <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row gap-4">
              <a href="#contact"
                className="btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-white font-semibold text-sm relative z-10">
                Start a Project <ArrowRight size={16} />
              </a>
              <a href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-gray-700 dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-black/10 dark:border-white/10">
                View Portfolio
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div {...fadeUp(0.55)}
              className="mt-12 flex items-center gap-8">
              {[
                { icon: TrendingUp, value: '120+', label: 'Projects' },
                { icon: Users, value: '98%', label: 'Satisfaction' },
                { icon: Star, value: '5.0', label: 'Rating' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(79,140,255,0.1)' }}>
                    <Icon size={14} className="text-accent-blue" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-gray-900 dark:text-white leading-none">{value}</div>
                    <div className="text-xs text-gray-400 dark:text-text-muted mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Glassmorphism dashboard cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[500px] hidden lg:block"
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 left-4 right-4 glass rounded-2xl p-6 shadow-2xl"
              style={{ border: '1px solid rgba(79,140,255,0.15)' }}
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-xs text-gray-400 dark:text-text-muted mb-1">Total Revenue</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">$1.24M</div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                  <TrendingUp size={11} /> +28.4%
                </div>
              </div>
              {/* Mini chart bars */}
              <div className="flex items-end gap-1.5 h-14">
                {[40, 65, 45, 80, 60, 90, 70, 100, 75, 95, 85, 100].map((h, i) => (
                  <motion.div key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
                    className="flex-1 rounded-sm"
                    style={{ background: i >= 9 ? 'linear-gradient(to top,#4F8CFF,#7C3AED)' : 'rgba(148,163,184,0.2)' }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Floating card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-28 left-0 glass rounded-2xl p-4 w-52 shadow-xl"
              style={{ border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                  <Users size={14} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 dark:text-text-muted">Active Users</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-white">48,291</div>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '78%' }}
                  transition={{ delay: 1, duration: 1 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg,#4F8CFF,#7C3AED)' }}
                />
              </div>
            </motion.div>

            {/* Floating card 2 */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-8 right-0 glass rounded-2xl p-4 w-48 shadow-xl"
              style={{ border: '1px solid rgba(79,140,255,0.15)' }}
            >
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-xs font-semibold text-gray-900 dark:text-white mb-1">"Incredible quality!"</div>
              <div className="text-xs text-gray-400 dark:text-text-muted">— Sarah K., Founder</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
