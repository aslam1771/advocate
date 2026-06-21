import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle, Clock, CheckCircle2, TrendingUp, KeyRound } from 'lucide-react';

const reasons = [
  {
    icon: <TrendingUp className="h-6 w-6 text-gold" />,
    title: "12+ Years Experience",
    desc: "A proven history of litigation and appellate representation in Cochin High Court and local sessions courts."
  },
  {
    icon: <CheckCircle2 className="h-6 w-6 text-gold" />,
    title: "Personalized Legal Strategy",
    desc: "Every case receives an individual evaluation. We draft customized legal briefs built to secure your interests."
  },
  {
    icon: <MessageCircle className="h-6 w-6 text-gold" />,
    title: "Transparent Communication",
    desc: "We explain legal terminology in plain language. You receive routine case updates and clear fee breakdowns."
  },
  {
    icon: <KeyRound className="h-6 w-6 text-gold" />,
    title: "Confidential Consultations",
    desc: "We enforce strict attorney-client privilege. Your personal facts, documentation, and issues are completely secured."
  },
  {
    icon: <Clock className="h-6 w-6 text-gold" />,
    title: "Timely Legal Assistance",
    desc: "Quick turnaround for legal audits, agreement drafting, bail requests, and replies to government notices."
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-gold" />,
    title: "Proven Track Record",
    desc: "Over 750 successful matters resolved through trial verdicts, appeal overrides, or amicable settlement terms."
  }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="why-choose-us" className="relative bg-slate-50 py-20 lg:py-24 overflow-hidden">
      {/* Decorative ambient elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-gold uppercase font-mono">Our Core Commitments</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
            Why Client Trust Us
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-slate-500 mt-4 max-w-md mx-auto">
            Upholding professional ethics and delivering results-driven advocacy for every client matter.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-white border border-navy-100 hover:border-gold/30 p-6 sm:p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-left flex flex-col justify-start"
            >
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gold/10 border border-gold/15 mb-5">
                {reason.icon}
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-navy-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-500 font-sans">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic callout box for a trust booster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 max-w-3xl mx-auto rounded-lg border border-gold/25 bg-navy-900 p-6 sm:p-8 text-center text-white shadow-xl"
        >
          <h3 className="font-serif text-lg sm:text-xl font-medium text-gold mb-2">
            Need Immediate Legal Representation?
          </h3>
          <p className="text-xs text-navy-200 mb-6 max-w-lg mx-auto">
            Legal conflicts escalate quickly. Secure your rights and assets by consulting with an experienced advocate today.
          </p>
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded bg-gold hover:bg-gold-hover text-navy-950 font-bold uppercase tracking-wider text-xs px-5 py-3 transition-colors shadow-lg cursor-pointer"
          >
            Schedule Consultation Now
          </a>
        </motion.div>

      </div>
    </section>
  );
}
