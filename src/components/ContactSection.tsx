import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, PhoneCall, Send, AlertCircle } from 'lucide-react';
import { ADVISOR_PROFILE, PARTNER_INSURERS } from '../data/insuranceData';
import { validateConsultationForm } from '../utils/calculator';

interface ContactSectionProps {
  prefillCategory?: string;
  prefillDetails?: string;
}

const CATEGORY_OPTIONS = [
  'بیمه شخص ثالث',
  'بیمه بدنه',
  'بیمه عمر و سرمایه',
  'بیمه درمان تکمیلی',
  'بیمه آتش‌سوزی',
  'بیمه مسافرتی',
  'بیمه گروهی و سازمانی',
];

export default function ContactSection({
  prefillCategory,
  prefillDetails,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('بیمه شخص ثالث');
  const [preferredInsurer, setPreferredInsurer] = useState('پیشنهاد بهترین نرخ و پوشش');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ name?: string; contact?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (prefillCategory && CATEGORY_OPTIONS.includes(prefillCategory)) {
      setCategory(prefillCategory);
    }
    if (prefillDetails) {
      setMessage(prefillDetails);
    }
  }, [prefillCategory, prefillDetails]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm({
      name,
      contact,
      category,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    const isEmail = contact.includes('@');

    try {
      const response = await fetch(ADVISOR_PROFILE.web3FormsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ADVISOR_PROFILE.web3FormsAccessKey,
          subject: `درخواست مشاوره بیمه: ${category} - ${name}`,
          from_name: name,
          name,
          ...(isEmail ? { email: contact } : { phone: contact }),
          contact_info: contact,
          insurance_category: category,
          preferred_insurer: preferredInsurer,
          message,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setName('');
        setContact('');
        setMessage('');
      } else {
        setStatus('error');
        setServerError(data.message || 'ارسال پیام با خطا مواجه شد. لطفاً از تماس تلفنی یا پیام‌رسان‌ها استفاده کنید.');
      }
    } catch {
      setStatus('error');
      setServerError('عدم دسترسی به سرویس ارسال فرم. لطفاً مستقیماً با شماره ۰۹۱۲۴۹۱۷۸۲۲ تماس بگیرید.');
    }
  };

  return (
    <section id="contact" className="bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700">ارتباط مستقیم و ثبت درخواست</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-3xl">
            درخواست استعلام دقیق و مشاوره با {ADVISOR_PROFILE.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            فرم زیر مستقیماً برای {ADVISOR_PROFILE.name} ارسال می‌شود. همچنین می‌توانید از طریق تماس تلفنی یا پیام‌رسان‌های بله، تلگرام، اینستاگرام، سروش پلاس و روبیکا در ارتباط باشید.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Web3Forms Lead & Consultation Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-right">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-bold">درخواست شما با موفقیت ثبت و ارسال شد</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-900">
                  کارشناس بیمه ({ADVISOR_PROFILE.name}) اطلاعات شما را بررسی کرده و در کوتاه‌ترین زمان با شما تماس می‌گیرد. برای پیگیری فوری می‌توانید با شماره{' '}
                  <a href={ADVISOR_PROFILE.phoneHref} className="font-bold underline tabular-nums" dir="ltr">
                    {ADVISOR_PROFILE.phoneRaw}
                  </a>{' '}
                  تماس بگیرید.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                >
                  ارسال درخواست جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثلاً: محمد رضایی"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-semibold text-slate-700">
                      شماره تماس یا ایمیل
                    </label>
                    <input
                      id="contact-info"
                      name="email"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0912... یا example@mail.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-semibold text-slate-700">
                      رشته بیمه‌ای مورد نظر
                    </label>
                    <select
                      id="contact-category"
                      name="insurance_category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-insurer" className="block text-xs font-semibold text-slate-700">
                      شرکت بیمه ترجیحی
                    </label>
                    <select
                      id="contact-insurer"
                      name="preferred_insurer"
                      value={preferredInsurer}
                      onChange={(e) => setPreferredInsurer(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none"
                    >
                      <option value="پیشنهاد بهترین نرخ و پوشش">پیشنهاد بهترین نرخ و پوشش</option>
                      {PARTNER_INSURERS.map((insurer) => (
                        <option key={insurer} value={insurer}>
                          {insurer}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    پیام و مشخصات (مدل خودرو، تعداد نفرات، متراژ یا شهر)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="جزئیات بیمه‌نامه یا سوال خود را بنویسید (مثلاً استعلام اقساطی بیمه بدنه یا شخص ثالث)..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && serverError && (
                  <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800" role="alert">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'در حال ارسال...' : 'ارسال درخواست مشاوره'}</span>
                  </button>

                  <span className="text-xs text-slate-500">
                    پاسخگویی مستقیم بدون واسطه
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact & Official Social Channels */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-base font-bold text-slate-950">{ADVISOR_PROFILE.name}</h3>
              <p className="mt-1 text-xs text-slate-500">{ADVISOR_PROFILE.role}</p>

              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <span className="text-xs font-medium text-slate-500">شماره تماس مستقیم و واتساپ/پیام‌رسان</span>
                <a
                  href={ADVISOR_PROFILE.phoneHref}
                  className="mt-1.5 flex items-center gap-2 text-xl font-extrabold text-blue-700 hover:underline tabular-nums"
                  dir="ltr"
                >
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  <span>{ADVISOR_PROFILE.phoneRaw}</span>
                </a>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold text-slate-800">شبکه‌های اجتماعی و استعلام رسمی</h4>
                <ul className="mt-3 divide-y divide-slate-100 border-t border-b border-slate-100">
                  {ADVISOR_PROFILE.socials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-2.5 text-xs transition-colors hover:text-blue-700 sm:text-sm"
                      >
                        <span className="font-semibold text-slate-800">{social.label}</span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <span>{social.platform}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 text-xs text-slate-500 flex items-center justify-between gap-2">
              <span>صفحه ارتباط سریع:</span>
              <a
                href={ADVISOR_PROFILE.contactPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-700 hover:underline"
                dir="ltr"
              >
                bime.hsc-co.ir/contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
