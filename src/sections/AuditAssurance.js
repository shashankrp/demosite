import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiCheck, FiArrowRight, FiSliders, FiEye, FiCpu, FiFileText } from 'react-icons/fi';

const benefits = [
  'Absolute Stakeholder & Investor Trust',
  'Robust Alignment with MCA, SEBI, and RBI Directives',
  'Proactive Identification of Operational Risks & Leakages',
  'Enhanced Credit Ratings with Institutional Lenders',
  'Defense-grade Protection Against Financial Inconsistencies',
  'Clear Boardroom Diagnostics & Systemic Action Plans'
];

const auditSteps = [
  {
    step: '01',
    icon: <FiSliders />,
    title: 'Scope & Risk Mapping',
    desc: 'Formulating specific audit horizons, identifying materiality thresholds, and mapping custom industry risks.'
  },
  {
    step: '02',
    icon: <FiCpu />,
    title: 'Controls Evaluation',
    desc: 'Assessing your internal controls, accounting systems, database architectures, and data-integrity frameworks.'
  },
  {
    step: '03',
    icon: <FiEye />,
    title: 'Substantive Testing',
    desc: 'Executing ledger inspections, testing ledger transactions, verifying assets, and auditing compliance accounts.'
  },
  {
    step: '04',
    icon: <FiFileText />,
    title: 'Governance Report',
    desc: 'Formulating independent statutory audit opinions and sharing structured executive summaries with the board.'
  }
];

const AuditAssurance = () => {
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
      id="audit"
      className="relative py-28 bg-navy-950 overflow-hidden border-t border-white/5"
    >
      {/* Decorative Glow Elements */}
      <div className="absolute w-[500px] h-[500px] bg-navy-900/30 rounded-full glow-point -bottom-[150px] -left-[150px]" />
      <div className="absolute w-[400px] h-[400px] bg-gold-950/5 rounded-full glow-point -top-[150px] -right-[150px] animate-pulse-subtle" />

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
            Meticulous Governance
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Audit & Assurance Services
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto mt-6"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Scope & Benefits */}
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center text-2xl shadow-gold-glow mb-2">
                <FiShield />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-200">
                Independent Verifications, Meticulous Compliance
              </h3>
              <p className="text-slate-300 leading-relaxed font-body text-sm sm:text-base">
                In an era of intense corporate audit guidelines, we deliver independent and objective audits that protect your enterprise and provide total clarity to capital stakeholders.
              </p>
              <p className="text-slate-400 leading-relaxed font-body text-xs sm:text-sm">
                Our approach combines rigorous traditional testing pipelines with digital accounting ledger forensic sweeps. We ensure compliance errors are spotted, corrected, and optimized long before audits close.
              </p>
            </motion.div>

            {/* Checklist */}
            <div className="grid grid-cols-1 gap-3.5 w-full">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex gap-3 items-center text-slate-300 text-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center text-xs flex-shrink-0">
                    <FiCheck />
                  </div>
                  <span>{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Action Trigger */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-4"
            >
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="group px-6 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-gold-glow flex items-center gap-2 transition-all duration-300"
              >
                Request Audit Evaluation
                <FiArrowRight className="text-base group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Steps Infographic */}
          <div className="lg:col-span-7 relative">
            {/* Dashed Connecting Line in Background */}
            <div className="absolute left-[35px] top-12 bottom-12 w-[1px] border-l border-dashed border-gold-500/25 hidden sm:block z-0" />

            {/* Step Cards Grid */}
            <div className="flex flex-col gap-6 relative z-10">
              {auditSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-navy-900 border border-white/5 shadow-glass flex flex-col sm:flex-row gap-6 text-left items-start sm:items-center hover:border-gold-500/15 transition-all duration-300"
                >
                  {/* Step Emblem Node */}
                  <div className="flex items-center gap-4 flex-shrink-0">
                    {/* Index Bubble */}
                    <span className="font-display font-extrabold text-gold-500/30 text-3xl select-none">
                      {step.step}
                    </span>
                    {/* Icon Bubble */}
                    <div className="w-12 h-12 rounded-xl bg-navy-950 border border-white/5 text-gold-400 flex items-center justify-center text-xl shadow-inner shadow-black/20">
                      {step.icon}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex-1">
                    <h4 className="font-display font-semibold text-slate-200 text-base mb-1 tracking-wide">
                      {step.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-body">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuditAssurance;
