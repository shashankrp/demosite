import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiTrendingUp } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About Us', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Audit & Assurance', id: 'audit' },
  { name: 'Financial Planning', id: 'planning' },
  { name: 'Testimonials', id: 'testimonials' },
  { name: 'Contact Us', id: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Add scroll listener for sticky class and active section detection
  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky shadow/opacity
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect active section
      const scrollPosition = window.scrollY + 120; // offset for sticky nav
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky nav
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel py-4 shadow-lg border-b border-white/5'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2 group font-display font-bold text-xl md:text-2xl"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-navy-950 font-extrabold shadow-gold-glow group-hover:scale-105 transition-transform duration-300">
            <FiTrendingUp className="text-xl" />
          </div>
          <span className="bg-gradient-to-r from-slate-50 via-slate-100 to-gold-400 bg-clip-text text-transparent">
            APEX <span className="text-gold-500 font-medium text-lg">& PARTNERS</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative font-sans text-sm font-medium tracking-wide transition-all duration-300 hover:text-gold-400 ${
                    activeSection === link.id
                      ? 'text-gold-400 text-gold-glow'
                      : 'text-slate-300'
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-[-6px] left-0 right-0 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Consultation Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="ml-4 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-gold-glow hover:shadow-gold-glow-lg active:scale-95 transition-all duration-300"
          >
            Get Advisory
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex lg:hidden text-slate-100 hover:text-gold-400 text-2xl transition-colors duration-200"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full glass-panel-gold border-t border-gold-500/10 shadow-2xl overflow-hidden absolute top-full left-0 z-40"
          >
            <nav className="flex flex-col py-6 px-8 gap-5">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`block font-display text-base font-semibold tracking-wide py-2 border-b border-white/5 ${
                        activeSection === link.id
                          ? 'text-gold-400 pl-2 border-l-2 border-l-gold-500 border-b-transparent transition-all duration-300'
                          : 'text-slate-300 hover:text-gold-400 hover:pl-2 transition-all duration-300'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="w-full text-center px-6 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-gold-glow transition-all duration-300 mt-2"
              >
                Free Consultation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
