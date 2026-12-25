import {
  ArrowRight,
  Clock,
  KeyRound,
  MessageCircle,
  Phone,
  ShieldCheck,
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
  const iconClass = 'w-5 h-5 text-[#C8B9C7] shrink-0';
  switch (iconKey) {
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'message':
      return <MessageCircle className={iconClass} aria-hidden="true" />;
    case 'key-round':
      return <KeyRound className={iconClass} aria-hidden="true" />;
  }
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#211D25] text-[#F6F2F3] border-b border-[#F6F2F3]/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 plum-grid-pattern opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#18141C] to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-22 sm:pb-20 lg:pt-24 lg:pb-22">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#2B2531] border border-[#927E91]/40 text-[11px] sm:text-xs font-medium text-[#F6F2F3] tracking-wide leading-snug text-balance max-w-full">
            Pay After Delivery • 3-Day Normal Delivery • Urgent Priority from ₹250
          </div>

          <h1 className="mt-7 font-display font-bold tracking-[-0.035em] text-[#F6F2F3] text-[clamp(2.4rem,5.4vw,4.35rem)] leading-[1.05] text-balance">
            Tailored Digital Presence. Crafted for Serious Growth.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#CBC2CB] leading-relaxed max-w-2xl mx-auto text-balance">
            No templates. No advance payment. Full payment only on delivery—with
            your website, source code, domain, and agreed access transferred after
            full payment.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2F3]"
            >
              <span>View Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F6F2F3] bg-[#2B2531] hover:bg-[#3A3242] border border-[#F6F2F3]/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91]"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#C8B9C7]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="mt-8 inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-5 py-3 rounded-lg bg-[#2B2531]/80 border border-[#F6F2F3]/15 max-w-full">
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-[#C8B9C7] shrink-0" aria-hidden="true" />
              <span className="text-[#CBC2CB] whitespace-nowrap">Direct SLA:</span>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="font-display font-bold text-[#F6F2F3] hover:text-[#C8B9C7] transition-colors tabular-nums whitespace-nowrap"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
            <div className="hidden sm:block w-px h-4 bg-[#F6F2F3]/15" aria-hidden="true" />
            <CopyPhoneButton variant="dark" />
          </div>
        </div>

        <div className="mt-14 lg:mt-16 pt-10 border-t border-[#F6F2F3]/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex items-start gap-3.5 px-4 py-3.5 rounded-lg bg-[#2B2531]/65 border border-[#F6F2F3]/10"
              >
                <div className="w-10 h-10 rounded-md bg-[#211D25] border border-[#927E91]/35 flex items-center justify-center shrink-0">
                  {renderTrustIcon(pillar.iconKey)}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#F6F2F3]">
                    {pillar.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#CBC2CB] leading-relaxed">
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
