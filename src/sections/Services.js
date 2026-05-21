import React from 'react';
import { motion } from 'framer-motion';
import {
  FiTrendingUp,
  FiFileText,
  FiBriefcase,
  FiShield,
  FiBookOpen,
  FiPieChart,
  FiCheckSquare,
  FiUsers,
  FiArrowUpRight
} from 'react-icons/fi';

const services = [
  {
    icon: <FiTrendingUp />,
    title: 'Tax Consulting & planning',
    desc: 'Bespoke corporate tax structures and strategic filing mechanisms designed to mitigate liabilities and optimize net returns.',
    badge: 'Enterprise'
  },
  {
    icon: <FiFileText />,
    title: 'GST Filings & Advisory',
    desc: 'Seamless goods and services tax reconciliation, active filing pipelines, audit preparations, and continuous compliance reviews.',
    badge: 'Popular'
  },
  {
    icon: <FiBriefcase />,
    title: 'Company Setup & Registration',
    desc: 'End-to-end legal incorporation for Private Limiteds, LLPs, Joint Ventures, and wholly-owned foreign subsidiaries.',
    badge: 'Foundational'
  },
  {
    icon: <FiShield />,
    title: 'Statutory & Forensic Audit',
    desc: 'Rigorous and independent audit reviews offering absolute transparency to stock exchanges, banks, and corporate stakeholders.',
    badge: 'Fiduciary'
  },
  {
    icon: <FiBookOpen />,
    title: 'Corporate Bookkeeping',
    desc: 'High-end accounting outsourcing, real-time ledger maintenance, payroll management, and active CFO dashboard reports.',
    badge: 'Outsourced'
  },
  {
    icon: <FiPieChart />,
    title: 'Financial & Growth Advisory',
    desc: 'Capital budgeting, cash flow forecasting, debt restructuring, and structured financing to prepare enterprises for capital scaling.',
    badge: 'Institutional'
  },
  {
    icon: <FiCheckSquare />,
    title: 'Compliance Management',
    desc: 'Systematic MCA fillings, regulatory board approvals, annual filings, secretarial audits, and direct tax compliance audits.',
    badge: 'Mandatory'
  },
  {
    icon: <FiUsers />,
    title: 'Strategic Business Consulting',
    desc: 'Mergers and acquisitions, valuations, corporate restructuring, joint ventures advisory, and global tax planning.',
    badge: 'Strategic'
  }
];

const Services = () => {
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
      id="services"
      className="relative py-28 bg-navy-900 overflow-hidden border-t border-white/5"
    >
      {/* Dynamic Glow Accents */}
      <div className="absolute w-[450px] h-[450px] bg-navy-950/80 rounded-full glow-point -top-[100px] -right-[50px]" />
      <div className="absolute w-[350px] h-[350px] bg-gold-950/10 rounded-full glow-point -bottom-[100px] -left-[50px] animate-pulse-subtle" />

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
            Exquisite Portfolio
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Practice Areas & Advisory
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[2px] w-24 bg-gradient-to-r from-gold-500 to-gold-300 mx-auto mt-6"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group p-8 rounded-2xl bg-navy-950 border border-white/5 shadow-glass hover:border-gold-500/25 hover:shadow-gold-glow flex flex-col justify-between text-left relative transition-all duration-300 overflow-hidden"
            >
              {/* Card Corner Subtle Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Header Row */}
                <div className="flex justify-between items-start mb-6">
                  {/* Icon Block */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-900 to-navy-800 border border-white/5 text-gold-400 flex items-center justify-center text-2xl shadow-inner group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950 group-hover:scale-105 transition-all duration-300">
                    {service.icon}
                  </div>
                  {/* Type Badge */}
                  <span className="text-[9px] uppercase tracking-wider bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-400 font-semibold group-hover:border-gold-500/20 group-hover:text-gold-400 transition-colors">
                    {service.badge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="font-display font-semibold text-slate-200 text-lg mb-3 tracking-wide group-hover:text-gold-400 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed font-body group-hover:text-slate-300 transition-colors duration-300">
                  {service.desc}
                </p>
              </div>

              {/* Bottom Interactive Trigger */}
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="mt-8 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-gold-400 group-hover:text-gold-400 group-hover:translate-x-1.5 transition-all duration-300"
              >
                Inquire Service <FiArrowUpRight className="text-sm" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
