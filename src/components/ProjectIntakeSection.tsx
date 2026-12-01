import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';

interface ProjectIntakeSectionProps {
  id?: string;
  showStudioDetails?: boolean;
}

export const ProjectIntakeSection: React.FC<ProjectIntakeSectionProps> = ({
  id = 'form-section',
  showStudioDetails = true
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Ghaziabad',
    projectType: 'Full Home Interiors',
    budget: '₹5 Lakhs – ₹10 Lakhs',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Jain Signature Studio LLP,\n\nI would like to start a project.\nName: ${formData.name}\nCity: ${formData.city}\nProject Type: ${formData.projectType}\nBudget: ${formData.budget}\nPhone: ${formData.phone}`
    );
    window.open(`https://api.whatsapp.com/send/?phone=${BRAND_INFO.rawPhone}&text=${text}&type=phone_number&app_absent=0`, '_blank');
  };

  return (
    <section
      id={id}
      className="scroll-mt-28 md:scroll-mt-32 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
    >
      {/* Contact Form Card */}
      <div
        id="contact-form"
        className={`bg-[#FAF8F5] p-8 md:p-10 lg:p-12 rounded-3xl border border-[#E2DACD] shadow-sm flex flex-col justify-between ${
          showStudioDetails ? 'lg:col-span-7' : 'lg:col-span-12'
        }`}
      >
        {submitted ? (
          <div className="text-center py-16 space-y-6 my-auto">
            <div className="w-16 h-16 rounded-full bg-[#1468a2]/15 text-[#1468a2] border border-[#1468a2]/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-3xl text-[#181818] font-normal">Enquiry Dispatched</h3>
              <p className="text-base text-[#181818] max-w-md mx-auto leading-relaxed font-normal">
                Thank you, <strong className="text-[#181818]">{formData.name}</strong>. Our senior interior architect will review your project brief and contact you within 24 hours.
              </p>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleWhatsAppRedirect}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md hover:bg-[#20b858] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Connect Instantly on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#181818] text-[#181818] text-xs font-semibold uppercase tracking-wider hover:bg-[#181818] hover:text-white transition-all"
              >
                Submit Another Brief
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col justify-between">
            <div className="space-y-5">
              <div className="border-b border-[#E2DACD] pb-3">
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#1468a2] block mb-1">
                  CONSULTATION & INQUIRY
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-[#181818] font-normal">Project Intake Form</h3>
                <p className="text-xs md:text-sm text-[#181818]/80 font-normal mt-1">
                  Complete the fields below to schedule an introductory consultation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-form-name"
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    Phone Number (10 digits) *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="9643431551"
                    value={formData.phone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData({ ...formData, phone: val });
                    }}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="info@jainstudio.co.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    City / Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ghaziabad / Delhi NCR / Noida"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    Project Type *
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  >
                    <option value="Full Home Interiors">Full Home Interiors</option>
                    <option value="Luxury Villa / Penthouse">Luxury Villa / Penthouse</option>
                    <option value="Modular Kitchen & Wardrobes">Modular Kitchen & Wardrobes</option>
                    <option value="Executive Office Interiors">Executive Office / HQ</option>
                    <option value="Commercial Space">Luxury Commercial Boutique</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                    Approximate Budget *
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                  >
                    <option value="₹5 Lakhs – ₹10 Lakhs">₹5 Lakhs – ₹10 Lakhs</option>
                    <option value="₹10 Lakhs – ₹15 Lakhs">₹10 Lakhs – ₹15 Lakhs</option>
                    <option value="₹15 Lakhs – ₹25 Lakhs">₹15 Lakhs – ₹25 Lakhs</option>
                    <option value="₹25 Lakhs – ₹35 Lakhs">₹25 Lakhs – ₹35 Lakhs</option>
                    <option value="₹35 Lakhs – ₹45 Lakhs">₹35 Lakhs – ₹45 Lakhs</option>
                    <option value="₹45 Lakhs – ₹55 Lakhs">₹45 Lakhs – ₹55 Lakhs</option>
                    <option value="₹55 Lakhs – ₹65 Lakhs">₹55 Lakhs – ₹65 Lakhs</option>
                    <option value="₹65 Lakhs – ₹75 Lakhs">₹65 Lakhs – ₹75 Lakhs</option>
                    <option value="₹75 Lakhs – ₹85 Lakhs">₹75 Lakhs – ₹85 Lakhs</option>
                    <option value="₹85 Lakhs – ₹95 Lakhs">₹85 Lakhs – ₹95 Lakhs</option>
                    <option value="₹95 Lakhs – ₹1 Crore">₹95 Lakhs – ₹1 Crore</option>
                    <option value="₹1 Crore+">₹1 Crore+ (Ultra Luxury / Estate)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#181818] font-bold mb-1.5">
                  Message / Spatial Vision Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Share any specific requirements regarding layout, target move-in dates, architect plans..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E2DACD] text-[#181818] text-sm focus:outline-none focus:border-[#1468a2]"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 mt-4 rounded-full bg-[#181818] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#1468a2] transition-colors flex items-center justify-center space-x-2 shadow-md group"
            >
              <span>Schedule Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        )}
      </div>

      {/* Studio Concierge & Headquarters Card */}
      {showStudioDetails && (
        <div className="lg:col-span-5 bg-[#1468a2] text-white p-8 md:p-10 rounded-3xl border border-white/15 shadow-xl flex flex-col justify-between space-y-6">
          {/* Top: Studio HQ details */}
          <div className="space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-white/20 text-white text-[10px] uppercase font-bold tracking-widest inline-block border border-white/30 backdrop-blur-xs">
              STUDIO HEADQUARTERS
            </span>
            <h3 className="font-serif text-3xl font-normal text-white">
              Ghaziabad Studio
            </h3>

            <div className="space-y-3.5 text-sm md:text-base text-white font-normal">
              <a
                href={BRAND_INFO.mapLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-start space-x-3 group hover:text-white/80 transition-colors"
              >
                <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>{BRAND_INFO.address}</span>
              </a>
              <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center space-x-3 hover:text-white/80 transition-colors">
                <Phone className="w-5 h-5 text-white shrink-0" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <a href={`mailto:${BRAND_INFO.email}`} className="flex items-center space-x-3 hover:text-white/80 transition-colors">
                <Mail className="w-5 h-5 text-white shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <div className="flex items-start space-x-3 pt-1">
                <Clock className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <span>{BRAND_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Middle: Geographical Service Coverage */}
          <div className="pt-4 border-t border-white/20 space-y-2.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white block">
              GEOGRAPHICAL SERVICE COVERAGE
            </span>
            <p className="text-xs text-white/90 leading-relaxed font-normal">
              On-site interior design & execution across Ghaziabad, Noida, Greater Noida & Delhi NCR.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2.5 py-1 rounded-md bg-[#181818] text-white border border-white/20 text-[11px] font-medium">Ghaziabad</span>
              <span className="px-2.5 py-1 rounded-md bg-[#181818] text-white border border-white/20 text-[11px] font-medium">Noida</span>
              <span className="px-2.5 py-1 rounded-md bg-[#181818] text-white border border-white/20 text-[11px] font-medium">Greater Noida</span>
              <span className="px-2.5 py-1 rounded-md bg-[#181818] text-white border border-white/20 text-[11px] font-medium">Delhi NCR</span>
            </div>
          </div>

          {/* Bottom: Map Location & CTAs */}
          <div className="pt-4 border-t border-white/20 space-y-3.5">
            <div className="rounded-2xl overflow-hidden h-36 relative group border border-white/20">
              <iframe
                title="Jain Signature Studio LLP Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.7891789!2d77.43!3d28.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQxJzI0LjAiTiA3N8KwMjUnNDguMCJF!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale invert opacity-75 group-hover:opacity-90 group-hover:grayscale-0 transition-all duration-500 pointer-events-none"
                loading="lazy"
              ></iframe>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

              <a
                href={BRAND_INFO.mapLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center p-3 text-center text-white space-y-1.5"
              >
                <div className="w-8 h-8 rounded-full bg-white text-[#1468a2] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-white text-[#181818] text-[9px] font-semibold uppercase tracking-widest shadow-md border border-white/80 group-hover:bg-[#FAF8F5] transition-all">
                  <span>Click for Directions</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppRedirect}
              className="w-full py-3.5 rounded-full bg-white text-[#181818] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Direct Inquiry</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
