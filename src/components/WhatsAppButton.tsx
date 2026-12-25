import { AGENCY_NAME, WHATSAPP_BASE_URL } from '../data/agencyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${AGENCY_NAME} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#211D25] text-[#F6F2F3] border border-[#927E91] hover:bg-[#927E91] shadow-xl shadow-[#18141C]/35 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91]"
    >
      <WhatsAppIcon className="w-5 h-5 text-[#F6F2F3] shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
