import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Appointment from './components/Appointment';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BackToTop, CursorGlow } from './components/Extras';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />

      <div
        style={{
          opacity: ready ? 1 : 0,
          transition: 'opacity 0.6s ease-out',
        }}
      >
        <CursorGlow />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Pricing />
          <Gallery />
          <WhyChooseUs />
          <Appointment />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
}
