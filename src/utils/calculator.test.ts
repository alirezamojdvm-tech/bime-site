import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateThirdPartyEstimate,
  calculateBodyEstimate,
  calculateLifeEstimate,
  calculateHealthEstimate,
  calculateFireEstimate,
  calculateTravelEstimate,
  filterDirectoryEntries,
  validateConsultationForm,
  getThirdPartyDiscountRate,
  getBodyNoClaimDiscount,
} from './calculator';
import { DIRECTORY_ENTRIES } from '../data/insuranceData';

test('third-party discount caps at 70% after 14 years', () => {
  assert.equal(getThirdPartyDiscountRate(0), 0);
  assert.equal(getThirdPartyDiscountRate(4), 0.2);
  assert.equal(getThirdPartyDiscountRate(14), 0.7);
  assert.equal(getThirdPartyDiscountRate(20), 0.7);
});

test('third-party installment calculates prepayment and 5 monthly installments', () => {
  const cash = calculateThirdPartyEstimate({
    vehicleTier: 'economy',
    noClaimYears: 10,
    coverageLimitMillion: 160,
    paymentMode: 'cash',
  });
  const installment = calculateThirdPartyEstimate({
    vehicleTier: 'economy',
    noClaimYears: 10,
    coverageLimitMillion: 160,
    paymentMode: 'installment',
  });
  assert.ok(cash.totalToman > 0);
  assert.ok(installment.totalToman >= cash.totalToman);
  assert.equal(installment.installmentMonths, 5);
  assert.ok(installment.installmentPrepaymentToman && installment.installmentPrepaymentToman > 0);
  assert.ok(installment.installmentMonthlyToman && installment.installmentMonthlyToman > 0);
});

test('body insurance discount applies zero-km and no-claim discounts', () => {
  assert.equal(getBodyNoClaimDiscount(5), 0.7);
  const fullPrice = calculateBodyEstimate({
    vehicleValueMillion: 1000,
    isZeroKm: false,
    noClaimYears: 0,
    includeExtraCovers: false,
    paymentMode: 'cash',
  });
  const discounted = calculateBodyEstimate({
    vehicleValueMillion: 1000,
    isZeroKm: true,
    noClaimYears: 3,
    includeExtraCovers: false,
    paymentMode: 'cash',
  });
  assert.ok(discounted.totalToman < fullPrice.totalToman);
  assert.ok(discounted.discountSavedToman > 0);
});

test('life insurance builds growing projected fund above total paid', () => {
  const res = calculateLifeEstimate({
    monthlyDepositToman: 2_000_000,
    durationYears: 15,
    age: 32,
    annualGrowthPercent: 10,
  });
  assert.ok(res.totalToman > res.cashEquivalentToman);
  assert.ok(res.discountSavedToman > res.cashEquivalentToman);
});

test('health insurance applies group discount for corporate plans', () => {
  const single = calculateHealthEstimate({
    planType: 'individual',
    membersCount: 1,
    tier: 'silver',
    paymentMode: 'cash',
  });
  const corp = calculateHealthEstimate({
    planType: 'corporate',
    membersCount: 30,
    tier: 'silver',
    paymentMode: 'cash',
  });
  assert.ok(corp.discountSavedToman > 0);
  assert.ok(corp.totalToman < single.totalToman * 30);
});

test('fire and travel estimates produce valid positive totals and insurer quotes', () => {
  const fire = calculateFireEstimate({
    propertyType: 'shop',
    areaSqm: 60,
    contentsValueMillion: 1500,
    includeEarthquake: true,
  });
  assert.ok(fire.totalToman >= 450_000);
  assert.equal(fire.insurerQuotes.length, 4);

  const travel = calculateTravelEstimate({
    destination: 'schengen',
    days: 14,
    travelers: 4,
    ageGroup: 'under65',
  });
  assert.ok(travel.totalToman > 0);
  assert.ok(travel.discountSavedToman > 0);
});

test('directory search filters accurately by Persian keywords, category, and intent', () => {
  const passargad = filterDirectoryEntries(DIRECTORY_ENTRIES, 'پاسارگاد', 'all', 'all');
  assert.ok(passargad.length >= 3);

  const travelOnly = filterDirectoryEntries(DIRECTORY_ENTRIES, 'شینگن', 'travel', 'صدور آنی');
  assert.equal(travelOnly.length, 1);
  assert.equal(travelOnly[0].category, 'travel');

  const empty = filterDirectoryEntries(DIRECTORY_ENTRIES, 'عبارت ناموجود تست', 'all', 'all');
  assert.equal(empty.length, 0);
});

test('consultation form validates required name, Persian/Latin phone or email, and message', () => {
  const invalid = validateConsultationForm({
    name: '',
    contact: '123',
    category: 'بیمه شخص ثالث',
    message: 'کوتاه',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.message);

  const validPhone = validateConsultationForm({
    name: 'علی رضایی',
    contact: '۰۹۱۲۴۹۱۷۸۲۲',
    category: 'بیمه بدنه',
    message: 'لطفاً نرخ اقساطی بیمه بدنه را ارسال کنید.',
  });
  assert.equal(validPhone.valid, true);

  const validEmail = validateConsultationForm({
    name: 'سارا محمدی',
    contact: 'sara@example.com',
    category: 'بیمه عمر',
    message: 'درخواست جدول بیمه عمر سامان برای ده سال.',
  });
  assert.equal(validEmail.valid, true);
});
