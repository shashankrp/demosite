import React, { useState, useEffect } from 'react';
import { FiArrowUp, FiMail, FiPhone, FiMapPin, FiClock, FiLinkedin, FiTwitter, FiFacebook, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, id) => {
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
    <footer className="relative bg-navy-950 border-t border-white/5 pt-20 pb-8 text-slate-400 font-sans overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute w-[500px] h-[500px] bg-gold-950/10 rounded-full glow-point -bottom-[200px] -right-[150px]" />
      <div className="absolute w-[500px] h-[500px] bg-navy-800/10 rounded-full glow-point -top-[200px] -left-[150px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          {/* Brand Info */}
          <div className="flex flex-col gap-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex items-center gap-2 font-display font-bold text-2xl text-slate-100"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-navy-950 font-extrabold shadow-gold-glow">
                A
              </div>
              <span className="bg-gradient-to-r from-slate-50 to-gold-400 bg-clip-text text-transparent">
                APEX <span className="text-gold-500 font-medium text-lg">& PARTNERS</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed">
              Elevating financial standards and engineering trust through corporate audits, premium tax consultation, and institutional wealth planning.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              {[
                { icon: <FiLinkedin />, url: 'https://linkedin.com' },
                { icon: <FiTwitter />, url: 'https://twitter.com' },
                { icon: <FiFacebook />, url: 'https://facebook.com' },
                { icon: <FiInstagram />, url: 'https://instagram.com' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-navy-900 border border-white/5 flex items-center justify-center text-slate-300 hover:text-gold-400 hover:border-gold-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="font-display font-semibold text-slate-100 uppercase tracking-wider text-sm border-l-2 border-gold-500 pl-3">
              Corporate Links
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                { name: 'Home Banner', id: 'home' },
                { name: 'About The Firm', id: 'about' },
                { name: 'Services Offered', id: 'services' },
                { name: 'Audit & Assurance', id: 'audit' },
                { name: 'Financial Planning', id: 'planning' },
                { name: 'Client Testimonials', id: 'testimonials' },
                { name: 'Secure Contact Portal', id: 'contact' }
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="hover:text-gold-400 hover:pl-2 transition-all duration-300 flex items-center"
                  >
                    <span className="text-gold-500/40 mr-1.5">&#8250;</span> {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Portfolio */}
          <div className="flex flex-col gap-5">
            <h4 className="font-display font-semibold text-slate-100 uppercase tracking-wider text-sm border-l-2 border-gold-500 pl-3">
              Services Portfolio
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                'Tax Consulting & Planning',
                'GST Filings & Advisory',
                'Company Setup & Registrations',
                'Statutory & Internal Audits',
                'Corporate Accounting Services',
                'Strategic Business Consulting',
                'Wealth & Growth Advisory'
              ].map((service, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-gold-500/40 mr-1.5">&#8250;</span> {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-5">
            <h4 className="font-display font-semibold text-slate-100 uppercase tracking-wider text-sm border-l-2 border-gold-500 pl-3">
              Headquarters
            </h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-3 items-start">
                <FiMapPin className="text-gold-500 text-lg flex-shrink-0 mt-0.5" />
                <span>502-504 Fortune Financial Towers, BKC, Davangere-577002</span>
              </li>
              <li className="flex gap-3 items-center">
                <FiPhone className="text-gold-500 text-lg flex-shrink-0" />
                <a href="tel:+912255550199" className="hover:text-gold-400 transition-colors">
                  +91-22-5555-0199
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <FiMail className="text-gold-500 text-lg flex-shrink-0" />
                <a href="mailto:contact@apex-partners.com" className="hover:text-gold-400 transition-colors">
                  contact@apex-partners.com
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <FiClock className="text-gold-500 text-lg flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-xs text-slate-500">Weekend Consultation by Booking</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Apex & Partners. All Rights Reserved. Designed for Excellence.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#cookies" className="hover:text-slate-300 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-navy-900 border border-gold-500/20 text-gold-500 rounded-full flex items-center justify-center shadow-gold-glow hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 hover:-translate-y-1 active:scale-95 transition-all duration-300"
          aria-label="Back to Top"
        >
          <FiArrowUp className="text-lg animate-pulse" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
