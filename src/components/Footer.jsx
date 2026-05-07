'use client';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/[0.06] bg-gray-50 dark:bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 12V4L8 8L13 4V12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 8V14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-semibold text-base text-gray-900 dark:text-white">
                Hyvaroo <span className="gradient-text">Labs</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-text-muted leading-relaxed max-w-xs">
              A premium software studio building scalable, high-performance digital products for modern startups and businesses worldwide.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Github, href: 'https://github.com/hyvaroolabs' },
                { Icon: Twitter, href: 'https://twitter.com/hyvaroolabs' },
                { Icon: Linkedin, href: 'https://linkedin.com/company/hyvaroolabs' },
                { Icon: Mail, href: 'mailto:hello@hyvaroolabs.com' },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href}
                  className="w-9 h-9 rounded-lg border border-black/[0.08] dark:border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-text-muted mb-5">Services</div>
            <ul className="space-y-3">
              {['SaaS Development', 'Frontend Engineering', 'UI/UX Systems', 'Performance Optimization', 'Startup Product Design'].map(s => (
                <li key={s}><a href="#services" className="text-sm text-gray-500 dark:text-text-muted hover:text-gray-900 dark:hover:text-white transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-text-muted mb-5">Company</div>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '#process' },
                { label: 'Work', href: '#projects' },
                { label: 'Contact', href: '#contact' },
                { label: 'hello@hyvaroolabs.com', href: 'mailto:hello@hyvaroolabs.com' },
              ].map(({ label, href }) => (
                <li key={label}><a href={href} className="text-sm text-gray-500 dark:text-text-muted hover:text-gray-900 dark:hover:text-white transition-colors">{label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-black/5 dark:border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400 dark:text-text-muted">
            &copy; {new Date().getFullYear()} Hyvaroo Labs. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-text-muted">
            Built with Next.js &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
