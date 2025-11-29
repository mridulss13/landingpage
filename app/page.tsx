import Header from '../components/Header';
import Hero from '../components/Hero';
import Trust from '../components/Trust';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Trust />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
