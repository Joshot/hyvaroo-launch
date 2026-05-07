import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white dark:bg-deep overflow-hidden">
      {/* Noise texture */}
      <div className="noise-overlay" />
      <MouseGlow />
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
