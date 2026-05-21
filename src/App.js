import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import ScrollProgress from './components/ScrollProgress';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import AuditAssurance from './sections/AuditAssurance';
import FinancialPlanning from './sections/FinancialPlanning';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-navy-950 text-slate-100 font-sans relative antialiased selection:bg-gold-500 selection:text-navy-950">
        {/* Search Engine Optimization */}
        <SEO />
        
        {/* Premium Interactive Loaders */}
        <PageLoader />
        <ScrollProgress />
        
        {/* Sticky Header Navigation */}
        <Navbar />
        
        {/* Section Layouts */}
        <main>
          <Hero />
          <About />
          <Services />
          <AuditAssurance />
          <FinancialPlanning />
          <Testimonials />
          <Contact />
        </main>
        
        {/* Footer Navigation */}
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
