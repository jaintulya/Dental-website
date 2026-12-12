import { BackgroundTeeth } from '@/components/BackgroundTeeth';
import { Booking } from '@/components/Booking';
import { ClinicProvider } from '@/components/ClinicProvider';
import { Concerns } from '@/components/Concerns';
import { CrackMenu } from '@/components/CrackMenu';
import { CustomCursor } from '@/components/CustomCursor';
import { Doctors } from '@/components/Doctors';
import { FAQ } from '@/components/FAQ';
import { FloatingContact } from '@/components/FloatingContact';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { MainShell } from '@/components/MainShell';
import { Marquee } from '@/components/Marquee';
import { Navbar } from '@/components/Navbar';
import { Preloader } from '@/components/Preloader';
import { Process } from '@/components/Process';
import { Results } from '@/components/Results';
import { RevealObserver } from '@/components/RevealObserver';
import { Studio } from '@/components/Studio';
import { Testimonial } from '@/components/Testimonial';
import { Treatments } from '@/components/Treatments';

export default function HomePage() {
  return (
    <ClinicProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />
      <CustomCursor />
      <BackgroundTeeth />
      <RevealObserver />

      <Navbar />
      <CrackMenu />

      <MainShell>
        <div id="top">
          <main id="main-content" tabIndex={-1}>
            <Hero />
            <Marquee />
            <Results />
            <Treatments />
            <Process />
            <Concerns />
            <Studio />
            <Doctors />
            <Testimonial />
            <FAQ />
            <Booking />
          </main>
          <Footer />
        </div>
      </MainShell>

      <FloatingContact />
    </ClinicProvider>
  );
}
