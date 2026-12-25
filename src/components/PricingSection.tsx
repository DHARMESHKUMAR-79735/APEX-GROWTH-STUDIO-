import { Check, Clock, Zap } from 'lucide-react';
import {
  PRICING_PACKAGES,
  URGENT_DELIVERY_BASE_LABEL,
  type DeliveryMode,
} from '../data/agencyData';
import { buildWhatsAppPlanUrl } from '../utils/agencyHelpers';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PricingSectionProps {
  deliveryMode: DeliveryMode;
  onChangeDeliveryMode: (mode: DeliveryMode) => void;
  onSelectPack?: (packLabel: string) => void;
}

export function PricingSection({
  deliveryMode,
  onChangeDeliveryMode,
  onSelectPack,
}: PricingSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#211D25] text-[#F6F2F3] py-20 sm:py-24 lg:py-28 border-b border-[#F6F2F3]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8B9C7]">
            Packages
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-[#F6F2F3] leading-[1.1] text-balance">
            Three Clear Plans. Pay Only After Delivery.
          </h2>
          <p className="mt-4 text-base text-[#CBC2CB] leading-relaxed">
            No advance payment. Full payment only on delivery—with your website,
            source code, domain, and agreed ownership/access transferred after full
            payment.
          </p>
        </div>

        {/* Normal vs Urgent Website Delivery Selector */}
        <div className="max-w-2xl mx-auto mb-12 rounded-2xl bg-[#2B2531] border border-[#3A3242] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <p className="font-display text-sm font-bold text-[#F6F2F3]">
              Choose Delivery Speed
            </p>
            <p className="text-xs text-[#C8B9C7]">
              Applied to every package inquiry below
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Website delivery option"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <button
              type="button"
              role="radio"
              aria-checked={deliveryMode === 'normal'}
              data-testid="delivery-normal-option"
              onClick={() => onChangeDeliveryMode('normal')}
              className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91] ${
                deliveryMode === 'normal'
                  ? 'bg-[#F6F2F3] text-[#211D25] border-[#F6F2F3]'
                  : 'bg-[#211D25] text-[#F6F2F3] border-[#3A3242] hover:border-[#927E91]'
              }`}
            >
              <Clock
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  deliveryMode === 'normal' ? 'text-[#927E91]' : 'text-[#C8B9C7]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold">Normal Delivery</p>
                <p
                  className={`mt-0.5 text-xs ${
                    deliveryMode === 'normal' ? 'text-[#564D58]' : 'text-[#CBC2CB]'
                  }`}
                >
                  Standard 3-day delivery · ₹0 extra
                </p>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={deliveryMode === 'urgent'}
              data-testid="delivery-urgent-option"
              onClick={() => onChangeDeliveryMode('urgent')}
              className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91] ${
                deliveryMode === 'urgent'
                  ? 'bg-[#927E91] text-[#F6F2F3] border-[#927E91]'
                  : 'bg-[#211D25] text-[#F6F2F3] border-[#3A3242] hover:border-[#927E91]'
              }`}
            >
              <Zap
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  deliveryMode === 'urgent' ? 'text-[#F6F2F3]' : 'text-[#C8B9C7]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold">Urgent Delivery</p>
                <p
                  className={`mt-0.5 text-xs ${
                    deliveryMode === 'urgent' ? 'text-[#F6F2F3]/90' : 'text-[#CBC2CB]'
                  }`}
                >
                  Priority service · Starts at {URGENT_DELIVERY_BASE_LABEL} extra
                </p>
              </div>
            </button>
          </div>

          <p className="mt-4 text-xs text-[#CBC2CB] leading-relaxed">
            Final urgent charge depends on project requirements and confirmed
            delivery time. Delivery time is confirmed on WhatsApp before accepting
            an urgent order.
          </p>
        </div>

        {/* 3 Luxury Deep Plum / Pearl / Mauve Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PACKAGES.map((plan) => {
            const isPopular = Boolean(plan.isPopular);
            const whatsappUrl = buildWhatsAppPlanUrl(
              plan.name,
              plan.priceLabel,
              deliveryMode
            );

            return (
              <article
                key={plan.id}
                data-testid={`pricing-card-${plan.id}`}
                className={`relative flex flex-col rounded-2xl transition-all duration-200 overflow-hidden ${
                  isPopular
                    ? 'bg-[#F6F2F3] text-[#211D25] border border-[#F6F2F3] shadow-2xl shadow-[#18141C]/45 lg:-my-3'
                    : 'bg-[#2B2531] text-[#F6F2F3] border border-[#3A3242] hover:border-[#927E91]/70'
                }`}
              >
                {isPopular ? (
                  <div className="bg-[#927E91] text-[#F6F2F3] px-6 py-2.5 text-center text-xs font-bold tracking-[0.14em]">
                    {plan.badge}
                  </div>
                ) : (
                  <div className="bg-[#211D25] text-[#C8B9C7] px-6 py-2.5 text-center text-xs font-medium tracking-wide border-b border-[#3A3242]">
                    {deliveryMode === 'urgent'
                      ? `Priority Urgent (+${URGENT_DELIVERY_BASE_LABEL}+) · Pay on Delivery`
                      : `${plan.deliveryLabel} · Pay After Delivery`}
                  </div>
                )}

                <div className="flex flex-col flex-1 p-7 sm:p-8">
                  <div>
                    <h3
                      className={`font-display text-2xl font-bold tracking-[-0.02em] ${
                        isPopular ? 'text-[#211D25]' : 'text-[#F6F2F3]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isPopular ? 'text-[#564D58]' : 'text-[#CBC2CB]'
                      }`}
                    >
                      {plan.bestFor}
                    </p>
                  </div>

                  <div
                    className={`mt-6 pb-6 border-b ${
                      isPopular ? 'border-[#DDD5DC]' : 'border-[#3A3242]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className={`font-display text-4xl sm:text-[2.75rem] font-bold tracking-[-0.03em] tabular-nums ${
                          isPopular ? 'text-[#211D25]' : 'text-[#F6F2F3]'
                        }`}
                      >
                        {plan.priceLabel}
                      </span>
                      <span
                        className={`text-sm ${
                          isPopular ? 'text-[#564D58]' : 'text-[#CBC2CB]'
                        }`}
                      >
                        {deliveryMode === 'urgent'
                          ? `+ ${URGENT_DELIVERY_BASE_LABEL}+ urgent`
                          : 'one-time'}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isPopular ? 'text-[#7E6B7D]' : 'text-[#C8B9C7]'
                      }`}
                    >
                      {deliveryMode === 'urgent'
                        ? 'Final urgent charge & delivery time confirmed before order'
                        : 'Normal 3-day delivery · Zero advance payment'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-sm leading-snug ${
                          isPopular ? 'text-[#211D25]' : 'text-[#EDE6E9]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isPopular
                              ? 'bg-[#927E91] text-[#F6F2F3]'
                              : 'bg-[#927E91]/25 text-[#F6F2F3]'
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
                      aria-label={`${plan.buttonLabel} (${plan.priceLabel}, ${
                        deliveryMode === 'urgent' ? 'Urgent Delivery' : 'Normal Delivery'
                      }) on WhatsApp`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg transition-colors duration-150 ${
                        isPopular
                          ? 'text-[#F6F2F3] bg-[#211D25] hover:bg-[#3A3242]'
                          : 'text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D]'
                      }`}
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>
                        {plan.buttonLabel}
                        {deliveryMode === 'urgent' ? ' · Urgent' : ''}
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm font-medium text-[#CBC2CB] tracking-wide">
          No advance payment • Full payment on delivery • Website, source code, domain &amp; access transferred after full payment.
        </p>
      </div>
    </section>
  );
}
