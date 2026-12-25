import {
  AGENCY_NAME,
  URGENT_DELIVERY_BASE_LABEL,
  WHATSAPP_BASE_URL,
  type DeliveryMode,
  type PackageName,
} from '../data/agencyData';

export const PROJECT_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_LIMITS = {
  projectIdMin: 2,
  projectIdMax: 80,
  customerNameMin: 2,
  customerNameMax: 80,
  projectCustomerNameMax: 100,
  businessNameMax: 80,
  projectBusinessNameMax: 100,
  emailMin: 3,
  emailMax: 200,
  feedbackMin: 10,
  feedbackMax: 1200,
} as const;

export interface AgencyUser {
  uid: string;
  name: string;
  email: string;
  emailVerified: boolean;
  provider: 'google';
  selectedPack: string;
  deliveryMode: DeliveryMode;
}

export interface ReviewSubmissionInput {
  projectId: string;
  customerName: string;
  businessName: string;
  rating: number;
  feedback: string;
}

export interface ReviewFormErrors {
  projectId?: string;
  customerName?: string;
  businessName?: string;
  rating?: string;
  feedback?: string;
}

export interface VerifiedProjectInput {
  projectId: string;
  customerName: string;
  customerEmail: string;
  businessName: string;
  packageName: PackageName;
  deliveryMode: DeliveryMode;
}

export interface VerifiedProjectErrors {
  projectId?: string;
  customerName?: string;
  customerEmail?: string;
  businessName?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  if (!trimmed) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(trimmed)}`;
}

export function formatDeliverySummary(deliveryMode: DeliveryMode): string {
  if (deliveryMode === 'urgent') {
    return `Urgent Delivery (Priority Service — extra charge starts at ${URGENT_DELIVERY_BASE_LABEL}; final charge & delivery time to be confirmed based on requirements)`;
  }
  return 'Normal Delivery (3 Days)';
}

export function buildWhatsAppPlanUrl(
  packageName: string,
  priceLabel: string,
  deliveryMode: DeliveryMode = 'normal'
): string {
  const deliveryLine = formatDeliverySummary(deliveryMode);
  return buildWhatsAppUrl(
    `Hi ${AGENCY_NAME}! I'm interested in the ${packageName} package (${priceLabel} — Pay After Delivery, no advance payment).\nDelivery Option: ${deliveryLine}\nPlease share next steps.`
  );
}

export function buildWhatsAppCustomBriefUrl(
  selectedFeatures: string[],
  notes: string,
  deliveryMode: DeliveryMode = 'normal'
): string {
  const featureText =
    selectedFeatures.length > 0
      ? selectedFeatures.join(', ')
      : 'Custom requirements to be discussed';
  const notesText = notes.trim() ? notes.trim() : 'Will share full details on chat.';
  const deliveryLine = formatDeliverySummary(deliveryMode);

  return buildWhatsAppUrl(
    `Hi ${AGENCY_NAME}! I'd like the Bespoke Custom Pack (₹10,000 — Pay After Delivery, no advance payment).\nDelivery Option: ${deliveryLine}\nSelected Features: ${featureText}\nProject Notes: ${notesText}`
  );
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length >= FIELD_LIMITS.emailMin &&
    trimmed.length <= FIELD_LIMITS.emailMax &&
    EMAIL_PATTERN.test(trimmed)
  );
}

export function isValidProjectId(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length >= FIELD_LIMITS.projectIdMin &&
    trimmed.length <= FIELD_LIMITS.projectIdMax &&
    PROJECT_ID_PATTERN.test(trimmed)
  );
}

export function sanitizeProjectId(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '');
}

export function validateReviewSubmission(input: ReviewSubmissionInput): ReviewFormErrors {
  const errors: ReviewFormErrors = {};

  if (!isValidProjectId(input.projectId)) {
    errors.projectId = 'Select a valid verified project.';
  }

  const name = input.customerName.trim();
  if (name.length < FIELD_LIMITS.customerNameMin) {
    errors.customerName = 'Please enter your name (at least 2 characters).';
  } else if (name.length > FIELD_LIMITS.customerNameMax) {
    errors.customerName = `Name must be ${FIELD_LIMITS.customerNameMax} characters or fewer.`;
  }

  const business = input.businessName.trim();
  if (business.length > FIELD_LIMITS.businessNameMax) {
    errors.businessName = `Business name must be ${FIELD_LIMITS.businessNameMax} characters or fewer.`;
  }

  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    errors.rating = 'Please select a star rating from 1 to 5.';
  }

  const feedback = input.feedback.trim();
  if (feedback.length < FIELD_LIMITS.feedbackMin) {
    errors.feedback = `Please write at least ${FIELD_LIMITS.feedbackMin} characters of feedback.`;
  } else if (feedback.length > FIELD_LIMITS.feedbackMax) {
    errors.feedback = `Feedback must be ${FIELD_LIMITS.feedbackMax} characters or fewer.`;
  }

  return errors;
}

export function validateVerifiedProjectInput(
  input: VerifiedProjectInput
): VerifiedProjectErrors {
  const errors: VerifiedProjectErrors = {};

  if (!isValidProjectId(input.projectId)) {
    errors.projectId = 'Use 2–80 letters, numbers, hyphens, or underscores (no spaces).';
  }

  const name = input.customerName.trim();
  if (name.length < 2 || name.length > FIELD_LIMITS.projectCustomerNameMax) {
    errors.customerName = 'Enter customer name (2–100 characters).';
  }

  if (!isValidEmail(input.customerEmail)) {
    errors.customerEmail = 'Enter a valid customer email address.';
  }

  const business = input.businessName.trim();
  if (business.length > FIELD_LIMITS.projectBusinessNameMax) {
    errors.businessName = 'Business name must be 100 characters or fewer.';
  }

  return errors;
}

export function calculateAverageRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const total = ratings.reduce((sum, rating) => sum + rating, 0);
  return Math.round((total / ratings.length) * 10) / 10;
}

export function toggleFeatureSelection(
  current: string[],
  featureLabel: string
): string[] {
  if (current.includes(featureLabel)) {
    return current.filter((item) => item !== featureLabel);
  }
  return [...current, featureLabel];
}
