import { ADVISOR_PROFILE } from '../data/insuranceData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="text-base font-bold text-slate-950">{ADVISOR_PROFILE.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {ADVISOR_PROFILE.role} · {ADVISOR_PROFILE.coverageScope}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a href="#services" className="hover:text-slate-950">خدمات بیمه‌ای</a>
            <a href="#calculator" className="hover:text-slate-950">محاسبه‌گر آنلاین</a>
            <a href="#directory" className="hover:text-slate-950">بانک استعلام</a>
            <a href="#faq" className="hover:text-slate-950">سوالات متداول</a>
            <a href="#contact" className="hover:text-slate-950">تماس و مشاوره</a>
            <a
              href={ADVISOR_PROFILE.samanInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline"
            >
              استعلام کد بازاریابی سامان
            </a>
          </div>
        </div>

        <nav aria-label="راهنمای بیمه" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          <a href="/thirdparty-calculator/" className="hover:text-slate-950">محاسبه قیمت بیمه شخص ثالث ۱۴۰۵ و استعلام بیمه</a>
          <a href="/thirdparty-hyundai/" className="hover:text-slate-950">قیمت بیمه شخص ثالث هیوندای ۱۴۰۵ (توسان، سانتافه، آزرا، سوناتا)</a>
          <a href="/thirdparty-renault/" className="hover:text-slate-950">قیمت بیمه شخص ثالث رنو ۱۴۰۵ (ال ۹۰، ساندرو، کولیوس، تالیسمان)</a>
          <a href="/thirdparty-chinese-cars/" className="hover:text-slate-950">قیمت بیمه شخص ثالث خودرو چینی ۱۴۰۵ (لیفان، چانگان، هایما، جک)</a>
          <a href="/thirdparty-iranian-cars/" className="hover:text-slate-950">قیمت بیمه شخص ثالث ساینا، شاهین و سورن پلاس ۱۴۰۵</a>
          <a href="/thirdparty-japanese-cars/" className="hover:text-slate-950">بیمه شخص ثالث تویوتا هایلوکس، سوزوکی ویتارا و ماکسیما ۱۴۰۵</a>
          <a href="/elevator-insurance-parsian/" className="hover:text-slate-950">قیمت بیمه آسانسور پارسیان؛ عوامل و مدارک استعلام</a>
        </nav>

        <div className="mt-6 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © ۱۴۰۴–۱۴۰۵ {ADVISOR_PROFILE.name}. تمامی حقوق این پرتال مشاوره و خدمات بیمه‌ای محفوظ است.
          </p>
          <p className="tabular-nums">
            تماس مستقیم:{' '}
            <a href={ADVISOR_PROFILE.phoneHref} className="font-semibold text-slate-700 hover:text-blue-700" dir="ltr">
              {ADVISOR_PROFILE.phoneRaw}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
