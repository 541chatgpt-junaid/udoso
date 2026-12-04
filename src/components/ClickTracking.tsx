"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One delegated listener for the contact links used across the site:
 * tel: (calls), wa.me (WhatsApp), mailto: (email) and the offer links.
 * Pushes `contact_click` with a method, and `offer_click`, so GTM can send them to GA4.
 * Only the link type and the page path are sent, never the phone number or email address.
 */
export function ClickTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const location = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "body";
      let method = "";
      if (href.startsWith("tel:")) method = "phone";
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) method = "whatsapp";
      else if (href.startsWith("mailto:")) method = "email";
      if (method) {
        track("contact_click", { contact_method: method, link_location: location, page_path: window.location.pathname });
        return;
      }
      if (href.includes("offer=christmas-20")) {
        track("offer_click", { offer_id: "christmas-20", link_location: location, page_path: window.location.pathname });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
