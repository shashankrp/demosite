import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiUser } from 'react-icons/fi';

const reviews = [
  {
    name: 'Rajesh Singhania',
    role: 'CFO, Vanguard India Group',
    rating: 5,
    text: 'Apex & Partners completely restructured our corporate GST filing. Their absolute audit independence and governance checks gave our board total security. A highly recommended elite corporate partner.'
  },
  {
    name: 'Sarah Jenkins',
    role: 'Managing Director, Horizon Global',
    rating: 5,
    text: 'Their tax optimization structures saved our firm massive capital gains liabilities during our Series-B BKC corporate restructuring. Their advisory team is incredibly professional and responsive.'
  },
  {
    name: 'Vikramaditya Goel',
    role: 'Managing Partner, BKC Capitals',
    rating: 5,
    text: 'For statutory independent audits and secretarial MCA compliance management, Apex is the absolute gold standard in Mumbai. We trust their assessments completely for our quarterly reports.'
  },
  {
    name: 'Priya Sharma',
    role: 'COO, Quantum Tech Ventures',
    rating: 5,
    text: 'Apex integrated advanced cloud tax compliance checks into our payment gateway architectures, automating GST ledger filing and billing sweeps. Meticulous, fast, and incredibly secure.'
  },
  {
    name: 'Aditya Mehta',
    role: 'Chairman, Birla & Sons Realties',
    rating: 5,
    text: 'Their strategic corporate advisory restructured our joint venture holding models in record time. Absolute financial architects who understand cross-border corporate law.'
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Head of Treasury, Trinity Alliance',
    rating: 5,
    text: 'Outsourcing our statutory compliance management and director liability shield reviews to Apex & Partners has been our best financial decision. Professionalism at its absolute peak.'
  }
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative py-28 bg-navy-950 overflow-hidden border-t border-white/5"
    >
      {/* Glow Blurs */}
      <div className="absolute w-[500px] h-[500px] bg-navy-900/30 rounded-full glow-point -top-[150px] -right-[150px]" />
      <div className="absolute w-[400px] h-[400px] bg-gold-950/5 rounded-full glow-point -bottom-[150px] -left-[150px] animate-pulse-subtle" />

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
            Client Endorsements
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Endorsed by Top Corporate CFOs
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto mt-6"
          />
        </div>

        {/* Continuous Infinite Scrolling Marquee */}
        <div className="w-full relative overflow-visible mt-12 py-4">
          <div className="marquee-container">
            {/* First Set of Review Cards */}
            <div className="marquee-content animate-marquee">
              {reviews.map((review, index) => (
                <div
                  key={`marq1-${index}`}
                  className="w-[300px] sm:w-[380px] p-6 sm:p-8 rounded-2xl bg-navy-900 border border-white/5 shadow-glass flex flex-col justify-between text-left flex-shrink-0 relative overflow-hidden group hover:border-gold-500/15 hover:shadow-gold-glow transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-4 text-gold-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <FiStar key={i} className="fill-current text-xs sm:text-sm" />
                      ))}
                    </div>
                    {/* Text */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-body italic mb-6">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Profile Row */}
                  <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="w-10 h-10 rounded-full bg-navy-950 border border-white/10 flex items-center justify-center text-slate-400 text-lg group-hover:border-gold-500/25 group-hover:text-gold-400 transition-colors">
                      <FiUser />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-slate-200 text-sm group-hover:text-gold-400 transition-colors">
                        {review.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Repeated Set of Review Cards for Seamless Loop */}
            <div className="marquee-content animate-marquee" aria-hidden="true">
              {reviews.map((review, index) => (
                <div
                  key={`marq2-${index}`}
                  className="w-[300px] sm:w-[380px] p-6 sm:p-8 rounded-2xl bg-navy-900 border border-white/5 shadow-glass flex flex-col justify-between text-left flex-shrink-0 relative overflow-hidden group hover:border-gold-500/15 hover:shadow-gold-glow transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-4 text-gold-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <FiStar key={i} className="fill-current text-xs sm:text-sm" />
                      ))}
                    </div>
                    {/* Text */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-body italic mb-6">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Profile Row */}
                  <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="w-10 h-10 rounded-full bg-navy-950 border border-white/10 flex items-center justify-center text-slate-400 text-lg group-hover:border-gold-500/25 group-hover:text-gold-400 transition-colors">
                      <FiUser />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-slate-200 text-sm group-hover:text-gold-400 transition-colors">
                        {review.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
