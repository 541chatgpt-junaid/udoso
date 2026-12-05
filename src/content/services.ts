/**
 * Service content. Homepage card copy comes from udoso-homepage-content.md.
 * TODO (client approval): the detailed service page copy (intro, process and FAQs)
 * is starter copy written in the same simple style. Review and approve before launch.
 * Do not add prices, timelines, guarantees or results without real proof.
 */

export type IconName = "code" | "phone" | "search" | "target" | "megaphone";

export type FAQ = { question: string; answer: string; link?: { href: string; label: string } };

export type Service = {
  slug: string;
  path: string;
  name: string;
  /** H3 on the homepage */
  heading: string;
  /** H1 on the service page */
  h1: string;
  anchor: string;
  cta: string;
  icon: IconName;
  summary: string;
  /** Short homepage card copy. */
  card: { title: string; text: string; points: string[]; cta: string };
  intro: string[];
  includes: string[];
  process: { title: string; text: string }[];
  faqs: FAQ[];
  related: string[];
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const services: Service[] = [
  {
    slug: "web-development",
    path: "/services/web-development/",
    name: "Web Development",
    heading: "Web Development Services UK",
    h1: "Web Development Services UK",
    anchor: "web development services UK",
    cta: "Explore Web Development",
    icon: "code",
    summary:
      "We build fast, mobile-friendly websites that turn visitors into calls and enquiries. Your website will load quickly, look professional on every device, and make it easy for customers to contact you.",
    card: {
      title: "Web Development",
      text: "Fast, mobile-friendly websites that turn visitors into calls and enquiries.",
      points: ["Business websites", "Mobile-friendly design", "Call and WhatsApp buttons"],
      cta: "Explore Web Development",
    },
    intro: [
      "We build fast, mobile-friendly websites that turn visitors into calls and enquiries.",
      "Your website will load quickly, look professional on every device, and make it easy for customers to contact you.",
    ],
    includes: [
      "Business websites and landing pages",
      "Mobile-friendly, fast-loading design",
      "Call, WhatsApp and contact buttons",
      "Basic on-page SEO setup",
    ],
    process: [
      { title: "Tell us your goal", text: "Share what your business does and what you want your website to do." },
      { title: "Plan and price", text: "We plan your pages and features, then confirm the price and timeline in writing." },
      { title: "Design and build", text: "We design, build and test your website. You review it before it goes live." },
      { title: "Launch and improve", text: "We launch your website, track enquiries and improve the pages that matter most." },
    ],
    faqs: [
      {
        question: "Will my website work on mobile phones?",
        answer: "Yes. Every website we build is mobile-friendly and tested on phones, tablets and desktops.",
      },
      {
        question: "Can you add call and WhatsApp buttons to my website?",
        answer: "Yes. We add clear call, WhatsApp and contact buttons, so customers can reach you in one tap.",
      },
      {
        question: "Do you set up SEO on new websites?",
        answer:
          "Yes. Every website includes basic on-page SEO setup, such as page titles, descriptions and headings. For ongoing growth on Google, we also offer SEO services.",
        link: { href: "/services/seo/", label: "SEO services UK" },
      },
    ],
    related: ["seo", "google-ads", "mobile-app-development"],
    metaTitle: "Web Development Services UK | udoso Digital Marketing",
    metaDescription:
      "udoso Digital Marketing builds fast, mobile-friendly websites for UK businesses, with call, WhatsApp and contact buttons and basic on-page SEO. Get a clear quote.",
    serviceType: "Web development",
    image: {
      src: "/images/web-development-services-uk.webp",
      alt: "Website design on laptop and mobile for a UK business",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "mobile-app-development",
    path: "/services/mobile-app-development/",
    name: "Mobile App Development",
    heading: "Mobile App Development Services UK",
    h1: "Mobile App Development Services UK",
    anchor: "mobile app development UK",
    cta: "Explore Mobile App Development",
    icon: "phone",
    summary:
      "We design and build mobile apps for iOS and Android. Your app will be simple to use, fast to load, and built around the actions your customers need most.",
    card: {
      title: "Mobile App Development",
      text: "Simple iOS and Android apps for booking, ordering and customer contact.",
      points: ["iOS and Android apps", "Booking and ordering", "Launch support"],
      cta: "Explore Mobile App Development",
    },
    intro: [
      "We design and build mobile apps for iOS and Android.",
      "Your app will be simple to use, fast to load, and built around the actions your customers need most.",
    ],
    includes: [
      "iOS and Android app development",
      "Simple, clear app design",
      "Booking, ordering and contact features",
      "App store launch support",
    ],
    process: [
      { title: "Tell us your goal", text: "Tell us who will use your app and what they need to do in it." },
      { title: "Plan key features", text: "We plan the key features first and confirm the price and timeline in writing." },
      { title: "Design, build and test", text: "We design and build your app, then test it on iOS and Android devices." },
      { title: "Launch and improve", text: "We support your app store launch, then improve the app based on real use." },
    ],
    faqs: [
      {
        question: "Do you build apps for iOS and Android?",
        answer:
          "Yes. We build mobile apps for both iOS and Android. We plan the key features first, so your app stays simple, fast and useful.",
      },
      {
        question: "Can my app take bookings or orders?",
        answer: "Yes. We can add booking, ordering and contact features, based on what your customers need most.",
      },
      {
        question: "Will you help publish my app on the app stores?",
        answer: "Yes. We support your app store launch, including preparing your store listing and submitting the app for review.",
      },
    ],
    related: ["web-development", "meta-ads"],
    metaTitle: "Mobile App Development UK | udoso Digital Marketing",
    metaDescription:
      "udoso Digital Marketing designs and builds simple, fast iOS and Android apps for UK businesses, with booking, ordering and contact features and app store launch support.",
    serviceType: "Mobile app development",
    image: {
      src: "/images/mobile-app-development-uk.webp",
      alt: "Mobile app screens for iOS and Android users",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "seo",
    path: "/services/seo/",
    name: "SEO",
    heading: "SEO Services UK",
    h1: "SEO Services UK",
    anchor: "SEO services UK",
    cta: "Explore SEO Services",
    icon: "search",
    summary:
      "SEO helps your business appear on Google when customers search for your services. We fix technical issues, improve your pages, and target the searches that bring real enquiries.",
    card: {
      title: "SEO",
      text: "SEO that helps your business appear on Google for the right searches.",
      points: ["Technical SEO fixes", "Keyword research", "Monthly reports"],
      cta: "Explore SEO",
    },
    intro: [
      "SEO helps your business appear on Google when customers search for your services.",
      "We fix technical issues, improve your pages, and target the searches that bring real enquiries.",
    ],
    includes: [
      "Technical SEO checks and fixes",
      "Keyword and competitor research",
      "Service and location page optimisation",
      "Clear monthly progress reports",
    ],
    process: [
      { title: "Check your website", text: "We check your website for technical issues and see where you appear on Google." },
      { title: "Research and plan", text: "We research keywords and competitors, then share a clear plan and price in writing." },
      { title: "Fix and improve", text: "We fix technical issues first, then improve your service and location pages." },
      { title: "Report every month", text: "We track progress and send a clear monthly report with the next steps." },
    ],
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "SEO is a long-term service, and results depend on your market and competition. We fix technical issues first, then improve content and track progress every month.",
      },
      {
        question: "What is technical SEO?",
        answer:
          "Technical SEO means fixing the parts of your website that Google reads, such as speed, mobile issues, broken links and page structure. It helps Google find and understand your pages.",
      },
      {
        question: "Do you help with local SEO and Google Business Profile?",
        answer:
          "Yes. We optimise your service pages, location content and Google Business Profile, so nearby customers can find you on Google and Google Maps.",
      },
    ],
    related: ["web-development", "google-ads"],
    metaTitle: "SEO Services UK | Technical & Local SEO | udoso Digital Marketing",
    metaDescription:
      "udoso Digital Marketing offers SEO services for UK businesses: technical SEO fixes, keyword research, service and location page optimisation, and clear monthly reports.",
    serviceType: "Search engine optimisation",
    image: {
      src: "/images/seo-services-uk-google-growth.webp",
      alt: "Google search growth chart for SEO services in the UK",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "google-ads",
    path: "/services/google-ads/",
    name: "Google Ads",
    heading: "Google Ads Services UK",
    h1: "Google Ads Services UK",
    anchor: "Google Ads agency UK",
    cta: "Explore Google Ads",
    icon: "target",
    summary:
      "Google Ads puts your business in front of people who are ready to buy. We set up and manage campaigns that target the right searches, the right locations and the right budget.",
    card: {
      title: "Google Ads",
      text: "Google Ads campaigns that reach people who are ready to buy.",
      points: ["Campaign setup", "Location targeting", "Conversion tracking"],
      cta: "Explore Google Ads",
    },
    intro: [
      "Google Ads puts your business in front of people who are ready to buy.",
      "We set up and manage campaigns that target the right searches, the right locations and the right budget.",
    ],
    includes: [
      "Search campaign setup and management",
      "Keyword and ad copy testing",
      "Location and budget targeting",
      "Conversion tracking and reporting",
    ],
    process: [
      { title: "Tell us your goal", text: "Tell us your services, your area and the budget you want to work with." },
      { title: "Plan and set up", text: "We plan keywords, locations and tracking, and confirm our fee in writing." },
      { title: "Launch and test", text: "We launch your campaigns and test keywords and ad copy." },
      { title: "Measure and improve", text: "We track calls and leads, then move budget to what works best." },
    ],
    faqs: [
      {
        question: "Should I choose Google Ads or Meta Ads?",
        answer:
          "Choose Google Ads when people already search for your service. Choose Meta Ads when you want to reach new customers on Facebook and Instagram before they search.",
        link: { href: "/services/meta-ads/", label: "Meta Ads services UK" },
      },
      {
        question: "Is ad spend included in your fee?",
        answer:
          "No. Your ad spend is paid directly to Google. Our management fee is separate, and we help you choose a budget that fits your goals.",
      },
      {
        question: "Can I show my ads only in my local area?",
        answer: "Yes. We can target your ads to chosen towns, cities or a set distance around your business.",
      },
    ],
    related: ["seo", "meta-ads", "web-development"],
    metaTitle: "Google Ads Agency UK | udoso Digital Marketing",
    metaDescription:
      "udoso Digital Marketing sets up and manages Google Ads search campaigns for UK businesses, with location and budget targeting, ad testing and conversion tracking.",
    serviceType: "Google Ads management",
    image: {
      src: "/images/google-ads-management-uk.webp",
      alt: "Google Ads campaign results on a laptop screen",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "meta-ads",
    path: "/services/meta-ads/",
    name: "Meta Ads",
    heading: "Meta Ads Services UK",
    h1: "Meta Ads Services UK",
    anchor: "Meta Ads agency UK",
    cta: "Explore Meta Ads",
    icon: "megaphone",
    summary:
      "Meta Ads help you reach new customers on Facebook and Instagram. We create clear adverts, target the right audience, and test what brings the best leads for your budget.",
    card: {
      title: "Meta Ads",
      text: "Facebook and Instagram ads that bring new leads for your budget.",
      points: ["Audience targeting", "Ad creative testing", "Lead tracking"],
      cta: "Explore Meta Ads",
    },
    intro: [
      "Meta Ads help you reach new customers on Facebook and Instagram.",
      "We create clear adverts, target the right audience, and test what brings the best leads for your budget.",
    ],
    includes: [
      "Facebook and Instagram ad campaigns",
      "Audience research and targeting",
      "Ad creative and copy testing",
      "Lead tracking and reporting",
    ],
    process: [
      { title: "Tell us your goal", text: "Tell us who your customers are and what you want them to do." },
      { title: "Research and plan", text: "We research your audience, plan your adverts and confirm our fee in writing." },
      { title: "Create and launch", text: "We create clear adverts and launch them on Facebook and Instagram." },
      { title: "Test and improve", text: "We test creative and copy, track leads and keep what works best." },
    ],
    faqs: [
      {
        question: "Can my adverts run on both Facebook and Instagram?",
        answer:
          "Yes. Both are managed through Meta. We can show your adverts on Facebook, Instagram or both, depending on where your customers spend time.",
      },
      {
        question: "Is ad spend included in your fee?",
        answer:
          "No. Your ad spend is paid directly to Meta. Our management fee is separate, and we help you choose a budget that fits your goals.",
      },
      {
        question: "How do I know if my Meta Ads are working?",
        answer: "We set up lead tracking and send clear reports that show the leads, the cost and what changed.",
      },
    ],
    related: ["google-ads", "web-development"],
    metaTitle: "Meta Ads UK | Facebook & Instagram | udoso Digital Marketing",
    metaDescription:
      "udoso Digital Marketing runs Facebook and Instagram ad campaigns for UK businesses, with audience targeting, creative testing and clear lead tracking and reports.",
    serviceType: "Meta Ads management",
    image: {
      src: "/images/meta-ads-facebook-instagram-uk.webp",
      alt: "Facebook and Instagram adverts on a mobile phone",
      width: 1200,
      height: 800,
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
