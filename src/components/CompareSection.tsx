import { COMPARISON_ROWS } from '../data/agencyData';

export function CompareSection() {
  return (
    <section
      id="compare"
      className="bg-[#F6F2F3] text-[#211D25] py-20 sm:py-24 border-b border-[#DDD5DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7E6B7D]">
            Compare Plans
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#211D25] leading-[1.1] text-balance">
            Side-by-Side Package Breakdown
          </h2>
          <p className="mt-3 text-base text-[#564D58] leading-relaxed">
            Every tier includes 3-day normal delivery, optional urgent priority
            service, and full payment strictly on delivery.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#DDD5DC] bg-[#FBF9FA] shadow-[0_18px_40px_-28px_rgba(33,29,37,0.2)]">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="bg-[#211D25] text-[#F6F2F3]">
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-semibold tracking-wider text-[#C8B9C7] w-[24%]"
                >
                  Comparison
                </th>
                <th scope="col" className="py-4 px-6 w-[25%]">
                  <span className="block font-display text-sm font-bold text-[#F6F2F3]">
                    Essential
                  </span>
                  <span className="block text-xs font-medium text-[#CBC2CB] tabular-nums">
                    ₹3,000
                  </span>
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 w-[26%] bg-[#927E91] text-[#F6F2F3]"
                >
                  <span className="block font-display text-sm font-bold">
                    Signature
                  </span>
                  <span className="block text-xs font-medium text-[#F6F2F3]/90 tabular-nums">
                    ₹5,000 · Most Popular
                  </span>
                </th>
                <th scope="col" className="py-4 px-6 w-[25%]">
                  <span className="block font-display text-sm font-bold text-[#F6F2F3]">
                    Bespoke Custom
                  </span>
                  <span className="block text-xs font-medium text-[#CBC2CB] tabular-nums">
                    ₹10,000
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDD5DC] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-[#EDE6E9]/45 transition-colors">
                  <th
                    scope="row"
                    className="py-4 px-6 font-display font-semibold text-[#211D25] whitespace-nowrap"
                  >
                    {row.feature}
                  </th>
                  <td className="py-4 px-6 text-[#564D58] tabular-nums">
                    {row.essential}
                  </td>
                  <td className="py-4 px-6 font-medium text-[#211D25] bg-[#EDE6E9]/70 border-x border-[#DDD5DC] tabular-nums">
                    {row.signature}
                  </td>
                  <td className="py-4 px-6 text-[#211D25] tabular-nums">
                    {row.custom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-[#564D58]">
          *Urgent Priority Delivery extra charge starts at ₹250. Final urgent charge
          and exact delivery time depend on project requirements and are confirmed
          before accepting the urgent order.
        </p>
      </div>
    </section>
  );
}
