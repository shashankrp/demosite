import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrendingUp, FiPieChart, FiPercent, FiShield, FiCheckCircle } from 'react-icons/fi';

const planningPillars = [
  {
    id: 'wealth',
    icon: <FiTrendingUp />,
    title: 'Wealth & Asset Allocation',
    desc: 'Structured asset growth plans aligning liquidity demands with maximum equity returns. We establish tailored holding vehicles and investment flow designs to build generational corporate wealth.',
    features: [
      'Tailored holding structures and trust models',
      'Optimized tax exposure on liquidity drawdowns',
      'Unified tracking systems for diversified corporate assets'
    ]
  },
  {
    id: 'retirement',
    icon: <FiPieChart />,
    title: 'Retirement & Succession',
    desc: 'Transition models designed to secure your founders equity and pass management control smoothly. We build pension structures, tax-sheltered annuities, and trust structures to guarantee your legacy.',
    features: [
      'Bespoke founder succession roadmaps',
      'Structured corporate exit and liquidation schemes',
      'Highly tax-optimized corporate pension setups'
    ]
  },
  {
    id: 'investment',
    icon: <FiPercent />,
    title: 'Institutional Investment Advisory',
    desc: 'Professional allocation advice based on absolute capital preservation and steady cash flow yields. We guide decisions on treasury investments, startup acquisitions, and venture fund deployments.',
    features: [
      'Treasury allocation optimization blueprints',
      'Strict corporate vetting and valuation audits',
      'Tailored private equity & debt deployment pipelines'
    ]
  },
  {
    id: 'risk',
    icon: <FiShield />,
    title: 'Corporate Risk Mitigation',
    desc: 'Hedging matrices to protect direct cash flow against extreme market fluctuations. We analyze debt ratios, foreign exchange exposures, supply chain dependencies, and director liabilities.',
    features: [
      'Comprehensive debt-equity optimization audits',
      'Directors & Officers (D&O) liability shield advice',
      'Direct hedging strategies for foreign exchange risk'
    ]
  }
];

const FinancialPlanning = () => {
  const [activeTab, setActiveTab] = useState('wealth');
  const currentPillar = planningPillars.find((p) => p.id === activeTab);

  return (
    <section
      id="planning"
      className="relative py-28 bg-navy-900 overflow-hidden border-t border-white/5"
    >
      {/* Background Decorator Blurs */}
      <div className="absolute w-[450px] h-[450px] bg-navy-950/80 rounded-full glow-point -top-[100px] -left-[50px]" />
      <div className="absolute w-[350px] h-[350px] bg-gold-950/10 rounded-full glow-point -bottom-[100px] -right-[50px] animate-pulse-subtle" />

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
            Securing Legacies
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100"
          >
            Wealth & Financial Planning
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
          
          {/* Left Column: Interactive Pillars Tab Setup */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            
            {/* Nav Pill Tabs */}
            <div className="grid grid-cols-2 gap-3 w-full">
              {planningPillars.map((pillar) => (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`p-4 rounded-xl flex items-center gap-3 border text-sm font-semibold font-display transition-all duration-300 ${
                    activeTab === pillar.id
                      ? 'bg-gradient-to-br from-navy-900 to-navy-950 border-gold-500/30 text-gold-400 shadow-gold-glow'
                      : 'bg-navy-950/40 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-navy-950/60'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg transition-colors ${
                    activeTab === pillar.id ? 'bg-gold-500/10 text-gold-400 shadow-inner' : 'bg-white/5 text-slate-400'
                  }`}>
                    {pillar.icon}
                  </div>
                  <span>{pillar.title.split(' ')[0]} Pillar</span>
                </button>
              ))}
            </div>

            {/* Pillar Content Panel (Framer Motion) */}
            <div className="min-h-[280px] p-8 rounded-2xl bg-navy-950 border border-white/5 shadow-glass relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-5 relative z-10"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl shadow-gold-glow">
                      {currentPillar.icon}
                    </div>
                    <h3 className="font-display font-semibold text-slate-100 text-lg tracking-wide">
                      {currentPillar.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-body">
                    {currentPillar.desc}
                  </p>

                  <div className="flex flex-col gap-2 mt-2">
                    {currentPillar.features.map((feature, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-400">
                        <FiCheckCircle className="text-gold-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Animated Chart Dashboard */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full p-6 rounded-2xl bg-navy-950 border border-white/5 shadow-glass text-left relative overflow-hidden"
            >
              {/* Gold border accent top */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

              {/* Dashboard Header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="font-display font-semibold text-slate-200 text-sm tracking-widest uppercase">
                    Portfolio Growth Projection
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">Custom wealth allocation model</p>
                </div>
                <div className="text-right">
                  <span className="text-gold-400 font-display font-bold text-lg sm:text-xl text-gold-glow">
                    +240% CAGR
                  </span>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">5 Year Yield</p>
                </div>
              </div>

              {/* Custom SVG Responsive Line/Bar Chart */}
              <div className="relative w-full aspect-[4/3] max-h-[300px]">
                <svg viewBox="0 0 500 350" className="w-full h-full">
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="glowLineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#c5a059" />
                      <stop offset="50%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#aa7c11" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  <line x1="50" y1="50" x2="450" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="110" x2="450" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="170" x2="450" y2="170" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="230" x2="450" y2="230" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="290" x2="450" y2="290" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                  {/* Left Axis Labels */}
                  <text x="40" y="55" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">1.2M</text>
                  <text x="40" y="115" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">800K</text>
                  <text x="40" y="175" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">400K</text>
                  <text x="40" y="235" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">200K</text>
                  <text x="40" y="295" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">0</text>

                  {/* Vertical Columns / Bar Underlays (Growth Step bars) */}
                  <rect x="90" y="250" width="20" height="40" rx="3" fill="rgba(255,255,255,0.02)" />
                  <rect x="170" y="210" width="20" height="80" rx="3" fill="rgba(255,255,255,0.02)" />
                  <rect x="250" y="150" width="20" height="140" rx="3" fill="rgba(255,255,255,0.02)" />
                  <rect x="330" y="90" width="20" height="200" rx="3" fill="rgba(255,255,255,0.02)" />
                  <rect x="410" y="40" width="20" height="250" rx="3" fill="rgba(212,175,55,0.03)" />

                  {/* Bottom Timeline Labels */}
                  <text x="100" y="315" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">Yr 01</text>
                  <text x="180" y="315" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">Yr 02</text>
                  <text x="260" y="315" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">Yr 03</text>
                  <text x="340" y="315" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">Yr 04</text>
                  <text x="420" y="315" fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">Yr 05</text>

                  {/* Animated Spline Area Cover */}
                  <motion.path
                    d="M 100 250 L 180 210 L 260 150 L 340 90 L 420 40 L 420 290 L 100 290 Z"
                    fill="url(#goldGradient)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />

                  {/* Animated Spline Line */}
                  <motion.path
                    d="M 100 250 L 180 210 L 260 150 L 340 90 L 420 40"
                    fill="none"
                    stroke="url(#glowLineGradient)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: 'easeOut' }}
                  />

                  {/* Node Dots */}
                  <circle cx="100" cy="250" r="4.5" fill="#0e1329" stroke="#c5a059" strokeWidth="2" />
                  <circle cx="180" cy="210" r="4.5" fill="#0e1329" stroke="#d4af37" strokeWidth="2" />
                  <circle cx="260" cy="150" r="4.5" fill="#0e1329" stroke="#d4af37" strokeWidth="2" />
                  <circle cx="340" cy="90" r="4.5" fill="#0e1329" stroke="#d4af37" strokeWidth="2" />
                  <circle cx="420" cy="40" r="5.5" fill="#0e1329" stroke="#d4af37" strokeWidth="3" />
                </svg>
              </div>

              {/* Portfolio Key Details */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mt-4 text-xs">
                <div className="flex gap-2 items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-500 shadow-gold-glow" />
                  <span className="text-slate-400">Equity Asset Index</span>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                  <span className="text-slate-400">Conventional Bank Yield</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialPlanning;
