import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FoundersDeskCardProps {
  onPhilosophyClick?: () => void;
}

export const FoundersDeskCard: React.FC<FoundersDeskCardProps> = ({
  onPhilosophyClick,
}) => {
  return (
    <div className="rounded-[2rem] bg-[#FAF8F5] border border-[#E2DACD] shadow-xl p-6 sm:p-10 md:p-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Framed Portrait */}
        <div className="lg:col-span-5">
          <div className="p-3 bg-white rounded-3xl border border-[#E2DACD] shadow-md">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#181818]">
              <img
                src="/team-1.jpg"
                alt="Gourav Jain - Founder & Managing Director, Jain Signature Studio LLP"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none" />
              <span className="absolute top-4 right-4 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-white/95 bg-black/45 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                ESTD. 2016
              </span>
            </div>
          </div>
        </div>

        {/* Right: Founder's Message */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1468a2] flex items-center space-x-2">
              <span className="w-6 h-[1px] bg-[#1468a2]" />
              <span>FROM THE FOUNDER&apos;S DESK</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#181818] font-normal leading-[1.15]">
              A Decade of Precision, Driven by{' '}
              <span className="italic text-[#1468a2]">Personal Accountability.</span>
            </h2>
          </div>

          <div className="space-y-4 font-sans text-sm sm:text-base text-[#181818]/80 font-normal leading-relaxed">
            <p>
              Luxury interior design is not just about selecting expensive materials—it is about
              delivering a seamless, stress-free experience from the first sketch to the final
              handover.
            </p>
            <p>
              Over the past 10+ years in the interior and turnkey execution industry—including
              leading large-scale project operations before founding Jain Signature Studio LLP—I
              have worked closely on 250+ residences and commercial spaces across Delhi-NCR. My goal
              has always been simple: to bridge the gap between high-end architectural vision and
              disciplined, transparent site execution.
            </p>
            <p className="pl-4 border-l-2 border-[#1468a2] text-[#181818]/75">
              At our studio, every project is personal. From millimeter-precise joinery and
              Vastu-aligned layouts to strict timeline adherence, my team and I remain directly
              accountable so you can step into your dream space with complete peace of mind.
            </p>
          </div>

          {/* Signature & Attribution */}
          <div className="pt-2 space-y-2 border-t border-[#E2DACD]/80">
            <img
              src="/signature.png"
              alt="Gaurav Jain Signature"
              className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply select-none"
            />

            <div>
              <p className="font-serif text-xl text-[#181818] font-semibold leading-tight">
                Gourav Jain
              </p>
              <p className="text-xs sm:text-sm text-[#181818]/70">
                Founder &amp; Managing Director, Jain Signature Studio LLP
              </p>
            </div>
          </div>

          {onPhilosophyClick && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onPhilosophyClick}
                className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1468a2] hover:text-[#181818] transition-colors cursor-pointer group"
              >
                <span>Our Philosophy</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
