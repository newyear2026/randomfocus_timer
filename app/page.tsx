import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Screenshots from '@/components/Screenshots';
import DownloadSection from '@/components/DownloadSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Screenshots />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
}
