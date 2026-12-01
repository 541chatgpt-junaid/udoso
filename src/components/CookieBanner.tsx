"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";
import { Icon } from "./Icon";

/**
 * Cookie banner (UK GDPR / PECR): analytics and marketing stay off until the visitor agrees.
 * "Accept all" and "Reject all" are equally easy. Choices can be changed later from the footer.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice>({ analytics: false, marketing: false });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => {
      setChoice(readConsent() ?? { analytics: false, marketing: false });
      setManage(true);
      setOpen(true);
      requestAnimationFrame(() => panelRef.current?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const decide = useCallback((c: ConsentChoice) => {
    saveConsent(c);
    setOpen(false);
    setManage(false);
  }, []);

  if (!open) return null;

  const toggles: { key: keyof ConsentChoice; title: string; text: string }[] = [
    { key: "analytics", title: "Analytics", text: "Helps us understand how visitors use the site, so we can improve it." },
    { key: "marketing", title: "Marketing", text: "Helps us measure our Google and Meta ads and show relevant ads." },
  ];

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      tabIndex={-1}
      className="bg-dark-gradient fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl border border-violet/50 p-5 text-white/85 shadow-[0_20px_50px_-12px_rgba(105,0,173,0.65)] outline-none motion-safe:animate-[cookie-in_.35s_ease-out] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[26rem] sm:p-6 print:hidden"
    >
      <div className="flex items-start gap-3">
        <span className="bg-brand-gradient inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-soft">
          <Icon name="cookie" width={24} height={24} />
        </span>
        <div className="min-w-0">
          <h2 id="cookie-title" className="text-lg font-extrabold text-white">
            {manage ? "Cookie Settings" : "We Use Cookies"}
          </h2>
          <p id="cookie-text" className="mt-1 text-[15px] leading-relaxed">
            We use necessary cookies to run this site. With your permission, we also use analytics and marketing cookies.{" "}
            <Link href="/privacy-policy/" className="font-semibold text-white underline underline-offset-4 hover:decoration-2">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>

      {manage && (
        <ul className="mt-5 space-y-3">
          <li className="flex items-start justify-between gap-4 rounded-xl border border-white/15 bg-white/5 p-3.5">
            <div>
              <p className="font-heading font-bold text-white">Necessary</p>
              <p className="mt-0.5 text-sm">Needed for the site to work and to remember your choice.</p>
            </div>
            <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold text-white">Always on</span>
          </li>
          {toggles.map((t) => (
            <li key={t.key}>
              <label
                htmlFor={`cookie-${t.key}`}
                className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-white/15 bg-white/5 p-3.5 hover:bg-white/10"
              >
                <span>
                  <span className="block font-heading font-bold text-white">{t.title}</span>
                  <span className="mt-0.5 block text-sm">{t.text}</span>
                </span>
                <span className="relative mt-0.5 inline-flex shrink-0">
                  <input
                    id={`cookie-${t.key}`}
                    type="checkbox"
                    role="switch"
                    checked={choice[t.key]}
                    onChange={(e) => setChoice((c) => ({ ...c, [t.key]: e.target.checked }))}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="h-7 w-12 rounded-full bg-white/25 transition-colors peer-checked:bg-magenta peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-plum"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5"
                  />
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="btn btn-outline-light btn-sm w-full"
          onClick={() => decide({ analytics: false, marketing: false })}
        >
          Reject All
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm w-full"
          onClick={() => decide({ analytics: true, marketing: true })}
        >
          Accept All
        </button>
      </div>
      <div className="mt-3 text-center">
        {manage ? (
          <button
            type="button"
            className="min-h-11 text-[15px] font-semibold text-white underline underline-offset-4 hover:decoration-2"
            onClick={() => decide(choice)}
          >
            Save My Choices
          </button>
        ) : (
          <button
            type="button"
            className="min-h-11 text-[15px] font-semibold text-white underline underline-offset-4 hover:decoration-2"
            onClick={() => setManage(true)}
          >
            Manage Choices
          </button>
        )}
      </div>
    </div>
  );
}
