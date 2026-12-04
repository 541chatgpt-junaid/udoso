/**
 * /web-design-bradford/ page copy. This file is the source of truth for the page text.
 * udoso is based at the Bradford address in src/config/site.ts, so this is a
 * real local page, not a city-swap page. Do not add prices, timelines, ranking claims, results,
 * reviews, team claims or client names that are not real and approved.
 */
import type { IconKey } from "@/components/Icon";
import type { FAQ } from "./services";

export const bradfordMeta = {
  title: "Web Design Bradford | Websites & Local SEO | udoso",
  description:
    "Bradford web design for local businesses: mobile-friendly websites with call and WhatsApp buttons, local SEO basics and a written quote. Based in Bradford.",
  ogTitle: "Web Design Bradford | udoso",
  ogDescription:
    "Mobile-friendly websites for Bradford and West Yorkshire businesses, built to turn local searches into calls and enquiries.",
  path: "/web-design-bradford/",
};

export const bradfordHero = {
  eyebrow: "Bradford, West Yorkshire",
  h1: "Web Design Bradford",
  paragraphs: [
    "udoso is a web design and digital marketing agency based in Bradford. We build mobile-friendly websites for local businesses that want more calls, WhatsApp messages and enquiries.",
    "Every website is planned around the searches your customers use, with clear contact buttons and local SEO basics built in from day one. Your price is confirmed in writing before work starts.",
  ],
  primary: { label: "Get a Quote", href: "/contact/" },
  secondary: { label: "See Websites We Built", href: "#demos-title" },
  panel: [
    "Mobile-friendly design",
    "Call and WhatsApp buttons",
    "Local SEO setup",
    "Google Business Profile link-up",
    "You own your domain and website",
  ],
  panelAlt: "What is included in a udoso Bradford website",
};

export const bradfordDirect = {
  heading: "Websites Built for Bradford Customers",
  paragraphs: [
    "Most local customers find a business on their phone. They search, look at two or three websites, and call the one that looks clear and trustworthy. A website that loads slowly, hides the phone number or does not say which areas you cover loses that call.",
    "We design each page so a visitor can see what you do, where you work and how to contact you within a few seconds. Pages are written in plain English, set up for Google and tested on mobile before launch.",
  ],
};

export const bradfordWho = {
  heading: "Who We Build Websites For",
  paragraphs: [
    "We work with small and growing businesses across Bradford and the surrounding areas, including Shipley, Bingley, Keighley, Ilkley, Leeds, Halifax and Huddersfield. Most of our work is with service businesses whose customers search before they call.",
  ],
  sectors: [
    "Trades: builders, plumbers, electricians, roofers and locksmiths",
    "Motor trade: garages, car recovery, tyre fitting, ECU remapping and car sales",
    "Food: takeaways, restaurants and cafés",
    "Beauty and health: salons, clinics and dental practices",
    "Local services: cleaners, removals, tutors and consultants",
    "Shops and online sellers that need a simple online store",
  ],
};

export const bradfordIncludes = {
  heading: "What a udoso Website Includes",
  intro:
    "Every quote lists the exact pages and features before work starts. Most Bradford business websites include the items below.",
  items: [
    {
      icon: "phone" as IconKey,
      title: "Mobile-first design",
      text: "Pages are designed for phones first, then tablets and desktops, so local customers can read and act quickly.",
    },
    {
      icon: "call" as IconKey,
      title: "Call and WhatsApp buttons",
      text: "Clear buttons let customers call or message you in one tap, from every page.",
    },
    {
      icon: "pin" as IconKey,
      title: "Local SEO basics",
      text: "Page titles, headings, local business details and structured data that help Google understand your services and the areas you cover.",
    },
    {
      icon: "search" as IconKey,
      title: "Google Business Profile link-up",
      text: "Your website and Google Business Profile point to each other with the same business details, where you give us access.",
    },
    {
      icon: "chart" as IconKey,
      title: "Enquiry tracking",
      text: "Calls, WhatsApp clicks and form messages can be tracked in Google Analytics so you can see what the website brings in.",
    },
    {
      icon: "code" as IconKey,
      title: "Fast, secure set-up",
      text: "Secure hosting, an SSL certificate and image settings that keep pages quick to load. Your domain stays in your name.",
    },
  ],
};

export const bradfordLocal = {
  heading: "Local SEO Built In",
  paragraphs: [
    "A good website is only half of the job. People in Bradford need to find it when they search for your service. We set up every new website with the technical and local basics that Google looks for: clear service pages, the areas you really serve, consistent business details and a sitemap submitted to Google Search Console.",
    "If you want ongoing work to improve your Google visibility after launch, our SEO service covers keyword research, page improvements and monthly reports. No honest agency can guarantee rankings, and we do not.",
  ],
  link: { label: "Explore SEO Services", href: "/services/seo/" },
};

export const bradfordHow = {
  heading: "How It Works",
  steps: [
    {
      number: "1.",
      title: "Tell us about your business",
      text: "Send your business name, services, the areas you cover and any website you like. A short WhatsApp message is enough to start.",
    },
    {
      number: "2.",
      title: "Get a written plan and price",
      text: "We list the pages, features and timeline in writing. Nothing starts until you are happy with the plan.",
    },
    {
      number: "3.",
      title: "We design and build",
      text: "You see the design before launch and can ask for changes. We write or tidy the page text with you.",
    },
    {
      number: "4.",
      title: "Launch and check",
      text: "We launch, connect Google Search Console and Analytics, and check calls, forms and buttons on real phones.",
    },
  ],
};

export const bradfordPricing = {
  heading: "How Much Does a Website Cost in Bradford?",
  paragraphs: [
    "The price depends on what your business needs. A simple five-page website for a local trade costs less than a website with online booking, payments or many service and location pages.",
    "We do not use hidden fees. Your price, what is included and any monthly costs such as hosting are confirmed in writing before work starts.",
  ],
  listTitle: "What affects your quote:",
  factors: [
    "Number of pages",
    "Design and branding needs",
    "Features such as booking, payments or quote forms",
    "Who writes the page text",
    "Local SEO and Google Business Profile scope",
    "Hosting and ongoing support",
  ],
};

export const bradfordFaqs: FAQ[] = [
  {
    question: "Are you based in Bradford?",
    answer:
      "Yes. udoso is based at 6 Club Street, Bradford BD7 2PB. Most updates and meetings are handled by phone, WhatsApp or video call, which keeps projects quick for busy business owners.",
  },
  {
    question: "How much does a website cost in Bradford?",
    answer:
      "It depends on the number of pages and the features you need. Send us your requirements and we will confirm the price in writing before work starts.",
    link: { href: "/contact/", label: "Get a Quote" },
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A simple business website takes less time than a website with booking or payment features. We confirm your timeline in writing before the project starts.",
  },
  {
    question: "Will my website rank on Google?",
    answer:
      "Every website is built with SEO basics, but no one can guarantee Google rankings. Rankings depend on your competition, your content and ongoing work. Our SEO service can help after launch.",
    link: { href: "/services/seo/", label: "Explore SEO" },
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We can check your current website, keep what works and rebuild what does not. If a few fixes are enough, we will tell you.",
  },
  {
    question: "Do you work with businesses outside Bradford?",
    answer:
      "Yes. We work with businesses across West Yorkshire and the rest of the UK. All work and reports can be handled online.",
  },
  {
    question: "Will I own my website and domain?",
    answer:
      "Yes. Your domain, website content and business accounts stay under your control. We set everything up openly, so you always know what you own.",
  },
];

export const bradfordRelated = {
  heading: "Other Services for Bradford Businesses",
  items: [
    {
      icon: "search" as IconKey,
      title: "SEO",
      text: "Technical fixes, page improvements and local SEO to help customers find you on Google.",
      link: { label: "Explore SEO", href: "/services/seo/" },
    },
    {
      icon: "target" as IconKey,
      title: "Google Ads",
      text: "Search adverts shown to people in Bradford who are looking for your service now.",
      link: { label: "Explore Google Ads", href: "/services/google-ads/" },
    },
    {
      icon: "megaphone" as IconKey,
      title: "Meta Ads",
      text: "Facebook and Instagram adverts aimed at local enquiries and calls.",
      link: { label: "Explore Meta Ads", href: "/services/meta-ads/" },
    },
    {
      icon: "phone" as IconKey,
      title: "Mobile App Development",
      text: "Simple iOS and Android apps for booking, ordering and customer contact.",
      link: { label: "Explore Mobile Apps", href: "/services/mobile-app-development/" },
    },
  ],
};
