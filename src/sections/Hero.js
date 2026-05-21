import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShield } from 'react-icons/fi';
import HeroCanvas from '../components/HeroCanvas';

// Custom lightweight high-performance counter
const Counter = ({ end, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const Hero = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden grid-bg"
    >
      {/* Dynamic Glowing Points */}
      <div className="absolute w-[400px] h-[400px] bg-navy-800/30 rounded-full glow-point -top-[100px] -right-[50px]" />
      <div className="absolute w-[350px] h-[350px] bg-gold-950/15 rounded-full glow-point -bottom-[100px] -left-[50px] animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Side: Strategic Copywriting */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-gold-500/20 text-gold-400 font-display text-xs font-semibold tracking-widest uppercase w-fit mb-6"
          >
            <FiShield className="text-sm" /> Securities & Financial Excellence
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight text-slate-100"
          >
            Trusted Chartered Accountants for{' '}
            <span className="bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent text-gold-glow">
              Modern Businesses
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 leading-relaxed font-body mt-6 max-w-2xl"
          >
            Apex & Partners offers institutional auditing, corporate taxation, corporate structuring, and strategic financial advisory to accelerate operations, streamline compliance, and drive measurable enterprise growth.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="group px-7 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-gold-glow-lg flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              Book Consultation
              <FiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#services"
              onClick={(e) => handleScrollTo(e, 'services')}
              className="px-7 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-slate-200 bg-transparent border border-white/10 hover:border-gold-500 hover:bg-gold-500/5 flex items-center hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/5 pt-10 mt-12"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gold-400 font-display">
                <Counter end={15} suffix="+" />
              </h3>
              <p className="text-xs text-slate-400 uppercase tracking-widest leading-normal">
                Years of Integrity
              </p>
            </div>
            
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gold-400 font-display">
                <Counter end={500} suffix="+" />
              </h3>
              <p className="text-xs text-slate-400 uppercase tracking-widest leading-normal">
                Global Clients
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gold-400 font-display">
                <Counter end={99} suffix="%" />
              </h3>
              <p className="text-xs text-slate-400 uppercase tracking-widest leading-normal">
                Client Retention
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Floating 3D Canvas / Mesh Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 h-[400px] sm:h-[480px] w-full flex items-center justify-center relative rounded-3xl overflow-visible glass-panel border border-white/5 shadow-glass"
        >
          {/* Inner ring overlay visual */}
          <div className="absolute inset-4 rounded-2xl border border-dashed border-white/5 pointer-events-none" />
          <HeroCanvas />
        </motion.div>
      </div>

      {/* Trusted Partners Banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mt-16 relative z-10 border-t border-white/5 pt-8">
        <p className="text-center font-display text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 mb-6">
          Trusted by Industry Leaders and Growing Conglomerates
        </p>
        <div className="marquee-container">
          <div className="marquee-content animate-marquee">
            {['Vanguard Group', 'BKC Capitals', 'Horizon Global', 'Elite Holdings', 'Trinity Alliance', 'Quantum Tech', 'Apex Ventures'].map((partner, index) => (
              <span
                key={index}
                className="text-base md:text-lg font-bold font-display tracking-widest text-slate-600 hover:text-gold-500/60 transition-colors cursor-default"
              >
                {partner}
              </span>
            ))}
          </div>
          <div className="marquee-content animate-marquee" aria-hidden="true">
            {['Vanguard Group', 'BKC Capitals', 'Horizon Global', 'Elite Holdings', 'Trinity Alliance', 'Quantum Tech', 'Apex Ventures'].map((partner, index) => (
              <span
                key={index}
                className="text-base md:text-lg font-bold font-display tracking-widest text-slate-600 hover:text-gold-500/60 transition-colors cursor-default"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
