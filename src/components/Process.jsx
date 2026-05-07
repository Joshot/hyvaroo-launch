'use client';
import { motion } from 'framer-motion';
import { Search, Pen, Code2, Rocket, HeartHandshake } from 'lucide-react';

const steps = [
  { icon: Search, number: '01', title: 'Discovery & Strategy', desc: 'We begin with deep research — understanding your users, business goals, and competitive landscape to define a winning product strategy.' },
  { icon: Pen, number: '02', title: 'Design & Prototyping', desc: 'High-fidelity prototypes built in Figma. Every interaction, animation, and micro-detail is crafted before a single line of code is written.' },
  { icon: Code2, number: '03', title: 'Engineering & Build', desc: 'Clean architecture, scalable code, and zero technical debt. We build for the long term using modern frameworks and best practices.' },
  { icon: Rocket, number: '04', title: 'Launch & Deploy', desc: 'From staging to production — CI/CD pipelines, performance audits, and comprehensive testing before every launch.' },
  { icon: HeartHandshake, number: '05', title: 'Growth & Support', desc: 'Post-launch monitoring, iterative improvements, and ongoing partnership as your product scales and evolves.' },
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-white dark:bg-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-blue mb-4">How We Work</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            A process refined<br /><span className="gradient-text">to perfection</span>
          </h2>
          <p className="mt-5 text-gray-500 dark:text-text-muted text-lg">
            Every great product starts with a repeatable, proven process.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent-blue/20 to-transparent hidden md:block" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-start gap-6 lg:gap-0 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${
                  i % 2 === 0 ? 'lg:pr-20 lg:text-right' : 'lg:pl-20'
                }`}>
                  <div className={`inline-block p-6 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-gray-50 dark:bg-surface hover:border-accent-blue/30 transition-colors ${
                    i % 2 === 0 ? 'lg:ml-auto' : ''
                  } max-w-md w-full`}>
                    <div className="flex items-center gap-3 mb-3" style={i % 2 === 0 ? { justifyContent: 'flex-end', flexDirection: 'row' } : {}}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(79,140,255,0.1)' }}>
                        <step.icon size={17} className="text-accent-blue" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest gradient-text">{step.number}</span>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full border-2 border-accent-blue bg-white dark:bg-deep z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
