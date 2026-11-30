import { ArrowLeft, ExternalLink, PhoneCall, ShieldCheck } from 'lucide-react';
import { ADVISOR_PROFILE, INSURANCE_SERVICES, type InsuranceCategoryId } from '../data/insuranceData';

interface HeroSectionProps {
  onStartCalculator: (category?: InsuranceCategoryId) => void;
}

export default function HeroSection({ onStartCalculator }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Proposition */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                مشاوره تخصصی و صدور آنلاین بیمه · نرخ ۱۴۰۴ و ۱۴۰۵ · پوشش سراسر کشور
              </p>

              <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.28]">
                مقایسه شفاف نرخ‌ها و خرید آنلاین انواع بیمه با مشاوره مستقیم
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                با همراهی <strong className="font-semibold text-slate-900">{ADVISOR_PROFILE.name}</strong>، پیش از خرید یا تمدید{' '}
                <strong className="font-medium text-slate-800">بیمه شخص ثالث</strong>،{' '}
                <strong className="font-medium text-slate-800">بیمه بدنه</strong>،{' '}
                <strong className="font-medium text-slate-800">عمر و سرمایه‌گذاری</strong>،{' '}
                <strong className="font-medium text-slate-800">درمان تکمیلی</strong>،{' '}
                <strong className="font-medium text-slate-800">آتش‌سوزی</strong> و{' '}
                <strong className="font-medium text-slate-800">مسافرتی</strong>، شرایط و قیمت شرکت‌های سامان، ایران، پاسارگاد، آسیا، البرز، پارسیان، دانا و ملت را دقیق بسنجید و نقدی یا اقساطی صادر کنید.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartCalculator('third-party')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>محاسبه آنلاین و مقایسه قیمت</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={ADVISOR_PROFILE.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <PhoneCall className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span dir="ltr">{ADVISOR_PROFILE.phoneRaw}</span>
              </a>
            </div>
          </div>

          {/* Right/Left Focal Architectural Policy Matrix Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
                    <span className="text-sm font-bold text-slate-900">دسترسی سریع به استعلام رشته‌ها</span>
                  </div>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">۶ رشته اصلی</span>
                </div>

                <ul className="mt-4 divide-y divide-slate-200/80">
                  {INSURANCE_SERVICES.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => onStartCalculator(service.id)}
                        className="group flex w-full items-center justify-between py-3 text-right transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                            {service.number}
                          </span>
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 truncate">
                            {service.shortTitle}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 whitespace-nowrap shrink-0 group-hover:text-blue-700">
                          محاسبه نرخ ←
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600">استعلام رسمی کد بازاریابی بیمه سامان</span>
                <a
                  href={ADVISOR_PROFILE.samanInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>تاییدیه رسمی</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Quantitative Proof Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-lg font-extrabold text-slate-950 tabular-nums">۱۸ شرکت بیمه</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              سامان، ایران، پاسارگاد، آسیا، البرز، پارسیان، دانا، ملت، دی و کارآفرین
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-lg font-extrabold text-slate-950 tabular-nums">تا ۷۰٪ تخفیف</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              حفظ و انتقال قانونی تخفیف عدم خسارت بیمه شخص ثالث و بیمه بدنه
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-lg font-extrabold text-slate-950">خرید نقدی و اقساطی</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              اقساط ماهانه برای بیمه شخص ثالث، بدنه خودرو، عمر و درمان تکمیلی
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-lg font-extrabold text-slate-950">صدور آنلاین سراسری</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              تهران، کرج، اصفهان، شیراز، مشهد، تبریز، شهرکرد و کل کشور
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
