'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-32 bg-white dark:bg-deep relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb w-[800px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(ellipse, rgba(79,140,255,0.1) 0%, rgba(124,58,237,0.08) 40%, transparent 70%)' }} />
      </div>
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(79,140,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(79,140,255,0.04) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-blue mb-6">Start Today</div>
          <h2 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
            Build Something
            <br />
            <span className="gradient-text">Exceptional</span>
          </h2>
          <p className="text-lg text-gray-500 dark:text-text-muted max-w-xl mx-auto mb-10 leading-relaxed">
            Your next product deserves world-class engineering and design. Let's build it together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:hello@hyvaroolabs.com"
              className="btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-white font-semibold text-base relative z-10">
              Let's Talk <ArrowRight size={18} />
            </a>
            <a href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-gray-700 dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-black/10 dark:border-white/10">
              View Our Work
            </a>
          </div>

          <div className="mt-14 flex items-center justify-center gap-8">
            {[
              '🚀 Available for new projects',
              '⚡ Fast turnaround',
              '✅ Quality guaranteed',
            ].map(item => (
              <span key={item} className="text-sm text-gray-400 dark:text-text-muted">{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
