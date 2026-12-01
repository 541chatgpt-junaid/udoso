import Script from "next/script";
import { siteConfig } from "@/config/site";
import { CONSENT_KEY, CONSENT_VERSION } from "@/lib/consent";

/**
 * Google Tag Manager with Google Consent Mode v2.
 * The consent default (everything except necessary storage denied) is set BEFORE gtm.js loads,
 * then any choice saved earlier in this browser is applied. The cookie banner updates it later.
 * GoogleTagManagerNoScript is the <noscript> fallback, placed straight after the opening <body> tag.
 */
export function GoogleTagManagerScript() {
  const id = siteConfig.gtmId;
  if (!id) return null;
  return (
    <Script id="google-tag-manager" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v===${CONSENT_VERSION}){var m=c.marketing?'granted':'denied';gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:m,ad_user_data:m,ad_personalization:m});}}catch(e){}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`}
    </Script>
  );
}

export function GoogleTagManagerNoScript() {
  const id = siteConfig.gtmId;
  if (!id) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${id}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
