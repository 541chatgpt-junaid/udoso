/**
 * Pushes analytics events to the GTM dataLayer. GTM decides what to send to GA4 and ads platforms,
 * and Consent Mode controls whether anything is stored. Never put personal data (names, emails,
 * phone numbers, message text) in an event.
 */
export function track(event: string, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
