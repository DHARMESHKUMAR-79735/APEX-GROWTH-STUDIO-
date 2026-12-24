import { Check } from 'lucide-react';
import { PRICING_PACKAGES } from '../data/agencyData';
import { buildWhatsAppPlanUrl } from '../utils/agencyHelpers';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PricingSectionProps {
  onSelectPack?: (packLabel: string) => void;
}

export function PricingSection({ onSelectPack }: PricingSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#F5F5F5] py-20 sm:py-24 lg:py-28 border-b border-[#E5E5E5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
            Packages
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
            Three Clear Plans. Pay Only After Delivery.
          </h2>
          <p className="mt-4 text-base text-[#525252] leading-relaxed">
            Built around your brand from scratch—zero upfront risk, zero templates,
            and every package delivered within 3 days.
          </p>
        </div>

        {/* 3 Crisp Black & White Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PACKAGES.map((plan) => {
            const isPopular = Boolean(plan.isPopular);
            const whatsappUrl = buildWhatsAppPlanUrl(plan.name, plan.priceLabel);

            return (
              <article
                key={plan.id}
                data-testid={`pricing-card-${plan.id}`}
                className={`relative flex flex-col rounded-xl transition-all duration-200 overflow-hidden ${
                  isPopular
                    ? 'bg-[#000000] text-[#FFFFFF] border border-[#000000] shadow-2xl shadow-black/15 lg:-my-3'
                    : 'bg-[#FFFFFF] text-[#000000] border border-[#E5E5E5] hover:border-[#000000]/30'
                }`}
              >
                {isPopular ? (
                  <div className="bg-[#FFFFFF] text-[#000000] px-6 py-2.5 text-center text-xs font-bold tracking-[0.14em] border-b border-white/15">
                    {plan.badge}
                  </div>
                ) : (
                  <div className="bg-[#FAFAFA] text-[#525252] px-6 py-2.5 text-center text-xs font-medium tracking-wide border-b border-[#E5E5E5]">
                    {plan.deliveryLabel} · Pay After Delivery
                  </div>
                )}

                <div className="flex flex-col flex-1 p-7 sm:p-8">
                  <div>
                    <h3
                      className={`font-display text-2xl font-bold tracking-[-0.02em] ${
                        isPopular ? 'text-[#FFFFFF]' : 'text-[#000000]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isPopular ? 'text-neutral-300' : 'text-[#525252]'
                      }`}
                    >
                      {plan.bestFor}
                    </p>
                  </div>

                  <div
                    className={`mt-6 pb-6 border-b ${
                      isPopular ? 'border-white/15' : 'border-[#E5E5E5]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-display text-4xl sm:text-[2.75rem] font-bold tracking-[-0.03em] tabular-nums ${
                          isPopular ? 'text-[#FFFFFF]' : 'text-[#000000]'
                        }`}
                      >
                        {plan.priceLabel}
                      </span>
                      <span
                        className={`text-sm ${
                          isPopular ? 'text-neutral-400' : 'text-[#525252]'
                        }`}
                      >
                        one-time
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isPopular ? 'text-neutral-300' : 'text-[#525252]'
                      }`}
                    >
                      Pay after delivery · 3-day turnaround
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-sm leading-snug ${
                          isPopular ? 'text-neutral-200' : 'text-[#262626]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isPopular
                              ? 'bg-white/15 text-[#FFFFFF]'
                              : 'bg-[#000000] text-[#FFFFFF]'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onSelectPack?.(`${plan.name} — ${plan.priceLabel}`)}
                      aria-label={`${plan.buttonLabel} (${plan.priceLabel}) on WhatsApp`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 ${
                        isPopular
                          ? 'text-[#022c22] bg-[#10B981] hover:bg-[#059669] hover:text-[#FFFFFF]'
                          : 'text-[#FFFFFF] bg-[#000000] hover:bg-[#262626]'
                      }`}
                    >
                      <WhatsAppIcon
                        className={`w-4 h-4 ${isPopular ? '' : 'text-[#10B981]'}`}
                      />
                      <span>{plan.buttonLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm font-medium text-[#000000] tracking-wide">
          Zero advance required • Pay only after website delivery • Delivered within 3 days.
        </p>
      </div>
    </section>
  );
}
