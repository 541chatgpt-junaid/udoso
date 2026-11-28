"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { FAQ } from "@/content/services";
import { Icon } from "./Icon";

/**
 * Accessible accordion (WAI-ARIA pattern): each question is an h3 containing a button.
 * Answers stay in the HTML, so visible text always matches the FAQPage schema.
 */
export function FaqAccordion({ faqs, defaultOpen = 0 }: { faqs: FAQ[]; defaultOpen?: number | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={faq.question}>
            <h3 className="text-base sm:text-lg">
              <button
                id={btnId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-semibold text-ink hover:bg-mist sm:px-6"
              >
                <span>{faq.question}</span>
                <Icon
                  name="plus"
                  className={`h-5 w-5 shrink-0 text-brand transition-transform ${open ? "rotate-45" : ""}`}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!open} className="px-5 pb-5 sm:px-6">
              <p className="leading-relaxed">{faq.answer}</p>
              {faq.link && (
                <p className="mt-2">
                  <Link href={faq.link.href} className="link inline-flex items-center gap-1">
                    {faq.link.label}
                    <Icon name="arrow" width={16} height={16} />
                  </Link>
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

