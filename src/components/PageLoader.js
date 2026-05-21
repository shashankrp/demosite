import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrendingUp } from 'react-icons/fi';

const PageLoader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800); // 1.8 seconds loading screen
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] bg-navy-950 flex flex-col items-center justify-center"
        >
          {/* Subtle background glow */}
          <div className="absolute w-[300px] h-[300px] bg-gold-950/10 rounded-full glow-point blur-2xl" />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6 z-10"
          >
            {/* Spinning Gold Emblem */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center text-navy-950 shadow-gold-glow-lg"
            >
              <FiTrendingUp className="text-3xl" />
            </motion.div>
            
            {/* Branding Text */}
            <div className="flex flex-col items-center">
              <h2 className="font-display font-bold text-2xl tracking-widest text-slate-100">
                APEX & PARTNERS
              </h2>
              <p className="text-xs text-gold-500 tracking-[0.3em] font-semibold mt-1 uppercase">
                Chartered Accountants
              </p>
            </div>
            
            {/* Elegant loading bar */}
            <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden mt-4">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-full h-full bg-gradient-to-r from-transparent via-gold-500 to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
