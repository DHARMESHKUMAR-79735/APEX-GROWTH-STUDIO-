import { Phone } from 'lucide-react';
import {
  AGENCY_NAME,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { CopyPhoneButton } from './CopyPhoneButton';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="bg-[#000000] text-neutral-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-white/15">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-bold text-[#FFFFFF] tracking-[-0.02em]"
            >
              {AGENCY_NAME}
            </a>
            <p className="mt-2.5 text-sm text-neutral-400">
              Pay after delivery • Average WhatsApp response time: under 2 hours.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-7 text-sm font-medium text-neutral-300"
          >
            <a href="#packages" className="hover:text-[#FFFFFF] transition-colors">
              Packages
            </a>
            <a href="#compare" className="hover:text-[#FFFFFF] transition-colors">
              Compare
            </a>
            <a href="#custom-builder" className="hover:text-[#FFFFFF] transition-colors">
              Custom Builder
            </a>
            <a href="#reviews" className="hover:text-[#FFFFFF] transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#FFFFFF] transition-colors">
              FAQ
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 font-display text-base font-bold text-[#FFFFFF] hover:text-neutral-300 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>

            <CopyPhoneButton variant="dark" />

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#022c22] bg-[#10B981] hover:bg-[#059669] hover:text-[#FFFFFF] rounded-md transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="text-xs text-neutral-500">
            © 2026 {AGENCY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
