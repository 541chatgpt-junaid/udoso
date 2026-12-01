/**
 * Cookie consent: stored in localStorage and passed to Google Consent Mode v2.
 * Necessary storage is always on. Analytics and marketing are off until the visitor agrees.
 */
export const CONSENT_KEY = "udoso-cookie-consent";
export const CONSENT_VERSION = 1;
/** Fired on window to reopen the cookie settings (from the footer link). */
export const OPEN_CONSENT_EVENT = "udoso:open-cookie-settings";

export type ConsentChoice = { analytics: boolean; marketing: boolean };
type Stored = ConsentChoice & { v: number; ts: string };

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Stored;
    if (s.v !== CONSENT_VERSION) return null;
    return { analytics: !!s.analytics, marketing: !!s.marketing };
  } catch {
    return null;
  }
}

type Gtag = (...args: unknown[]) => void;

export function saveConsent(choice: ConsentChoice) {
  try {
    const stored: Stored = { ...choice, v: CONSENT_VERSION, ts: new Date().toISOString() };
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(stored));
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  const gtag: Gtag =
    w.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
  w.dataLayer.push({ event: "consent_update", consent_analytics: choice.analytics, consent_marketing: choice.marketing });
}
