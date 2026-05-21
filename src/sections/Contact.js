import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiClock, FiCheck, FiSend, FiLoader } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error'

  const validateField = (name, value) => {
    let error = '';
    if (name === 'name') {
      if (!value.trim()) error = 'Name is required';
      else if (value.trim().length < 2) error = 'Name must be at least 2 characters';
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) error = 'Email is required';
      else if (!emailRegex.test(value)) error = 'Provide a valid business email';
    } else if (name === 'phone') {
      const phoneRegex = /^[0-9+() -]{10,15}$/;
      if (!value.trim()) error = 'Phone number is required';
      else if (!phoneRegex.test(value.trim())) error = 'Provide a valid 10-15 digit phone number';
    } else if (name === 'message') {
      if (!value.trim()) error = 'Message is required';
      else if (value.trim().length < 10) error = 'Message must specify at least 10 characters';
    }
    return error;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear errors on change
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const formErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) formErrors[key] = error;
    });

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API request to secure backend portal
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-navy-900 overflow-hidden border-t border-white/5"
    >
      {/* Background Glows */}
      <div className="absolute w-[500px] h-[500px] bg-navy-950/80 rounded-full glow-point -bottom-[150px] -right-[150px]" />
      <div className="absolute w-[400px] h-[400px] bg-gold-950/5 rounded-full glow-point -top-[150px] -left-[150px] animate-pulse-subtle" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-gold-500 font-display font-semibold text-xs tracking-[0.3em] uppercase mb-3"
          >
            Secure Consultation
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Private Advisory Portal
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto mt-6"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 sm:p-10 rounded-3xl bg-navy-950 border border-white/5 shadow-glass text-left relative overflow-hidden"
            >
              {/* Submission Status Notifications */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="p-4 mb-6 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0 text-sm">
                      <FiCheck />
                    </div>
                    <span>Private session registered. A senior partner will contact you via secure voice call within 2 hours.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="font-display font-semibold text-slate-150 text-xl mb-6 tracking-wide border-b border-white/5 pb-4">
                Private Advisory Briefing
              </h3>

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                
                {/* Name Field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-slate-400 font-semibold font-display">
                    Full Legal Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Rajesh Singhania"
                    className={`w-full px-4 py-3.5 rounded-xl bg-navy-900 border text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500/30 transition-all ${
                      errors.name ? 'border-red-500/50' : 'border-white/5 focus:border-gold-500'
                    }`}
                  />
                  {errors.name && <span className="text-[11px] text-red-400 font-semibold">{errors.name}</span>}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-slate-400 font-semibold font-display">
                      Business Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. rajesh@vanguard.com"
                      className={`w-full px-4 py-3.5 rounded-xl bg-navy-900 border text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500/30 transition-all ${
                        errors.email ? 'border-red-500/50' : 'border-white/5 focus:border-gold-500'
                      }`}
                    />
                    {errors.email && <span className="text-[11px] text-red-400 font-semibold">{errors.email}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs uppercase tracking-widest text-slate-400 font-semibold font-display">
                      Secure Phone Number
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 98200 12345"
                      className={`w-full px-4 py-3.5 rounded-xl bg-navy-900 border text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500/30 transition-all ${
                        errors.phone ? 'border-red-500/50' : 'border-white/5 focus:border-gold-500'
                      }`}
                    />
                    {errors.phone && <span className="text-[11px] text-red-400 font-semibold">{errors.phone}</span>}
                  </div>
                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-slate-400 font-semibold font-display">
                    Advisory Case Summary
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Outline your statutory case, tax audit requirements, or holding structure challenges..."
                    className={`w-full px-4 py-3.5 rounded-xl bg-navy-900 border text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500/30 transition-all resize-none ${
                      errors.message ? 'border-red-500/50' : 'border-white/5 focus:border-gold-500'
                    }`}
                  />
                  {errors.message && <span className="text-[11px] text-red-400 font-semibold">{errors.message}</span>}
                </div>

                {/* Submit Trigger */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-display font-semibold uppercase tracking-wider text-xs sm:text-sm text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-gold-glow flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <FiLoader className="text-lg animate-spin" /> Securing Session Connection...
                    </>
                  ) : (
                    <>
                      <FiSend className="text-sm" /> Submit Secure Request
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Right Column: Office Cards & Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            {/* Quick Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-navy-950 border border-white/5 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl shadow-inner flex-shrink-0">
                  <FiPhone />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Voice Portal</p>
                  <a href="tel:+912255550199" className="text-sm font-semibold text-slate-200 hover:text-gold-400 transition-colors">
                    +91-22-5555-0199
                  </a>
                </div>
              </div>
              
              <div className="p-5 rounded-2xl bg-navy-950 border border-white/5 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl shadow-inner flex-shrink-0">
                  <FiMail />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Secure Mail</p>
                  <a href="mailto:contact@apex-partners.com" className="text-sm font-semibold text-slate-200 hover:text-gold-400 transition-colors">
                    contact@apex-partners.com
                  </a>
                </div>
              </div>
            </div>

            {/* Office Details Card */}
            <div className="p-6 rounded-2xl bg-navy-950 border border-white/5 flex flex-col gap-4">
              <h4 className="font-display font-semibold text-slate-200 text-sm tracking-widest uppercase border-b border-white/5 pb-2">
                Executive Offices
              </h4>
              <div className="flex gap-3 items-start text-xs sm:text-sm text-slate-300">
                <FiMapPin className="text-gold-500 text-lg flex-shrink-0 mt-0.5" />
                <span>502-504 Fortune Financial Towers, Bandra Kurla Complex, Mumbai, MH 400051</span>
              </div>
              <div className="flex gap-3 items-start text-xs sm:text-sm text-slate-300">
                <FiClock className="text-gold-500 text-lg flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-xs text-slate-500 mt-0.5">Closed on Stock Exchange Holidays</p>
                </div>
              </div>
            </div>

            {/* Interactive Vector Map Placeholder */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full aspect-[1.8/1] rounded-2xl bg-navy-950 border border-white/5 shadow-glass flex items-center justify-center overflow-hidden relative"
            >
              {/* Premium Vector Grid Map Graphic */}
              <svg viewBox="0 0 400 220" className="w-full h-full opacity-60">
                <defs>
                  <pattern id="dotPattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="8" cy="8" r="0.8" fill="rgba(255, 255, 255, 0.08)" />
                  </pattern>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0e1329" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Dot grid */}
                <rect width="100%" height="100%" fill="url(#dotPattern)" />

                {/* Stylized road lanes/contours */}
                <path d="M-20,100 Q150,80 420,130" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="none" />
                <path d="M100,-20 Q120,110 90,240" stroke="rgba(255,255,255,0.03)" strokeWidth="6" fill="none" />
                <path d="M280,-20 Q260,110 320,240" stroke="rgba(255,255,255,0.02)" strokeWidth="12" fill="none" />

                {/* Main district contour outline */}
                <path d="M 60 40 L 150 30 L 260 70 L 320 160 L 210 190 L 90 140 Z" stroke="rgba(212,175,55,0.12)" strokeWidth="1.5" fill="none" />

                {/* Coordinates labels */}
                <text x="70" y="60" fill="rgba(255,255,255,0.15)" fontSize="7" fontFamily="sans-serif">BKC ROAD</text>
                <text x="210" y="160" fill="rgba(255,255,255,0.15)" fontSize="7" fontFamily="sans-serif">FINANCIAL AVE</text>

                {/* Gold glowing coordinate marker */}
                <circle cx="210" cy="110" r="30" fill="url(#mapGlow)" />
                <circle cx="210" cy="110" r="8" fill="#d4af37" className="animate-ping" style={{ transformOrigin: '210px 110px', animationDuration: '3s' }} />
                <circle cx="210" cy="110" r="4" fill="#d4af37" />

                {/* Location Tooltip Bubble */}
                <g transform="translate(145, 60)">
                  <rect width="130" height="30" rx="6" fill="rgba(14, 19, 41, 0.9)" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1" />
                  <text x="65" y="18" fill="#d4af37" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                    Fortune Financial Towers
                  </text>
                </g>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
