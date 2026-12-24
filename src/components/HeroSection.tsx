import {
  ArrowRight,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  TRUST_PILLARS,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER,
  type TrustPillar,
} from '../data/agencyData';
import { CopyPhoneButton } from './CopyPhoneButton';
import { WhatsAppIcon } from './WhatsAppIcon';

function renderTrustIcon(iconKey: TrustPillar['iconKey']) {
  const iconClass = 'w-5 h-5 text-white shrink-0';
  switch (iconKey) {
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'message':
      return <MessageCircle className={iconClass} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={iconClass} aria-hidden="true" />;
  }
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A0A0A] text-[#FFFFFF] border-b border-white/10"
    >
      {/* Ultra-subtle monochrome architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mono-grid-pattern opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#000000] to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-22 sm:pb-20 lg:pt-24 lg:pb-22">
        {/* Centered Black & White Luxury Text-Only Hero */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/20 text-[11px] sm:text-xs font-medium text-neutral-200 tracking-wide leading-snug text-balance max-w-full">
            Pay After Delivery • 3-Day Guaranteed Delivery • WhatsApp Reply in Under 2 Hours
          </div>

          <h1 className="mt-7 font-display font-bold tracking-[-0.035em] text-[#FFFFFF] text-[clamp(2.4rem,5.4vw,4.35rem)] leading-[1.05] text-balance">
            Tailored Digital Presence. Crafted for Serious Growth.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto text-balance">
            No templates. No upfront risk. Choose your package, share your vision,
            receive your website in 3 days, and pay only after delivery.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#000000] bg-[#FFFFFF] hover:bg-neutral-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>View Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFFFFF] bg-[#000000] hover:bg-[#171717] border border-white/25 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#10B981]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* WhatsApp SLA Direct Contact Block */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-5 py-3 rounded-lg bg-white/[0.04] border border-white/15 max-w-full">
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span className="text-neutral-400 whitespace-nowrap">Direct SLA:</span>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="font-display font-bold text-[#FFFFFF] hover:text-neutral-300 transition-colors tabular-nums whitespace-nowrap"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/15" aria-hidden="true" />
            <CopyPhoneButton variant="dark" />
          </div>
        </div>

        {/* Clean Monochrome Trust Strip */}
        <div className="mt-14 lg:mt-16 pt-10 border-t border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex items-start gap-3.5 px-4 py-3.5 rounded-lg bg-white/[0.03] border border-white/10"
              >
                <div className="w-10 h-10 rounded-md bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
                  {renderTrustIcon(pillar.iconKey)}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#FFFFFF]">
                    {pillar.label}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
