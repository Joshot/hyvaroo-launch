'use client'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'CEO & Co-founder',
    company: 'Veritas AI',
    avatar: 'AM',
    gradient: 'from-blue-500 to-indigo-600',
    stars: 5,
    quote: 'Hyvaroo Labs didn\'t just build our platform — they architected a foundation we can scale on for years. The engineering quality is exceptional, and the design sensibility is something I\'ve never seen in a development agency. Worth every dollar.',
  },
  {
    name: 'Elena Vasquez',
    role: 'Founder & CPO',
    company: 'NovaSaaS',
    avatar: 'EV',
    gradient: 'from-violet-500 to-purple-600',
    stars: 5,
    quote: 'We went from Figma mockups to a live product in 8 weeks. Their process is seamless, communication is crystal clear, and the final product outperformed every expectation. Our conversion rate doubled post-launch.',
  },
  {
    name: 'Marcus Bennett',
    role: 'CTO',
    company: 'Stratum',
    avatar: 'MB',
    gradient: 'from-emerald-500 to-teal-600',
    stars: 5,
    quote: 'I\'ve worked with a dozen agencies. Hyvaroo is in a different league. They think like product engineers, not hired coders. Our Lighthouse score went from 52 to 99 after their performance audit. Remarkable team.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 bg-gray-50 dark:bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/5 text-accent-blue text-xs font-semibold uppercase tracking-widest mb-5">
            Testimonials
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-[-0.03em] mb-5">
            What founders <span className="gradient-text">say</span>
          </h2>
          <p className="text-gray-500 dark:text-text-muted text-lg">
            Don't take our word for it. Here's what our clients think.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, company, avatar, gradient, stars, quote }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="relative p-8 rounded-2xl gradient-border bg-white dark:bg-white/[0.03] group cursor-default"
              style={{ boxShadow: '0 1px 1px rgba(0,0,0,0.03), 0 4px 16px rgba(0,0,0,0.05)' }}
            >
              <Quote size={32} className="text-accent-blue/20 mb-6" />
              <div className="flex gap-0.5 mb-5">
                {[...Array(stars)].map((_, j) => (
                  <Star key={j} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-text-muted text-[15px] leading-relaxed mb-8">
                "{quote}"
              </p>
              <div className="flex items-center gap-3.5">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{name}</div>
                  <div className="text-xs text-gray-400 dark:text-text-muted">{role} · {company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
