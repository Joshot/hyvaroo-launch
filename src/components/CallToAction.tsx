'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'

export default function CallToAction() {
  return (
    <section id="contact" className="py-32 bg-white dark:bg-deep relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-blue/30 to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(79,140,255,0.08) 0%, rgba(124,58,237,0.06) 40%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div class