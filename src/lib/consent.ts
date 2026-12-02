// Google Analytics 4 and Microsoft Clarity, loaded only after the visitor accepts on the consent banner.
// Nothing from Google or Microsoft is requested before that. Vercel Web Analytics stays on for everyone: it sets no cookies.
// Google Consent Mode v2 defaults are set to "denied" first and switched to "granted" on Accept.

export const GA_ID = 'G-BR90D9N62C';
/** Microsoft Clarity project ID (clarity.microsoft.com → Settings → Overview). Empty = Clarity not loaded. */
export const CLARITY_ID = 'zmt16qfve6';

const KEY = 'auric-consent';
export type Choice = 'granted' | 'denied';

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

export function getChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

let loaded = false;

function loadScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadTrackers() {
  if (loaded || !import.meta.env.PROD || typeof window === 'undefined') return;
  // Only the live site reports: localhost and Vercel preview links would pollute the numbers.
  if (window.location.hostname !== 'auric404.me') return;
  loaded = true;
  const w = window as W;

  // Google tag with Consent Mode: defaults denied, then granted (the visitor has just accepted).
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('consent', 'update', { analytics_storage: 'granted' });
  w.gtag('js', new Date());
  w.gtag('config', GA_ID);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  if (CLARITY_ID) {
    const c = ((...args: unknown[]) => {
      (c.q = c.q || []).push(args);
    }) as NonNullable<W['clarity']>;
    w.clarity = w.clarity || c;
    loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    w.clarity('consent');
  }
}

/** Called once at start-up: loads the trackers if the visitor accepted on an earlier visit. */
export function initConsent() {
  if (getChoice() === 'granted') loadTrackers();
}

export function setChoice(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* private mode: the banner shows again next visit */
  }
  if (choice === 'granted') loadTrackers();
  else if (loaded) window.location.reload(); // withdrawing consent: reload so the trackers are gone
}

/** Sends an event to GA4 when it is loaded (that is, only with consent). */
export function gaEvent(name: string, props?: Record<string, unknown>) {
  const w = typeof window !== 'undefined' ? (window as W) : undefined;
  if (loaded && w?.gtag) w.gtag('event', name, props || {});
}

/** Footer "Cookie settings": clears the choice and shows the banner again. */
export const OPEN_EVENT = 'auric:consent-open';
export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
