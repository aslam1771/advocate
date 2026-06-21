import React from 'react';
import { Scale, Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleDisclaimerClick = (e) => {
    e.preventDefault();
    alert(
      "Bar Council of India Disclaimer:\n\nAs per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise in any manner. By clicking further, the user acknowledges that the information provided on this website is for informational and educational purposes only, and does not create an attorney-client relationship. The content should not be construed as legal advice."
    );
  };

  return (
    <footer className="relative bg-navy-950 text-white border-t border-gold/15">
      {/* Upper Footer: Links & Info */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 text-left">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <Scale className="h-7 w-7 text-gold" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-wider text-white uppercase">
                  Arun Menon
                </span>
                <span className="text-[9px] tracking-widest text-gold uppercase -mt-1 font-medium">
                  Senior Advocate
                </span>
              </div>
            </a>
            
            <p className="text-xs text-navy-400 font-sans leading-relaxed">
              Providing premium, results-oriented legal counsel and trial advocacy based in Ernakulam, Kochi. Serving clients across Kerala with absolute integrity.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3.5 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-white/5 hover:bg-gold/10 hover:text-gold border border-white/5 hover:border-gold/30 transition-all duration-300" aria-label="Facebook">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-white/5 hover:bg-gold/10 hover:text-gold border border-white/5 hover:border-gold/30 transition-all duration-300" aria-label="LinkedIn">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-white/5 hover:bg-gold/10 hover:text-gold border border-white/5 hover:border-gold/30 transition-all duration-300" aria-label="Twitter">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-wider text-gold uppercase border-b border-white/5 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li><a href="#home" className="text-navy-400 hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="text-navy-400 hover:text-gold transition-colors">About Advocate</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Practice Areas</a></li>
              <li><a href="#why-choose-us" className="text-navy-400 hover:text-gold transition-colors">Why Choose Us</a></li>
              <li><a href="#achievements" className="text-navy-400 hover:text-gold transition-colors">Achievements</a></li>
              <li><a href="#faqs" className="text-navy-400 hover:text-gold transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Practice Focus Column */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-wider text-gold uppercase border-b border-white/5 pb-2">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Criminal Defense</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Family & Divorce Law</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Property Title Litigation</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Civil Suit representation</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Notary Public execution</a></li>
              <li><a href="#practice-areas" className="text-navy-400 hover:text-gold transition-colors">Document Audits & Reviews</a></li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold tracking-wider text-gold uppercase border-b border-white/5 pb-2">
              Office Contact
            </h4>
            <ul className="space-y-3.5 text-xs font-sans">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 text-gold mr-2.5 mt-0.5 flex-shrink-0" />
                <span className="text-navy-400 leading-normal">
                  Menon Legal Associates, 2nd Floor, City Plaza, MG Road, Ernakulam, Kochi, Kerala 682011
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 text-gold mr-2.5 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-navy-400 hover:text-gold transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 text-gold mr-2.5 flex-shrink-0" />
                <a href="mailto:contact@arunmenonlaw.com" className="text-navy-400 hover:text-gold transition-colors">contact@arunmenonlaw.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer Block */}
        <div className="mt-12 pt-8 border-t border-white/5 text-left">
          <h4 className="text-[10px] font-bold text-gold uppercase tracking-wider mb-2">Bar Council of India Disclaimer:</h4>
          <p className="text-[10px] leading-relaxed text-navy-400 font-sans">
            As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise in any manner. By viewing this website, the user acknowledges that the contents of this website are for informational and educational purposes only, and should not be interpreted as solicitation or advertisement. No attorney-client relationship is created hereby.
          </p>
        </div>
      </div>

      {/* Lower Footer: copyright & metadata */}
      <div className="bg-navy-950 border-t border-white/5 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-xs text-navy-400 gap-4">
          <p className="font-sans">
            &copy; {currentYear} Advocate Arun Menon. All Rights Reserved.
          </p>
          <div className="flex space-x-6 font-sans">
            <a href="#disclaimer" onClick={handleDisclaimerClick} className="hover:text-gold transition-colors">BCI Disclaimer</a>
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy:\n\nAll contact and case description data collected through this website's booking forms are strictly secured under attorney-client confidentiality rules and are never shared with third parties."); }} className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms & Conditions:\n\nBy accessing this website, you agree that the contents do not constitute formal legal binding counsel. Direct formal contract retainers must be signed in person to establish representational ties."); }} className="hover:text-gold transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
