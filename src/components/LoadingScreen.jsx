import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale } from 'lucide-react';

export default function LoadingScreen({ startApp }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setVisible(false);
            if (startApp) startApp();
          }, 600); // Small delay for the final fade
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [startApp]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-900 text-white"
        >
          <div className="relative flex flex-col items-center max-w-xs text-center">
            {/* Animated Logo Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold/30 bg-navy-950/50 p-5 gold-glow"
            >
              <motion.div
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Scale className="h-12 w-12 text-gold" />
              </motion.div>
              
              {/* Outer Pulsing Ring */}
              <span className="absolute inset-0 rounded-full border border-gold/10 animate-ping opacity-30"></span>
            </motion.div>

            {/* Advocate Brand Text */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-serif text-2xl tracking-wider text-gold font-semibold uppercase"
            >
              Arun Menon
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-1 text-xs tracking-widest text-navy-300 uppercase"
            >
              Senior Advocate & Legal Consultant
            </motion.p>

            {/* Loading Bar */}
            <div className="relative mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-navy-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
                className="absolute top-0 bottom-0 left-0 bg-gold"
              />
            </div>
            
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-2 text-[10px] tracking-widest text-gold/60 font-mono"
            >
              {Math.min(progress, 100)}% SECURING CONNECTION
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
