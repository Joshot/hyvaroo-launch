'use client';
import { motion } from 'framer-motion';

const logos = [
  'Figmatic', 'Novalux', 'Stackrift', 'Quantara', 'Prismatic',
  'Veloflow', 'Arcanix', 'Nexlayer', 'Figmatic', 'Novalux', 'Stackrift', 'Quantara',
];

const stats = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '40+', label: 'Global Clients' },
  { value: '5★', label: 'Average Rating' },
];

export default function TrustBar() {
  return (
    <section className="py-20 border-y border-black/5 dark:border-white/[0.06] bg-gray-50 dark:bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-text-muted">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scrolling logos */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 z-10"
            style={{ background: 'linear-gradient(90deg,var(--bg-surface),transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 z-10"
            style={{ background: 'linear-gradient(-90deg,var(--bg-surface),transparent)' }} />
          <div className="overflow-hidden">
            <div className="flex gap-8 animate-scroll w-max">
              {[...logos, ...logos].map((logo, i) => (
                <div key={i}
                  className="flex items-center justify-center px-6 py-3 rounded-xl bg-white dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] text-sm font-semibold text-gray-400 dark:text-text-muted whitespace-nowrap hover:text-gray-600 dark:hover:text-white transition-colors">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
