import type { DirectoryEntry, InsuranceCategoryId, ServiceIntent } from '../data/insuranceData';

export interface ThirdPartyParams {
  vehicleTier: 'economy' | 'sedan' | 'suv' | 'motorcycle' | 'commercial';
  noClaimYears: number; // 0..14 (5% per year up to 70%)
  coverageLimitMillion: 40 | 80 | 160 | 320 | 500;
  paymentMode: 'cash' | 'installment';
}

export interface BodyParams {
  vehicleValueMillion: number; // e.g., 400 to 10000
  isZeroKm: boolean;
  noClaimYears: number; // 0..5 -> 0%, 25%, 35%, 45%, 60%, 70%
  includeExtraCovers: boolean; // glass, natural disaster, price fluctuation
  paymentMode: 'cash' | 'installment';
}

export interface LifeParams {
  monthlyDepositToman: number; // 500_000 to 15_000_000
  durationYears: number; // 5 to 30
  age: number; // 18 to 65
  annualGrowthPercent: 0 | 10 | 15 | 20;
}

export interface HealthParams {
  planType: 'individual' | 'family' | 'corporate';
  membersCount: number; // 1 to 100
  tier: 'base' | 'silver' | 'gold';
  paymentMode: 'cash' | 'installment';
}

export interface FireParams {
  propertyType: 'apartment' | 'shop' | 'building' | 'factory';
  areaSqm: number; // 30 to 5000
  contentsValueMillion: number; // 100 to 50000
  includeEarthquake: boolean;
}

export interface TravelParams {
  destination: 'turkey' | 'schengen' | 'canada' | 'georgia' | 'domestic';
  days: number; // 1 to 92
  travelers: number; // 1 to 20
  ageGroup: 'under65' | '65to75';
}

export interface CalculationResult {
  totalToman: number;
  cashEquivalentToman: number;
  discountSavedToman: number;
  installmentPrepaymentToman?: number;
  installmentMonthlyToman?: number;
  installmentMonths?: number;
  notes: string[];
  insurerQuotes: {
    insurer: string;
    estimatedToman: number;
    advantage: string;
  }[];
}

export function formatToman(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return `${new Intl.NumberFormat('fa-IR').format(rounded)} تومان`;
}

export function formatNumberFa(num: number): string {
  return new Intl.NumberFormat('fa-IR').format(Math.round(num));
}

export function getThirdPartyDiscountRate(years: number): number {
  const clamped = Math.max(0, Math.min(14, Math.floor(years)));
  return Math.min(0.7, clamped * 0.05);
}

export function calculateThirdPartyEstimate(params: ThirdPartyParams): CalculationResult {
  const baseMap: Record<ThirdPartyParams['vehicleTier'], number> = {
    motorcycle: 2_350_000,
    economy: 7_450_000,
    sedan: 9_150_000,
    suv: 11_400_000,
    commercial: 13_800_000,
  };

  const extraCoverMap: Record<ThirdPartyParams['coverageLimitMillion'], number> = {
    40: 0,
    80: 950_000,
    160: 2_100_000,
    320: 3_900_000,
    500: 5_600_000,
  };

  const base = baseMap[params.vehicleTier];
  const discountRate = getThirdPartyDiscountRate(params.noClaimYears);
  const discountedBase = base * (1 - discountRate);
  const extraCover =
    params.vehicleTier === 'motorcycle'
      ? extraCoverMap[params.coverageLimitMillion] * 0.45
      : extraCoverMap[params.coverageLimitMillion];

  const cashTotal = Math.round((discountedBase + extraCover) / 10_000) * 10_000;
  const fullUndiscounted = Math.round((base + extraCover) / 10_000) * 10_000;
  const saved = Math.max(0, fullUndiscounted - cashTotal);

  const isInstallment = params.paymentMode === 'installment';
  const totalToman = isInstallment ? Math.round(cashTotal * 1.03) : cashTotal;
  const prepayment = isInstallment ? Math.round(totalToman * 0.35) : undefined;
  const months = isInstallment ? 5 : undefined;
  const monthly =
    isInstallment && prepayment !== undefined && months
      ? Math.round((totalToman - prepayment) / months)
      : undefined;

  return {
    totalToman,
    cashEquivalentToman: cashTotal,
    discountSavedToman: saved,
    installmentPrepaymentToman: prepayment,
    installmentMonthlyToman: monthly,
    installmentMonths: months,
    notes: [
      `تخفیف عدم خسارت اعمال‌شده: ${formatNumberFa(Math.round(discountRate * 100))} درصد`,
      `سقف تعهد مالی انتخابی: ${formatNumberFa(params.coverageLimitMillion)} میلیون تومان`,
      isInstallment ? 'شرایط اقساطی ۵ ماهه با پیش‌پرداخت ۳۵٪' : 'پرداخت نقدی با صدور آنی بیمه‌نامه',
    ],
    insurerQuotes: [
      { insurer: 'بیمه ایران', estimatedToman: totalToman, advantage: 'گسترده‌ترین شبکه پرداخت خسارت' },
      { insurer: 'بیمه سامان', estimatedToman: Math.round(totalToman * 0.985), advantage: 'صدور سریع و اقساط بدون کارمزد' },
      { insurer: 'بیمه آسیا', estimatedToman: Math.round(totalToman * 0.99), advantage: 'مراکز کارشناسی متعدد در سراسر کشور' },
      { insurer: 'بیمه پاسارگاد', estimatedToman: Math.round(totalToman * 0.98), advantage: 'پرداخت خسارت سیار و اقساطی' },
    ],
  };
}

export function getBodyNoClaimDiscount(years: number): number {
  const table = [0, 0.25, 0.35, 0.45, 0.6, 0.7];
  const idx = Math.max(0, Math.min(5, Math.floor(years)));
  return table[idx];
}

export function calculateBodyEstimate(params: BodyParams): CalculationResult {
  const valueToman = Math.max(100, params.vehicleValueMillion) * 1_000_000;
  // Progressive rate: ~1.45% base for mid-tier value
  const baseRate = params.vehicleValueMillion > 2500 ? 0.0165 : 0.0145;
  const rawPremium = valueToman * baseRate;

  const noClaimDiscount = getBodyNoClaimDiscount(params.noClaimYears);
  const zeroKmDiscount = params.isZeroKm ? 0.2 : 0;
  const combinedMultiplier = Math.max(0.25, (1 - noClaimDiscount) * (1 - zeroKmDiscount));

  const extraFactor = params.includeExtraCovers ? 1.24 : 1;
  const cashTotal = Math.round((rawPremium * combinedMultiplier * extraFactor) / 10_000) * 10_000;
  const saved = Math.max(0, Math.round(rawPremium * extraFactor - cashTotal));

  const isInstallment = params.paymentMode === 'installment';
  const totalToman = isInstallment ? Math.round(cashTotal * 1.02) : cashTotal;
  const prepayment = isInstallment ? Math.round(totalToman * 0.3) : undefined;
  const months = isInstallment ? 6 : undefined;
  const monthly =
    isInstallment && prepayment !== undefined && months
      ? Math.round((totalToman - prepayment) / months)
      : undefined;

  return {
    totalToman,
    cashEquivalentToman: cashTotal,
    discountSavedToman: saved,
    installmentPrepaymentToman: prepayment,
    installmentMonthlyToman: monthly,
    installmentMonths: months,
    notes: [
      `ارزش خودرو مبنای محاسبه: ${formatNumberFa(params.vehicleValueMillion)} میلیون تومان`,
      params.isZeroKm ? 'اعمال ۲۰٪ تخفیف خودرو صفر کیلومتر' : 'امکان تمدید بدون بازدید برای بیمه‌نامه‌های پیوسته',
      params.includeExtraCovers
        ? 'شامل پوشش نوسان قیمت، سرقت درجا، شکست شیشه و بلایای طبیعی'
        : 'پوشش پایه (تصادف، واژگونی، حریق و سرقت کلی)',
    ],
    insurerQuotes: [
      { insurer: 'بیمه سامان', estimatedToman: Math.round(totalToman * 0.96), advantage: 'تخفیف نقدی و پوشش نوسان قیمت ۵۰٪' },
      { insurer: 'بیمه ایران', estimatedToman: totalToman, advantage: 'معتبرترین شبکه ارزیابی خسارت کشور' },
      { insurer: 'بیمه البرز', estimatedToman: Math.round(totalToman * 0.97), advantage: 'شرایط اقساطی منعطف و بدون ضامن' },
      { insurer: 'بیمه پارسیان', estimatedToman: Math.round(totalToman * 0.98), advantage: 'تخفیف‌های گروهی و تمدید آنلاین' },
    ],
  };
}

export function calculateLifeEstimate(params: LifeParams): CalculationResult {
  const monthly = Math.max(300_000, params.monthlyDepositToman);
  const years = Math.max(5, Math.min(30, params.durationYears));
  const growth = params.annualGrowthPercent / 100;
  const guaranteedRate = 0.16; // blended guaranteed + expected participation ~ 22% conservative illustration
  const projectedYieldRate = 0.22;

  let totalPaid = 0;
  let guaranteedFund = 0;
  let projectedFund = 0;

  for (let y = 0; y < years; y++) {
    const annualContribution = monthly * 12 * Math.pow(1 + growth, y);
    totalPaid += annualContribution;
    guaranteedFund = (guaranteedFund + annualContribution * 0.88) * (1 + guaranteedRate);
    projectedFund = (projectedFund + annualContribution * 0.9) * (1 + projectedYieldRate);
  }

  const annualPremium = monthly * 12;
  const deathBenefit = Math.min(2_000_000_000, annualPremium * 25);

  return {
    totalToman: Math.round(projectedFund / 100_000) * 100_000,
    cashEquivalentToman: Math.round(totalPaid / 100_000) * 100_000,
    discountSavedToman: Math.round(guaranteedFund / 100_000) * 100_000,
    installmentPrepaymentToman: monthly,
    installmentMonthlyToman: monthly,
    installmentMonths: 12,
    notes: [
      `جمع واریزی شما در ${formatNumberFa(years)} سال: ${formatToman(totalPaid)}`,
      `اندوخته قطعی با سود تضمینی: ${formatToman(guaranteedFund)}`,
      `پوشش سرمایه فوت عادی و حادثه: تا ${formatToman(deathBenefit)} (سن ${formatNumberFa(params.age)} سال)`,
    ],
    insurerQuotes: [
      { insurer: 'بیمه عمر سامان', estimatedToman: Math.round(projectedFund), advantage: 'تنوع صندوق‌های سرمایه‌گذاری و سود مشارکت بالا' },
      { insurer: 'بیمه عمر پاسارگاد', estimatedToman: Math.round(projectedFund * 0.99), advantage: 'پوشش تکمیلی SOS و خدمات پزشکی رایگان' },
      { insurer: 'بیمه عمر ایران', estimatedToman: Math.round(projectedFund * 0.97), advantage: 'پشتوانه دولتی و شبکه سراسری صدور دفترچه' },
      { insurer: 'بیمه عمر کارآفرین', estimatedToman: Math.round(projectedFund * 0.985), advantage: 'پوشش بیماری‌های خاص و وام سریع' },
    ],
  };
}

export function calculateHealthEstimate(params: HealthParams): CalculationResult {
  const perPersonAnnual: Record<HealthParams['tier'], number> = {
    base: 6_800_000,
    silver: 11_400_000,
    gold: 17_900_000,
  };

  const count = Math.max(1, params.membersCount);
  const groupDiscount =
    params.planType === 'corporate' ? (count >= 25 ? 0.22 : 0.14) : params.planType === 'family' && count >= 3 ? 0.08 : 0;

  const rawTotal = perPersonAnnual[params.tier] * count;
  const cashTotal = Math.round((rawTotal * (1 - groupDiscount)) / 10_000) * 10_000;
  const saved = Math.max(0, rawTotal - cashTotal);

  const isInstallment = params.paymentMode === 'installment';
  const totalToman = cashTotal;
  const prepayment = isInstallment ? Math.round(totalToman * 0.35) : undefined;
  const months = isInstallment ? 4 : undefined;
  const monthly =
    isInstallment && prepayment !== undefined && months
      ? Math.round((totalToman - prepayment) / months)
      : undefined;

  return {
    totalToman,
    cashEquivalentToman: cashTotal,
    discountSavedToman: saved,
    installmentPrepaymentToman: prepayment,
    installmentMonthlyToman: monthly,
    installmentMonths: months,
    notes: [
      `تعداد بیمه‌شدگان: ${formatNumberFa(count)} نفر (${params.planType === 'corporate' ? 'گروهی شرکتی' : params.planType === 'family' ? 'خانوادگی' : 'انفرادی'})`,
      groupDiscount > 0 ? `تخفیف گروهی/خانوادگی اعمال‌شده: ${formatNumberFa(groupDiscount * 100)}٪` : 'امکان صدور انفرادی بدون نیاز به لیست گروهی',
      'شامل بستری، اعمال جراحی، پاراکلینیکی و صدور معرفی‌نامه آنلاین',
    ],
    insurerQuotes: [
      { insurer: 'بیمه سامان (انفرادی و گروهی)', estimatedToman: totalToman, advantage: 'بهترین طرح درمان تکمیلی انفرادی کشور' },
      { insurer: 'بیمه دی', estimatedToman: Math.round(totalToman * 1.02), advantage: 'پوشش بالا در مراکز طرف قرارداد تهران و کرج' },
      { insurer: 'بیمه پاسارگاد (گروهی)', estimatedToman: Math.round(totalToman * 0.96), advantage: 'مناسب سازمان‌ها و شرکت‌های بالای ۱۰ نفر' },
      { insurer: 'بیمه البرز و دانا', estimatedToman: Math.round(totalToman * 0.98), advantage: 'پرداخت سریع هزینه‌های بیمارستانی و دارویی' },
    ],
  };
}

export function calculateFireEstimate(params: FireParams): CalculationResult {
  const ratePerMillion: Record<FireParams['propertyType'], number> = {
    apartment: 1_200,
    building: 1_350,
    shop: 2_400,
    factory: 3_600,
  };

  const constructionValueMillion = params.areaSqm * (params.propertyType === 'factory' ? 18 : 22);
  const totalInsuredMillion = constructionValueMillion + Math.max(0, params.contentsValueMillion);
  const baseAnnual = totalInsuredMillion * ratePerMillion[params.propertyType];
  const eqFactor = params.includeEarthquake ? 1.45 : 1;

  const totalToman = Math.max(450_000, Math.round((baseAnnual * eqFactor) / 10_000) * 10_000);
  const saved = Math.round(totalToman * 0.15);

  return {
    totalToman,
    cashEquivalentToman: totalToman,
    discountSavedToman: saved,
    notes: [
      `سرمایه کل تحت پوشش (بنا + اثاثیه/کالا): ${formatNumberFa(totalInsuredMillion)} میلیون تومان`,
      params.includeEarthquake
        ? 'شامل پوشش حریق، انفجار، صاعقه، زلزله، سیل و طوفان'
        : 'پوشش پایه حریق، صاعقه و انفجار',
      'امکان اعمال تخفیف عدم خسارت بیمه آتش‌سوزی در سال‌های متوالی',
    ],
    insurerQuotes: [
      { insurer: 'بیمه سامان', estimatedToman: Math.round(totalToman * 0.95), advantage: 'صدور آنلاین آنی برای آپارتمان و مغازه' },
      { insurer: 'بیمه ایران', estimatedToman: totalToman, advantage: 'پوشش کامل ریسک‌های صنعتی و کارخانه‌ها' },
      { insurer: 'بیمه آسیا', estimatedToman: Math.round(totalToman * 0.97), advantage: 'استعلام سریع و تخفیف عدم خسارت' },
      { insurer: 'بیمه البرز و پاسارگاد', estimatedToman: Math.round(totalToman * 0.96), advantage: 'فرمول شفاف و پوشش سرقت و ترکیدگی لوله' },
    ],
  };
}

export function calculateTravelEstimate(params: TravelParams): CalculationResult {
  const basePerDay: Record<TravelParams['destination'], number> = {
    domestic: 22_000,
    turkey: 48_000,
    georgia: 45_000,
    schengen: 88_000,
    canada: 115_000,
  };

  const ageMultiplier = params.ageGroup === '65to75' ? 1.75 : 1;
  const days = Math.max(1, Math.min(92, params.days));
  const travelers = Math.max(1, Math.min(50, params.travelers));
  const durationFactor = days > 15 ? 0.82 : 1;
  const groupDiscount = travelers >= 4 ? 0.12 : 0;

  const rawTotal = basePerDay[params.destination] * days * travelers * ageMultiplier * durationFactor;
  const totalToman = Math.max(250_000, Math.round((rawTotal * (1 - groupDiscount)) / 10_000) * 10_000);
  const saved = Math.max(0, Math.round(rawTotal - totalToman));

  return {
    totalToman,
    cashEquivalentToman: totalToman,
    discountSavedToman: saved,
    notes: [
      `مدت سفر: ${formatNumberFa(days)} روز برای ${formatNumberFa(travelers)} مسافر`,
      params.destination === 'schengen' || params.destination === 'canada'
        ? 'دارای تاییدیه سفارت (سقف پوشش ۳۰,۰۰۰ تا ۵۰,۰۰۰ یورو/دلار)'
        : 'پوشش هزینه‌های درمانی، اورژانس، کرونا و مفقودی بار',
      groupDiscount > 0 ? 'تخفیف ۱۲٪ سفر گروهی اعمال شد' : 'صدور آنی فایل PDF بیمه‌نامه دوزبانه',
    ],
    insurerQuotes: [
      { insurer: 'بیمه مسافرتی سامان', estimatedToman: Math.round(totalToman * 0.95), advantage: 'پشتیبانی ۲۴ ساعته کمک‌رسان بین‌المللی + کد تخفیف' },
      { insurer: 'بیمه مسافرتی ملت', estimatedToman: Math.round(totalToman * 0.97), advantage: 'نرخ مناسب برای سفرهای ترکیه و شینگن' },
      { insurer: 'بیمه مسافرتی ایران', estimatedToman: totalToman, advantage: 'پوشش معتبر کرونا و سفرهای زیارتی و سیاحتی' },
      { insurer: 'بیمه مسافرتی پاسارگاد و پارسیان', estimatedToman: Math.round(totalToman * 0.98), advantage: 'صدور فوری و آنلاین در تمام ایام هفته' },
    ],
  };
}

export function filterDirectoryEntries(
  entries: DirectoryEntry[],
  query: string,
  category: InsuranceCategoryId | 'all',
  intent: ServiceIntent | 'all'
): DirectoryEntry[] {
  const normalizedQuery = query.trim().replace(/\s+/g, ' ');

  return entries.filter((entry) => {
    if (category !== 'all' && entry.category !== category) return false;
    if (intent !== 'all' && entry.intent !== intent) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      entry.title,
      entry.categoryLabel,
      entry.intent,
      entry.insurer,
      entry.description,
      ...entry.keywords,
    ]
      .join(' ')
      .toLowerCase();

    const tokens = normalizedQuery.toLowerCase().split(' ');
    return tokens.every((token) => haystack.includes(token));
  });
}

export interface ConsultationFormInput {
  name: string;
  contact: string; // phone or email
  category: string;
  message: string;
}

export interface ConsultationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationFormInput, string>>;
}

export function validateConsultationForm(input: ConsultationFormInput): ConsultationValidationResult {
  const errors: Partial<Record<keyof ConsultationFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  }

  const contactVal = input.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
  const digits = contactVal.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '');
  const isPhone = digits.length >= 10 && digits.length <= 13;

  if (!contactVal) {
    errors.contact = 'لطفاً شماره تماس یا ایمیل معتبر وارد کنید.';
  } else if (!isEmail && !isPhone) {
    errors.contact = 'شماره موبایل (مثلاً 0912...) یا نشانی ایمیل معتبر نیست.';
  }

  if (!input.message.trim() || input.message.trim().length < 6) {
    errors.message = 'لطفاً نوع بیمه‌نامه یا جزئیات درخواست خود را بنویسید.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
