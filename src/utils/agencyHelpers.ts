import { AGENCY_NAME, WHATSAPP_BASE_URL } from '../data/agencyData';

export interface AuthFormInput {
  fullName?: string;
  email: string;
  password: string;
}

export interface AuthFormErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

export interface AgencyUser {
  name: string;
  email: string;
  provider: 'email' | 'google';
  selectedPack?: string;
  deliveryStatus?: string;
  revisionNotes?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  if (!trimmed) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(trimmed)}`;
}

export function buildWhatsAppPlanUrl(packageName: string, priceLabel: string): string {
  return buildWhatsAppUrl(
    `Hi ${AGENCY_NAME}! I'm interested in the ${packageName} package (${priceLabel} — Pay After Delivery). Please share next steps for the 3-day build.`
  );
}

export function buildWhatsAppCustomBriefUrl(
  selectedFeatures: string[],
  notes: string
): string {
  const featureText =
    selectedFeatures.length > 0
      ? selectedFeatures.join(', ')
      : 'Custom requirements to be discussed';
  const notesText = notes.trim() ? notes.trim() : 'Will share full details on chat.';

  return buildWhatsAppUrl(
    `Hi ${AGENCY_NAME}! I'd like the Bespoke Custom Pack (₹10,000 — Pay After Delivery, 3-Day Delivery).\nSelected Features: ${featureText}\nProject Notes: ${notesText}`
  );
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function validateAuthForm(
  mode: 'signin' | 'signup',
  input: AuthFormInput
): AuthFormErrors {
  const errors: AuthFormErrors = {};

  if (mode === 'signup') {
    const name = (input.fullName ?? '').trim();
    if (name.length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.password) {
    errors.password = 'Please enter your password.';
  } else if (input.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function deriveDisplayNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'Client';
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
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
