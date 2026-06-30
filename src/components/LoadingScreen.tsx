/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WebsiteConfig } from '../defaultConfig';

interface LoadingScreenProps {
  onComplete: () => void;
  config: WebsiteConfig;
}

export default function LoadingScreen({ onComplete, config }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Progress bar animation over 1.8 seconds (faster for snappier experience)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 15);

    // Fade out and trigger completion after 2.2 seconds total
    const timeout = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onComplete();
      }, 300); // Wait for fade-out animation to complete
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const brandText = config.loadingText || "SIMNANI ESTATES";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#071325] via-[#0b1f3a] to-[#122e54] text-white overflow-hidden"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          {/* Subtle slow spinning ambient glow behind the loader */}
          <div className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#d4af37]/10 to-transparent blur-3xl animate-pulse pointer-events-none" />

          <div className="z-10 flex flex-col items-center text-center max-w-md px-6">
            
            {/* 1. Brand Icon */}
            <motion.div
              id="loader-icon"
              initial={{ opacity: 0, scale: 0.5, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="mb-5 p-4 rounded-full bg-gradient-to-b from-white/10 to-white/0 border border-[#D4AF37]/30 shadow-[0_0_25px_rgba(212,175,55,0.15)] flex items-center justify-center min-w-[72px] min-h-[72px]"
            >
              {config.logoUrl ? (
                <img 
                  src={config.logoUrl} 
                  className="w-10 h-10 object-contain rounded-md" 
                  alt="Company Logo" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-3xl font-sans select-none">{config.loadingLogo || '🏠'}</span>
              )}
            </motion.div>

            {/* 2. Letter-by-letter reveal + Gold light sweep */}
            <div className="relative mb-3 flex justify-center flex-wrap overflow-hidden py-1">
              {brandText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + index * 0.03,
                    duration: 0.4,
                    ease: 'easeOut',
                  }}
                  className={`text-2xl sm:text-3xl font-bold tracking-wider font-sans select-none inline-block ${
                    char === " " ? "mx-1.5" : "text-white"
                  }`}
                >
                  {char}
                </motion.span>
              ))}

              {/* 3. Gold light sweep animation passing through */}
              <motion.div
                className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent -skew-x-20 pointer-events-none"
                initial={{ left: '-50%' }}
                animate={{ left: '150%' }}
                transition={{
                  delay: 1.0,
                  duration: 1.0,
                  ease: 'easeInOut'
                }}
              />
            </div>

            {/* 4. Taglines - Buy • Sell • Rent */}
            <motion.div
              id="loader-tagline-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="text-[#D4AF37] font-semibold text-sm tracking-[0.3em] uppercase mb-4 font-mono text-center"
            >
              {config.loadingSubtext || 'Buy • Sell • Rent'}
            </motion.div>

            <motion.p
              id="loader-tagline-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="text-gray-300 font-sans text-xs tracking-wider mb-8 uppercase text-center"
            >
              Trusted Property Consultants in {config.operatingArea || 'Raipur'}
            </motion.p>

            {/* 5. Progress bar filled 0% to 100% */}
            <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-2">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-amber-300 shadow-[0_0_8px_#D4AF37]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Progress counter */}
            <motion.span
              id="loader-percentage"
              className="text-[10px] font-mono tracking-widest text-[#D4AF37]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.2 }}
            >
              {progress}%
            </motion.span>

          </div>

          {/* Luxury background particles - subtle slow-moving custom stars */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute top-[20%] left-[10%] w-1 h-1 bg-white rounded-full animate-ping duration-1000" />
            <div className="absolute top-[40%] right-[15%] w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse duration-2000" />
            <div className="absolute bottom-[25%] left-[25%] w-0.5 h-0.5 bg-white rounded-full opacity-60" />
            <div className="absolute bottom-[10%] right-[30%] w-1 h-1 bg-white rounded-full animate-pulse duration-1500" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
