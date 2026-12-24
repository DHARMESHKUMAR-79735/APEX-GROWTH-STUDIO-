import test from 'node:test';
import assert from 'node:assert/strict';
import { PRICING_PACKAGES, WHATSAPP_BASE_URL } from '../data/agencyData';
import {
  buildWhatsAppCustomBriefUrl,
  buildWhatsAppPlanUrl,
  deriveDisplayNameFromEmail,
  toggleFeatureSelection,
  validateAuthForm,
} from './agencyHelpers';

test('buildWhatsAppPlanUrl encodes package, price, and Pay After Delivery terms', () => {
  for (const plan of PRICING_PACKAGES) {
    const url = buildWhatsAppPlanUrl(plan.name, plan.priceLabel);
    assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('Kolvex Studio'));
    assert.ok(decoded.includes(plan.name));
    assert.ok(decoded.includes(plan.priceLabel));
    assert.ok(decoded.includes('Pay After Delivery'));
  }
});

test('buildWhatsAppCustomBriefUrl formats selected features, notes, and Pay After Delivery', () => {
  const url = buildWhatsAppCustomBriefUrl(
    ['Booking Form', 'Price Calculator'],
    'Need a sleek dark-slate booking flow.'
  );
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Kolvex Studio'));
  assert.ok(decoded.includes('Bespoke Custom Pack'));
  assert.ok(decoded.includes('₹10,000'));
  assert.ok(decoded.includes('Pay After Delivery'));
  assert.ok(decoded.includes('Booking Form, Price Calculator'));
  assert.ok(decoded.includes('Need a sleek dark-slate booking flow.'));
});

test('buildWhatsAppCustomBriefUrl provides graceful default when no checkboxes picked', () => {
  const url = buildWhatsAppCustomBriefUrl([], '');
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Custom requirements to be discussed'));
  assert.ok(decoded.includes('Pay After Delivery'));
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

test('validateAuthForm checks signup name, email format, and password length', () => {
  const invalid = validateAuthForm('signin', { email: 'bad', password: '123' });
  assert.ok(invalid.email);
  assert.ok(invalid.password);
  assert.equal(invalid.fullName, undefined);

  const valid = validateAuthForm('signup', {
    fullName: 'Riya Kapoor',
    email: 'riya@brand.in',
    password: 'password123',
  });
  assert.deepEqual(valid, {});
});

test('deriveDisplayNameFromEmail formats clean title-case name', () => {
  assert.equal(deriveDisplayNameFromEmail('rohan.verma@agency.in'), 'Rohan Verma');
});
