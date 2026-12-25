import { Phone, Shield } from 'lucide-react';
import {
  AGENCY_NAME,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER,
} from '../data/agencyData';
import { CopyPhoneButton } from './CopyPhoneButton';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export function Footer({ isAdmin, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#18141C] text-[#CBC2CB] border-t border-[#F6F2F3]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-[#F6F2F3]/15">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-bold text-[#F6F2F3] tracking-[-0.02em]"
            >
              {AGENCY_NAME}
            </a>
            <p className="mt-2.5 text-sm text-[#CBC2CB]">
              No advance payment • Full ownership transfer after full payment •
              Normal delivery: 3 days.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-7 text-sm font-medium text-[#CBC2CB]"
          >
            <a href="#packages" className="hover:text-[#F6F2F3] transition-colors">
              Packages
            </a>
            <a href="#compare" className="hover:text-[#F6F2F3] transition-colors">
              Compare
            </a>
            <a href="#custom-builder" className="hover:text-[#F6F2F3] transition-colors">
              Custom Builder
            </a>
            <a href="#reviews" className="hover:text-[#F6F2F3] transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-[#F6F2F3] transition-colors">
              FAQ
            </a>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-[#C8B9C7] hover:text-[#F6F2F3] transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin</span>
              </button>
            )}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 font-display text-base font-bold text-[#F6F2F3] hover:text-[#C8B9C7] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#927E91]" aria-hidden="true" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>

            <CopyPhoneButton variant="dark" />

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-md transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="text-xs text-[#9D909C]">
            © 2026 {AGENCY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
