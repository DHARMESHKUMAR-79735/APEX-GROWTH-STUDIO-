import { useState } from 'react';
import { Check, Clock, SlidersHorizontal, Zap } from 'lucide-react';
import {
  CUSTOM_ADDONS,
  URGENT_DELIVERY_BASE_LABEL,
  type DeliveryMode,
} from '../data/agencyData';
import {
  buildWhatsAppCustomBriefUrl,
  toggleFeatureSelection,
} from '../utils/agencyHelpers';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CustomBuilderSectionProps {
  deliveryMode: DeliveryMode;
  onChangeDeliveryMode: (mode: DeliveryMode) => void;
}

export function CustomBuilderSection({
  deliveryMode,
  onChangeDeliveryMode,
}: CustomBuilderSectionProps) {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Booking Form',
    'Sign-In / Client Portal UI',
  ]);
  const [notes, setNotes] = useState('');

  const handleToggle = (label: string) => {
    setSelectedFeatures((current) => toggleFeatureSelection(current, label));
  };

  const whatsappBriefUrl = buildWhatsAppCustomBriefUrl(
    selectedFeatures,
    notes,
    deliveryMode
  );

  return (
    <section
      id="custom-builder"
      className="bg-[#211D25] text-[#F6F2F3] py-20 sm:py-24 border-b border-[#F6F2F3]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context */}
          <div className="lg:col-span-5">
            <div className="w-11 h-11 rounded-lg bg-[#2B2531] border border-[#927E91]/40 flex items-center justify-center mb-5">
              <SlidersHorizontal className="w-5 h-5 text-[#C8B9C7]" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8B9C7]">
              Custom Builder · ₹10,000 Pack
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F6F2F3] leading-[1.1] text-balance">
              Configure Your Bespoke Feature List
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#CBC2CB] leading-relaxed">
              Select your custom modules, choose Normal or Urgent delivery, and
              send your brief straight to WhatsApp with Pay After Delivery terms
              pre-filled.
            </p>

            <div className="mt-7 p-4 rounded-xl bg-[#2B2531] border border-[#3A3242] text-xs sm:text-sm space-y-2">
              <p className="font-semibold text-[#F6F2F3] tabular-nums">
                Selected features: {selectedFeatures.length}
              </p>
              <p className="text-[#CBC2CB] leading-relaxed">
                {selectedFeatures.length > 0
                  ? selectedFeatures.join(' · ')
                  : 'Select any checkboxes on the right or describe your requirement directly.'}
              </p>
              <div className="pt-2 border-t border-[#3A3242] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#CBC2CB]">Delivery Option</span>
                <span className="font-semibold text-[#F6F2F3]">
                  {deliveryMode === 'urgent'
                    ? `Urgent (starts at ${URGENT_DELIVERY_BASE_LABEL})`
                    : 'Normal (3 Days)'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Request Box */}
          <div className="lg:col-span-7 bg-[#F6F2F3] text-[#211D25] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#DDD5DC]">
            <fieldset>
              <legend className="font-display text-base font-bold text-[#211D25] mb-4">
                Choose Custom Add-Ons
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CUSTOM_ADDONS.map((addon) => {
                  const isChecked = selectedFeatures.includes(addon.label);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border transition-colors duration-150 cursor-pointer select-none ${
                        isChecked
                          ? 'bg-[#EDE6E9] border-[#927E91]'
                          : 'bg-[#FBF9FA] border-[#DDD5DC] hover:border-[#927E91]/60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggle(addon.label)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-[#927E91] border-[#927E91] text-[#F6F2F3]'
                            : 'bg-[#FBF9FA] border-[#C8B9C7]'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-sm font-semibold text-[#211D25]">
                          {addon.label}
                        </span>
                        <span className="block mt-0.5 text-xs text-[#564D58] leading-snug">
                          {addon.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Delivery Option inside Website Inquiry Flow */}
            <fieldset className="mt-6">
              <legend className="font-display text-sm font-bold text-[#211D25] mb-2.5">
                Delivery Speed
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    deliveryMode === 'normal'
                      ? 'bg-[#211D25] text-[#F6F2F3] border-[#211D25]'
                      : 'bg-[#FBF9FA] text-[#211D25] border-[#DDD5DC] hover:border-[#927E91]'
                  }`}
                >
                  <input
                    type="radio"
                    name="builder-delivery-mode"
                    value="normal"
                    checked={deliveryMode === 'normal'}
                    onChange={() => onChangeDeliveryMode('normal')}
                    className="sr-only"
                  />
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#927E91]" aria-hidden="true" />
                  <span>
                    <span className="block font-display text-sm font-bold">
                      Normal Delivery
                    </span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        deliveryMode === 'normal' ? 'text-[#CBC2CB]' : 'text-[#564D58]'
                      }`}
                    >
                      3 days standard timeline
                    </span>
                  </span>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    deliveryMode === 'urgent'
                      ? 'bg-[#927E91] text-[#F6F2F3] border-[#927E91]'
                      : 'bg-[#FBF9FA] text-[#211D25] border-[#DDD5DC] hover:border-[#927E91]'
                  }`}
                >
                  <input
                    type="radio"
                    name="builder-delivery-mode"
                    value="urgent"
                    checked={deliveryMode === 'urgent'}
                    onChange={() => onChangeDeliveryMode('urgent')}
                    className="sr-only"
                  />
                  <Zap
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      deliveryMode === 'urgent' ? 'text-[#F6F2F3]' : 'text-[#927E91]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-display text-sm font-bold">
                      Urgent Delivery
                    </span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        deliveryMode === 'urgent' ? 'text-[#F6F2F3]/90' : 'text-[#564D58]'
                      }`}
                    >
                      Priority · starts at {URGENT_DELIVERY_BASE_LABEL} extra
                    </span>
                  </span>
                </label>
              </div>
              <p className="mt-2 text-xs text-[#564D58]">
                Final urgent charge depends on project requirements and confirmed
                delivery time. Delivery time is confirmed before accepting any
                urgent order.
              </p>
            </fieldset>

            <div className="mt-6">
              <label
                htmlFor="custom-brief-notes"
                className="block font-display text-sm font-semibold text-[#211D25] mb-2"
              >
                Short Project Notes (Optional)
              </label>
              <textarea
                id="custom-brief-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your business type, preferred style, or any extra custom workflow..."
                className="w-full px-4 py-3 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] placeholder:text-[#8E828E] focus:outline-none focus:ring-2 focus:ring-[#927E91]/30 focus:border-[#927E91] resize-y"
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#DDD5DC]">
              <p className="text-xs text-[#564D58]">
                ₹10,000 Bespoke Custom · Pay on Delivery · Full Ownership Transfer
              </p>
              <a
                href={whatsappBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#211D25]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Custom Brief on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
