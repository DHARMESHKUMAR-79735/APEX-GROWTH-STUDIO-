import { COMPARISON_ROWS } from '../data/agencyData';

export function CompareSection() {
  return (
    <section
      id="compare"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#E5E5E5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
            Compare Plans
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
            Side-by-Side Package Breakdown
          </h2>
          <p className="mt-3 text-base text-[#525252] leading-relaxed">
            Every tier includes 3-day delivery and payment strictly after delivery.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E5E5E5] bg-[#FFFFFF]">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="bg-[#0A0A0A] text-[#FFFFFF]">
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-semibold tracking-wider text-neutral-400 w-[24%]"
                >
                  Comparison
                </th>
                <th scope="col" className="py-4 px-6 w-[25%]">
                  <span className="block font-display text-sm font-bold text-[#FFFFFF]">
                    Essential
                  </span>
                  <span className="block text-xs font-medium text-neutral-400 tabular-nums">
                    ₹3,000
                  </span>
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 w-[26%] bg-[#000000] border-x border-white/15"
                >
                  <span className="block font-display text-sm font-bold text-[#FFFFFF]">
                    Signature
                  </span>
                  <span className="block text-xs font-medium text-neutral-300 tabular-nums">
                    ₹5,000 · Most Popular
                  </span>
                </th>
                <th scope="col" className="py-4 px-6 w-[25%]">
                  <span className="block font-display text-sm font-bold text-[#FFFFFF]">
                    Bespoke Custom
                  </span>
                  <span className="block text-xs font-medium text-neutral-400 tabular-nums">
                    ₹10,000
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <th
                    scope="row"
                    className="py-4 px-6 font-display font-semibold text-[#000000] whitespace-nowrap"
                  >
                    {row.feature}
                  </th>
                  <td className="py-4 px-6 text-[#525252] tabular-nums">
                    {row.essential}
                  </td>
                  <td className="py-4 px-6 font-medium text-[#000000] bg-[#F5F5F5] border-x border-[#E5E5E5] tabular-nums">
                    {row.signature}
                  </td>
                  <td className="py-4 px-6 text-[#000000] tabular-nums">
                    {row.custom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
