import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Users, Home, FileText, CheckSquare, MessageSquare, ArrowRight, X } from 'lucide-react';

const practices = [
  {
    id: "criminal",
    icon: <Shield className="h-6 w-6 text-gold" />,
    title: "Criminal Law",
    desc: "Vigorous legal defense and representation in criminal proceedings, cyber offences, and bail negotiations.",
    details: ["Bail & Anticipatory Bail Applications", "Criminal Defense in Trial Courts", "Cyber Crime & Online Fraud Matters", "Police Complaint Filing & Quashing Petitions"],
    matterSelect: "Criminal Law"
  },
  {
    id: "family",
    icon: <Users className="h-6 w-6 text-gold" />,
    title: "Family Law",
    desc: "Empathetic guidance and legal advocacy for family disputes, divorce, child custody, and settlements.",
    details: ["Divorce & Mutual Consent Petitions", "Child Custody & Visitation Rights", "Maintenance & Alimony Claims", "Domestic Violence & Family Settlements"],
    matterSelect: "Family Law"
  },
  {
    id: "property",
    icon: <Home className="h-6 w-6 text-gold" />,
    title: "Property Law",
    desc: "Securing property transactions, verifying documentation, and representing clients in land ownership conflicts.",
    details: ["Legal Title Verification Reports", "Land & Boundary Disputes", "Sale Deeds & Registration Support", "Partition Suites & Succession Certificates"],
    matterSelect: "Property Law"
  },
  {
    id: "civil",
    icon: <CheckSquare className="h-6 w-6 text-gold" />,
    title: "Civil Litigation",
    desc: "Representing private and commercial clients in contract conflicts, debt recoveries, and consumer disputes.",
    details: ["Civil Suits & Injunctions", "Debt & Financial Recovery Matters", "Breach of Contract Disputes", "Consumer Court Cases & Appeals"],
    matterSelect: "Civil Litigation"
  },
  {
    id: "notary",
    icon: <FileText className="h-6 w-6 text-gold" />,
    title: "Notary Services",
    desc: "Certified drafting, authentication, and execution of legal affidavits, deeds, and official contracts.",
    details: ["Affidavits & Declarations", "Power of Attorney (POA) & Deeds", "Rental & Commercial Agreements", "Document Authentication & Attestation"],
    matterSelect: "Notary Services"
  },
  {
    id: "consultation",
    icon: <MessageSquare className="h-6 w-6 text-gold" />,
    title: "Legal Consultation",
    desc: "Strategic legal advice, document review, and case planning to mitigate future legal exposure.",
    details: ["One-on-One Advisory Meetings", "Pre-litigation Risk Assessment", "Contract & Document Reviews", "Strategic Planning & Legal Notices"],
    matterSelect: "Legal Consultation"
  }
];

export default function PracticeAreas() {
  const [selectedPractice, setSelectedPractice] = useState(null);

  const handleBookNow = (matterType) => {
    setSelectedPractice(null);
    // Find the booking form and select the matter type, scroll down to booking
    const selectEl = document.getElementById('matterType');
    if (selectEl) {
      selectEl.value = matterType;
      // Trigger native change events so React picks it up
      const event = new Event('change', { bubbles: true });
      selectEl.dispatchEvent(event);
    }
    const bookingSec = document.getElementById('booking');
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="practice-areas" className="relative bg-navy-900 py-20 lg:py-24 overflow-hidden border-t border-gold/10">
      {/* Background overlay decorations */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-navy-800/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-gold uppercase">Expertise & Practice Focus</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
            Practice Areas
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-navy-300 mt-4 max-w-md mx-auto">
            Providing tailored, ethical legal solutions with absolute confidentiality and result-driven advocacy.
          </p>
        </div>

        {/* Practice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {practices.map((practice, index) => (
            <motion.div
              key={practice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-navy-950/60 border border-white/5 hover:border-gold/30 p-6 sm:p-8 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 text-left flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 flex items-center justify-center rounded bg-gold/10 border border-gold/20 mb-6 group-hover:bg-gold/20 transition-all">
                  {practice.icon}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                  {practice.title}
                </h3>
                <p className="text-xs leading-relaxed text-navy-300">
                  {practice.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                <button
                  onClick={() => setSelectedPractice(practice)}
                  className="inline-flex items-center text-xs font-semibold text-gold hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Learn More
                  <ArrowRight className="h-3 w-3 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Practice Detail Modal */}
      <AnimatePresence>
        {selectedPractice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-lg bg-navy-900 border border-gold/30 rounded-lg p-6 sm:p-8 text-left shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPractice(null)}
                className="absolute top-4 right-4 text-navy-400 hover:text-gold p-1 focus:outline-none"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="h-10 w-10 flex items-center justify-center rounded bg-gold/10 border border-gold/25">
                  {selectedPractice.icon}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {selectedPractice.title}
                </h3>
              </div>

              <p className="text-sm text-navy-200 mb-6">
                {selectedPractice.desc}
              </p>

              <div className="mb-8">
                <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Key Legal Services Includes:</h4>
                <ul className="grid grid-cols-1 gap-2.5">
                  {selectedPractice.details.map((item, idx) => (
                    <li key={idx} className="flex items-start text-xs text-navy-300 font-sans">
                      <span className="text-gold mr-2.5 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleBookNow(selectedPractice.matterSelect)}
                  className="flex-1 text-center bg-gold hover:bg-gold-hover text-navy-950 font-bold uppercase tracking-wider text-xs px-5 py-3 rounded transition-colors shadow-lg cursor-pointer"
                >
                  Request Consultation
                </button>
                <button
                  onClick={() => setSelectedPractice(null)}
                  className="flex-1 text-center border border-white/20 hover:border-gold/45 text-white font-bold uppercase tracking-wider text-xs px-5 py-3 rounded bg-white/5 hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
