import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/agencyData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#F5F5F5] py-20 sm:py-24 border-b border-[#E5E5E5]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
              Client Reviews
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
              Trusted by Growing Businesses
            </h2>
          </div>

          <div className="flex items-center gap-2.5 text-sm text-[#525252]">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-[#000000] text-[#000000]"
                />
              ))}
            </div>
            <span className="font-semibold text-[#000000] tabular-nums">5.0</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{CLIENT_REVIEWS.length} Verified Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              data-testid={`review-card-${review.id}`}
              className="flex flex-col justify-between p-7 sm:p-8 rounded-xl bg-[#FFFFFF] border border-[#E5E5E5]"
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-5"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="w-4 h-4 fill-[#000000] text-[#000000]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-sm sm:text-[15px] text-[#262626] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#000000]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#525252] mt-0.5">{review.business}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
