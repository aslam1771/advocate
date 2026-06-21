import React from 'react';
import { MapPin, Navigation, Clock, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MapSection() {
  const officeAddress = "Menon Legal Associates, 2nd Floor, City Plaza, MG Road, Ernakulam, Kochi, Kerala 682011";
  
  return (
    <section className="relative bg-navy-950 py-20 overflow-hidden border-t border-gold/10">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-gold uppercase">Office Location</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
            Visit Our Office
          </h2>
          <div className="h-[2px] w-20 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Embed Column */}
          <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[350px] rounded-lg overflow-hidden border border-white/10 shadow-2xl relative">
            <iframe
              title="Advocate Arun Menon Office Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d3929.837568581729!2d76.2798!3d9.9763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d38105c3167%3A0xe104cf2f01f010f3!2sMG%20Road%2C%20Ernakulam%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>

          {/* Directions / Details Card Column */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-1 rounded-lg border border-gold/15 bg-navy-900/80 p-6 sm:p-8 backdrop-blur-md text-left flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-white mb-2 flex items-center">
                  <MapPin className="h-5 w-5 text-gold mr-2" />
                  Menon Legal Associates
                </h3>
                <p className="text-xs text-navy-300 mb-6 font-sans leading-relaxed">
                  Located in the business heart of Kochi, City Plaza building on MG Road is easily accessible by Ernakulam South Metro Station (2 minutes walk).
                </p>

                {/* Info Fields */}
                <div className="space-y-4 text-xs font-sans">
                  {/* Address */}
                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 text-gold mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="block font-bold text-white uppercase tracking-wider mb-0.5">Address</span>
                      <span className="text-navy-300 leading-normal">{officeAddress}</span>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start">
                    <Clock className="h-4 w-4 text-gold mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="block font-bold text-white uppercase tracking-wider mb-0.5">Consultation Hours</span>
                      <span className="text-navy-300">Monday - Saturday (09:00 AM - 07:00 PM)</span>
                      <span className="block text-[10px] text-gold/60 mt-0.5">Prior booking is mandatory</span>
                    </div>
                  </div>

                  {/* Contact Methods */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <a href="tel:+919876543210" className="flex items-center text-navy-300 hover:text-gold transition-colors">
                      <Phone className="h-4 w-4 text-gold mr-2.5" />
                      <span>+91 98765 43210</span>
                    </a>
                    <a href="mailto:contact@arunmenonlaw.com" className="flex items-center text-navy-300 hover:text-gold transition-colors">
                      <Mail className="h-4 w-4 text-gold mr-2.5" />
                      <span>contact@arunmenonlaw.com</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <a
                  href="https://maps.google.com/?q=MG+Road+Ernakulam+Kochi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded border border-gold hover:bg-gold hover:text-navy-950 px-5 py-3 text-xs font-bold tracking-wider text-gold uppercase transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <Navigation className="h-3.5 w-3.5 mr-2" />
                  Get Google Maps Directions
                </a>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
