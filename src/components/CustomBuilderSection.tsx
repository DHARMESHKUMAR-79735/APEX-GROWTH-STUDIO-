import { useState } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';
import { CUSTOM_ADDONS } from '../data/agencyData';
import {
  buildWhatsAppCustomBriefUrl,
  toggleFeatureSelection,
} from '../utils/agencyHelpers';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CustomBuilderSection() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Booking Form',
    'Sign-In / Client Portal UI',
  ]);
  const [notes, setNotes] = useState('');

  const handleToggle = (label: string) => {
    setSelectedFeatures((current) => toggleFeatureSelection(current, label));
  };

  const whatsappBriefUrl = buildWhatsAppCustomBriefUrl(selectedFeatures, notes);

  return (
    <section
      id="custom-builder"
      className="bg-[#0A0A0A] text-[#FFFFFF] py-20 sm:py-24 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context */}
          <div className="lg:col-span-5">
            <div className="w-11 h-11 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center mb-5">
              <SlidersHorizontal className="w-5 h-5 text-[#FFFFFF]" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Custom Builder · ₹10,000 Pack
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#FFFFFF] leading-[1.1] text-balance">
              Configure Your Bespoke Feature List
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed">
              Select the custom modules you need for your ₹10,000 build and add a
              quick note. Your choices open directly in WhatsApp with Pay After
              Delivery terms pre-filled.
            </p>

            <div className="mt-7 p-4 rounded-lg bg-white/[0.04] border border-white/15 text-xs sm:text-sm space-y-1.5">
              <p className="font-semibold text-[#FFFFFF] tabular-nums">
                Selected features: {selectedFeatures.length}
              </p>
              <p className="text-neutral-400 leading-relaxed">
                {selectedFeatures.length > 0
                  ? selectedFeatures.join(' · ')
                  : 'Select any checkboxes on the right or describe your requirement directly.'}
              </p>
            </div>
          </div>

          {/* Right Interactive Request Box */}
          <div className="lg:col-span-7 bg-[#FFFFFF] text-[#000000] rounded-xl p-6 sm:p-8 shadow-2xl border border-[#E5E5E5]">
            <fieldset>
              <legend className="font-display text-base font-bold text-[#000000] mb-4">
                Choose Custom Add-Ons
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CUSTOM_ADDONS.map((addon) => {
                  const isChecked = selectedFeatures.includes(addon.label);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3 p-4 rounded-lg border transition-colors duration-150 cursor-pointer select-none ${
                        isChecked
                          ? 'bg-[#F5F5F5] border-[#000000]'
                          : 'bg-[#FFFFFF] border-[#E5E5E5] hover:border-neutral-400'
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
                            ? 'bg-[#000000] border-[#000000] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-neutral-300'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-sm font-semibold text-[#000000]">
                          {addon.label}
                        </span>
                        <span className="block mt-0.5 text-xs text-[#525252] leading-snug">
                          {addon.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <label
                htmlFor="custom-brief-notes"
                className="block font-display text-sm font-semibold text-[#000000] mb-2"
              >
                Short Project Notes (Optional)
              </label>
              <textarea
                id="custom-brief-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your business type, preferred colours, or any extra custom workflow..."
                className="w-full px-4 py-3 text-sm rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#000000] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-[#000000] resize-y"
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#E5E5E5]">
              <p className="text-xs text-[#525252]">
                ₹10,000 Bespoke Custom · Pay After Delivery · 3 Days
              </p>
              <a
                href={whatsappBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#022c22] bg-[#10B981] hover:bg-[#059669] hover:text-[#FFFFFF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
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
