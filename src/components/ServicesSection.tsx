import { Check } from 'lucide-react';
import {
  COMPARISON_GUIDES,
  INSURANCE_SERVICES,
  type InsuranceCategoryId,
} from '../data/insuranceData';

interface ServicesSectionProps {
  onCalculateService: (category: InsuranceCategoryId) => void;
  onRequestService: (categoryTitle: string) => void;
}

export default function ServicesSection({
  onCalculateService,
  onRequestService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-slate-200/80 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700">پوشش‌های تخصصی و صدور آنلاین</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-3xl">
            خدمات جامع بیمه‌ای برای خودرو، خانواده، درمان، املاک و سفر
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            هر بیمه‌نامه پیش از صدور از نظر نرخ ۱۴۰۴ و ۱۴۰۵، سقف تعهدات، شرایط پرداخت اقساطی و شبکه پرداخت خسارت شرکت‌ها مقایسه می‌شود.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {INSURANCE_SERVICES.map((service) => {
            const colSpan = service.featuredSpan ? 'lg:col-span-6' : 'lg:col-span-6';
            return (
              <article
                key={service.id}
                className={`${colSpan} flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-bold text-slate-900 tabular-nums">{service.number}</span>
                    <span>{service.highlightMetric}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-950 sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
                    <span className="font-semibold text-slate-700">شرکت‌های همکار: </span>
                    {service.insurers.join(' · ')}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => onCalculateService(service.id)}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 cursor-pointer"
                  >
                    محاسبه نرخ {service.shortTitle}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestService(service.shortTitle)}
                    className="inline-flex items-center justify-center sm:justify-end text-xs font-semibold text-slate-700 hover:text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer py-1"
                  >
                    ثبت درخواست صدور یا تمدید ←
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Comparison Guides: Body vs Golden Card & Life vs Gold */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
              مقایسه‌های تخصصی پیش از تصمیم‌گیری
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              پاسخ شفاف به دو سوال پرتکرار متقاضیان درباره انتخاب بیمه بدنه در برابر کارت طلایی و بیمه عمر در برابر خرید طلا.
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {COMPARISON_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <h4 className="text-base font-bold text-slate-950 sm:text-lg">{guide.title}</h4>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">{guide.subtitle}</p>

                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full border-collapse text-right text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 pl-3 font-semibold">معیار مقایسه</th>
                          <th className="py-2.5 pl-3 font-semibold text-blue-700">{guide.leftLabel}</th>
                          <th className="py-2.5 font-semibold">{guide.rightLabel}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {guide.rows.map((row) => (
                          <tr key={row.criterion}>
                            <td className="py-3 pl-3 font-semibold text-slate-800 align-top">
                              {row.criterion}
                            </td>
                            <td className="py-3 pl-3 text-slate-700 align-top leading-relaxed">
                              {row.leftValue}
                            </td>
                            <td className="py-3 text-slate-500 align-top leading-relaxed">
                              {row.rightValue}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <p className="text-xs font-medium text-slate-700">{guide.verdict}</p>
                  <button
                    type="button"
                    onClick={() => onCalculateService(guide.category)}
                    className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    محاسبه دقیق در ماشین‌حساب ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
