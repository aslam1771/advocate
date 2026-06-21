import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scrolling to modify navbar visual density
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'FAQs', href: '#faqs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-nav py-3 shadow-lg'
            : 'bg-navy-900/60 backdrop-blur-sm py-5 border-b border-white/5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <a href="#home" className="flex items-center space-x-2 group">
              <Scale className="h-7 w-7 text-gold transition-transform duration-300 group-hover:rotate-12" />
              <div className="flex flex-col">
                <span className="font-serif text-lg md:text-xl font-bold tracking-wider text-white uppercase group-hover:text-gold transition-colors duration-300">
                  Arun Menon
                </span>
                <span className="text-[9px] tracking-widest text-gold uppercase -mt-1 font-medium">
                  Senior Advocate
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm tracking-wide text-navy-200 transition-colors duration-300 hover:text-gold py-1 uppercase font-medium group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Call To Action Buttons (Desktop) */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:+919876543210"
                className="flex items-center space-x-1 text-sm text-navy-200 hover:text-gold transition-colors duration-300"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded border border-gold bg-gold/10 px-5 py-2 text-xs font-semibold tracking-wider text-gold hover:bg-gold hover:text-navy-900 transition-all duration-300 uppercase shadow-sm hover:shadow-md"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center lg:hidden">
              <a
                href="tel:+919876543210"
                className="p-2 mr-2 text-navy-200 hover:text-gold transition-colors"
                aria-label="Call Now"
              >
                <Phone className="h-5 w-5 text-gold" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-navy-200 hover:text-white focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6 text-gold" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] z-30 lg:hidden border-b border-gold/20 bg-navy-900/98 shadow-2xl backdrop-blur-xl"
          >
            <div className="px-4 py-6 space-y-4 max-w-md mx-auto">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-base font-medium text-navy-200 hover:text-gold uppercase tracking-wider py-2 border-b border-white/5"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              
              <div className="pt-4 flex flex-col space-y-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center space-x-2 rounded bg-navy-950 border border-white/10 px-4 py-3 text-sm text-navy-200 hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  <span>Call: +91 98765 43210</span>
                </a>
                <a
                  href="#booking"
                  onClick={() => setIsOpen(false)}
                  className="block text-center rounded bg-gold px-4 py-3 text-sm font-semibold tracking-wider text-navy-900 uppercase shadow-lg"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
