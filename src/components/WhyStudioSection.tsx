import { Clock, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { AGENCY_NAME, WHY_PILLARS, type WhyPillar } from '../data/agencyData';

function renderWhyIcon(iconKey: WhyPillar['iconKey']) {
  const iconClass = 'w-5 h-5 text-[#FFFFFF]';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  }
}

export function WhyStudioSection() {
  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
            Why {AGENCY_NAME}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
            Speed, Craft, and Zero Upfront Risk
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {WHY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-7 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] flex flex-col"
            >
              <div className="w-11 h-11 rounded-lg bg-[#000000] flex items-center justify-center shrink-0">
                {renderWhyIcon(pillar.iconKey)}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[#000000] tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#525252] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
