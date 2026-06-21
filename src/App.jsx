import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import StatsCounter from './components/StatsCounter';
import About from './components/sections/About';
import PracticeAreas from './components/sections/PracticeAreas';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Achievements from './components/sections/Achievements';
import TestimonialsSlider from './components/TestimonialsSlider';
import GoogleReviews from './components/sections/GoogleReviews';
import FaqAccordion from './components/FaqAccordion';
import BookingForm from './components/BookingForm';
import MapSection from './components/sections/MapSection';
import Footer from './components/sections/Footer';
import FloatingActions from './components/FloatingActions';
import { Phone, Mail, Clock, MapPin, MessageSquare } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Premium Loader Screen */}
      <LoadingScreen startApp={() => setIsLoading(false)} />

      {!isLoading && (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-gold/30 selection:text-navy-950 flex flex-col justify-between">
          
          {/* Header Navigation */}
          <Navbar />

          <main className="flex-grow">
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. Trust Stats Section */}
            <StatsCounter />

            {/* 3. About Advocate Section */}
            <About />

            {/* 4. Practice Areas Section */}
            <PracticeAreas />

            {/* 5. Why Choose Us Section */}
            <WhyChooseUs />

            {/* 6. Achievements Section */}
            <Achievements />

            {/* 7. Client Testimonials Section */}
            <section className="relative bg-navy-950 py-20 lg:py-24 overflow-hidden border-t border-gold/15">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.02)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-xs font-bold tracking-widest text-gold uppercase">Testimonials</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
                  What Our Clients Say
                </h2>
                <div className="h-[2px] w-20 bg-gold mx-auto mb-10" />
                
                <TestimonialsSlider />
              </div>
            </section>

            {/* 8. Google Reviews Section */}
            <GoogleReviews />

            {/* 9. FAQ Section */}
            <section id="faqs" className="relative bg-navy-950 py-20 lg:py-24 overflow-hidden border-t border-gold/15">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-xs font-bold tracking-widest text-gold uppercase">Frequently Asked Questions</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
                    Common Legal Queries
                  </h2>
                  <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
                </div>
                
                <FaqAccordion />
              </div>
            </section>

            {/* 10. Contact & Booking Form Section */}
            <section id="contact" className="relative bg-slate-50 py-20 lg:py-24 overflow-hidden border-t border-slate-100">
              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-xs font-bold tracking-widest text-gold uppercase">Get in Touch</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
                    Consultation & Contact
                  </h2>
                  <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
                  <p className="text-xs sm:text-sm text-slate-500 mt-4 max-w-md mx-auto">
                    Initiate contact for a confidential review of your case. Choose your preferred channel or use the schedule form.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  
                  {/* Left Column: Direct Contact Info */}
                  <div className="lg:col-span-5 text-left space-y-8 bg-white border border-slate-200 p-6 sm:p-8 rounded-xl shadow-lg">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-900">Advocate Arun Menon</h3>
                      <p className="text-xs text-gold uppercase font-semibold tracking-wider mt-1">Senior Practitioner & Consultant</p>
                    </div>

                    <div className="space-y-6 text-xs sm:text-sm font-sans">
                      {/* Phone call link */}
                      <a href="tel:+919876543210" className="flex items-start group">
                        <div className="p-2.5 rounded bg-gold/10 border border-gold/15 text-gold group-hover:bg-gold group-hover:text-navy-900 transition-colors mr-4">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-bold text-navy-900 uppercase tracking-wider mb-0.5">Call Office</span>
                          <span className="text-slate-600 font-medium group-hover:text-gold transition-colors">+91 98765 43210</span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">Mon - Sat, 9:00 AM - 7:00 PM</span>
                        </div>
                      </a>

                      {/* WhatsApp chat link */}
                      <a 
                        href="https://wa.me/919876543210?text=Hello%20Advocate%20Arun%20Menon,%20I%20would%20like%20to%20schedule%20a%20legal%20consultation." 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-start group"
                      >
                        <div className="p-2.5 rounded bg-emerald-100 border border-emerald-200 text-emerald-600 group-hover:bg-[#25D366] group-hover:text-white transition-colors mr-4">
                          <MessageSquare className="h-5 w-5 fill-current" />
                        </div>
                        <div>
                          <span className="block font-bold text-navy-900 uppercase tracking-wider mb-0.5">WhatsApp Chat</span>
                          <span className="text-slate-600 font-medium group-hover:text-emerald-500 transition-colors">+91 98765 43210</span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">Instant legal query connect</span>
                        </div>
                      </a>

                      {/* Email address */}
                      <a href="mailto:contact@arunmenonlaw.com" className="flex items-start group">
                        <div className="p-2.5 rounded bg-gold/10 border border-gold/15 text-gold group-hover:bg-gold group-hover:text-navy-900 transition-colors mr-4">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-bold text-navy-900 uppercase tracking-wider mb-0.5">Send Email</span>
                          <span className="text-slate-600 font-medium group-hover:text-gold transition-colors">contact@arunmenonlaw.com</span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">Response within 24 hours</span>
                        </div>
                      </a>

                      {/* Address */}
                      <div className="flex items-start">
                        <div className="p-2.5 rounded bg-gold/10 border border-gold/15 text-gold mr-4">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-bold text-navy-900 uppercase tracking-wider mb-0.5">Office Address</span>
                          <span className="text-slate-600 leading-relaxed block max-w-xs">
                            Menon Legal Associates, 2nd Floor, City Plaza, MG Road, Ernakulam, Kochi, Kerala 682011
                          </span>
                        </div>
                      </div>

                      {/* Working Hours */}
                      <div className="flex items-start">
                        <div className="p-2.5 rounded bg-gold/10 border border-gold/15 text-gold mr-4">
                          <Clock className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-bold text-navy-900 uppercase tracking-wider mb-0.5">Office Hours</span>
                          <span className="text-slate-600 block">Monday - Saturday</span>
                          <span className="text-slate-600 block">09:00 AM - 07:00 PM</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Call Action Button Group */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                      <a
                        href="tel:+919876543210"
                        className="flex-1 text-center bg-gold hover:bg-gold-hover text-navy-950 font-bold uppercase tracking-wider text-xs px-4 py-3 rounded transition-colors shadow"
                      >
                        Call Office Now
                      </a>
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-[#25D366] hover:bg-[#20ba56] text-white font-bold uppercase tracking-wider text-xs px-4 py-3 rounded transition-colors shadow"
                      >
                        WhatsApp Now
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Booking Form */}
                  <div id="booking" className="lg:col-span-7">
                    <BookingForm />
                  </div>

                </div>

              </div>
            </section>

            {/* 11. Google Maps Section */}
            <MapSection />

          </main>

          {/* 12. Footer Section */}
          <Footer />

          {/* 13. Floating Actions (WhatsApp + ScrollToTop) */}
          <FloatingActions />

        </div>
      )}
    </>
  );
}
