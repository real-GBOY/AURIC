import { useEffect, useState } from 'react';
import { t } from '../lib/i18n';
import { OPEN_EVENT, getChoice, setChoice, type Choice } from '../lib/consent';

/** Bilingual cookie banner. Rendered only in the browser (after mount), so the pre-rendered HTML has none. */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getChoice() === null) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (c: Choice) => {
    setChoice(c);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t('Cookie preferences', 'تفضيلات ملفات تعريف الارتباط')}
      className="fixed inset-x-3 bottom-[96px] z-[70] mx-auto max-w-[560px] rounded-[14px] border border-[var(--line)] bg-[rgba(18,18,20,.97)] p-4 shadow-[0_10px_30px_rgba(0,0,0,.45)] backdrop-blur md:bottom-6 md:start-6 md:end-auto md:mx-0 md:p-5"
    >
      <p className="text-[14px] leading-[1.55] text-copy">
        {t(
          'We use Google Analytics and Microsoft Clarity cookies to see how the site is used and improve it. Nothing loads unless you accept.',
          'نستخدم ملفات تعريف الارتباط من Google Analytics وMicrosoft Clarity لنفهم كيف يُستخدم الموقع ونحسّنه. لا يُحمَّل شيء إلا إذا وافقت.',
        )}
      </p>
      <div className="mt-3 flex gap-[10px]">
        <button type="button" onClick={() => choose('granted')} className="btn btn-gold !min-h-10 flex-1 !rounded-md !text-[14px] !font-semibold">
          {t('Accept', 'موافقة')}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="!min-h-10 flex-1 rounded-md border border-[var(--line)] text-[14px] font-semibold text-copy transition-colors hover:text-white"
        >
          {t('Decline', 'رفض')}
        </button>
      </div>
    </div>
  );
}
