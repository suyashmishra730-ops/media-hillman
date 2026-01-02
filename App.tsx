import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Logos from './components/Logos';
import Results from './components/Results';
import About from './components/About';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Results />
        <About />
        <Process />
        <FAQ />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default App;