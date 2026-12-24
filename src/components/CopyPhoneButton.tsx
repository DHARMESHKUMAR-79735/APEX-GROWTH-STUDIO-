import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY } from '../data/agencyData';

interface CopyPhoneButtonProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function CopyPhoneButton({
  variant = 'dark',
  className = '',
}: CopyPhoneButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_PHONE_DISPLAY);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = CONTACT_PHONE_DISPLAY;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const baseStyles =
    variant === 'dark'
      ? 'bg-white/[0.08] hover:bg-white/[0.16] text-[#FFFFFF] border border-white/20'
      : 'bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[#000000] border border-[#E5E5E5]';

  const copiedStyles =
    variant === 'dark'
      ? 'bg-[#FFFFFF] text-[#000000] border border-[#FFFFFF]'
      : 'bg-[#000000] text-[#FFFFFF] border border-[#000000]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={copied ? 'Phone number copied' : `Copy ${CONTACT_PHONE_DISPLAY}`}
      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
        copied ? copiedStyles : baseStyles
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Copy Number</span>
        </>
      )}
    </button>
  );
}
