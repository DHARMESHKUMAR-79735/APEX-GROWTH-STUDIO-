import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Plus,
  Shield,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  AGENCY_NAME,
  type DeliveryMode,
  type PackageName,
} from '../data/agencyData';
import {
  createVerifiedProjectRecord,
  deleteReviewAndOptionallyUnlock,
  deleteVerifiedProjectRecord,
  moderateReviewStatus,
  subscribeAllReviewsForAdmin,
  subscribeVerifiedProjectsForAdmin,
  type ReviewRecord,
  type ReviewStatus,
  type VerifiedProjectRecord,
} from '../services/reviewService';
import {
  sanitizeProjectId,
  validateVerifiedProjectInput,
  type VerifiedProjectErrors,
} from '../utils/agencyHelpers';

interface AdminDashboardModalProps {
  isOpen: boolean;
  isAdmin: boolean;
  onClose: () => void;
}

type AdminTab = 'reviews' | 'projects';
type ReviewFilter = 'all' | ReviewStatus;

export function AdminDashboardModal({
  isOpen,
  isAdmin,
  onClose,
}: AdminDashboardModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('reviews');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('pending');

  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [projects, setProjects] = useState<VerifiedProjectRecord[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [unlockOnDelete, setUnlockOnDelete] = useState(false);

  // New Verified Project form state
  const [projectId, setProjectId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [packageName, setPackageName] = useState<PackageName>('Signature');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('normal');
  const [projectErrors, setProjectErrors] = useState<VerifiedProjectErrors>({});
  const [creatingProject, setCreatingProject] = useState(false);

  useEffect(() => {
    if (!isOpen || !isAdmin) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isAdmin, onClose]);

  useEffect(() => {
    if (!isOpen || !isAdmin) return undefined;
    setLoadingData(true);
    setActionError(null);

    const unsubReviews = subscribeAllReviewsForAdmin(
      (items) => {
        setReviews(items);
        setLoadingData(false);
      },
      () => {
        setActionError('Unable to load reviews. Please verify admin permissions.');
        setLoadingData(false);
      }
    );

    const unsubProjects = subscribeVerifiedProjectsForAdmin(
      (items) => {
        setProjects(items);
      },
      () => {
        setActionError('Unable to load verified projects.');
      }
    );

    return () => {
      unsubReviews();
      unsubProjects();
    };
  }, [isOpen, isAdmin]);

  const counts = useMemo(() => {
    return {
      all: reviews.length,
      pending: reviews.filter((r) => r.status === 'pending').length,
      approved: reviews.filter((r) => r.status === 'approved').length,
      rejected: reviews.filter((r) => r.status === 'rejected').length,
    };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'all') return reviews;
    return reviews.filter((r) => r.status === reviewFilter);
  }, [reviews, reviewFilter]);

  if (!isOpen || !isAdmin) return null;

  const handleModerate = async (reviewId: string, nextStatus: ReviewStatus) => {
    setBusyId(reviewId);
    setActionError(null);
    setActionSuccess(null);
    try {
      await moderateReviewStatus(reviewId, nextStatus);
      setActionSuccess(`Review ${reviewId} marked as ${nextStatus}.`);
    } catch {
      setActionError('Failed to update review status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    setBusyId(reviewId);
    setActionError(null);
    setActionSuccess(null);
    try {
      await deleteReviewAndOptionallyUnlock(reviewId, unlockOnDelete);
      setConfirmDeleteId(null);
      setUnlockOnDelete(false);
      setActionSuccess(
        unlockOnDelete
          ? `Review ${reviewId} deleted and project unlocked for a fresh submission.`
          : `Review ${reviewId} deleted.`
      );
    } catch {
      setActionError('Failed to delete review.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setActionError(null);
    setActionSuccess(null);

    const cleanId = sanitizeProjectId(projectId);
    const validation = validateVerifiedProjectInput({
      projectId: cleanId,
      customerName,
      customerEmail,
      businessName,
      packageName,
      deliveryMode,
    });

    if (Object.keys(validation).length > 0) {
      setProjectErrors(validation);
      return;
    }

    setProjectErrors({});
    setCreatingProject(true);
    try {
      await createVerifiedProjectRecord({
        projectId: cleanId,
        customerName,
        customerEmail,
        businessName,
        packageName,
        deliveryMode,
      });
      setProjectId('');
      setCustomerName('');
      setCustomerEmail('');
      setBusinessName('');
      setPackageName('Signature');
      setDeliveryMode('normal');
      setActionSuccess(
        `Verified project ${cleanId} registered. That customer can now submit 1 review.`
      );
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Unable to register verified project.'
      );
    } finally {
      setCreatingProject(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setBusyId(id);
    setActionError(null);
    setActionSuccess(null);
    try {
      await deleteVerifiedProjectRecord(id);
      setConfirmDeleteId(null);
      setActionSuccess(`Verified project ${id} removed.`);
    } catch {
      setActionError('Failed to remove verified project.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#18141C]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-[#211D25] text-[#F6F2F3] border border-[#3A3242] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#3A3242] flex items-center justify-between gap-4 shrink-0 bg-[#18141C]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#927E91]/20 border border-[#927E91]/40 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-[#C8B9C7]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8B9C7]">
                {AGENCY_NAME} · Protected Panel
              </p>
              <h2
                id="admin-dashboard-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#F6F2F3] truncate"
              >
                Admin Dashboard
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin dashboard"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#CBC2CB] hover:text-[#F6F2F3] hover:bg-[#2B2531] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-4 border-b border-[#3A3242] flex flex-wrap items-center gap-2 shrink-0 bg-[#211D25]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('reviews');
              setConfirmDeleteId(null);
            }}
            className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 transition-colors cursor-pointer ${
              activeTab === 'reviews'
                ? 'text-[#F6F2F3] border-[#927E91] bg-[#2B2531]'
                : 'text-[#CBC2CB] border-transparent hover:text-[#F6F2F3]'
            }`}
          >
            Reviews ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('projects');
              setConfirmDeleteId(null);
            }}
            className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 transition-colors cursor-pointer ${
              activeTab === 'projects'
                ? 'text-[#F6F2F3] border-[#927E91] bg-[#2B2531]'
                : 'text-[#CBC2CB] border-transparent hover:text-[#F6F2F3]'
            }`}
          >
            Verified Projects ({projects.length})
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {actionError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#2B2531] border border-[#927E91] text-xs sm:text-sm text-[#F6F2F3]"
            >
              {actionError}
            </div>
          )}

          {actionSuccess && (
            <div
              role="status"
              className="p-3.5 rounded-lg bg-[#927E91]/20 border border-[#927E91] text-xs sm:text-sm text-[#F6F2F3]"
            >
              {actionSuccess}
            </div>
          )}

          {activeTab === 'reviews' ? (
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { key: 'pending', label: `Pending (${counts.pending})` },
                    { key: 'approved', label: `Approved (${counts.approved})` },
                    { key: 'rejected', label: `Rejected (${counts.rejected})` },
                    { key: 'all', label: `All (${counts.all})` },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setReviewFilter(pill.key)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                      reviewFilter === pill.key
                        ? 'bg-[#927E91] text-[#F6F2F3] border-[#927E91]'
                        : 'bg-[#2B2531] text-[#CBC2CB] border-[#3A3242] hover:border-[#927E91]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {loadingData ? (
                <div className="py-12 text-center text-sm text-[#CBC2CB]">
                  Loading reviews...
                </div>
              ) : filteredReviews.length === 0 ? (
                <div className="rounded-xl bg-[#2B2531] border border-[#3A3242] p-10 text-center text-sm text-[#CBC2CB]">
                  No {reviewFilter === 'all' ? '' : `${reviewFilter} `}reviews yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReviews.map((review) => {
                    const isBusy = busyId === review.reviewId;
                    const confirmingDelete = confirmDeleteId === review.reviewId;

                    return (
                      <article
                        key={review.reviewId}
                        className="rounded-xl bg-[#F6F2F3] text-[#211D25] border border-[#DDD5DC] p-5 sm:p-6 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-base font-bold text-[#211D25]">
                                {review.customerName}
                              </span>
                              {review.businessName && (
                                <span className="text-xs text-[#564D58]">
                                  · {review.businessName}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#564D58] tabular-nums">
                              Project: {review.projectId} · {review.packageName}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div
                              className="flex items-center gap-0.5"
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
                                />
                              ))}
                            </div>
                            <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] rounded bg-[#EDE6E9] text-[#211D25]">
                              {review.status}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-[#211D25] leading-relaxed">
                          &ldquo;{review.feedback}&rdquo;
                        </p>

                        <div className="pt-3 border-t border-[#DDD5DC] flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {review.status !== 'approved' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleModerate(review.reviewId, 'approved')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#927E91] hover:bg-[#7E6B7D] text-[#F6F2F3] disabled:opacity-60 transition-colors cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Approve</span>
                              </button>
                            )}
                            {review.status !== 'rejected' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleModerate(review.reviewId, 'rejected')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#211D25] hover:bg-[#3A3242] text-[#F6F2F3] disabled:opacity-60 transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Reject</span>
                              </button>
                            )}
                          </div>

                          {confirmingDelete ? (
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                              <label className="inline-flex items-center gap-1.5 text-[#564D58] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={unlockOnDelete}
                                  onChange={(e) => setUnlockOnDelete(e.target.checked)}
                                  className="accent-[#927E91]"
                                />
                                <span>Allow resubmit</span>
                              </label>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDeleteReview(review.reviewId)}
                                className="px-3 py-1.5 font-semibold rounded bg-[#211D25] text-[#F6F2F3] cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmDeleteId(null);
                                  setUnlockOnDelete(false);
                                }}
                                className="px-2.5 py-1.5 font-medium text-[#564D58] hover:text-[#211D25] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setConfirmDeleteId(review.reviewId);
                                setUnlockOnDelete(false);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#DDD5DC] text-[#564D58] hover:text-[#211D25] hover:border-[#927E91] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Register Real Completed Project */}
              <form
                onSubmit={handleCreateProject}
                noValidate
                className="rounded-xl bg-[#F6F2F3] text-[#211D25] border border-[#DDD5DC] p-5 sm:p-6 space-y-4"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#211D25]">
                    Verify a Completed Customer Project
                  </h3>
                  <p className="mt-1 text-xs text-[#564D58]">
                    Only customers registered here can submit one review using their
                    matching verified Google email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="vp-id"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Project ID
                    </label>
                    <input
                      id="vp-id"
                      type="text"
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                      placeholder="e.g. KLV-2026-001"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    />
                    {projectErrors.projectId && (
                      <p className="mt-1 text-xs text-[#7E6B7D]">
                        {projectErrors.projectId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vp-name"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Customer Name
                    </label>
                    <input
                      id="vp-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    />
                    {projectErrors.customerName && (
                      <p className="mt-1 text-xs text-[#7E6B7D]">
                        {projectErrors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vp-email"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Customer Google Email
                    </label>
                    <input
                      id="vp-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="client@gmail.com"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    />
                    {projectErrors.customerEmail && (
                      <p className="mt-1 text-xs text-[#7E6B7D]">
                        {projectErrors.customerEmail}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vp-business"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Business Name (Optional)
                    </label>
                    <input
                      id="vp-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Brand name"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="vp-pack"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Package
                    </label>
                    <select
                      id="vp-pack"
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value as PackageName)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    >
                      <option value="Essential">Essential — ₹3,000</option>
                      <option value="Signature">Signature — ₹5,000</option>
                      <option value="Bespoke Custom">Bespoke Custom — ₹10,000</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="vp-delivery"
                      className="block text-xs font-semibold text-[#211D25] mb-1"
                    >
                      Delivery Mode
                    </label>
                    <select
                      id="vp-delivery"
                      value={deliveryMode}
                      onChange={(e) => setDeliveryMode(e.target.value as DeliveryMode)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DDD5DC] bg-[#FBF9FA] text-[#211D25] focus:outline-none focus:border-[#927E91]"
                    >
                      <option value="normal">Normal Delivery (3 Days)</option>
                      <option value="urgent">Urgent Delivery (Priority)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creatingProject}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#927E91] hover:bg-[#7E6B7D] text-[#F6F2F3] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{creatingProject ? 'Registering...' : 'Register Verified Project'}</span>
                </button>
              </form>

              {/* Verified Projects List */}
              {projects.length === 0 ? (
                <div className="rounded-xl bg-[#2B2531] border border-[#3A3242] p-8 text-center text-sm text-[#CBC2CB]">
                  No verified projects registered yet. Add your first completed client
                  project above.
                </div>
              ) : (
                <div className="space-y-3">
                  {projects.map((project) => {
                    const isBusy = busyId === project.projectId;
                    const confirming = confirmDeleteId === `proj-${project.projectId}`;
                    return (
                      <div
                        key={project.projectId}
                        className="rounded-xl bg-[#2B2531] border border-[#3A3242] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-bold text-[#F6F2F3]">
                              {project.projectId}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-[#211D25] text-[#C8B9C7]">
                              {project.packageName} ·{' '}
                              {project.deliveryMode === 'urgent' ? 'Urgent' : 'Normal'}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded bg-[#927E91]/25 text-[#F6F2F3] font-semibold">
                              {project.reviewSubmitted ? 'Review Submitted' : 'Awaiting Review'}
                            </span>
                          </div>
                          <p className="text-xs text-[#CBC2CB] truncate">
                            {project.customerName}
                            {project.businessName ? ` (${project.businessName})` : ''} ·{' '}
                            {project.customerEmail}
                          </p>
                        </div>

                        {confirming ? (
                          <div className="flex items-center gap-2 text-xs shrink-0">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeleteProject(project.projectId)}
                              className="px-3 py-1.5 font-semibold rounded bg-[#927E91] text-[#F6F2F3] cursor-pointer"
                            >
                              Remove
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1.5 text-[#CBC2CB] hover:text-[#F6F2F3] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(`proj-${project.projectId}`)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#3A3242] text-[#CBC2CB] hover:text-[#F6F2F3] hover:border-[#927E91] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
