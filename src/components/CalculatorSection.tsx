import { useMemo, useState } from 'react';
import { Calculator, ArrowLeft } from 'lucide-react';
import type { InsuranceCategoryId } from '../data/insuranceData';
import {
  calculateBodyEstimate,
  calculateFireEstimate,
  calculateHealthEstimate,
  calculateLifeEstimate,
  calculateThirdPartyEstimate,
  calculateTravelEstimate,
  formatNumberFa,
  formatToman,
  type BodyParams,
  type FireParams,
  type HealthParams,
  type LifeParams,
  type ThirdPartyParams,
  type TravelParams,
} from '../utils/calculator';

interface CalculatorSectionProps {
  activeCategory: InsuranceCategoryId;
  onChangeCategory: (category: InsuranceCategoryId) => void;
  onApplyToContact: (summary: { categoryLabel: string; details: string }) => void;
}

const CATEGORY_TABS: { id: InsuranceCategoryId; label: string }[] = [
  { id: 'third-party', label: 'بیمه شخص ثالث' },
  { id: 'body', label: 'بیمه بدنه' },
  { id: 'life', label: 'بیمه عمر و سرمایه' },
  { id: 'health', label: 'بیمه درمان تکمیلی' },
  { id: 'fire', label: 'بیمه آتش‌سوزی' },
  { id: 'travel', label: 'بیمه مسافرتی' },
];

export default function CalculatorSection({
  activeCategory,
  onChangeCategory,
  onApplyToContact,
}: CalculatorSectionProps) {
  const [thirdParty, setThirdParty] = useState<ThirdPartyParams>({
    vehicleTier: 'economy',
    noClaimYears: 6,
    coverageLimitMillion: 160,
    paymentMode: 'installment',
  });

  const [body, setBody] = useState<BodyParams>({
    vehicleValueMillion: 950,
    isZeroKm: false,
    noClaimYears: 2,
    includeExtraCovers: true,
    paymentMode: 'installment',
  });

  const [life, setLife] = useState<LifeParams>({
    monthlyDepositToman: 2_000_000,
    durationYears: 15,
    age: 32,
    annualGrowthPercent: 10,
  });

  const [health, setHealth] = useState<HealthParams>({
    planType: 'individual',
    membersCount: 1,
    tier: 'silver',
    paymentMode: 'installment',
  });

  const [fire, setFire] = useState<FireParams>({
    propertyType: 'apartment',
    areaSqm: 110,
    contentsValueMillion: 1200,
    includeEarthquake: true,
  });

  const [travel, setTravel] = useState<TravelParams>({
    destination: 'schengen',
    days: 15,
    travelers: 1,
    ageGroup: 'under65',
  });

  const result = useMemo(() => {
    switch (activeCategory) {
      case 'third-party':
        return calculateThirdPartyEstimate(thirdParty);
      case 'body':
        return calculateBodyEstimate(body);
      case 'life':
        return calculateLifeEstimate(life);
      case 'health':
        return calculateHealthEstimate(health);
      case 'fire':
        return calculateFireEstimate(fire);
      case 'travel':
        return calculateTravelEstimate(travel);
    }
  }, [activeCategory, thirdParty, body, life, health, fire, travel]);

  const activeLabel = CATEGORY_TABS.find((t) => t.id === activeCategory)?.label ?? 'بیمه';

  const handleApplyQuote = () => {
    const headline =
      activeCategory === 'life'
        ? `اندوخته برآوردی: ${formatToman(result.totalToman)}`
        : `برآورد حق بیمه: ${formatToman(result.totalToman)}`;
    const details = `${activeLabel} | ${headline} | ${result.notes.join(' · ')}`;
    onApplyToContact({ categoryLabel: activeLabel, details });
  };

  return (
    <section id="calculator" className="border-b border-slate-200/80 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-700">محاسبه آنلاین و مقایسه شرکت‌ها</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-3xl">
              محاسبه‌گر هوشمند حق بیمه ۱۴۰۴ و ۱۴۰۵
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              پارامترهای بیمه‌نامه را انتخاب کنید تا برآورد نرخ نقدی، اقساطی و مقایسه بین شرکت‌های بیمه بلافاصله نمایش داده شود.
            </p>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="انتخاب رشته بیمه‌ای"
          className="mt-8 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onChangeCategory(tab.id)}
                className={`rounded-lg px-3 py-2.5 text-center text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isSelected
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Calculator Body */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-6">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
              <Calculator className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-950">تنظیم مشخصات {activeLabel}</h3>
            </div>

            <div className="mt-5 space-y-5">
              {activeCategory === 'third-party' && (
                <>
                  <div>
                    <label htmlFor="tp-tier" className="block text-xs font-semibold text-slate-700">
                      نوع وسیله نقلیه
                    </label>
                    <select
                      id="tp-tier"
                      value={thirdParty.vehicleTier}
                      onChange={(e) =>
                        setThirdParty((p) => ({
                          ...p,
                          vehicleTier: e.target.value as ThirdPartyParams['vehicleTier'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    >
                      <option value="economy">سواری اقتصادی (پراید، کوییک، تیبا، ساینا)</option>
                      <option value="sedan">سواری ۴ سیلندر متداول (۲۰۶، سمند، دنا، شاهین)</option>
                      <option value="suv">شاسی‌بلند و خودروهای وارداتی / تاکسی اینترنتی</option>
                      <option value="commercial">خودروی شرکتی، وانت و بارکش</option>
                      <option value="motorcycle">موتورسیکلت</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="tp-years">سابقه تخفیف عدم خسارت</label>
                      <span className="text-blue-700 tabular-nums">
                        {formatNumberFa(thirdParty.noClaimYears)} سال ({formatNumberFa(Math.min(70, thirdParty.noClaimYears * 5))}٪ تخفیف)
                      </span>
                    </div>
                    <input
                      id="tp-years"
                      type="range"
                      min={0}
                      max={14}
                      value={thirdParty.noClaimYears}
                      onChange={(e) =>
                        setThirdParty((p) => ({ ...p, noClaimYears: Number(e.target.value) }))
                      }
                      className="mt-2 w-full accent-blue-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label htmlFor="tp-limit" className="block text-xs font-semibold text-slate-700">
                      سقف تعهد مالی (میلیون تومان)
                    </label>
                    <select
                      id="tp-limit"
                      value={thirdParty.coverageLimitMillion}
                      onChange={(e) =>
                        setThirdParty((p) => ({
                          ...p,
                          coverageLimitMillion: Number(e.target.value) as ThirdPartyParams['coverageLimitMillion'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
                    >
                      <option value={40}>۴۰ میلیون تومان (حداقل قانونی پایه)</option>
                      <option value={80}>۸۰ میلیون تومان</option>
                      <option value={160}>۱۶۰ میلیون تومان (پیشنهادی)</option>
                      <option value={320}>۳۲۰ میلیون تومان</option>
                      <option value={500}>۵۰۰ میلیون تومان (پوشش خودروهای لوکس)</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">نحوه پرداخت</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setThirdParty((p) => ({ ...p, paymentMode: 'cash' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          thirdParty.paymentMode === 'cash'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        پرداخت نقدی
                      </button>
                      <button
                        type="button"
                        onClick={() => setThirdParty((p) => ({ ...p, paymentMode: 'installment' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          thirdParty.paymentMode === 'installment'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        خرید اقساطی (۵ ماهه)
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeCategory === 'body' && (
                <>
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="body-val">ارزش روز خودرو (میلیون تومان)</label>
                      <span className="text-blue-700 tabular-nums">
                        {formatNumberFa(body.vehicleValueMillion)} میلیون تومان
                      </span>
                    </div>
                    <input
                      id="body-val"
                      type="range"
                      min={250}
                      max={6000}
                      step={50}
                      value={body.vehicleValueMillion}
                      onChange={(e) =>
                        setBody((p) => ({ ...p, vehicleValueMillion: Number(e.target.value) }))
                      }
                      className="mt-2 w-full accent-blue-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label htmlFor="body-years" className="block text-xs font-semibold text-slate-700">
                      سال‌های تخفیف عدم خسارت بیمه بدنه
                    </label>
                    <select
                      id="body-years"
                      value={body.noClaimYears}
                      onChange={(e) =>
                        setBody((p) => ({ ...p, noClaimYears: Number(e.target.value) }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    >
                      <option value={0}>بدون سابقه تخفیف (۰٪)</option>
                      <option value={1}>۱ سال عدم خسارت (۲۵٪)</option>
                      <option value={2}>۲ سال عدم خسارت (۳۵٪)</option>
                      <option value={3}>۳ سال عدم خسارت (۴۵٪)</option>
                      <option value={4}>۴ سال عدم خسارت (۶۰٪)</option>
                      <option value={5}>۵ سال به بالا (۷۰٪ تخفیف)</option>
                    </select>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={body.isZeroKm}
                        onChange={(e) => setBody((p) => ({ ...p, isZeroKm: e.target.checked }))}
                        className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                      />
                      <span>خودرو صفر کیلومتر (اعمال تخفیف ویژه ۲۰٪)</span>
                    </label>

                    <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={body.includeExtraCovers}
                        onChange={(e) =>
                          setBody((p) => ({ ...p, includeExtraCovers: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                      />
                      <span>پوشش‌های تکمیلی (نوسان قیمت، سرقت درجا، شیشه، بلایای طبیعی)</span>
                    </label>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">نحوه پرداخت</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBody((p) => ({ ...p, paymentMode: 'cash' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          body.paymentMode === 'cash'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        نقدی با تخفیف
                      </button>
                      <button
                        type="button"
                        onClick={() => setBody((p) => ({ ...p, paymentMode: 'installment' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          body.paymentMode === 'installment'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        اقساط ۶ ماهه
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeCategory === 'life' && (
                <>
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="life-deposit">حق بیمه ماهانه</label>
                      <span className="text-blue-700 tabular-nums">
                        {formatToman(life.monthlyDepositToman)}
                      </span>
                    </div>
                    <input
                      id="life-deposit"
                      type="range"
                      min={500_000}
                      max={10_000_000}
                      step={250_000}
                      value={life.monthlyDepositToman}
                      onChange={(e) =>
                        setLife((p) => ({ ...p, monthlyDepositToman: Number(e.target.value) }))
                      }
                      className="mt-2 w-full accent-blue-700 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="life-years" className="block text-xs font-semibold text-slate-700">
                        مدت قرارداد (سال)
                      </label>
                      <select
                        id="life-years"
                        value={life.durationYears}
                        onChange={(e) =>
                          setLife((p) => ({ ...p, durationYears: Number(e.target.value) }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      >
                        <option value={5}>۵ ساله</option>
                        <option value={10}>۱۰ ساله</option>
                        <option value={15}>۱۵ ساله</option>
                        <option value={20}>۲۰ ساله</option>
                        <option value={25}>۲۵ ساله</option>
                        <option value={30}>۳۰ ساله</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="life-growth" className="block text-xs font-semibold text-slate-700">
                        تعدیل سالانه حق بیمه
                      </label>
                      <select
                        id="life-growth"
                        value={life.annualGrowthPercent}
                        onChange={(e) =>
                          setLife((p) => ({
                            ...p,
                            annualGrowthPercent: Number(e.target.value) as LifeParams['annualGrowthPercent'],
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      >
                        <option value={0}>۰٪ (ثابت)</option>
                        <option value={10}>۱۰٪ افزایش سالانه</option>
                        <option value={15}>۱۵٪ افزایش سالانه</option>
                        <option value={20}>۲۰٪ افزایش سالانه</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="life-age">سن بیمه‌شده</label>
                      <span className="text-blue-700 tabular-nums">{formatNumberFa(life.age)} سال</span>
                    </div>
                    <input
                      id="life-age"
                      type="range"
                      min={18}
                      max={65}
                      value={life.age}
                      onChange={(e) => setLife((p) => ({ ...p, age: Number(e.target.value) }))}
                      className="mt-2 w-full accent-blue-700 cursor-pointer"
                    />
                  </div>
                </>
              )}

              {activeCategory === 'health' && (
                <>
                  <div>
                    <label htmlFor="health-type" className="block text-xs font-semibold text-slate-700">
                      نوع قرارداد درمان تکمیلی
                    </label>
                    <select
                      id="health-type"
                      value={health.planType}
                      onChange={(e) => {
                        const val = e.target.value as HealthParams['planType'];
                        setHealth((p) => ({
                          ...p,
                          planType: val,
                          membersCount: val === 'individual' ? 1 : val === 'family' ? 3 : 20,
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                    >
                      <option value="individual">درمان تکمیلی انفرادی (سامان / دی)</option>
                      <option value="family">درمان تکمیلی خانوادگی</option>
                      <option value="corporate">درمان تکمیلی گروهی / شرکتی / سازمانی</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="health-members" className="block text-xs font-semibold text-slate-700">
                        تعداد نفرات
                      </label>
                      <input
                        id="health-members"
                        type="number"
                        min={1}
                        max={500}
                        value={health.membersCount}
                        onChange={(e) =>
                          setHealth((p) => ({
                            ...p,
                            membersCount: Math.max(1, Number(e.target.value) || 1),
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="health-tier" className="block text-xs font-semibold text-slate-700">
                        سطح طرح پوشش
                      </label>
                      <select
                        id="health-tier"
                        value={health.tier}
                        onChange={(e) =>
                          setHealth((p) => ({ ...p, tier: e.target.value as HealthParams['tier'] }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                      >
                        <option value="base">طرح پایه (بستری و جراحی)</option>
                        <option value="silver">طرح نقره‌ای (بستری + پاراکلینیک + زایمان)</option>
                        <option value="gold">طرح طلایی (سقف بالا + دندانپزشکی و عینک)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700">نحوه پرداخت</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHealth((p) => ({ ...p, paymentMode: 'cash' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          health.paymentMode === 'cash'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        نقدی سالانه
                      </button>
                      <button
                        type="button"
                        onClick={() => setHealth((p) => ({ ...p, paymentMode: 'installment' }))}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          health.paymentMode === 'installment'
                            ? 'border-blue-700 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        اقساط ۴ ماهه
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeCategory === 'fire' && (
                <>
                  <div>
                    <label htmlFor="fire-type" className="block text-xs font-semibold text-slate-700">
                      نوع ملک یا کاربری
                    </label>
                    <select
                      id="fire-type"
                      value={fire.propertyType}
                      onChange={(e) =>
                        setFire((p) => ({
                          ...p,
                          propertyType: e.target.value as FireParams['propertyType'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                    >
                      <option value="apartment">آپارتمان و منزل مسکونی</option>
                      <option value="building">ساختمان و مشاعات</option>
                      <option value="shop">مغازه و واحد تجاری</option>
                      <option value="factory">کارخانه، سوله و انبار صنعتی</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fire-area" className="block text-xs font-semibold text-slate-700">
                        متراژ بنا (مترمربع)
                      </label>
                      <input
                        id="fire-area"
                        type="number"
                        min={20}
                        max={10000}
                        value={fire.areaSqm}
                        onChange={(e) =>
                          setFire((p) => ({
                            ...p,
                            areaSqm: Math.max(20, Number(e.target.value) || 20),
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="fire-contents" className="block text-xs font-semibold text-slate-700">
                        ارزش لوازم / کالا (میلیون تومان)
                      </label>
                      <input
                        id="fire-contents"
                        type="number"
                        min={50}
                        max={50000}
                        step={50}
                        value={fire.contentsValueMillion}
                        onChange={(e) =>
                          setFire((p) => ({
                            ...p,
                            contentsValueMillion: Math.max(50, Number(e.target.value) || 50),
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={fire.includeEarthquake}
                      onChange={(e) =>
                        setFire((p) => ({ ...p, includeEarthquake: e.target.checked }))
                      }
                      className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                    />
                    <span>شامل پوشش زلزله، سیل، طوفان و ترکیدگی لوله</span>
                  </label>
                </>
              )}

              {activeCategory === 'travel' && (
                <>
                  <div>
                    <label htmlFor="travel-dest" className="block text-xs font-semibold text-slate-700">
                      مقصد سفر
                    </label>
                    <select
                      id="travel-dest"
                      value={travel.destination}
                      onChange={(e) =>
                        setTravel((p) => ({
                          ...p,
                          destination: e.target.value as TravelParams['destination'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                    >
                      <option value="schengen">کشورهای حوزه شینگن و اروپا (ویزای شینگن)</option>
                      <option value="canada">کانادا، آمریکا و استرالیا</option>
                      <option value="turkey">ترکیه، امارات و آسیای شرقی</option>
                      <option value="georgia">گرجستان، ارمنستان و همسایگان</option>
                      <option value="domestic">بیمه مسافرتی گروهی داخلی</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="travel-days" className="block text-xs font-semibold text-slate-700">
                        مدت اقامت (روز)
                      </label>
                      <input
                        id="travel-days"
                        type="number"
                        min={1}
                        max={92}
                        value={travel.days}
                        onChange={(e) =>
                          setTravel((p) => ({
                            ...p,
                            days: Math.max(1, Math.min(92, Number(e.target.value) || 1)),
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="travel-count" className="block text-xs font-semibold text-slate-700">
                        تعداد مسافران
                      </label>
                      <input
                        id="travel-count"
                        type="number"
                        min={1}
                        max={50}
                        value={travel.travelers}
                        onChange={(e) =>
                          setTravel((p) => ({
                            ...p,
                            travelers: Math.max(1, Number(e.target.value) || 1),
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="travel-age" className="block text-xs font-semibold text-slate-700">
                      رده سنی مسافران
                    </label>
                    <select
                      id="travel-age"
                      value={travel.ageGroup}
                      onChange={(e) =>
                        setTravel((p) => ({
                          ...p,
                          ageGroup: e.target.value as TravelParams['ageGroup'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                    >
                      <option value="under65">زیر ۶۵ سال</option>
                      <option value="65to75">۶۵ تا ۷۵ سال</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Live Output & Insurer Comparison Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {activeCategory === 'life'
                      ? 'برآورد اندوخته پایان دوره (با سود مشارکت)'
                      : 'برآورد تقریبی حق بیمه'}
                  </p>
                  <p
                    data-testid="calculator-total"
                    className="mt-1 text-2xl font-extrabold text-slate-950 tabular-nums sm:text-3xl"
                  >
                    {formatToman(result.totalToman)}
                  </p>
                </div>
                {result.installmentMonthlyToman !== undefined && activeCategory !== 'life' && (
                  <div className="text-right sm:text-left">
                    <p className="text-xs text-slate-500">
                      پیش‌پرداخت: <strong className="text-slate-900 tabular-nums">{formatToman(result.installmentPrepaymentToman ?? 0)}</strong>
                    </p>
                    <p className="mt-0.5 text-xs text-blue-700 font-semibold tabular-nums">
                      {formatNumberFa(result.installmentMonths ?? 0)} قسط ماهانه {formatToman(result.installmentMonthlyToman)}
                    </p>
                  </div>
                )}
              </div>

              {/* Calculation Notes */}
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                {result.notes.map((note) => (
                  <li key={note} className="leading-relaxed">
                    · {note}
                  </li>
                ))}
              </ul>

              {/* Insurer Comparison */}
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-bold text-slate-800">مقایسه برآورد در شرکت‌های بیمه منتخب</p>
                <div className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">
                  {result.insurerQuotes.map((quote) => (
                    <div
                      key={quote.insurer}
                      className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900">{quote.insurer}</span>
                        <span className="mx-1.5 text-slate-300">|</span>
                        <span className="text-slate-500">{quote.advantage}</span>
                      </div>
                      <span className="font-bold text-blue-700 tabular-nums whitespace-nowrap">
                        {formatToman(quote.estimatedToman)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-500">
                نرخ دقیق و نهایی پس از استعلام پلاک/کد ملی اعلام می‌شود.
              </span>
              <button
                type="button"
                onClick={handleApplyQuote}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <span>ثبت درخواست صدور با این مشخصات</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
