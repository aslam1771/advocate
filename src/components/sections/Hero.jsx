import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, ShieldCheck, Award } from 'lucide-react';
import portraitImg from '../../assets/arun-menon-portrait.png';
import bgImg from '../../assets/law-office-bg.png';

export default function Hero() {
  const specialties = ["Criminal Law", "Family Law", "Property Law", "Civil Litigation", "Notary Services"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-navy-950">
      {/* Background Image with Dark Premium Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImg} 
          alt="Law Office Background" 
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 animate-pulse-subtle"
          style={{ animationDuration: '8s' }}
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Decorative radial gradients for luxury feel */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-navy-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left space-y-6"
          >
            {/* Tagline */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5"
            >
              <Award className="h-4 w-4 text-gold" />
              <span className="text-xs font-semibold tracking-widest text-gold uppercase">
                Senior Advocate & Legal Consultant
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] text-shadow-gold"
            >
              Experienced Legal Representation <br />
              <span className="text-gold font-normal italic">You Can Trust</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-navy-200 font-sans max-w-xl leading-relaxed font-light"
            >
              Providing professional legal guidance and representation with integrity, dedication, and results-focused advocacy across Kerala for over 12+ years.
            </motion.p>

            {/* Core Practice Areas Checklist */}
            <motion.div 
              variants={itemVariants}
              className="pt-2"
            >
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-3">Practice Focus Areas:</h4>
              <div className="flex flex-wrap gap-2">
                {specialties.map((spec, i) => (
                  <span 
                    key={i} 
                    className="inline-block text-xs font-medium border border-white/10 bg-white/5 text-navy-200 px-3 py-1.5 rounded-sm hover:border-gold/30 transition-colors"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded bg-gold hover:bg-gold-hover px-6 py-3.5 text-sm font-bold tracking-wider text-navy-950 uppercase transition-all duration-300 shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Book Consultation
              </a>
              
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center rounded border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-all duration-300 hover:border-gold/30 cursor-pointer"
              >
                <Phone className="h-4 w-4 mr-2 text-gold animate-bounce" />
                Call Now
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Gold frame decoration */}
              <div className="absolute inset-4 border border-gold/40 transform translate-x-4 translate-y-4 z-0 rounded" />

              {/* Portrait Image wrapper */}
              <div className="relative z-10 overflow-hidden border border-white/10 rounded shadow-2xl bg-navy-900 aspect-[4/5]">
                <img 
                  src={portraitImg} 
                  alt="Advocate Arun Menon Portrait" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual Glass Overlay Details */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent p-6 text-left">
                  <div className="flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
                    <span className="text-[10px] tracking-wider font-mono text-gold uppercase">Currently Active in Courts</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mt-1">Advocate Arun Menon</h3>
                  <p className="text-xs text-navy-300">Enrollment No: K/1245/2014</p>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.9, type: "spring" }}
                className="absolute -top-4 -left-4 z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-navy-900 border-2 border-gold text-white shadow-2xl p-2"
              >
                <span className="font-serif text-xl font-bold text-gold">12+</span>
                <span className="text-[7px] font-bold text-navy-300 uppercase tracking-widest text-center">Years of Practice</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
