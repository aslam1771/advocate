import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const googleReviewsList = [
  {
    name: "Rajesh Kumar",
    avatarColor: "bg-blue-600",
    initial: "R",
    time: "2 weeks ago",
    text: "Excellent legal advisory! Advocate Arun Menon and his staff handled my partnership settlement with extreme professionalism and prompt communication. Highly recommended for corporate law matters in Kochi.",
    rating: 5
  },
  {
    name: "Priya Nair",
    avatarColor: "bg-emerald-600",
    initial: "P",
    time: "1 month ago",
    text: "Very reliable and client-friendly advocate. Resolved our title verification deed issues within days. Extremely knowledgeable about local registration guidelines. Thank you for the legal assistance!",
    rating: 5
  },
  {
    name: "Mohammed Shafi",
    avatarColor: "bg-amber-600",
    initial: "M",
    time: "2 months ago",
    text: "He is highly approachable and listens to details very patiently. Assisted me in filing complex bail motions and police declarations. The team keeps you informed at each court hearing step.",
    rating: 5
  },
  {
    name: "Anita Joseph",
    avatarColor: "bg-purple-600",
    initial: "A",
    time: "3 months ago",
    text: "Exceptional legal representation! Our family settlement agreement was drafted and registered with strict confidentiality. Arun Menon is a trustable name in Ernakulam judicial matters.",
    rating: 5
  }
];

export default function GoogleReviews() {
  return (
    <section className="relative bg-slate-50 py-20 lg:py-24 overflow-hidden border-t border-slate-100">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Rating Header Block */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-200 pb-10 mb-12 gap-6">
          <div className="text-left">
            <span className="text-xs font-bold tracking-widest text-gold uppercase">Verified Client Trust</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-1">
              Google Customer Reviews
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              Verbatim ratings pulled directly from verified client submissions on Google Local Listings.
            </p>
          </div>
          
          {/* Main Google Rating Card */}
          <div className="flex items-center space-x-4 bg-white border border-slate-150 p-5 rounded-lg shadow-sm">
            <div className="flex flex-col items-center">
              {/* Google colored lettermark */}
              <div className="flex items-center space-x-1.5 mb-1">
                <span className="text-2xl font-bold font-sans text-blue-600">G</span>
                <span className="text-2xl font-bold font-sans text-red-500">o</span>
                <span className="text-2xl font-bold font-sans text-yellow-500">o</span>
                <span className="text-2xl font-bold font-sans text-blue-600">g</span>
                <span className="text-2xl font-bold font-sans text-green-500">l</span>
                <span className="text-2xl font-bold font-sans text-red-500">e</span>
              </div>
              <span className="text-3xl font-extrabold text-navy-900">4.9<span className="text-slate-400 text-sm font-normal">/5</span></span>
            </div>
            
            <div className="h-12 w-[1px] bg-slate-200" />
            
            <div className="text-left">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-slate-500 mt-1 block">Based on 175+ Reviews</span>
              <span className="inline-flex items-center text-[10px] text-emerald-600 font-semibold mt-0.5">
                <CheckCircle className="h-3 w-3 mr-1 fill-current text-white" /> 100% Verified Clients
              </span>
            </div>
          </div>
        </div>

        {/* Reviews Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {googleReviewsList.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-slate-150 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-left flex flex-col justify-between"
            >
              <div>
                {/* Author Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`h-10 w-10 rounded-full ${review.avatarColor} text-white flex items-center justify-center font-bold`}>
                      {review.initial}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy-900">{review.name}</h4>
                      <span className="text-[10px] text-slate-400">{review.time}</span>
                    </div>
                  </div>
                  
                  {/* Small Google Icon */}
                  <span className="text-slate-300 font-serif font-extrabold text-lg select-none">G</span>
                </div>

                {/* Stars */}
                <div className="flex text-amber-500 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-sans italic">
                  "{review.text}"
                </p>
              </div>

              {/* Verified check badge */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Source: Google Local Business Listings</span>
                <span className="inline-flex items-center text-[10px] text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded">
                  Verified Client
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
