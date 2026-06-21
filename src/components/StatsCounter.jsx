import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

function Counter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
      let start = 0;
      const end = parseInt(target, 10);
      if (start === end) return;

      const totalMiliseconds = duration;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / (totalMiliseconds / incrementTime));
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration, hasStarted]);

  return (
    <span ref={ref} className="font-serif text-4xl sm:text-5xl font-bold text-gold tracking-tight">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  const stats = [
    { target: "750", suffix: "+", label: "Cases Handled", sub: "Successful legal resolutions" },
    { target: "12", suffix: "+", label: "Years Experience", sub: "In Kerala court practices" },
    { target: "98", suffix: "%", label: "Client Satisfaction", sub: "Highly-rated testimonials" },
    { target: "1200", suffix: "+", label: "Legal Consultations", sub: "Advisory meetings conducted" }
  ];

  return (
    <section className="relative bg-navy-950 py-12 md:py-16 border-y border-gold/15">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.04)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center p-4 border-r last:border-r-0 border-white/5 lg:border-white/5 md:odd:border-r lg:odd:border-r-0"
            >
              <div className="mb-2">
                <Counter target={stat.target} suffix={stat.suffix} />
              </div>
              <h3 className="text-sm font-semibold tracking-wider text-white uppercase mt-1">
                {stat.label}
              </h3>
              <p className="text-xs text-navy-400 mt-1 max-w-[180px]">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
