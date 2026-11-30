import { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import {
  CITIES_COVERED,
  DIRECTORY_ENTRIES,
  PARTNER_INSURERS,
  type InsuranceCategoryId,
  type ServiceIntent,
} from '../data/insuranceData';
import { filterDirectoryEntries, formatNumberFa } from '../utils/calculator';

interface DirectorySectionProps {
  onSelectTopic: (topic: { categoryLabel: string; details: string }) => void;
}

const CATEGORY_FILTERS: { id: InsuranceCategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'همه رشته‌ها' },
  { id: 'third-party', label: 'شخص ثالث' },
  { id: 'body', label: 'بیمه بدنه' },
  { id: 'life', label: 'عمر و سرمایه' },
  { id: 'health', label: 'درمان تکمیلی' },
  { id: 'fire', label: 'آتش‌سوزی' },
  { id: 'travel', label: 'مسافرتی' },
];

const INTENT_FILTERS: (ServiceIntent | 'all')[] = [
  'all',
  'خرید آنلاین',
  'تمدید',
  'صدور آنی',
  'محاسبه و استعلام',
  'خرید اقساطی',
  'پرداخت اینترنتی',
  'گروهی و سازمانی',
  'نمایندگی و شهرها',
];

export default function DirectorySection({ onSelectTopic }: DirectorySectionProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<InsuranceCategoryId | 'all'>('all');
  const [intent, setIntent] = useState<ServiceIntent | 'all'>('all');

  const filtered = useMemo(
    () => filterDirectoryEntries(DIRECTORY_ENTRIES, query, category, intent),
    [query, category, intent]
  );

  const hasFilters = query.trim() !== '' || category !== 'all' || intent !== 'all';

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    setIntent('all');
  };

  return (
    <section id="directory" className="border-b border-slate-200/80 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-700">راهنمای استعلام، تمدید و پرداخت اقساط</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-3xl">
              بانک جستجوی خدمات بیمه‌ای، شرکت‌ها و شهرها
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              نام شرکت بیمه (مثل سامان، ایران، پاسارگاد، آسیا، البرز، دی)، نوع خودرو (پراید، ۲۰۶، کوییک، موتور) یا شهر مورد نظر را جستجو کنید.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 tabular-nums">
            نمایش {formatNumberFa(filtered.length)} راهنمای تخصصی
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <label htmlFor="directory-search" className="sr-only">
                جستجو در خدمات و شرکت‌های بیمه
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="directory-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجو: مثلاً پاسارگاد، اقساطی، شینگن، زلزله، ۲۰۶، کرج..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <label htmlFor="directory-intent" className="sr-only">
                فیلتر بر اساس نوع خدمت
              </label>
              <select
                id="directory-intent"
                value={intent}
                onChange={(e) => setIntent(e.target.value as ServiceIntent | 'all')}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
              >
                {INTENT_FILTERS.map((item) => (
                  <option key={item} value={item}>
                    {item === 'all' ? 'همه عملیات (خرید، تمدید، اقساط، استعلام...)' : item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="فیلتر رشته بیمه">
              {CATEGORY_FILTERS.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>پاک کردن فیلترها</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-bold text-slate-900">موردی با عبارت جستجوشده یافت نشد</p>
            <p className="mt-2 text-sm text-slate-600">
              عبارت ساده‌تری مثل «اقساطی»، «سامان»، «تمدید» یا «درمان» را امتحان کنید یا فیلترها را بازنشانی کنید.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
            >
              نمایش همه خدمات
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{entry.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.intent}</span>
                  </div>

                  <h3 className="mt-2 text-sm font-bold leading-snug text-slate-950 sm:text-base">
                    {entry.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {entry.description}
                  </p>

                  <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">پوشش شرکت‌ها: </span>
                    {entry.insurer}
                  </p>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTopic({
                        categoryLabel: entry.categoryLabel,
                        details: `درخواست مشاوره و استعلام برای: ${entry.title}`,
                      })
                    }
                    className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    استعلام و ثبت درخواست این خدمت ←
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Partner Insurers & Regional Coverage Matrix */}
        <div className="mt-10 grid gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-slate-950">
              شرکت‌های بیمه طرف مشاوره و استعلام آنلاین
            </h3>
            <p className="mt-2 text-xs leading-loose text-slate-600">
              {PARTNER_INSURERS.join(' · ')} · بیمه بدنه سایپا و ایران‌خودرو
            </p>
          </div>
          <div className="border-t border-slate-100 pt-4 lg:col-span-5 lg:border-t-0 lg:border-r lg:border-slate-100 lg:pt-0 lg:pr-6">
            <h3 className="text-sm font-bold text-slate-950">
              خدمات مشاوره و صدور غیرحضوری در شهرهای ایران
            </h3>
            <p className="mt-2 text-xs leading-loose text-slate-600">
              {CITIES_COVERED.join(' · ')} و ارسال دیجیتال بیمه‌نامه به سراسر کشور
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
