import { ownershipFaq, webHow } from "./shared";
import type { LocalPage } from "./types";

/**
 * Keyword cluster: websites for tradesmen, website design for tradesmen, websites for tradespeople,
 * website design for plumbers uk, best website for tradesmen. Not a local page: it serves the whole UK
 * and is linked from the footer services list, so it is not in localPages.
 */
export const websitesForTrades: LocalPage = {
  path: "/websites-for-trades/",
  name: "Websites for Trades",
  place: "United Kingdom",
  basedHere: false,
  serviceType: "Website design for tradespeople",
  parentCrumb: { name: "Services", path: "/services/" },
  meta: {
    title: "Websites for Tradesmen & Trades | udoso Digital Marketing",
    description:
      "Website design for tradesmen across the UK: plumbers, electricians, builders, garages and recovery. Quote forms, call buttons and local SEO, priced in writing.",
    ogTitle: "Websites for Tradesmen | udoso Digital Marketing",
    ogDescription: "Websites for UK trades that turn local searches into calls and quote requests.",
  },
  hero: {
    eyebrow: "For UK Tradespeople",
    h1: "Websites for Tradesmen",
    paragraphs: [
      "udoso Digital Marketing builds websites for tradesmen and trade businesses across the UK. Plumbers, electricians, builders, roofers, locksmiths, garages and recovery firms use them to win more local jobs.",
      "Every site is built for one thing: getting a customer to call, WhatsApp or send a quote request. You get clear service and area pages, photos of your real work and local SEO basics, with the price confirmed in writing.",
    ],
    panelTitle: "Built for trades",
    panel: ["Tap-to-call and WhatsApp", "Quote request form", "Service and area pages", "Photos of your work", "Reviews and accreditations"],
  },
  intro: {
    heading: "Why Trades Need Their Own Website",
    paragraphs: [
      "Directories like Checkatrade, MyBuilder and Bark can bring jobs, but you pay for leads, compete with other trades on the same page and do not own the listing. Your own website is the place customers land when they search your name, check your reviews or look for a trade in their area.",
      "A good trade website does not need to be big. It needs to load fast on a phone, say clearly what you do and where you work, show proof that you are good at it and make it easy to get in touch.",
    ],
  },
  who: {
    heading: "Trades We Build Websites For",
    paragraphs: ["We build for small trade businesses and sole traders, from one van to a growing team:"],
    list: [
      "Plumbers, heating engineers and boiler installers",
      "Electricians and EV charger installers",
      "Builders, roofers, joiners and plasterers",
      "Locksmiths, glaziers and handymen",
      "Garages, MOT centres, tyre fitters and mobile mechanics",
      "Car recovery, breakdown and ECU remapping specialists",
    ],
  },
  includes: {
    heading: "What a Trade Website Includes",
    intro: "Every quote lists the exact pages and features. Most trade websites include the items below.",
    items: [
      { icon: "call", title: "Tap-to-call and WhatsApp", text: "Big, clear buttons on every page, so a customer standing next to a leaking pipe can reach you in one tap." },
      { icon: "clipboard", title: "Quote request form", text: "A short form that asks for the job, postcode and photos, so you can price jobs before you travel." },
      { icon: "layers", title: "Service and area pages", text: "A page for each main service and the towns you cover, written to match how local customers search." },
      { icon: "check", title: "Reviews and accreditations", text: "Show real Google reviews and your memberships, such as Gas Safe, NICEIC, TrustMark or Checkatrade, where you have them." },
      { icon: "pin", title: "Local SEO basics", text: "Business details, structured data and a Google Business Profile link-up, so Google understands where you work." },
      { icon: "chart", title: "Call and enquiry tracking", text: "See how many calls, WhatsApp messages and quote requests the website brings each month." },
    ],
  },
  local: {
    heading: "Built Around How Customers Find Trades",
    paragraphs: [
      "Most people looking for a trade search with a place in mind: \"emergency plumber Bradford\", \"electrician near me\" or \"MOT Leeds\". Google often shows a map with three businesses first, then the normal results. Your website and your Google Business Profile work together to earn those spots.",
      "That is why we plan pages around the jobs you want more of and the areas you really cover. We will never add towns you do not serve just to chase searches.",
    ],
    link: { label: "Local SEO for trades in Bradford", href: "/seo-bradford/" },
  },
  areas: {
    heading: "Where We Work",
    text: "We are based in Bradford and build websites for trades across the UK, including West Yorkshire:",
    list: ["Bradford", "Leeds", "Huddersfield", "Halifax", "Wakefield", "Keighley", "Manchester", "Sheffield", "Birmingham", "London", "Liverpool", "Derby"],
  },
  showDemos: true,
  how: webHow,
  pricing: {
    heading: "How Much Does a Website for Tradesmen Cost?",
    paragraphs: [
      "It depends on how many services and areas you want pages for, and whether you need extras such as online booking or a quote calculator. A simple site for a sole trader costs less than one for a firm covering a whole county.",
      "Your price, what is included and any monthly hosting cost are confirmed in writing before work starts. For a wider guide to UK website prices, read our website cost guide.",
    ],
    factors: ["Number of service and area pages", "Quote form or booking features", "Photos and page writing", "Reviews and accreditation display", "Google Business Profile set-up", "Hosting and support"],
  },
  faqTitle: "Trade Website FAQs",
  faqs: [
    {
      question: "Do I need a website if I'm on Checkatrade or MyBuilder?",
      answer:
        "Directories can bring work, but you pay for leads and compete with other trades on the same page. Your own website is where customers check you out, it builds your name rather than the directory's, and it can link to your directory reviews.",
    },
    {
      question: "What is the best website for tradesmen?",
      answer:
        "The best website for a tradesman is fast on mobile, shows your services and areas clearly, has real photos and reviews, and puts call and quote buttons on every page. Fancy features matter much less than those basics.",
    },
    {
      question: "Can I update the website myself?",
      answer: "Yes, if you want to. We can set up easy editing for photos, reviews and offers, or make updates for you as part of support.",
    },
    {
      question: "Will my website show on Google?",
      answer: "Every website includes local SEO basics and is submitted to Google Search Console, but no one can guarantee rankings. Ongoing SEO and a strong Google Business Profile help most.",
      link: { href: "/services/seo/", label: "Explore SEO" },
    },
    {
      question: "How much does a trade website cost?",
      answer: "It depends on pages and features. Read our UK website cost guide for typical market ranges, or send us your requirements for a written quote.",
      link: { href: "/blog/how-much-does-a-website-cost-uk/", label: "Website cost guide" },
    },
    ownershipFaq,
  ],
  related: {
    heading: "More Ways to Win Trade Jobs",
    items: [
      { icon: "target", title: "Google Ads for Trades", text: "Show up at the top of Google for urgent jobs in the postcodes you choose.", href: "/services/google-ads/", label: "Explore Google Ads" },
      { icon: "search", title: "Local SEO", text: "Help your website and Google Business Profile rank in the areas you cover.", href: "/services/seo/", label: "Explore SEO" },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts for local jobs such as kitchens, bathrooms and driveways.", href: "/services/meta-ads/", label: "Explore Meta Ads" },
      { icon: "chart", title: "Google Ads Cost Guide", text: "What Google Ads really costs a UK trade business, and how to keep it under control.", href: "/blog/google-ads-cost-uk/", label: "Read the guide" },
    ],
  },
  cta: {
    title: "Need a Website for Your Trade Business?",
    text: "Tell us your trade, the jobs you want more of and the areas you cover. We will reply with a simple plan and a written quote.",
  },
};
