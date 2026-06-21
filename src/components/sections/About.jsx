import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Briefcase, GraduationCap, Gavel } from 'lucide-react';
import portraitImg from '../../assets/arun-menon-portrait.png';

export default function About() {
  const credentials = [
    {
      icon: <GraduationCap className="h-5 w-5 text-gold" />,
      title: "Education & Qualifications",
      details: [
        "LL.B. — Government Law College, Ernakulam",
        "LL.M. (Constitutional & Administrative Law) — Cochin University (CUSAT)"
      ]
    },
    {
      icon: <Briefcase className="h-5 w-5 text-gold" />,
      title: "Legal Experience",
      details: [
        "12+ Years of Trial & Appellate Advocacy",
        "Former Senior Associate at Menon & Associates Legal Chambers",
        "750+ Cases successfully represented"
      ]
    },
    {
      icon: <Award className="h-5 w-5 text-gold" />,
      title: "Bar & Certifications",
      details: [
        "Member of the Bar Council of Kerala (Enrollment No: K/1245/2014)",
        "Certified Government of India Notary Public",
        "Kochi Bar Association Active Member"
      ]
    },
    {
      icon: <Gavel className="h-5 w-5 text-gold" />,
      title: "Court Practice Jurisdictions",
      details: [
        "High Court of Kerala (Ernakulam)",
        "District & Sessions Court, Ernakulam",
        "Family Courts & Consumer Dispute Forums (Kochi)",
        "Subordinate Civil & Criminal Courts"
      ]
    }
  ];

  return (
    <section id="about" className="relative bg-slate-50 py-20 lg:py-24 overflow-hidden">
      {/* Subtle decorative background shapes */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-navy-100 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full opacity-30 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-gold uppercase">Professional Profile</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
            Meet Advocate Arun Menon
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Stats Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[340px] bg-white border border-navy-100 p-4 rounded-lg shadow-xl"
            >
              <div className="overflow-hidden rounded-md bg-navy-950 aspect-[4/5] border border-slate-100">
                <img 
                  src={portraitImg} 
                  alt="Advocate Arun Menon Portrait Details" 
                  className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                />
              </div>
              
              <div className="text-center mt-5">
                <h3 className="font-serif text-lg font-bold text-navy-900">Advocate Arun Menon, LL.M.</h3>
                <p className="text-xs text-gold uppercase font-semibold tracking-wider mt-1">Senior Legal Consultant</p>
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="border-r border-slate-100">
                    <span className="block font-bold text-navy-900 text-lg">12+</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Years Exp.</span>
                  </div>
                  <div>
                    <span className="block font-bold text-navy-900 text-lg">Kochi</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Office Location</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative & Credentials Grid */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="font-serif text-2xl font-bold text-navy-900">
                Dedicated to Integrity, Excellence & Legal Results
              </h3>
              <p className="text-slate-600 leading-relaxed font-sans text-sm sm:text-base">
                Advocate Arun Menon is a dedicated legal professional with over 12 years of experience representing clients across Kerala. He provides strategic, results-driven legal solutions in criminal, civil, family, and property matters while maintaining the highest standards of ethics and professionalism.
              </p>
              <p className="text-slate-600 leading-relaxed font-sans text-sm">
                His practice model centers around deep analysis, responsive client advocacy, and absolute transparency. Whether navigating complex corporate property litigation or representing clients in family disputes, he delivers solutions tailored to the client's commercial and personal interest.
              </p>
            </motion.div>

            {/* Grid of Credentials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {credentials.map((cred, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white border border-navy-100 hover:border-gold/30 p-5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 rounded bg-gold/10 border border-gold/10">
                      {cred.icon}
                    </div>
                    <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
                      {cred.title}
                    </h4>
                  </div>
                  <ul className="space-y-1.5 list-disc pl-4 text-xs text-slate-500 font-sans">
                    {cred.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
