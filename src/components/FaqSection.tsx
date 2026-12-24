import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, WHATSAPP_BASE_URL } from '../data/agencyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="faq" className="bg-[#FFFFFF] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
              Quick Answers Before You Start
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#525252] leading-relaxed">
              Clear terms on payment after delivery, 3-day turnaround, and WhatsApp
              response speed.
            </p>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#000000] hover:bg-[#262626] rounded-lg transition-colors duration-150"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#10B981]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors duration-150 bg-[#FFFFFF] ${
                    isOpen
                      ? 'border-[#000000]'
                      : 'border-[#E5E5E5] hover:border-neutral-400'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#000000] rounded-xl"
                    >
                      <span className="font-display text-base font-semibold text-[#000000]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#525252] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#000000]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      role="region"
                      className="px-6 pb-5 text-sm text-[#525252] leading-relaxed border-t border-[#E5E5E5] pt-4"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
