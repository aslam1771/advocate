import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, GraduationCap, Medal } from 'lucide-react';

const achievementsList = [
  {
    icon: <GraduationCap className="h-5 w-5 text-gold" />,
    title: "University Rank #1 & Gold Medalist",
    subtitle: "Government Law College, Ernakulam (LL.B. Batch)",
    desc: "Graduated at the top of the LL.B. batch with First Class and exceptional academic honors. Awarded the college Gold Medal for Excellence in Jurisprudence and Constitutional Law.",
    outcome: "Academic Excellence: Ranked 1st in University Cohort"
  },
  {
    icon: <Trophy className="h-5 w-5 text-gold" />,
    title: "Department Sports Captain & Leadership",
    subtitle: "College Sports Committee",
    desc: "Elected as the Department Sports Captain. Successfully led the college cricket and football teams to multiple inter-collegiate championships, and coordinated all-Kerala collegiate sports events.",
    outcome: "Leadership: Managed 5+ mega events, Cricket Team Captain"
  },
  {
    icon: <Medal className="h-5 w-5 text-gold" />,
    title: "Best Advocate Award",
    subtitle: "All Kerala State Moot Court Competition",
    desc: "Adjudged 'Best Advocate' by sitting High Court judges for representing complex constitutional legal arguments, civil pleadings, and presenting outstanding advocacy skills.",
    outcome: "Advocacy Honors: 1st Place among 40+ law institutions"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative bg-navy-900 py-20 lg:py-24 overflow-hidden border-t border-gold/10">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-navy-950 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-gold uppercase">Credentials & Background</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
            Achievements & Accolades
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-navy-300 mt-4 max-w-md mx-auto">
            A history of excellence, leadership, and distinction from academic roots to professional legal practice.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-gold/20 ml-4 md:ml-32 space-y-12 py-4">
          {achievementsList.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Icon bubble on the timeline */}
              <div className="absolute -left-[18px] top-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-navy-950 border border-gold text-gold shadow-lg z-10">
                {item.icon}
              </div>

              {/* Step indicator on the left for larger displays */}
              <div className="hidden md:block absolute -left-32 top-2.5 w-24 text-right text-xs font-bold text-gold uppercase tracking-wider">
                Distinction #{idx + 1}
              </div>

              {/* Achievement Card Content */}
              <div className="bg-navy-950 border border-white/5 hover:border-gold/20 p-6 sm:p-8 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <span className="md:hidden inline-block text-[10px] font-bold text-gold uppercase tracking-widest mb-1">
                  Distinction #{idx + 1}
                </span>
                
                <span className="block text-[10px] font-bold text-gold/60 uppercase tracking-widest">
                  {item.subtitle}
                </span>
                
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-xs sm:text-sm leading-relaxed text-navy-300 font-sans">
                  {item.desc}
                </p>

                {/* Outcome Badge */}
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center">
                  <span className="inline-block text-[11px] font-mono text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-900/30 px-3 py-1 rounded">
                    {item.outcome}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
