import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAward, FiTarget, FiActivity } from 'react-icons/fi';

const milestones = [
  {
    year: '2011',
    title: 'Firm Foundation',
    desc: 'Established headquarters in BKC, Mumbai, serving early-stage enterprises in corporate taxation and compliance.',
  },
  {
    year: '2016',
    title: 'Audit & Forensic Audit Division',
    desc: 'Expanded capability to statutory auditing, forensic analysis, and fraud-detection services for listed companies.',
  },
  {
    year: '2021',
    title: 'Global Wealth & M&A advisory',
    desc: 'Launched specialized divisions for cross-border mergers, offshore structuring, and institutional asset management.',
  },
  {
    year: '2026',
    title: 'Digital & Automated Fin-Compliance',
    desc: 'Pioneered custom AI-powered cloud audit models to streamline regulatory GST compliance for next-gen technology giants.',
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 bg-navy-950 overflow-hidden border-t border-white/5"
    >
      {/* Background Decor Blurs */}
      <div className="absolute w-[450px] h-[450px] bg-navy-900/40 rounded-full glow-point -bottom-[150px] -right-[100px]" />
      <div className="absolute w-[400px] h-[400px] bg-gold-950/5 rounded-full glow-point -top-[150px] -left-[100px] animate-pulse-subtle" />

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
            Our Profile
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Engineering Financial Trust Since 2011
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto mt-6"
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Corporate Trust Narrative & Mission/Vision */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4 text-left"
            >
              <h3 className="text-2xl font-bold font-display text-slate-200">
                Pioneering Financial Stewardship & Integrity
              </h3>
              <p className="text-slate-300 leading-relaxed font-body">
                At Apex & Partners, we believe that world-class financial advisory is not just about calculations — it is about strategic enablement, meticulous governance, and long-term trust. 
              </p>
              <p className="text-slate-400 text-sm leading-relaxed font-body">
                As certified Chartered Accountants, our expert team collaborates with multinational conglomerates, listed corporations, and high-growth technology firms to navigate regulatory landscapes and unlock robust growth.
              </p>
            </motion.div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl shadow-gold-glow">
                  <FiTarget />
                </div>
                <h4 className="font-display font-semibold text-slate-200 text-base">
                  Our Mission
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  To provide absolute auditing independence, precision compliance solutions, and bespoke advisory to maximize shareholder wealth.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl shadow-gold-glow">
                  <FiActivity />
                </div>
                <h4 className="font-display font-semibold text-slate-200 text-base">
                  Our Vision
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  To remain a trusted globally-recognized elite advisory hub, bridging traditional fiduciary care with advanced digital asset tracking.
                </p>
              </motion.div>
            </div>

            {/* Trust Checkmarks */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-3 text-left mt-2"
            >
              {[
                'Statutory Audits recognized by major stock exchanges and global banks',
                'Tax litigation specialists with over 98% favorable tax assessment rate',
                'Advanced security protocols protecting sensitive corporate files and bookkeeping databases'
              ].map((point, index) => (
                <div key={index} className="flex gap-3 items-start text-sm text-slate-300">
                  <FiCheckCircle className="text-gold-500 flex-shrink-0 mt-0.5 text-base" />
                  <span>{point}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Experience Gauge & Milestone Timeline */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            {/* Elegant Large Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-navy-900 via-navy-900 to-gold-950/20 border border-gold-500/15 flex flex-col sm:flex-row items-center gap-6 text-left"
            >
              <div className="w-24 h-24 rounded-full border-4 border-gold-500/30 border-t-gold-500 flex flex-col items-center justify-center text-center animate-pulse-subtle">
                <span className="font-display font-bold text-3xl text-gold-400">15+</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Years</span>
              </div>
              <div className="flex-1">
                <h4 className="font-display font-semibold text-gold-400 text-lg flex items-center gap-2">
                  <FiAward /> Legacy of Integrity
                </h4>
                <p className="text-slate-300 text-sm mt-1.5 leading-relaxed">
                  Over a decade and a half of absolute precision in auditing corporate portfolios. Rated A+ by client CFOs for strategic clarity.
                </p>
              </div>
            </motion.div>

            {/* Vertical Milestones Timeline */}
            <div className="relative pl-6 sm:pl-8 border-l border-white/10 flex flex-col gap-8 text-left">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex flex-col gap-1.5"
                >
                  {/* Bullet Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 bg-navy-950 border-2 border-gold-500 rounded-full flex items-center justify-center shadow-gold-glow" />

                  {/* Year Tag */}
                  <span className="font-display font-bold text-xs uppercase tracking-widest text-gold-500">
                    {milestone.year}
                  </span>
                  
                  {/* Card Body */}
                  <h4 className="font-display font-semibold text-slate-100 text-base">
                    {milestone.title}
                  </h4>
                  
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                    {milestone.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
