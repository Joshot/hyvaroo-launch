'use client'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import LogoMarquee from '@/components/LogoMarquee'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'
import MouseGlow from '@/components/MouseGlow'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white dark:bg-deep overflow-hidden">
      <MouseGlow />
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <CallToAction />
      <Footer />
    </main>
  )
}
