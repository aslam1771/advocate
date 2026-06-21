import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    // Show WhatsApp tooltip after 5 seconds of loading
    const timer = setTimeout(() => {
      setShowTooltip(true);
      // Automatically hide tooltip after 7 seconds
      const hideTimer = setTimeout(() => setShowTooltip(false), 7000);
      return () => clearTimeout(hideTimer);
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappNumber = "919876543210";
  const whatsappText = encodeURIComponent("Hello Advocate Arun Menon, I would like to schedule a legal consultation.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-4">
      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 border border-gold/40 text-gold shadow-lg hover:bg-gold hover:text-navy-950 transition-all duration-300 focus:outline-none"
            aria-label="Back to Top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <div className="relative flex items-center">
        {/* Tooltip Popup */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.9 }}
              className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-navy-900 px-4 py-2 text-xs text-white border border-gold/30 shadow-xl pointer-events-none"
            >
              <div className="flex flex-col">
                <span className="font-semibold text-gold">Need Legal Help?</span>
                <span className="text-[10px] text-navy-300">Chat with Advocate Arun Menon</span>
              </div>
              {/* Arrow */}
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 h-0 w-0 border-y-[6px] border-y-transparent border-l-[6px] border-l-navy-900" />
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none relative group"
          aria-label="Chat on WhatsApp"
        >
          {/* Animated Pulsing Ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping group-hover:animate-none opacity-75"></span>
          
          {/* Modern WhatsApp-like message icon */}
          <MessageSquare className="h-7 w-7 fill-white stroke-[#25D366] stroke-1" />
        </a>
      </div>
    </div>
  );
}
