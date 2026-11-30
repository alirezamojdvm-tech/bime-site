import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/insuranceData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="border-b border-slate-200/80 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-right">
          <p className="text-xs font-semibold text-blue-700">پرسش‌های پرتکرار بیمه‌گذاران</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-3xl">
            پاسخ به سوالات رایج استعلام، اقساط و صدور بیمه‌نامه
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/40">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-5 py-4 sm:px-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-right text-sm font-bold text-slate-900 hover:text-blue-700 sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-blue-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
