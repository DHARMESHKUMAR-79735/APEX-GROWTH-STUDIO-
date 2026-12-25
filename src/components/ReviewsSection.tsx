import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, MessageSquarePlus, Star } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../data/agencyData';
import {
  fetchCustomerEligibleProjects,
  fetchCustomerSubmittedReviews,
  subscribeApprovedReviews,
  submitCustomerReviewAtomic,
  type ReviewRecord,
  type VerifiedProjectRecord,
} from '../services/reviewService';
import {
  calculateAverageRating,
  FIELD_LIMITS,
  validateReviewSubmission,
  type AgencyUser,
  type ReviewFormErrors,
} from '../utils/agencyHelpers';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ReviewsSectionProps {
  authReady: boolean;
  user: AgencyUser | null;
  onOpenAuth: () => void;
}

const STATUS_LABELS: Record<ReviewRecord['status'], string> = {
  pending: 'Pending Approval',
  approved: 'Approved',
  rejected: 'Not Published',
};

export function ReviewsSection({
  authReady,
  user,
  onOpenAuth,
}: ReviewsSectionProps) {
  const [approvedReviews, setApprovedReviews] = useState<ReviewRecord[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  const [eligibleProjects, setEligibleProjects] = useState<VerifiedProjectRecord[]>([]);
  const [myReviews, setMyReviews] = useState<ReviewRecord[]>([]);
  const [customerLoading, setCustomerLoading] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState<ReviewFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Public real-time stream of strictly APPROVED reviews only
  useEffect(() => {
    const unsubscribe = subscribeApprovedReviews(
      (items) => {
        setApprovedReviews(items);
        setReviewsLoading(false);
      },
      () => {
        setReviewsLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const userUid = user?.uid ?? null;
  const userEmail = user?.email ?? null;
  const userEmailVerified = user?.emailVerified ?? false;

  // Load verified projects & prior submissions for signed-in verified customer
  useEffect(() => {
    let active = true;
    if (!authReady || !userUid || !userEmail || !userEmailVerified) {
      setEligibleProjects([]);
      setMyReviews([]);
      setSelectedProjectId('');
      return undefined;
    }

    setCustomerLoading(true);
    Promise.all([
      fetchCustomerEligibleProjects(userEmail),
      fetchCustomerSubmittedReviews(userUid),
    ])
      .then(([projects, submitted]) => {
        if (!active) return;
        setEligibleProjects(projects);
        setMyReviews(submitted);
        const firstPending = projects.find((p) => !p.reviewSubmitted);
        if (firstPending) {
          setSelectedProjectId(firstPending.projectId);
          setCustomerName(firstPending.customerName);
          setBusinessName(firstPending.businessName);
        } else {
          setSelectedProjectId('');
        }
      })
      .catch(() => {
        if (!active) return;
        setEligibleProjects([]);
        setMyReviews([]);
      })
      .finally(() => {
        if (active) setCustomerLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authReady, userUid, userEmail, userEmailVerified]);

  const unreviewedProjects = useMemo(
    () => eligibleProjects.filter((project) => !project.reviewSubmitted),
    [eligibleProjects]
  );

  const selectedProject = useMemo(
    () => unreviewedProjects.find((p) => p.projectId === selectedProjectId) ?? null,
    [unreviewedProjects, selectedProjectId]
  );

  const averageRating = useMemo(
    () => calculateAverageRating(approvedReviews.map((r) => r.rating)),
    [approvedReviews]
  );

  const handleProjectChange = (nextProjectId: string) => {
    setSelectedProjectId(nextProjectId);
    const matched = unreviewedProjects.find((p) => p.projectId === nextProjectId);
    if (matched) {
      setCustomerName(matched.customerName);
      setBusinessName(matched.businessName);
    }
    setErrors((prev) => ({ ...prev, projectId: undefined }));
    setSubmitSuccess(null);
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const validation = validateReviewSubmission({
      projectId: selectedProjectId,
      customerName,
      businessName,
      rating,
      feedback,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    if (!selectedProject) {
      setSubmitError('This project is not eligible or already has a submitted review.');
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await submitCustomerReviewAtomic(
        {
          projectId: selectedProject.projectId,
          customerName,
          businessName,
          rating,
          feedback,
        },
        selectedProject.packageName
      );

      setSubmitSuccess(
        'Thank you for your feedback! Your review has been submitted and will appear publicly once approved by our team.'
      );
      setFeedback('');
      setRating(5);

      if (userEmail && userUid) {
        const [projects, submitted] = await Promise.all([
          fetchCustomerEligibleProjects(userEmail),
          fetchCustomerSubmittedReviews(userUid),
        ]);
        setEligibleProjects(projects);
        setMyReviews(submitted);
        const nextOpen = projects.find((p) => !p.reviewSubmitted);
        setSelectedProjectId(nextOpen ? nextOpen.projectId : '');
        if (nextOpen) {
          setCustomerName(nextOpen.customerName);
          setBusinessName(nextOpen.businessName);
        }
      }
    } catch {
      setSubmitError(
        'Could not submit your review. Please confirm you have not already reviewed this project and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const displayedStars = hoverRating || rating;

  return (
    <section
      id="reviews"
      className="bg-[#211D25] text-[#F6F2F3] py-20 sm:py-24 border-b border-[#F6F2F3]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8B9C7]">
              Verified Client Reviews
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F6F2F3] leading-[1.1] text-balance">
              Trusted by Real Kolvex Studio Clients
            </h2>
          </div>

          {approvedReviews.length > 0 && (
            <div className="flex items-center gap-2.5 text-sm text-[#CBC2CB]">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`w-4 h-4 ${
                      index < Math.round(averageRating)
                        ? 'fill-[#927E91] text-[#927E91]'
                        : 'text-[#3A3242]'
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold text-[#F6F2F3] tabular-nums">
                {averageRating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {approvedReviews.length} Approved{' '}
                {approvedReviews.length === 1 ? 'Review' : 'Reviews'}
              </span>
            </div>
          )}
        </div>

        {/* Approved Public Testimonials Grid */}
        {reviewsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {[0, 1].map((slot) => (
              <div
                key={slot}
                className="h-48 rounded-2xl bg-[#2B2531] border border-[#3A3242] animate-pulse"
              />
            ))}
          </div>
        ) : approvedReviews.length === 0 ? (
          <div className="mb-14 rounded-2xl bg-[#2B2531] border border-[#3A3242] p-8 sm:p-10 text-center">
            <div className="w-11 h-11 rounded-full bg-[#211D25] border border-[#927E91]/40 flex items-center justify-center mx-auto mb-4">
              <Star className="w-5 h-5 text-[#927E91]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#F6F2F3]">
              No published client reviews yet
            </h3>
            <p className="mt-2 text-sm text-[#CBC2CB] max-w-md mx-auto leading-relaxed">
              We only publish genuine reviews submitted by verified Kolvex Studio
              clients and approved by our team.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-14">
            {approvedReviews.map((review) => (
              <article
                key={review.reviewId}
                data-testid={`review-card-${review.reviewId}`}
                className="flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-[#F6F2F3] text-[#211D25] border border-[#DDD5DC]"
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-5"
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`w-4 h-4 ${
                          index < review.rating
                            ? 'fill-[#927E91] text-[#927E91]'
                            : 'text-[#DDD5DC]'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="text-sm sm:text-[15px] text-[#211D25] leading-relaxed">
                    &ldquo;{review.feedback}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DDD5DC] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#211D25] truncate">
                      {review.customerName}
                    </p>
                    <p className="text-xs text-[#564D58] mt-0.5 truncate">
                      {review.businessName
                        ? `${review.businessName} · ${review.packageName}`
                        : review.packageName}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7E6B7D] bg-[#EDE6E9] px-2.5 py-1 rounded shrink-0">
                    Verified
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Genuine Customer Review Submission Area */}
        <div className="rounded-2xl bg-[#2B2531] border border-[#3A3242] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="w-11 h-11 rounded-lg bg-[#211D25] border border-[#927E91]/40 flex items-center justify-center mb-4">
                <MessageSquarePlus className="w-5 h-5 text-[#C8B9C7]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F6F2F3] tracking-[-0.02em]">
                Leave a Verified Review
              </h3>
              <p className="mt-3 text-sm text-[#CBC2CB] leading-relaxed">
                To keep testimonials 100% genuine, only signed-in clients with a
                completed project registered by Kolvex Studio can submit one review
                per project. Every review is checked by an admin before appearing
                publicly.
              </p>

              {user && myReviews.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#3A3242] space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C8B9C7]">
                    Your Submitted Reviews
                  </p>
                  {myReviews.map((item) => (
                    <div
                      key={item.reviewId}
                      className="rounded-xl bg-[#211D25] border border-[#3A3242] p-3.5 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#F6F2F3]">
                          {item.projectId} · {item.packageName}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#927E91]/25 text-[#F6F2F3] font-semibold">
                          {STATUS_LABELS[item.status]}
                        </span>
                      </div>
                      <p className="text-[#CBC2CB] line-clamp-2">{item.feedback}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {!user ? (
                <div className="rounded-xl bg-[#211D25] border border-[#3A3242] p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F6F2F3]">
                    <Lock className="w-4 h-4 text-[#927E91]" aria-hidden="true" />
                    <span>Sign in to verify your completed project</span>
                  </div>
                  <p className="text-sm text-[#CBC2CB] leading-relaxed">
                    Use the Google account linked to your delivered website to check
                    review eligibility.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors cursor-pointer"
                  >
                    Sign In with Google
                  </button>
                </div>
              ) : customerLoading ? (
                <div className="rounded-xl bg-[#211D25] border border-[#3A3242] p-8 text-center text-sm text-[#CBC2CB]">
                  Checking your verified project eligibility...
                </div>
              ) : unreviewedProjects.length === 0 ? (
                <div className="rounded-xl bg-[#211D25] border border-[#3A3242] p-6 sm:p-7 space-y-4">
                  {submitSuccess ? (
                    <div
                      role="status"
                      className="flex items-start gap-3 p-4 rounded-lg bg-[#927E91]/20 border border-[#927E91] text-sm text-[#F6F2F3]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#C8B9C7] shrink-0 mt-0.5" aria-hidden="true" />
                      <p>{submitSuccess}</p>
                    </div>
                  ) : (
                    <>
                      <p className="font-display text-base font-bold text-[#F6F2F3]">
                        {eligibleProjects.length > 0
                          ? 'Thank you — you have already submitted a review for every completed project.'
                          : 'No verified projects linked to this email yet.'}
                      </p>
                      <p className="text-sm text-[#CBC2CB] leading-relaxed">
                        Signed in as{' '}
                        <span className="font-semibold text-[#F6F2F3]">{user.email}</span>.
                        {eligibleProjects.length === 0 &&
                          ' Once your project is delivered, message us on WhatsApp and we will link your email so you can leave your review.'}
                      </p>
                      {eligibleProjects.length === 0 && (
                        <a
                          href={WHATSAPP_BASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>Verify Project on WhatsApp</span>
                        </a>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl bg-[#F6F2F3] text-[#211D25] border border-[#DDD5DC] p-6 sm:p-7 space-y-5"
                >
                  {submitSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#E6DDE5] border border-[#927E91] text-xs sm:text-sm font-medium text-[#211D25]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7E6B7D] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitSuccess}</span>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-[#E6DDE5] border border-[#7E6B7D] text-xs sm:text-sm font-medium text-[#211D25]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="review-project"
                      className="block font-display text-sm font-semibold text-[#211D25] mb-1.5"
                    >
                      Verified Project
                    </label>
                    <select
                      id="review-project"
                      value={selectedProjectId}
                      onChange={(e) => handleProjectChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:ring-2 focus:ring-[#927E91]/30 focus:border-[#927E91]"
                    >
                      {unreviewedProjects.map((project) => (
                        <option key={project.projectId} value={project.projectId}>
                          {project.projectId} — {project.packageName}
                        </option>
                      ))}
                    </select>
                    {errors.projectId && (
                      <p className="mt-1 text-xs font-medium text-[#7E6B7D]">
                        {errors.projectId}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="review-name"
                        className="block font-display text-sm font-semibold text-[#211D25] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        maxLength={FIELD_LIMITS.customerNameMax}
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                          }
                        }}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] placeholder:text-[#8E828E] focus:outline-none focus:ring-2 focus:ring-[#927E91]/30 focus:border-[#927E91]"
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs font-medium text-[#7E6B7D]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-business"
                        className="block font-display text-sm font-semibold text-[#211D25] mb-1.5"
                      >
                        Business Name (Optional)
                      </label>
                      <input
                        id="review-business"
                        type="text"
                        maxLength={FIELD_LIMITS.businessNameMax}
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Your brand or company"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] placeholder:text-[#8E828E] focus:outline-none focus:ring-2 focus:ring-[#927E91]/30 focus:border-[#927E91]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block font-display text-sm font-semibold text-[#211D25] mb-2">
                      Star Rating
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Star rating"
                      className="inline-flex items-center gap-1.5"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((value) => {
                        const active = value <= displayedStars;
                        return (
                          <button
                            key={value}
                            type="button"
                            role="radio"
                            aria-checked={rating === value}
                            aria-label={`Rate ${value} out of 5 stars`}
                            onMouseEnter={() => setHoverRating(value)}
                            onClick={() => {
                              setRating(value);
                              setErrors((prev) => ({ ...prev, rating: undefined }));
                            }}
                            className="p-1 rounded focus-visible:outline-2 focus-visible:outline-[#927E91] cursor-pointer transition-transform hover:scale-110"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                active
                                  ? 'fill-[#927E91] text-[#927E91]'
                                  : 'text-[#C8B9C7]'
                              }`}
                            />
                          </button>
                        );
                      })}
                      <span className="ml-2 text-xs font-semibold text-[#564D58] tabular-nums">
                        {rating} / 5
                      </span>
                    </div>
                    {errors.rating && (
                      <p className="mt-1 text-xs font-medium text-[#7E6B7D]">
                        {errors.rating}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="review-feedback"
                        className="font-display text-sm font-semibold text-[#211D25]"
                      >
                        Your Feedback
                      </label>
                      <span className="text-xs text-[#564D58] tabular-nums">
                        {feedback.length} / {FIELD_LIMITS.feedbackMax}
                      </span>
                    </div>
                    <textarea
                      id="review-feedback"
                      rows={4}
                      maxLength={FIELD_LIMITS.feedbackMax}
                      value={feedback}
                      onChange={(e) => {
                        setFeedback(e.target.value);
                        if (errors.feedback) {
                          setErrors((prev) => ({ ...prev, feedback: undefined }));
                        }
                      }}
                      placeholder="Share your honest experience with our design, delivery speed, and support..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] placeholder:text-[#8E828E] focus:outline-none focus:ring-2 focus:ring-[#927E91]/30 focus:border-[#927E91] resize-y"
                    />
                    {errors.feedback && (
                      <p className="mt-1 text-xs font-medium text-[#7E6B7D]">
                        {errors.feedback}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting Review...' : 'Submit Verified Review'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
