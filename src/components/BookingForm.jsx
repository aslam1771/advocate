import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Phone, Mail, FileText, CheckCircle, Clock } from 'lucide-react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    matterType: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [refId, setRefId] = useState('');

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    
    // Indian Phone Validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone Number is required";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-+]/g, '').slice(-10))) {
      tempErrors.phone = "Enter a valid 10-digit mobile number";
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email Address is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
    }

    if (!formData.matterType) tempErrors.matterType = "Please select a legal matter type";
    if (!formData.message.trim()) tempErrors.message = "Please describe your query briefly";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear validation error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate database write / email trigger
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Generate realistic booking reference
      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      setRefId(`AM-${new Date().getFullYear()}-${randomDigits}`);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      matterType: '',
      message: ''
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-gold/15 bg-navy-900/60 p-6 md:p-8 backdrop-blur-md shadow-2xl">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form 
            key="booking-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit} 
            className="space-y-5"
          >
            <div className="text-center mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                Schedule a Consultation
              </h3>
              <p className="text-xs text-navy-300 mt-1">
                Fill out the secure form below to request a call back from Advocate Arun Menon.
              </p>
            </div>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-navy-200 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-navy-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full bg-navy-950/60 border rounded px-4 py-2.5 pl-10 text-sm text-white placeholder-navy-500 focus:outline-none focus:border-gold transition-colors ${
                    errors.name ? 'border-red-500' : 'border-white/10'
                  }`}
                />
              </div>
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Phone & Email (Grid on Tablet+) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-navy-200 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-navy-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98765 43210"
                    className={`w-full bg-navy-950/60 border rounded px-4 py-2.5 pl-10 text-sm text-white placeholder-navy-500 focus:outline-none focus:border-gold transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-white/10'
                    }`}
                  />
                </div>
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-navy-200 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-navy-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                    className={`w-full bg-navy-950/60 border rounded px-4 py-2.5 pl-10 text-sm text-white placeholder-navy-500 focus:outline-none focus:border-gold transition-colors ${
                      errors.email ? 'border-red-500' : 'border-white/10'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Matter Type */}
            <div>
              <label htmlFor="matterType" className="block text-xs font-semibold text-navy-200 uppercase tracking-wider mb-2">
                Legal Matter Type
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-navy-400 pointer-events-none">
                  <FileText className="h-4 w-4" />
                </span>
                <select
                  id="matterType"
                  name="matterType"
                  value={formData.matterType}
                  onChange={handleChange}
                  className={`w-full bg-navy-950/60 border rounded px-4 py-2.5 pl-10 text-sm text-white focus:outline-none focus:border-gold transition-colors appearance-none ${
                    errors.matterType ? 'border-red-500' : 'border-white/10'
                  }`}
                >
                  <option value="" disabled className="bg-navy-950 text-navy-400">Select Matter Type</option>
                  <option value="Criminal Law" className="bg-navy-950">Criminal Law (Bails, Defense, Cyber)</option>
                  <option value="Family Law" className="bg-navy-950">Family Law (Divorce, Custody, Claims)</option>
                  <option value="Property Law" className="bg-navy-950">Property Law (Disputes, Verification)</option>
                  <option value="Civil Litigation" className="bg-navy-950">Civil Litigation (Suits, Contracts)</option>
                  <option value="Notary Services" className="bg-navy-950">Notary Services & Documentation</option>
                  <option value="Legal Consultation" className="bg-navy-950">General Legal Advice & Audit</option>
                </select>
                {/* Custom arrow decoration */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-navy-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              {errors.matterType && <p className="text-red-400 text-xs mt-1">{errors.matterType}</p>}
            </div>

            {/* Message Description */}
            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-navy-200 uppercase tracking-wider mb-2">
                Brief Case Summary / Query
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Describe your legal issues or query..."
                className={`w-full bg-navy-950/60 border rounded px-4 py-2.5 text-sm text-white placeholder-navy-500 focus:outline-none focus:border-gold transition-colors resize-none ${
                  errors.message ? 'border-red-500' : 'border-white/10'
                }`}
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            {/* Action Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center rounded bg-gold hover:bg-gold-hover text-navy-900 font-bold uppercase tracking-wider text-sm px-6 py-3 transition-colors duration-300 disabled:opacity-50 cursor-pointer shadow-lg"
              >
                {isSubmitting ? (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-navy-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Validating Case details...
                  </span>
                ) : (
                  "Book Consultation Now"
                )}
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div 
            key="success-screen"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex flex-col items-center justify-center text-center py-8 px-4"
          >
            <CheckCircle className="h-16 w-16 text-[#25D366] mb-4" />
            <h3 className="font-serif text-2xl font-bold text-white">Consultation Booked Successfully!</h3>
            <p className="text-sm text-navy-200 mt-2 max-w-sm">
              Thank you, <strong className="text-gold">{formData.name}</strong>. Our office will review your request regarding <span className="underline decoration-gold">{formData.matterType}</span> and contact you shortly.
            </p>

            {/* Reference Card */}
            <div className="mt-6 w-full max-w-xs bg-navy-950 border border-gold/20 p-4 rounded text-left space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-navy-400">Reference ID:</span>
                <span className="font-mono text-gold font-bold">{refId}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-navy-400">Phone:</span>
                <span className="text-white">{formData.phone}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-navy-400">Response ETA:</span>
                <span className="text-gold font-semibold flex items-center space-x-1">
                  <Clock className="h-3 w-3 inline mr-1" /> Within 2 Hours
                </span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="mt-8 text-xs font-semibold text-gold tracking-widest uppercase hover:underline hover:text-white transition-colors"
            >
              Book Another Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
