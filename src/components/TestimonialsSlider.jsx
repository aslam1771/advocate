import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    stars: 5,
    text: "Professional, responsive, and highly knowledgeable. The legal guidance provided was exceptional and helped resolve our corporate dispute efficiently.",
    author: "Rajesh Kumar",
    role: "Business Director, Kochi"
  },
  {
    id: 2,
    stars: 5,
    text: "Handled my property verification and title dispute matter efficiently. He kept me informed at every stage of the legal process and offered transparent advice.",
    author: "Priya Nair",
    role: "Property Owner, Ernakulam"
  },
  {
    id: 3,
    stars: 5,
    text: "Highly recommended advocate in Kerala. Very approachable, responsive, and explains complex legal proceedings in plain language. Excellent outcome.",
    author: "Mohammed Shafi",
    role: "Civil Contractor, Kochi"
  },
  {
    id: 4,
    stars: 5,
    text: "Excellent legal support and clear, transparent communication from start to finish. Advocate Arun Menon handled our family settlement with utmost care and confidentiality.",
    author: "Anita Joseph",
    role: "Academic Counselor, Kakkanad"
  }
];

export default function TestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <div className="relative mx-auto max-w-4xl px-4 py-8">
      {/* Quote Decorative Icon */}
      <div className="absolute top-0 left-4 text-gold/10 pointer-events-none">
        <Quote className="h-24 w-24 fill-current rotate-180" />
      </div>

      <div className="relative min-h-[220px] overflow-hidden flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full text-center px-6 md:px-12 flex flex-col items-center"
          >
            {/* Stars */}
            <div className="flex space-x-1 mb-4">
              {[...Array(testimonials[activeIndex].stars)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold text-gold" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="font-serif text-lg md:text-xl italic text-navy-200 leading-relaxed max-w-3xl">
              "{testimonials[activeIndex].text}"
            </p>

            {/* Author details */}
            <h4 className="mt-6 text-sm font-semibold tracking-wider text-gold uppercase">
              — {testimonials[activeIndex].author}
            </h4>
            <span className="text-xs text-navy-400 mt-1 uppercase tracking-widest font-mono">
              {testimonials[activeIndex].role}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center mt-8 space-x-6">
        <button
          onClick={handlePrev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-navy-300 hover:text-gold hover:border-gold hover:bg-gold/5 transition-all duration-300 focus:outline-none"
          aria-label="Previous Review"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Indicators */}
        <div className="flex space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              className={`h-[3px] rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-gold' : 'w-2 bg-navy-700'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-navy-300 hover:text-gold hover:border-gold hover:bg-gold/5 transition-all duration-300 focus:outline-none"
          aria-label="Next Review"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
