import React, { useEffect } from 'react';
import { ProjectIntakeSection } from '../components/ProjectIntakeSection';

interface ContactPageProps {
  autoScrollToForm?: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  autoScrollToForm = false
}) => {
  useEffect(() => {
    if (autoScrollToForm) {
      const scrollToForm = () => {
        const el = document.getElementById('form-section') || document.getElementById('contact-form');
        if (el) {
          const yOffset = -110;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          const nameInput = document.getElementById('contact-form-name') as HTMLInputElement | null;
          nameInput?.focus({ preventScroll: true });
        }
      };

      // Execute on initial render
      scrollToForm();

      // And ensure perfect positioning once layout finishes rendering
      const t1 = setTimeout(scrollToForm, 100);
      const t2 = setTimeout(scrollToForm, 300);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [autoScrollToForm]);

  return (
    <div className="pt-28 pb-24 space-y-16 bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs uppercase font-semibold tracking-[0.3em] text-[#1468a2] block">
            STUDIO INQUIRIES & CONCIERGE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.08]">
            Let's Begin Your <br />
            <span className="italic font-serif text-[#1468a2]">Next Space.</span>
          </h1>
          <p className="text-base md:text-lg text-[#181818] font-normal leading-relaxed">
            Tell us about your property, architectural vision, or commercial requirements. We consult by appointment at our GNB Mall studio in Raj Nagar Extension, Ghaziabad or on location.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Studio Details (Equal Height Layout) */}
      <ProjectIntakeSection id="form-section" />
    </div>
  );
};
