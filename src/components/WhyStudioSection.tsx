import { Clock, KeyRound, ShieldCheck } from 'lucide-react';
import { AGENCY_NAME, WHY_PILLARS, type WhyPillar } from '../data/agencyData';

function renderWhyIcon(iconKey: WhyPillar['iconKey']) {
  const iconClass = 'w-5 h-5 text-[#F6F2F3]';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'key':
      return <KeyRound className={iconClass} aria-hidden="true" />;
  }
}

export function WhyStudioSection() {
  return (
    <section className="bg-[#F6F2F3] text-[#211D25] py-20 sm:py-24 border-b border-[#DDD5DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7E6B7D]">
            Why {AGENCY_NAME}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#211D25] leading-[1.1] text-balance">
            Speed, Craft, and Complete Ownership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {WHY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-7 rounded-2xl bg-[#FBF9FA] border border-[#DDD5DC] flex flex-col"
            >
              <div className="w-11 h-11 rounded-lg bg-[#211D25] flex items-center justify-center shrink-0">
                {renderWhyIcon(pillar.iconKey)}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[#211D25] tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#564D58] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
