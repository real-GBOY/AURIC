// Conversion events for Vercel Web Analytics (cookieless). Events show up once "Web Analytics" is switched
// on in the Vercel project; custom events need a plan that includes them. Nothing runs outside production.

type Props = Record<string, string | number | boolean | null>;

export function track(name: string, props?: Props) {
  if (!import.meta.env.PROD || typeof window === 'undefined') return;
  import('@vercel/analytics').then((m) => m.track(name, props)).catch(() => {});
}

/** One listener for the whole site: WhatsApp, email and package links. */
export function trackClicks() {
  if (typeof document === 'undefined') return;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') || '';
      if (!href) return;
      const page = window.location.pathname;
      if (/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(href)) track('whatsapp_click', { page });
      else if (href.startsWith('mailto:')) track('email_click', { page });
      else if (/[?&]package=/.test(href)) track('package_click', { page, package: new URLSearchParams(href.split('?')[1]).get('package') });
    },
    { capture: true },
  );
}
