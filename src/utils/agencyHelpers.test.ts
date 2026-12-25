import test from 'node:test';
import assert from 'node:assert/strict';
import { PRICING_PACKAGES, WHATSAPP_BASE_URL } from '../data/agencyData';
import {
  buildWhatsAppCustomBriefUrl,
  buildWhatsAppPlanUrl,
  calculateAverageRating,
  isValidProjectId,
  sanitizeProjectId,
  toggleFeatureSelection,
  validateReviewSubmission,
  validateVerifiedProjectInput,
} from './agencyHelpers';

test('buildWhatsAppPlanUrl encodes package, price, Pay After Delivery, and Normal Delivery', () => {
  for (const plan of PRICING_PACKAGES) {
    const url = buildWhatsAppPlanUrl(plan.name, plan.priceLabel, 'normal');
    assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('Kolvex Studio'));
    assert.ok(decoded.includes(plan.name));
    assert.ok(decoded.includes(plan.priceLabel));
    assert.ok(decoded.includes('Pay After Delivery'));
    assert.ok(decoded.includes('Normal Delivery (3 Days)'));
  }
});

test('buildWhatsAppPlanUrl encodes Urgent Delivery priority charge starting at ₹250 without promising same-day/24h', () => {
  const url = buildWhatsAppPlanUrl('Signature', '₹5,000', 'urgent');
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Urgent Delivery'));
  assert.ok(decoded.includes('₹250'));
  assert.ok(decoded.includes('confirmed'));
  assert.equal(/same-day|24-hour/i.test(decoded), false);
});

test('buildWhatsAppCustomBriefUrl formats selected features, notes, and Urgent Delivery option', () => {
  const url = buildWhatsAppCustomBriefUrl(
    ['Booking Form', 'Price Calculator'],
    'Need a sleek plum booking flow.',
    'urgent'
  );
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Kolvex Studio'));
  assert.ok(decoded.includes('Bespoke Custom Pack'));
  assert.ok(decoded.includes('₹10,000'));
  assert.ok(decoded.includes('Urgent Delivery'));
  assert.ok(decoded.includes('₹250'));
  assert.ok(decoded.includes('Booking Form, Price Calculator'));
  assert.ok(decoded.includes('Need a sleek plum booking flow.'));
});

test('toggleFeatureSelection adds and removes features cleanly', () => {
  let list: string[] = [];
  list = toggleFeatureSelection(list, 'Booking Form');
  assert.deepEqual(list, ['Booking Form']);
  list = toggleFeatureSelection(list, 'Admin / Dashboard UI');
  assert.deepEqual(list, ['Booking Form', 'Admin / Dashboard UI']);
  list = toggleFeatureSelection(list, 'Booking Form');
  assert.deepEqual(list, ['Admin / Dashboard UI']);
});

test('validateReviewSubmission enforces blueprint limits and integer rating 1..5', () => {
  const invalid = validateReviewSubmission({
    projectId: 'bad id!',
    customerName: 'A',
    businessName: '',
    rating: 6,
    feedback: 'Too short',
  });
  assert.ok(invalid.projectId);
  assert.ok(invalid.customerName);
  assert.ok(invalid.rating);
  assert.ok(invalid.feedback);

  const valid = validateReviewSubmission({
    projectId: 'KLV-2026-001',
    customerName: 'Meera Patel',
    businessName: 'Patel Studio',
    rating: 5,
    feedback: 'Smooth delivery, clean layout, and pay after delivery was completely reassuring.',
  });
  assert.deepEqual(valid, {});
});

test('validateVerifiedProjectInput rejects invalid IDs and emails', () => {
  assert.equal(isValidProjectId('KLV-2026-01'), true);
  assert.equal(isValidProjectId('bad id with spaces'), false);
  assert.equal(sanitizeProjectId('KLV 2026!'), 'KLV-2026');

  const errors = validateVerifiedProjectInput({
    projectId: 'x',
    customerName: 'R',
    customerEmail: 'invalid-email',
    businessName: '',
    packageName: 'Signature',
    deliveryMode: 'normal',
  });
  assert.ok(errors.projectId);
  assert.ok(errors.customerName);
  assert.ok(errors.customerEmail);
});

test('calculateAverageRating handles empty and multiple ratings cleanly', () => {
  assert.equal(calculateAverageRating([]), 0);
  assert.equal(calculateAverageRating([5, 4, 5]), 4.7);
});
