import React from 'react';
import { BRAND_INFO } from '../data/studioData';

export const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    window.open(BRAND_INFO.whatsappLink, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Direct WhatsApp Consultation"
      className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center group focus:outline-none border border-white/20"
    >
      <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-1.785-.881-2.062-.982-.276-.101-.477-.15-.677.15-.199.301-.776.982-.952 1.183-.175.201-.351.226-.652.075-1.543-.772-2.584-1.378-3.626-3.167-.275-.471.275-.437.786-1.458.075-.15.037-.276-.019-.376-.056-.101-.677-1.631-.928-2.235-.243-.585-.49-.505-.677-.514-.175-.008-.376-.008-.577-.008-.201 0-.526.075-.802.376-.276.301-1.053 1.03-1.053 2.512 0 1.482 1.078 2.913 1.229 3.113.151.201 2.122 3.241 5.14 4.547 2.155.932 2.986.999 4.024.846 1.134-.167 2.479-1.011 2.83-1.988.351-.977.351-1.812.246-1.988-.106-.176-.307-.276-.608-.426z" />
      </svg>
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 group-hover:pr-1 transition-all duration-500 whitespace-nowrap text-xs font-semibold uppercase tracking-wider">
        WhatsApp Concierge
      </span>
    </button>
  );
};
