import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How do I book a consultation?",
    answer: "You can book a consultation by filling out the online booking form at the bottom of this website, calling our office directly at +91 98765 43210, or using the floating WhatsApp chat button. We offer both in-person and secure online consultations."
  },
  {
    question: "Which courts do you practice in?",
    answer: "Advocate Arun Menon represents clients in the High Court of Kerala (Ernakulam), District and Sessions Courts, Family Courts, Subordinate Courts, and various tribunals across Kochi and neighboring districts."
  },
  {
    question: "What documents should I bring for the first meeting?",
    answer: "Please bring any letters, court summonses, police notices, existing agreements, agreements for sale, land deeds, or relevant communications related to your legal issue. Having a brief written timeline of events is also highly recommended."
  },
  {
    question: "Do you provide online legal consultations?",
    answer: "Yes, we support remote video and audio consultations through Zoom, Google Meet, and WhatsApp. This service is designed to support NRI clients and individuals throughout India who require legal advice in Kerala."
  },
  {
    question: "What are your consultation charges?",
    answer: "Initial consultation charges vary depending on the complexity of the matter and if an in-depth document review is needed. We maintain complete transparency in our fees, and standard legal retainer pricing is discussed openly prior to engagement."
  }
];

function AccordionItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-navy-800 last:border-b-0 py-4">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between text-left focus:outline-none py-2 group"
      >
        <span className="font-serif text-base sm:text-lg font-medium text-white group-hover:text-gold transition-colors duration-300">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-gold flex-shrink-0 ml-4 p-1 rounded-full border border-navy-800 bg-navy-900 group-hover:border-gold/30 transition-colors"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-sm leading-relaxed text-navy-300 mt-2 pr-6 pb-2">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-gold/15 bg-navy-900/60 p-6 sm:p-8 backdrop-blur-md shadow-xl">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={index}
          question={faq.question}
          answer={faq.answer}
          isOpen={index === openIndex}
          onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
        />
      ))}
    </div>
  );
}
