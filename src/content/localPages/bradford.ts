import { guaranteeFaq, ownershipFaq, relatedFromSeo, relatedFromWeb, seoHow, seoIncludesLocal, seoPricingLocal, webHow, webIncludes, webPricing } from "./shared";
import { mtPackages } from "../metaAdsPage";
import type { LocalPage } from "./types";

const bradfordAreas = [
  "Bradford city centre",
  "Shipley",
  "Saltaire",
  "Bingley",
  "Keighley",
  "Ilkley",
  "Baildon",
  "Thornton",
  "Queensbury",
  "Idle",
  "Eccleshill",
  "Wibsey",
];

/** Keyword cluster: web design bradford, web design agency/company bradford, website designer/developer bradford. */
export const webDesignBradford: LocalPage = {
  path: "/web-design-bradford/",
  name: "Web Design Bradford",
  place: "Bradford",
  basedHere: true,
  serviceType: "Website design and development",
  meta: {
    title: "Web Design Bradford & Local SEO | udoso Digital Marketing",
    description:
      "Bradford web design for local businesses: mobile-friendly websites with call and WhatsApp buttons, local SEO basics and a written quote. Based in Bradford.",
    ogTitle: "Web Design Bradford & Local SEO | udoso Digital Marketing",
    ogDescription: "Mobile-friendly websites for Bradford and West Yorkshire businesses, built to turn local searches into calls and enquiries.",
  },
  hero: {
    eyebrow: "Bradford, West Yorkshire",
    h1: "Web Design Bradford",
    paragraphs: [
      "udoso Digital Marketing is a web design and digital marketing agency based in Bradford. We build mobile-friendly websites for local businesses that want more calls, WhatsApp messages and enquiries.",
      "Every website is planned around the searches your customers use, with clear contact buttons and local SEO basics built in from day one. Your price is confirmed in writing before work starts.",
    ],
    panelTitle: "Included",
    panel: ["Mobile-friendly design", "Call and WhatsApp buttons", "Local SEO setup", "Google Business Profile link-up", "You own your domain and website"],
  },
  intro: {
    heading: "Websites Built for Bradford Customers",
    paragraphs: [
      "Most local customers find a business on their phone. They search, look at two or three websites, and call the one that looks clear and trustworthy. A website that loads slowly, hides the phone number or does not say which areas you cover loses that call.",
      "We design each page so a visitor can see what you do, where you work and how to contact you within a few seconds. Pages are written in plain English, set up for Google and tested on mobile before launch.",
    ],
  },
  who: {
    heading: "Who We Build Websites For",
    paragraphs: [
      "We work with small and growing businesses across Bradford and the surrounding areas. Most are service businesses whose customers search before they call.",
    ],
    list: [
      "Trades: builders, plumbers, electricians, roofers and locksmiths",
      "Motor trade: garages, car recovery, tyre fitting, ECU remapping and car sales",
      "Food: takeaways, restaurants and cafés",
      "Beauty and health: salons, clinics and dental practices",
      "Local services: cleaners, removals, tutors and consultants",
      "Shops and online sellers that need a simple online store",
    ],
  },
  includes: webIncludes("Bradford"),
  local: {
    heading: "Local SEO Built In",
    paragraphs: [
      "A good website is only half of the job. People in Bradford need to find it when they search for your service. We set up every new website with the technical and local basics that Google looks for: clear service pages, the areas you really serve, consistent business details and a sitemap submitted to Google Search Console.",
      "If you want ongoing work to improve your Google visibility after launch, our Bradford SEO service covers keyword research, page improvements, your Google Business Profile and monthly reports.",
    ],
    link: { label: "Explore SEO in Bradford", href: "/seo-bradford/" },
  },
  areas: {
    heading: "Areas We Cover Around Bradford",
    text: "We are based in Bradford (BD7) and work with businesses across the district, including:",
    list: bradfordAreas,
  },
  showDemos: true,
  how: webHow,
  pricing: webPricing("Bradford"),
  faqTitle: "Bradford Web Design FAQs",
  faqs: [
    {
      question: "Are you based in Bradford?",
      answer:
        "Yes. udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB. Most updates and meetings are handled by phone, WhatsApp or video call, which keeps projects quick for busy business owners.",
    },
    {
      question: "How much does a website cost in Bradford?",
      answer: "It depends on the number of pages and the features you need. Send us your requirements and we will confirm the price in writing before work starts.",
      link: { href: "/contact/", label: "Get a Quote" },
    },
    {
      question: "How long does it take to build a website?",
      answer: "A simple business website takes less time than a website with booking or payment features. We confirm your timeline in writing before the project starts.",
    },
    {
      question: "Will my website rank on Google?",
      answer:
        "Every website is built with SEO basics, but no one can guarantee Google rankings. Rankings depend on your competition, your content and ongoing work. Our SEO service can help after launch.",
      link: { href: "/seo-bradford/", label: "SEO in Bradford" },
    },
    {
      question: "Can you redesign my existing website?",
      answer: "Yes. We can check your current website, keep what works and rebuild what does not. If a few fixes are enough, we will tell you.",
    },
    {
      question: "Do you work with businesses outside Bradford?",
      answer: "Yes. We work with businesses across West Yorkshire and the rest of the UK. All work and reports can be handled online.",
      link: { href: "/web-design-west-yorkshire/", label: "Areas we cover" },
    },
    ownershipFaq,
  ],
  related: { heading: "Other Services for Bradford Businesses", items: relatedFromWeb },
  cta: {
    title: "Need a Website for Your Bradford Business?",
    text: "Send your business name, services and the areas you cover. We will reply with a simple plan and a written quote.",
  },
};

/** Keyword cluster: seo bradford, seo agency/company/services bradford, local seo bradford, bradford seo consultant. */
export const seoBradford: LocalPage = {
  path: "/seo-bradford/",
  name: "SEO Bradford",
  place: "Bradford",
  basedHere: true,
  serviceType: "Search engine optimisation",
  meta: {
    title: "SEO Bradford | Local SEO Agency | udoso Digital Marketing",
    description:
      "Local SEO in Bradford: technical fixes, keyword mapping, Google Business Profile and citations, with plain-English monthly reports. Bradford-based agency.",
    ogTitle: "SEO Bradford | Local SEO Agency | udoso Digital Marketing",
    ogDescription: "Bradford-based SEO for local businesses: technical fixes, Google Business Profile, local pages and honest monthly reporting.",
  },
  hero: {
    eyebrow: "Bradford SEO Agency",
    h1: "SEO Bradford",
    paragraphs: [
      "udoso Digital Marketing is a Bradford-based SEO agency for local businesses. We help your website and Google Business Profile show up when people in Bradford search for what you do.",
      "We start with an audit and a keyword map, fix what holds your website back, and report every month in plain English. No one can guarantee rankings, and we never promise them.",
    ],
    panelTitle: "Bradford SEO plan",
    panel: ["Technical SEO audit", "Local keyword map", "Service and area pages", "Google Business Profile", "Monthly reports"],
  },
  intro: {
    heading: "Why Local SEO Matters in Bradford",
    paragraphs: [
      "When someone in Bradford searches for a plumber, a garage or a takeaway, Google usually shows a map with three businesses first, then the normal results. The businesses in those spots get most of the calls.",
      "Local SEO is the work that helps you earn those places: a website that clearly explains your services and areas, a complete Google Business Profile, consistent business details across the web and steady reviews from real customers.",
    ],
  },
  who: {
    heading: "Who Our Bradford SEO Is For",
    paragraphs: [
      "Our SEO service suits Bradford businesses that already have customers searching for their service and want a steady flow of enquiries without paying for every click.",
    ],
    list: [
      "Trades and home services covering Bradford postcodes",
      "Garages, MOT centres, recovery and tyre businesses",
      "Clinics, dentists, salons and other appointment-based businesses",
      "Restaurants, takeaways and cafés",
      "Professional services such as accountants and solicitors",
      "Local shops with an online store",
    ],
  },
  includes: seoIncludesLocal("Bradford"),
  local: {
    heading: "Our Approach to Bradford SEO",
    paragraphs: [
      "Bradford is a big district. A customer in Keighley searches differently from one in the city centre, and Google treats them differently too. We look at where your real customers are and build pages only for the areas you actually serve, so each page has a clear job and a real reason to rank.",
      "If your website itself is slow, hard to use or missing key pages, we will tell you first. Sometimes the best SEO step is fixing the website.",
    ],
    link: { label: "See our Bradford web design", href: "/web-design-bradford/" },
  },
  areas: {
    heading: "Areas We Cover",
    text: "We are based in Bradford (BD7) and help businesses rank across the district, including:",
    list: bradfordAreas,
  },
  showDemos: false,
  how: seoHow,
  pricing: seoPricingLocal("Bradford"),
  faqTitle: "Bradford SEO FAQs",
  faqs: [
    {
      question: "How long does SEO take for a Bradford business?",
      answer:
        "It depends on your competition and your website's starting point. Technical fixes and Google Business Profile changes can be made quickly, but ranking changes build over months. We report progress every month.",
    },
    guaranteeFaq,
    {
      question: "What is local SEO?",
      answer:
        "Local SEO helps your business appear for searches with a place in them, or searches Google treats as local, such as \"plumber near me\". It covers your website, your Google Business Profile, directory listings and reviews.",
    },
    {
      question: "Do you work on my Google Business Profile?",
      answer:
        "Yes, where you give us access and it is included in your plan. We improve categories, services, photos and posts, and help you ask happy customers for reviews.",
    },
    {
      question: "Is link building included?",
      answer: "Local citations are included where your plan says so. Wider link building is only included if your written plan confirms it, with the method explained first.",
    },
    {
      question: "Are you based in Bradford?",
      answer: "Yes. udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB, and works with businesses across Bradford, West Yorkshire and the UK.",
    },
  ],
  related: { heading: "Other Services for Bradford Businesses", items: relatedFromSeo },
  cta: {
    title: "Want More Bradford Customers From Google?",
    text: "Send your website and the areas you serve. We will check the simplest SEO starting point and confirm the price in writing.",
  },
};

/** Keyword cluster: digital marketing agency bradford, digital marketing bradford, (google ads / meta ads bradford). */
export const digitalMarketingBradford: LocalPage = {
  path: "/digital-marketing-agency-bradford/",
  name: "Digital Marketing Bradford",
  place: "Bradford",
  basedHere: true,
  serviceType: "Digital marketing",
  meta: {
    title: "Digital Marketing Agency Bradford | udoso Digital Marketing",
    description:
      "Bradford digital marketing agency for small businesses: websites, SEO, Google Ads and Meta Ads planned together, with written quotes and simple reports.",
    ogTitle: "Digital Marketing Agency Bradford | udoso Digital Marketing",
    ogDescription: "Websites, SEO, Google Ads and Meta Ads for Bradford businesses, planned together and reported in plain English.",
  },
  hero: {
    eyebrow: "Bradford, West Yorkshire",
    h1: "Digital Marketing Agency in Bradford",
    paragraphs: [
      "udoso Digital Marketing is a Bradford digital marketing agency for small and growing businesses. We bring your website, Google visibility and online adverts together into one simple plan.",
      "You get one point of contact, a written plan and price, and reports that show calls, messages and enquiries rather than jargon.",
    ],
    panelTitle: "Services in Bradford",
    panel: ["Web design and development", "SEO and local SEO", "Google Ads management", "Facebook and Instagram ads", "Mobile apps"],
  },
  intro: {
    heading: "One Plan Instead of Five Suppliers",
    paragraphs: [
      "Many Bradford businesses pay one person for the website, another for ads and nobody for Google rankings. The pieces do not talk to each other, and it is hard to tell what actually brings in work.",
      "We plan everything around one goal, usually more calls or enquiries, and choose the channels that fit your budget. A new business might start with a website and Google Ads; an established one might focus on SEO and reviews.",
    ],
  },
  who: {
    heading: "Which Service Fits Your Business?",
    paragraphs: ["We will recommend the simplest starting point. As a rough guide:"],
    list: [
      "No website or an old one: start with web design",
      "Customers already search for you: SEO and Google Business Profile",
      "You need enquiries this month: Google Ads",
      "Your offer is visual or seasonal: Meta Ads on Facebook and Instagram",
      "Customers book or order often: a simple mobile app",
    ],
  },
  includes: {
    heading: "Our Bradford Digital Marketing Services",
    intro: "Each service can be booked on its own or combined in one plan.",
    items: [
      { icon: "code", title: "Web design", text: "Mobile-friendly websites with call and WhatsApp buttons and SEO basics built in." },
      { icon: "search", title: "SEO", text: "Technical fixes, local keyword mapping, service pages, Google Business Profile and citations." },
      { icon: "target", title: "Google Ads", text: "Search campaigns targeted to Bradford postcodes, with call and form tracking set up properly." },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts aimed at local people, with lead forms or WhatsApp messages." },
      { icon: "phone", title: "Mobile apps", text: "Simple iOS and Android apps for booking, ordering and loyalty." },
      { icon: "chart", title: "Tracking and reports", text: "Google Analytics and conversion tracking, so you can see which channel brings each enquiry." },
    ],
  },
  local: {
    heading: "Marketing That Fits Bradford",
    paragraphs: [
      "Bradford is a city of independent businesses, family firms and strong local communities. Word of mouth still matters, so we focus on the things that turn a recommendation into a call: a clear website, good Google reviews and adverts that reach people in the right postcodes.",
      "Google and Meta ad spend is paid directly by you to Google and Meta, separate from our fees, so you always see exactly what is spent.",
    ],
    link: { label: "Bradford web design", href: "/web-design-bradford/" },
  },
  areas: {
    heading: "Areas We Cover",
    text: "We are based in Bradford (BD7) and work with businesses across the district and West Yorkshire, including:",
    list: bradfordAreas,
  },
  showDemos: true,
  how: {
    heading: "How It Works",
    steps: [
      { title: "Tell us your goal", text: "More calls, bookings or online sales: tell us what matters and your rough budget." },
      { title: "Get a written plan", text: "We recommend the channels that fit and confirm scope and price in writing." },
      { title: "We set it up", text: "Website, tracking, campaigns and profiles are built and checked before anything goes live." },
      { title: "Measure and improve", text: "Simple monthly reports show calls, leads and next steps." },
    ],
  },
  pricing: {
    heading: "How Much Does Digital Marketing Cost in Bradford?",
    paragraphs: [
      "It depends on which services you need and how much work each one involves. Ads management fees are separate from your ad spend, which goes directly to Google or Meta.",
      "Your quote lists every service, any monthly fee and what is included before work starts.",
    ],
    factors: ["Which services you need", "Website size and condition", "Competition in your market", "Ad budget and number of campaigns", "Reporting and tracking needs", "One-off or monthly support"],
  },
  faqTitle: "Bradford Digital Marketing FAQs",
  faqs: [
    {
      question: "What does a digital marketing agency do?",
      answer:
        "A digital marketing agency helps businesses get customers online. That usually means building or improving the website, helping it show on Google, running adverts on Google, Facebook and Instagram, and tracking what brings in enquiries.",
    },
    {
      question: "Should I choose SEO or Google Ads first?",
      answer: "Choose Google Ads when you need enquiries soon and have an ad budget. Choose SEO for visibility that builds over time. Many businesses start with both and lean on SEO as it grows.",
    },
    {
      question: "Is ad spend included in your fee?",
      answer: "No. Ad spend is paid directly to Google or Meta and is separate from our management fee. Both are shown clearly in your quote.",
    },
    {
      question: "Do I have to sign a long contract?",
      answer: "Your quote explains the term, notice period and what happens if you stop. We set up accounts in your name so you keep them.",
    },
    {
      question: "Are you based in Bradford?",
      answer: "Yes. udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB, and works with businesses across West Yorkshire and the UK.",
    },
    ownershipFaq,
  ],
  related: {
    heading: "Explore Our Services",
    items: [
      { icon: "code", title: "Web Development", text: "Business websites and landing pages built for mobile.", href: "/services/web-development/", label: "Explore Web Development" },
      { icon: "search", title: "SEO in Bradford", text: "Local SEO for Bradford businesses, reported monthly.", href: "/seo-bradford/", label: "Explore Bradford SEO" },
      { icon: "target", title: "Google Ads", text: "Search adverts for people looking for your service now.", href: "/services/google-ads/", label: "Explore Google Ads" },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts for local enquiries.", href: "/services/meta-ads/", label: "Explore Meta Ads" },
    ],
  },
  cta: {
    title: "Grow Your Bradford Business Online",
    text: "Tell us what you need and your rough budget. We will reply with a simple plan and a written quote.",
  },
};

/**
 * Keyword cluster: google ads bradford, google ads agency bradford, google ads management bradford,
 * ppc bradford, ppc agency bradford, ppc management bradford. Follows the Google Ads page rules:
 * no prices, budgets, results, cost-per-lead or guaranteed enquiries.
 */
export const googleAdsBradford: LocalPage = {
  path: "/google-ads-bradford/",
  name: "Google Ads Bradford",
  place: "Bradford",
  basedHere: true,
  serviceType: "Google Ads management",
  meta: {
    title: "Google Ads & PPC Agency Bradford | udoso Digital Marketing",
    description:
      "Google Ads management for Bradford businesses: keyword research, BD postcode targeting, ad copy, landing page checks and honest reports. Bradford-based.",
    ogTitle: "Google Ads & PPC Agency Bradford | udoso Digital Marketing",
    ogDescription: "Bradford-based Google Ads management: campaigns aimed at the BD postcodes you serve, with ad spend paid to Google separately.",
  },
  hero: {
    eyebrow: "Google Ads in Bradford",
    h1: "Google Ads Management in Bradford",
    paragraphs: [
      "udoso Digital Marketing is a Bradford-based Google Ads and PPC agency. We set up and manage Google Search campaigns that show your business to people in Bradford who are searching for your service right now.",
      "Campaigns are aimed at the BD postcodes and towns you really serve, and our fee is confirmed in writing before launch. Ad spend is paid to Google separately and is not included in our fee.",
    ],
    panelTitle: "Bradford Google Ads plan",
    panel: ["Keyword research for Bradford searches", "BD postcode and town targeting", "Ad copy written for you", "Landing page checks", "Call and form tracking plan"],
  },
  intro: {
    heading: "Be Seen When Bradford Customers Search",
    paragraphs: [
      "SEO takes months to build. Google Ads can put your business at the top of the results while your budget is active and campaigns are running, which makes it a good fit when you need enquiries soon, are launching a new service or want to fill quiet weeks.",
      "The catch is that a badly set-up campaign spends money on the wrong searches. We focus on searches that show real intent, such as \"emergency plumber Bradford\" or \"MOT near me\", and block the ones that waste budget. Google Ads does not guarantee enquiries, sales or a fixed cost per lead, and we will always say so plainly.",
    ],
  },
  who: {
    heading: "Who Google Ads Suits in Bradford",
    paragraphs: ["Google Ads works best for Bradford businesses whose customers search before they call, such as:"],
    list: [
      "Trades and emergency call-outs: plumbers, electricians, locksmiths, roofers",
      "Garages, MOT centres, tyre fitters and vehicle recovery",
      "Clinics, dentists, salons and beauty businesses",
      "Removals, cleaning and home services",
      "Takeaways and restaurants with online ordering",
      "Professional services: solicitors, accountants, driving instructors",
    ],
  },
  includes: {
    heading: "What Our Bradford Google Ads Service Includes",
    intro: "Every quote confirms the exact scope before work starts. Standard management covers the items below.",
    items: [
      { icon: "search", title: "Keyword research", text: "We find the searches Bradford customers use for your services, including town and \"near me\" searches, and add negative keywords to cut wasted clicks." },
      { icon: "pin", title: "Location targeting", text: "Ads are aimed at the BD postcodes and towns you agree, from Bradford city centre to Shipley, Bingley or Keighley, so you do not pay for clicks outside your area." },
      { icon: "chat", title: "Ad copy", text: "Clear headlines and descriptions for each service, with your call button and location shown where Google allows." },
      { icon: "layers", title: "Landing page checks", text: "We check the page matches the ad, loads well on phones and makes calling easy. Page fixes are included only where your written plan confirms them." },
      { icon: "chart", title: "Tracking and reporting", text: "We agree which actions count as conversions, such as calls or forms, and report from your own Google Ads account." },
      { icon: "target", title: "Ongoing management", text: "We review search terms, ads and budget settings and move spend towards the searches that bring in enquiries." },
    ],
  },
  local: {
    heading: "How We Run Google Ads for Bradford",
    paragraphs: [
      "The Bradford district is wide, and a customer in Ilkley rarely wants a tradesperson from Wibsey. We set targeting around the areas you can really reach, and can run separate ads for different towns so each one mentions the right place.",
      "Before launch we check your landing page, set up tracking and agree budget settings with you. After launch, reports show spend, clicks and tracked enquiries from your own account, not copied screenshots or invented numbers.",
    ],
    link: { label: "How much Google Ads costs in the UK", href: "/blog/google-ads-cost-uk/" },
  },
  areas: {
    heading: "Areas We Target",
    text: "We are based in Bradford (BD7) and run campaigns for businesses across the district and West Yorkshire, including:",
    list: bradfordAreas,
  },
  showDemos: false,
  how: {
    heading: "How It Works",
    steps: [
      { title: "Tell us your goal", text: "Send your services, the Bradford areas you cover, your website and main goal. A short message is enough." },
      { title: "Research and plan", text: "We research keywords, check your landing page and agree tracking, budget settings and our fee in writing." },
      { title: "Launch and manage", text: "Campaigns go live after the agreed checks and approvals. We review search terms, ads and budget as part of management." },
      { title: "Report and improve", text: "Reports explain spend, clicks, tracked conversions where available and next steps. We do not promise enquiries or sales." },
    ],
  },
  pricing: {
    heading: "How Much Does Google Ads Cost in Bradford?",
    paragraphs: [
      "You pay two separate costs. Our management fee is confirmed in writing, and your ad spend is paid directly to Google. You set the ad budget and can change it with us at any time.",
      "Our fee depends on the number of services and areas, how competitive your searches are and how much tracking and landing page work is needed.",
    ],
    factors: ["Number of services and Bradford areas", "Competition for your target searches", "Landing page condition", "Tracking setup or checks needed", "Reporting scope", "Setup work versus monthly management"],
  },
  faqTitle: "Bradford Google Ads FAQs",
  faqs: [
    {
      question: "Is ad spend included in your fee?",
      answer: "No. Google ad spend is paid to Google separately. Our fee covers the management scope confirmed in your written plan.",
    },
    {
      question: "Can my ads show only in certain parts of Bradford?",
      answer: "Yes. Google Ads lets us target by town, postcode area or distance from your business. We agree the target areas with you and check the settings before launch.",
    },
    {
      question: "How quickly can Google Ads bring enquiries?",
      answer: "Ads can show soon after a campaign is approved and running. Whether they bring enquiries depends on your market, competition, budget, landing page and the searches targeted, so we never promise a number.",
    },
    {
      question: "Should I choose Google Ads or SEO?",
      answer: "Google Ads brings visibility while you pay for clicks. SEO builds visibility over time without paying per click. Many Bradford businesses use ads for enquiries now and SEO for the long term.",
    },
    {
      question: "Who owns the Google Ads account?",
      answer: "Account ownership, billing control and access are confirmed in writing before launch. We prefer the account to be in your name, so you keep it and its data if you stop working with us.",
    },
    {
      question: "Are you based in Bradford?",
      answer: "Yes. udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB, and works with businesses across West Yorkshire and the UK.",
    },
  ],
  related: {
    heading: "Other Services for Bradford Businesses",
    items: [
      { icon: "target", title: "Google Ads Services UK", text: "How our Google Ads management works and what it includes.", href: "/services/google-ads/", label: "Explore Google Ads" },
      { icon: "search", title: "SEO in Bradford", text: "Local SEO that builds visibility without paying per click.", href: "/seo-bradford/", label: "Explore Bradford SEO" },
      { icon: "code", title: "Web Design Bradford", text: "Landing pages and websites built to turn clicks into calls.", href: "/web-design-bradford/", label: "Explore Bradford Web Design" },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts for local enquiries.", href: "/services/meta-ads/", label: "Explore Meta Ads" },
    ],
  },
  cta: {
    title: "Want Your Business at the Top of Google in Bradford?",
    text: "Send your services, the areas you cover and your website. We will check the simplest starting point and confirm our fee in writing.",
  },
};

/** Package prices for the Meta Ads Bradford page, read from mtPackages so they never disagree with /services/meta-ads/. */
const metaPlan = (id: string) => {
  const plan = mtPackages.plans.find((p) => p.id === id);
  if (!plan) throw new Error(`Unknown Meta Ads plan: ${id}`);
  return plan;
};
const mtStarter = metaPlan("starter");
const mtGrowth = metaPlan("growth");
const mtPro = metaPlan("pro");

/**
 * Keyword cluster: meta ads bradford, facebook ads bradford, facebook advertising bradford,
 * instagram ads bradford, social media advertising bradford. Prices come from mtPackages only;
 * no other prices, results, cost-per-lead or guaranteed enquiries.
 */
export const metaAdsBradford: LocalPage = {
  path: "/facebook-ads-bradford/",
  name: "Facebook Ads Bradford",
  place: "Bradford",
  basedHere: true,
  serviceType: "Facebook and Instagram advertising",
  meta: {
    title: "Facebook & Meta Ads Bradford | udoso Digital Marketing",
    description: `Facebook and Instagram ads for Bradford businesses, aimed at local people. Management from £${mtStarter.price} a month, ad spend paid to Meta separately.`,
    ogTitle: "Facebook & Meta Ads Bradford | udoso Digital Marketing",
    ogDescription: "Bradford-based Facebook and Instagram ads management with clear monthly packages. Ad spend is paid to Meta separately.",
  },
  hero: {
    eyebrow: "Meta Ads in Bradford",
    h1: "Facebook and Instagram Ads in Bradford",
    paragraphs: [
      "udoso Digital Marketing is a Bradford-based agency that runs Facebook and Instagram adverts for local businesses. We put your offer in front of people in the Bradford areas you serve, then send them to a call, WhatsApp message, lead form or your website.",
      `Management is a simple monthly package from £${mtStarter.price} a month. Ad spend is paid directly to Meta and is not included in our fee.`,
    ],
    panelTitle: "Bradford Meta Ads plan",
    panel: ["Facebook and Instagram placements", "Bradford area and audience targeting", "Lead form, WhatsApp or Messenger ads", "Meta Pixel check", "Monthly report"],
  },
  intro: {
    heading: "Reach Bradford Customers Before They Search",
    paragraphs: [
      "Google Ads reaches people who are already searching. Facebook and Instagram reach people while they scroll, before they have started looking. That makes Meta Ads a good fit for offers people did not know they wanted yet: a seasonal deal, a new menu, an opening, a treatment or an event.",
      "Bradford has strong local communities, and a lot of word of mouth now happens on Facebook and Instagram. A clear advert with a local feel, shown to people in the right part of the district, can start the same kind of conversation as a recommendation. Meta Ads does not guarantee enquiries, sales or a fixed cost per lead, and we will always say so plainly.",
    ],
  },
  who: {
    heading: "Who Meta Ads Suits in Bradford",
    paragraphs: ["Facebook and Instagram adverts work best for Bradford businesses with a visual or time-limited offer, such as:"],
    list: [
      "Restaurants, takeaways, cafés and dessert shops",
      "Salons, barbers, beauty and aesthetics clinics",
      "Gyms, fitness classes and personal trainers",
      "Clothing, gift and wedding businesses",
      "Home improvement: kitchens, bathrooms, driveways",
      "Events, openings and seasonal offers",
    ],
  },
  includes: {
    heading: "What Our Bradford Meta Ads Service Includes",
    intro: "Every package confirms the exact scope before work starts. Most Bradford campaigns cover the items below.",
    items: [
      { icon: "pin", title: "Local targeting", text: "Adverts shown to people in the Bradford towns and postcodes you agree, from the city centre to Shipley, Bingley, Keighley or Ilkley." },
      { icon: "megaphone", title: "Campaign setup", text: "Campaigns on Facebook, Instagram or both, with objectives, placements and budget settings agreed in your plan." },
      { icon: "chat", title: "Ad copy and variations", text: "Clear ad text written for local people, with several variations so we can see which works best." },
      { icon: "call", title: "Lead forms, WhatsApp and Messenger", text: "On the Growth and Pro packages, adverts can open a lead form, WhatsApp or Messenger chat, so people can contact you in one tap." },
      { icon: "chart", title: "Pixel check and reports", text: "We check your Meta Pixel and report from your own ad account: spend, reach, clicks and tracked enquiries where available." },
      { icon: "target", title: "Retargeting", text: "On the Growth and Pro packages, we can show adverts again to people who visited your website or engaged with your page." },
    ],
  },
  local: {
    heading: "How We Run Meta Ads for Bradford",
    paragraphs: [
      "We start with your offer and the areas you serve, then build a simple audience around those places. Different towns can get their own adverts, so someone in Keighley sees an offer that mentions Keighley.",
      "Before launch we check where each advert sends people, because a slow page or an unanswered WhatsApp loses enquiries. After launch, reports come from your own Meta ad account, not copied screenshots or invented numbers.",
    ],
    link: { label: "How much Facebook ads cost in the UK", href: "/blog/facebook-ads-cost-uk/" },
  },
  areas: {
    heading: "Areas We Target",
    text: "We are based in Bradford (BD7) and run Facebook and Instagram adverts for businesses across the district and West Yorkshire, including:",
    list: bradfordAreas,
  },
  showDemos: false,
  how: {
    heading: "How It Works",
    steps: [
      { title: "Tell us your offer", text: "Send your service or offer, the Bradford areas you cover and your rough monthly ad budget." },
      { title: "Choose a package", text: "We recommend the package that fits your ad budget and confirm the scope in writing." },
      { title: "Launch the adverts", text: "We set up campaigns, audiences and ad copy, check the destination and launch after your approval." },
      { title: "Report and improve", text: "Monthly reports show spend, reach, clicks and tracked enquiries where available, with next steps." },
    ],
  },
  pricing: {
    heading: "How Much Do Facebook Ads Cost in Bradford?",
    paragraphs: [
      `You pay two separate costs: our management package and your ad spend, which goes directly to Meta. Our packages are Starter at £${mtStarter.price} a month (${mtStarter.spendNote.toLowerCase()}), Growth at £${mtGrowth.price} a month (${mtGrowth.spendNote.toLowerCase()}) and Pro at £${mtPro.price} a month (${mtPro.spendNote.toLowerCase()}).`,
      "The full list of what each package includes, the setup fee and the terms are on our Meta Ads service page, and confirmed in your written quote before work starts.",
    ],
    factors: ["Your monthly ad budget", "Number of campaigns and offers", "Number of Bradford areas targeted", "Who provides images or video", "Lead form, WhatsApp or website destination", "Tracking and reporting needs"],
  },
  faqTitle: "Bradford Facebook Ads FAQs",
  faqs: [
    {
      question: "How much does Facebook ads management cost in Bradford?",
      answer: `Our packages are £${mtStarter.price}, £${mtGrowth.price} or £${mtPro.price} a month, chosen by your monthly ad budget. Meta ad spend is paid to Meta separately and is not part of our fee.`,
    },
    {
      question: "Can my adverts show only to people in certain parts of Bradford?",
      answer: "Yes. Meta lets us target by town, postcode area or distance from a location. We agree the target areas with you and check the settings before launch.",
    },
    {
      question: "Do my ads run on Instagram as well as Facebook?",
      answer: "Yes. Campaigns can run on Facebook, Instagram or both where suitable. Placements are agreed in your written plan.",
    },
    {
      question: "Can people contact me on WhatsApp from the advert?",
      answer: "Yes, on the Growth and Pro packages. Adverts can open a WhatsApp or Messenger chat or a lead form, as well as sending people to your website.",
    },
    {
      question: "Should I choose Facebook ads or Google Ads?",
      answer: "Choose Facebook and Instagram ads when your offer is visual, seasonal or new to people. Choose Google Ads when people already search for your service. Many Bradford businesses use both.",
    },
    {
      question: "Are you based in Bradford?",
      answer: "Yes. udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB, and works with businesses across West Yorkshire and the UK.",
    },
  ],
  related: {
    heading: "Other Services for Bradford Businesses",
    items: [
      { icon: "megaphone", title: "Meta Ads Services UK", text: "All packages, what each includes and how we work.", href: "/services/meta-ads/", label: "View Meta Ads Packages" },
      { icon: "target", title: "Google Ads Bradford", text: "Search adverts for Bradford people looking for your service now.", href: "/google-ads-bradford/", label: "Explore Bradford Google Ads" },
      { icon: "search", title: "SEO in Bradford", text: "Local SEO that builds visibility without paying per click.", href: "/seo-bradford/", label: "Explore Bradford SEO" },
      { icon: "code", title: "Web Design Bradford", text: "Landing pages and websites built to turn clicks into calls.", href: "/web-design-bradford/", label: "Explore Bradford Web Design" },
    ],
  },
  cta: {
    title: "Want More Bradford Customers From Facebook and Instagram?",
    text: "Send your offer, the areas you cover and your rough ad budget. We will check your page for free and recommend the right package in writing.",
  },
};
