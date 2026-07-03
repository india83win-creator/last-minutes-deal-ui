import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import LiveActivity from '@/components/LiveActivity';
import DealsSection from '@/components/DealsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <Header />
      <Hero />
      <TrustStrip />
      <LiveActivity />
      <DealsSection />
      <Footer />
    </main>
  );
}