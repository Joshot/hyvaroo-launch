'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alexis Fontaine',
    role: 'Co-Founder & CEO, Stackrift',
    avatar: 'AF',
    color: 'from-blue-400 to-indigo-600',
    rating: 5,
    quote: 'Hyvaroo Labs didn\'t just build our product — they elevated it. The attention to performance, design details, and code quality set a new standard for what we expect from a development partner.',
    company: 'Stackrift',
  },
  {
    name: 'Nina Osei',
    role: 'CPO, Quantara AI',
    avatar: 'NO',
    color: 'from-purple-400 to-violet-600',
    rating: 5,
    quote: 'Working with Hyvaroo was a completely different experience. They think like product designers and engineers simultaneously. Our user retention went up 60% after they rebuilt our onboarding flow.',
    company: 'Quantara AI',
  },
  {
    name: 'Marcus Webb',
    role: 'Founder, Veloflow',
    avatar: 'MW',
    color: 'from-emerald-400 to-teal-600',
    rating: 5,
    quote: 'The Hyvaroo team shipped our entire MVP in 6 weeks — fully tested, beautifully designed, and technically rock solid. I\'ve worked with agencies three times the price who delivered half the quality.',
    company: 'Veloflow',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-gray-50 dark:bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-blue mb-4">What Founders Say</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Trusted by<br /><span className="gradient-text">builders</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="relative p-7 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-white dark:bg-deep group cursor-default"
            >
              <Quote size={20} className="text-accent-blue/30 mb-5" />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-text-muted leading-relaxed mb-6">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</div>
                  <div className="text-xs text-gray-400 dark:text-text-muted">{t.role}</div>
                </div>
              </div>
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(79,140,255,0.06) 0%, transparent 70%)' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
