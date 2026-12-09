import { guaranteeFaq, ownershipFaq, relatedFromSeo, relatedFromWeb, seoHow, seoIncludesLocal, seoPricingLocal, webHow, webIncludes, webPricing } from "./shared";
import type { LocalPage } from "./types";

const notInTownFaq = (place: string) => ({
  question: `Do you have an office in ${place}?`,
  answer: `No. udoso Digital Marketing is based in Bradford (6 Club Street, BD7 2PB), a short drive from ${place}. Most of our work, meetings and updates happen by phone, WhatsApp and video call, so being in ${place} makes no difference to how we work with you.`,
});

/** Keyword cluster: web design leeds, web design agency/company leeds, web development company leeds, simple web design leeds. */
export const webDesignLeeds: LocalPage = {
  path: "/web-design-leeds/",
  name: "Web Design Leeds",
  place: "Leeds",
  basedHere: false,
  serviceType: "Website design and development",
  meta: {
    title: "Web Design Leeds | udoso Digital Marketing",
    description:
      "Web design for Leeds small businesses: fast, mobile-friendly websites with local SEO basics and a written quote, from a West Yorkshire agency in Bradford.",
    ogTitle: "Web Design Leeds | udoso Digital Marketing",
    ogDescription: "Simple, fast, mobile-friendly websites for Leeds small businesses, built to win local enquiries.",
  },
  hero: {
    eyebrow: "Leeds, West Yorkshire",
    h1: "Web Design Leeds",
    paragraphs: [
      "udoso Digital Marketing builds simple, fast and mobile-friendly websites for small businesses in Leeds. We are a West Yorkshire agency based next door in Bradford, and we work with Leeds clients by phone, WhatsApp and video call.",
      "Every website is built to turn local searches into calls and enquiries, with SEO basics included and a price confirmed in writing before work starts.",
    ],
    panelTitle: "Included",
    panel: ["Mobile-first design", "Call and WhatsApp buttons", "Local SEO basics", "Enquiry tracking", "You own your website"],
  },
  intro: {
    heading: "Standing Out in a Busy Leeds Market",
    paragraphs: [
      "Leeds is the biggest city in West Yorkshire, and that means more competition on Google. Big agencies and national brands take many of the top results for broad searches, so a small business needs a website that is sharper and more focused, not just bigger.",
      "We help Leeds businesses win the searches that matter to them: their service plus the parts of Leeds they really cover. Clear pages, fast loading and obvious contact buttons do more for a local business than a long homepage nobody reads.",
    ],
  },
  who: {
    heading: "Leeds Businesses We Build For",
    paragraphs: ["Our websites suit small Leeds businesses that want enquiries, not just an online brochure."],
    list: [
      "Trades and home services across Leeds postcodes",
      "Garages, car sales, car hire and recovery",
      "Restaurants, takeaways and cafés",
      "Salons, clinics, gyms and personal trainers",
      "Consultants, accountants and other professional services",
      "Start-ups that need a first website done properly",
    ],
  },
  includes: webIncludes("Leeds", [
    { icon: "layers", title: "Area and service pages", text: "Separate pages for your main services and the Leeds areas you cover, so each one can match a real search." },
    { icon: "chart", title: "Search Console and Analytics", text: "Set up at launch, so you can see which Leeds searches find you and which pages bring enquiries." },
  ]),
  local: {
    heading: "Websites Planned Around Leeds Searches",
    paragraphs: [
      "Customers in Leeds often search by area, such as Headingley, Horsforth or Morley, not just \"Leeds\". Before we design anything we look at how your customers search and which competitors appear, then plan pages around the services and areas that bring you work.",
      "After launch we connect Google Search Console and Analytics so you can see which searches find you. If you want to grow your rankings further, our Leeds SEO service picks up from there.",
    ],
    link: { label: "Explore SEO in Leeds", href: "/seo-leeds/" },
  },
  areas: {
    heading: "Areas We Cover in Leeds",
    text: "We work with businesses across the city, including:",
    list: ["Leeds city centre", "Headingley", "Horsforth", "Pudsey", "Morley", "Kirkstall", "Roundhay", "Chapel Allerton", "Garforth", "Rothwell", "Wetherby", "Otley"],
  },
  showDemos: true,
  how: webHow,
  pricing: webPricing("Leeds"),
  faqTitle: "Leeds Web Design FAQs",
  faqs: [
    notInTownFaq("Leeds"),
    {
      question: "How much does a website cost in Leeds?",
      answer: "It depends on the number of pages and the features you need. A simple website for a local service business costs less than one with booking or payments. We confirm the price in writing first.",
      link: { href: "/contact/", label: "Get a Quote" },
    },
    {
      question: "Do you build simple websites?",
      answer: "Yes. Many small businesses only need a few clear pages, strong contact buttons and good local SEO basics. We will not sell you features you do not need.",
    },
    {
      question: "Can you redesign my existing website?",
      answer: "Yes. We review your current website first. If a few fixes will do, we will say so; if a rebuild is better, we explain why in plain words.",
    },
    {
      question: "Will my website rank on Google in Leeds?",
      answer: "Every website includes SEO basics, but no one can guarantee rankings, especially in a competitive city. Focused service and area pages give you the best chance.",
      link: { href: "/seo-leeds/", label: "SEO in Leeds" },
    },
    ownershipFaq,
  ],
  related: { heading: "Other Services for Leeds Businesses", items: relatedFromWeb },
  cta: {
    title: "Need a Website for Your Leeds Business?",
    text: "Send your business name, services and the parts of Leeds you cover. We will reply with a simple plan and a written quote.",
  },
};

/** Keyword cluster: seo leeds, seo agency/company/services leeds, local seo leeds, seo packages leeds, seo consultant leeds. */
export const seoLeeds: LocalPage = {
  path: "/seo-leeds/",
  name: "SEO Leeds",
  place: "Leeds",
  basedHere: false,
  serviceType: "Search engine optimisation",
  meta: {
    title: "SEO Leeds | Local SEO Services | udoso Digital Marketing",
    description:
      "Local SEO for Leeds small businesses: technical fixes, keyword mapping, Google Business Profile and citations, with honest monthly reports.",
    ogTitle: "SEO Leeds | Local SEO Services | udoso Digital Marketing",
    ogDescription: "Local SEO for Leeds small businesses, from a West Yorkshire agency that reports in plain English.",
  },
  hero: {
    eyebrow: "Leeds SEO",
    h1: "SEO Leeds",
    paragraphs: [
      "udoso Digital Marketing provides local SEO for small businesses in Leeds. We help your website and Google Business Profile appear when people across Leeds search for your services.",
      "We are a West Yorkshire agency based in Bradford. Our plans start with an audit and a keyword map, and every month you get a clear report. We never promise rankings.",
    ],
    panelTitle: "Leeds SEO plan",
    panel: ["Technical SEO audit", "Leeds keyword map", "Service and area pages", "Google Business Profile", "Monthly reports"],
  },
  intro: {
    heading: "Local SEO for a Competitive City",
    paragraphs: [
      "Searches like \"SEO Leeds\" or \"plumber Leeds\" are some of the most competitive in Yorkshire. Directories, national brands and large agencies take many of the top results, so a small business rarely wins by targeting the whole city with one page.",
      "Our approach is to win specific searches first: your exact services, the Leeds areas you really cover and the questions customers ask before they buy. Those searches bring fewer visitors each, but they turn into calls far more often.",
    ],
  },
  who: {
    heading: "Who Our Leeds SEO Is For",
    paragraphs: ["Our SEO plans suit Leeds businesses that want steady enquiries from Google without paying for every click."],
    list: [
      "Trades and home services covering parts of Leeds",
      "Clinics, dentists, salons and gyms",
      "Garages, car sales and vehicle services",
      "Restaurants, takeaways and cafés",
      "Professional services and consultants",
      "Small online shops based in Leeds",
    ],
  },
  includes: seoIncludesLocal("Leeds"),
  local: {
    heading: "How We Approach Leeds SEO",
    paragraphs: [
      "Leeds is a city of distinct areas, and Google's map results change as you move from the city centre to Horsforth or Garforth. We check where your customers really are and which competitors show up there, then focus effort on the places you can realistically win.",
      "We will tell you honestly if your market needs a longer plan, or if Google Ads makes more sense while SEO builds.",
    ],
    link: { label: "Web design in Leeds", href: "/web-design-leeds/" },
  },
  areas: {
    heading: "Areas We Cover in Leeds",
    text: "We help businesses rank across Leeds, including:",
    list: ["Leeds city centre", "Headingley", "Horsforth", "Pudsey", "Morley", "Kirkstall", "Roundhay", "Chapel Allerton", "Garforth", "Rothwell", "Wetherby", "Otley"],
  },
  showDemos: false,
  how: seoHow,
  pricing: seoPricingLocal("Leeds"),
  faqTitle: "Leeds SEO FAQs",
  faqs: [
    notInTownFaq("Leeds"),
    {
      question: "Do you offer SEO packages for Leeds businesses?",
      answer: "We do not sell fixed packages. Each plan is based on your audit, competition and goals, and the scope and price are confirmed in writing before work starts.",
    },
    {
      question: "How long does SEO take in Leeds?",
      answer: "In a competitive city it can take several months to see ranking changes, depending on competition and your website's starting point. Technical fixes and profile improvements happen early, and we report every month.",
    },
    guaranteeFaq,
    {
      question: "What is the difference between SEO and local SEO?",
      answer: "SEO helps your website rank in Google's normal results. Local SEO also covers the map results, your Google Business Profile, directory listings and reviews. Most Leeds service businesses need both.",
    },
    {
      question: "Is link building included?",
      answer: "Local citations are included where your plan says so. Wider link building is only included if your written plan confirms it, with the method explained first.",
    },
  ],
  related: { heading: "Other Services for Leeds Businesses", items: relatedFromSeo },
  cta: {
    title: "Want More Leeds Customers From Google?",
    text: "Send your website and the parts of Leeds you serve. We will check the best starting point and confirm the price in writing.",
  },
};

/**
 * Keyword cluster: digital marketing agency leeds, digital marketing leeds, digital marketing company leeds,
 * online marketing leeds, small business marketing leeds. Must not target "seo leeds" or "web design leeds",
 * which have their own pages: this page links to them instead.
 */
export const digitalMarketingLeeds: LocalPage = {
  path: "/digital-marketing-agency-leeds/",
  name: "Digital Marketing Leeds",
  place: "Leeds",
  basedHere: false,
  serviceType: "Digital marketing",
  meta: {
    title: "Digital Marketing Agency Leeds | udoso Digital Marketing",
    description:
      "Digital marketing for Leeds small businesses: websites, SEO, Google Ads and Meta Ads in one plan, with written quotes and plain-English reports.",
    ogTitle: "Digital Marketing Agency Leeds | udoso Digital Marketing",
    ogDescription: "Websites, SEO, Google Ads and Meta Ads for Leeds small businesses, planned together and reported in plain English.",
  },
  hero: {
    eyebrow: "Leeds, West Yorkshire",
    h1: "Digital Marketing Agency for Leeds Businesses",
    paragraphs: [
      "udoso Digital Marketing helps small and growing Leeds businesses get more calls and enquiries online. We plan your website, Google visibility and Facebook and Google adverts together, so every pound has a job.",
      "We are a West Yorkshire agency based in Bradford, a short drive from Leeds. You get one point of contact, a written plan and price, and monthly reports that show enquiries rather than jargon.",
    ],
    panelTitle: "Services for Leeds businesses",
    panel: ["Web design and development", "SEO and local SEO", "Google Ads management", "Facebook and Instagram ads", "Tracking and monthly reports"],
  },
  intro: {
    heading: "Big-City Competition Needs a Focused Plan",
    paragraphs: [
      "Leeds is West Yorkshire's largest city, and that shows online. For most services, Google and Facebook are crowded with national brands, directories and large agencies, and clicks cost more than in smaller towns. A small business that tries to do everything at once usually spreads its budget too thin.",
      "We start by picking the one or two channels that can win you work soonest, aimed at the parts of Leeds you really serve. When those are working and measured, we add the next channel. That keeps your spend focused and makes it easy to see what pays.",
    ],
  },
  who: {
    heading: "Who We Work With in Leeds",
    paragraphs: ["Our plans suit Leeds businesses that sell to local customers and want enquiries they can track, such as:"],
    list: [
      "Trades and home services covering parts of Leeds",
      "Clinics, dentists, salons and beauty businesses",
      "Garages, vehicle recovery and car services",
      "Restaurants, takeaways and cafés",
      "Professional services, consultants and start-ups",
      "Small online shops based in Leeds",
    ],
  },
  includes: {
    heading: "Our Digital Marketing Services for Leeds",
    intro: "Each service can be booked on its own or combined in one plan. Your quote lists exactly what is included.",
    items: [
      { icon: "code", title: "Web design", text: "Mobile-friendly websites with call and WhatsApp buttons, clear service pages and SEO basics built in." },
      { icon: "search", title: "SEO and local SEO", text: "Technical fixes, Leeds keyword mapping, area pages, Google Business Profile and citations." },
      { icon: "target", title: "Google Ads", text: "Search campaigns aimed at the Leeds postcodes and areas you cover, with call and form tracking." },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts for people in your part of Leeds, with lead forms or WhatsApp messages." },
      { icon: "pin", title: "Google Business Profile", text: "Categories, services, photos and review requests to help you show in the map results." },
      { icon: "chart", title: "Tracking and reports", text: "Calls, forms and WhatsApp clicks tracked in Google Analytics, so you can see which channel brings each enquiry." },
    ],
  },
  local: {
    heading: "How We Plan Marketing for Leeds",
    paragraphs: [
      "Leeds customers rarely search for just \"Leeds\". They search for their area, such as Headingley, Horsforth or Morley, or simply \"near me\". So we target adverts and pages by the LS postcodes and areas you actually serve, instead of paying to reach the whole city.",
      "Google and Meta ad spend is paid directly by you to Google and Meta, separate from our fees, so you always see exactly what is spent. If one channel is not working, we tell you and move the budget to one that is.",
    ],
    link: { label: "SEO in Leeds", href: "/seo-leeds/" },
  },
  areas: {
    heading: "Areas We Cover in Leeds",
    text: "We work with businesses across Leeds and the surrounding towns, including:",
    list: ["Leeds city centre", "Headingley", "Horsforth", "Pudsey", "Morley", "Kirkstall", "Roundhay", "Chapel Allerton", "Garforth", "Rothwell", "Wetherby", "Otley"],
  },
  showDemos: true,
  how: {
    heading: "How It Works",
    steps: [
      { title: "Tell us your goal", text: "More calls, bookings or online sales: tell us what matters, the areas you cover and your rough budget." },
      { title: "Get a written plan", text: "We recommend the channels that fit and confirm the scope and price in writing." },
      { title: "We set it up", text: "Website, tracking, campaigns and profiles are built and checked before anything goes live." },
      { title: "Measure and improve", text: "Simple monthly reports show calls, leads and next steps, and the budget moves to what works." },
    ],
  },
  pricing: {
    heading: "How Much Does Digital Marketing Cost in Leeds?",
    paragraphs: [
      "It depends on which services you need, how competitive your market is in Leeds and how much work each service involves. Ads management fees are separate from your ad spend, which goes directly to Google or Meta.",
      "Your quote lists every service, any monthly fee and what is included before work starts.",
    ],
    factors: ["Which services you need", "Competition for your services in Leeds", "Website size and condition", "Ad budget and number of campaigns", "Number of areas you cover", "One-off or monthly support"],
  },
  faqTitle: "Leeds Digital Marketing FAQs",
  faqs: [
    notInTownFaq("Leeds"),
    {
      question: "What does a digital marketing agency do for a small business?",
      answer:
        "It helps you win customers online. That usually means building or improving your website, helping it show on Google, running adverts on Google, Facebook and Instagram, and tracking which of these bring in calls and enquiries.",
    },
    {
      question: "Which service should a Leeds business start with?",
      answer:
        "If you have no website or an old one, start there. If you need enquiries this month, Google Ads is usually quickest. SEO builds steady visibility over time, and Meta Ads suit visual or seasonal offers. We recommend the simplest starting point for your budget.",
    },
    {
      question: "Is ad spend included in your fee?",
      answer: "No. Ad spend is paid directly to Google or Meta and is separate from our management fee. Both are shown clearly in your quote.",
    },
    {
      question: "Do I have to sign a long contract?",
      answer: "Your quote explains the term, notice period and what happens if you stop. Accounts are set up in your name so you keep them.",
    },
    guaranteeFaq,
  ],
  related: {
    heading: "Explore Our Leeds Services",
    items: [
      { icon: "code", title: "Web Design Leeds", text: "Mobile-friendly websites for Leeds businesses.", href: "/web-design-leeds/", label: "Explore Leeds Web Design" },
      { icon: "search", title: "SEO Leeds", text: "Local SEO for the Leeds areas you really serve.", href: "/seo-leeds/", label: "Explore Leeds SEO" },
      { icon: "target", title: "Google Ads", text: "Search adverts for people looking for your service now.", href: "/services/google-ads/", label: "Explore Google Ads" },
      { icon: "megaphone", title: "Meta Ads", text: "Facebook and Instagram adverts for local enquiries.", href: "/services/meta-ads/", label: "Explore Meta Ads" },
    ],
  },
  cta: {
    title: "Grow Your Leeds Business Online",
    text: "Tell us your services, the parts of Leeds you cover and your rough budget. We will reply with a simple plan and a written quote.",
  },
};

/** Keyword cluster: web design huddersfield, website design huddersfield. */
export const webDesignHuddersfield: LocalPage = {
  path: "/web-design-huddersfield/",
  name: "Web Design Huddersfield",
  place: "Huddersfield",
  basedHere: false,
  serviceType: "Website design and development",
  meta: {
    title: "Web Design Huddersfield | udoso Digital Marketing",
    description:
      "Website design for Huddersfield and Kirklees businesses: mobile-friendly sites with call buttons, local SEO basics and a written quote.",
    ogTitle: "Web Design Huddersfield | udoso Digital Marketing",
    ogDescription: "Mobile-friendly websites for Huddersfield businesses, built to turn local searches into enquiries.",
  },
  hero: {
    eyebrow: "Huddersfield, West Yorkshire",
    h1: "Web Design Huddersfield",
    paragraphs: [
      "udoso Digital Marketing designs mobile-friendly websites for businesses in Huddersfield and across Kirklees. We are a West Yorkshire agency based in Bradford and work with Huddersfield clients by phone, WhatsApp and video call.",
      "Your website is planned around the services you sell and the towns you cover, with SEO basics built in and a price confirmed in writing first.",
    ],
    panelTitle: "Included",
    panel: ["Mobile-first design", "Call and WhatsApp buttons", "Local SEO basics", "Quote and enquiry forms", "You own your website"],
  },
  intro: {
    heading: "Websites for Huddersfield's Working Businesses",
    paragraphs: [
      "Huddersfield has a strong base of trades, manufacturers, engineering firms and independent shops. Many of these businesses win most of their work by word of mouth, then lose it when a new customer checks the website and finds an old, slow page with no clear phone number.",
      "We build straightforward websites that show what you do, who you work for and how to get in touch, so a recommendation turns into a call rather than a lost visit.",
    ],
  },
  who: {
    heading: "Huddersfield Businesses We Build For",
    paragraphs: ["Our websites suit Huddersfield and Kirklees businesses that want more enquiries from local searches."],
    list: [
      "Trades and contractors covering Kirklees",
      "Small manufacturers and engineering firms",
      "Garages, car sales and vehicle services",
      "Independent shops, cafés and takeaways",
      "Salons, clinics and fitness businesses",
      "Consultants and professional services",
    ],
  },
  includes: webIncludes("Huddersfield", [
    { icon: "clipboard", title: "Quote and product pages", text: "Clear pages for what you make or supply, with quote forms that send the right details to the right person." },
    { icon: "layers", title: "Project galleries", text: "Simple galleries of your real jobs and products, so new customers can see your work before they call." },
  ]),
  local: {
    heading: "Covering Huddersfield and the Valleys",
    paragraphs: [
      "Many Huddersfield businesses also serve the Holme and Colne valleys, Dewsbury, Mirfield and Brighouse. We make sure your website says clearly which areas you cover, so Google can show you to customers in those places and visitors know straight away that you can help them.",
      "For business-to-business firms, we focus on clear service pages, case-study-ready layouts and quote forms that make it easy for buyers to send an enquiry.",
    ],
    link: { label: "Web design across West Yorkshire", href: "/web-design-west-yorkshire/" },
  },
  areas: {
    heading: "Areas We Cover",
    text: "We work with businesses in Huddersfield and the surrounding area, including:",
    list: ["Huddersfield town centre", "Lindley", "Marsh", "Almondbury", "Holmfirth", "Honley", "Marsden", "Slaithwaite", "Kirkburton", "Mirfield", "Dewsbury", "Brighouse"],
  },
  showDemos: true,
  how: webHow,
  pricing: webPricing("Huddersfield"),
  faqTitle: "Huddersfield Web Design FAQs",
  faqs: [
    notInTownFaq("Huddersfield"),
    {
      question: "How much does a website cost in Huddersfield?",
      answer: "It depends on the number of pages and features. A simple website for a local service business costs less than one with booking, payments or a product catalogue. We confirm the price in writing first.",
      link: { href: "/contact/", label: "Get a Quote" },
    },
    {
      question: "Do you build websites for manufacturers and B2B firms?",
      answer: "Yes. We build clear service and product pages with quote forms, so buyers can understand what you make and contact the right person quickly.",
    },
    {
      question: "Can you redesign my existing website?",
      answer: "Yes. We review your current website first and keep what works. If small fixes are enough, we will tell you.",
    },
    {
      question: "Will my website show on Google?",
      answer: "Every website includes SEO basics and is submitted to Google Search Console, but no one can guarantee rankings. Ongoing SEO can help after launch.",
      link: { href: "/services/seo/", label: "Explore SEO" },
    },
    ownershipFaq,
  ],
  related: { heading: "Other Services for Huddersfield Businesses", items: relatedFromWeb },
  cta: {
    title: "Need a Website for Your Huddersfield Business?",
    text: "Send your business name, services and the areas you cover. We will reply with a simple plan and a written quote.",
  },
};

/** Keyword cluster: web design halifax, web design halifax uk, web development halifax. */
export const webDesignHalifax: LocalPage = {
  path: "/web-design-halifax/",
  name: "Web Design Halifax",
  place: "Halifax",
  basedHere: false,
  serviceType: "Website design and development",
  meta: {
    title: "Web Design Halifax & Calderdale | udoso Digital Marketing",
    description:
      "Web design and development for Halifax and Calderdale businesses: mobile-friendly websites, local SEO basics and a written quote.",
    ogTitle: "Web Design Halifax | udoso Digital Marketing",
    ogDescription: "Mobile-friendly websites for Halifax and Calderdale businesses, built to turn searches into enquiries.",
  },
  hero: {
    eyebrow: "Halifax, Calderdale",
    h1: "Web Design Halifax",
    paragraphs: [
      "udoso Digital Marketing designs and develops websites for businesses in Halifax and across Calderdale. We are a West Yorkshire agency based nearby in Bradford, and we work with Halifax clients by phone, WhatsApp and video call.",
      "Each website is built to help local customers find you, trust you and contact you, with a price confirmed in writing before work starts.",
    ],
    panelTitle: "Included",
    panel: ["Mobile-first design", "Call and WhatsApp buttons", "Local SEO basics", "Online shop option", "You own your website"],
  },
  intro: {
    heading: "Websites for Halifax and Calderdale",
    paragraphs: [
      "Halifax has a lively mix of independent shops, hospitality, trades and family firms, and many of them also sell to customers across Calderdale. A good website helps those customers find you on Google and gives them a reason to choose you over a bigger name.",
      "We keep things simple: clear pages for each service, photos of your real work, an easy way to call or message, and the local details Google needs to understand where you are.",
    ],
  },
  who: {
    heading: "Halifax Businesses We Build For",
    paragraphs: ["Our websites suit Halifax and Calderdale businesses that want more enquiries and bookings online."],
    list: [
      "Independent shops that want to sell online",
      "Cafés, restaurants, bars and venues",
      "Trades and home services across Calderdale",
      "Garages and vehicle services",
      "Salons, clinics and wellbeing businesses",
      "Small manufacturers and B2B suppliers",
    ],
  },
  includes: webIncludes("Halifax", [
    { icon: "gift", title: "Online shop or booking", text: "Sell products or take bookings online with secure payments, where your business needs it." },
    { icon: "megaphone", title: "Events and offers", text: "Easy-to-update pages for events, menus and seasonal offers, ready to share on social media." },
  ]),
  local: {
    heading: "Reaching Customers Across Calderdale",
    paragraphs: [
      "Customers around Halifax often search by town: Sowerby Bridge, Elland, Brighouse, Hebden Bridge or Todmorden. If you serve those places, your website should say so clearly. We plan service and area content around the towns you really cover, never invented locations.",
      "For shops and venues, we can add an online store, booking or event pages so customers can buy or book without picking up the phone.",
    ],
    link: { label: "Web design across West Yorkshire", href: "/web-design-west-yorkshire/" },
  },
  areas: {
    heading: "Areas We Cover",
    text: "We work with businesses in Halifax and across Calderdale, including:",
    list: ["Halifax town centre", "King Cross", "Ovenden", "Illingworth", "Sowerby Bridge", "Elland", "Brighouse", "Hebden Bridge", "Todmorden", "Ripponden", "Northowram", "Queensbury"],
  },
  showDemos: true,
  how: webHow,
  pricing: webPricing("Halifax"),
  faqTitle: "Halifax Web Design FAQs",
  faqs: [
    notInTownFaq("Halifax"),
    {
      question: "How much does a website cost in Halifax?",
      answer: "It depends on the pages and features you need. A simple service website costs less than an online shop or booking website. We confirm the price in writing first.",
      link: { href: "/contact/", label: "Get a Quote" },
    },
    {
      question: "Do you do web development as well as design?",
      answer: "Yes. We handle the design and the build, including forms, online shops, booking and integrations, so you deal with one team.",
    },
    {
      question: "Can you build an online shop?",
      answer: "Yes. We can build a simple online store with secure payments, or add a shop to your existing website where that makes more sense.",
    },
    {
      question: "Will my website show on Google?",
      answer: "Every website includes SEO basics and is submitted to Google Search Console, but no one can guarantee rankings. Ongoing SEO can help after launch.",
      link: { href: "/services/seo/", label: "Explore SEO" },
    },
    ownershipFaq,
  ],
  related: { heading: "Other Services for Halifax Businesses", items: relatedFromWeb },
  cta: {
    title: "Need a Website for Your Halifax Business?",
    text: "Send your business name, services and the areas you cover. We will reply with a simple plan and a written quote.",
  },
};

/** Keyword cluster: web design west yorkshire (hub page that links every local page). */
export const webDesignWestYorkshire: LocalPage = {
  path: "/web-design-west-yorkshire/",
  name: "Web Design West Yorkshire",
  place: "West Yorkshire",
  basedHere: false,
  serviceType: "Website design and development",
  meta: {
    title: "Web Design West Yorkshire | udoso Digital Marketing",
    description:
      "Web design, SEO and digital marketing across West Yorkshire: Bradford, Leeds, Huddersfield, Halifax, Wakefield and Keighley. Bradford-based agency.",
    ogTitle: "Web Design West Yorkshire | udoso Digital Marketing",
    ogDescription: "Websites, SEO and ads for West Yorkshire businesses, from a Bradford-based agency.",
  },
  hero: {
    eyebrow: "Areas We Cover",
    h1: "Web Design West Yorkshire",
    paragraphs: [
      "udoso Digital Marketing is a web design and digital marketing agency based in Bradford, working with businesses across West Yorkshire. We build mobile-friendly websites, improve Google visibility and run local adverts.",
      "Wherever you are in the county, we work the same way: a clear plan, a written price and simple reports. Meetings and updates happen by phone, WhatsApp or video call.",
    ],
    panelTitle: "Across West Yorkshire",
    panel: ["Bradford", "Leeds", "Huddersfield", "Halifax", "Wakefield and Keighley"],
  },
  intro: {
    heading: "One Agency for the Whole County",
    paragraphs: [
      "West Yorkshire's towns and cities each have their own customers and competitors. A garage in Keighley and a clinic in Leeds city centre need very different websites and very different local SEO.",
      "We start by understanding where your customers are, then build a website and local pages around the places you really serve. Below you will find our pages for the main areas we cover.",
    ],
  },
  who: {
    heading: "Our Local Pages",
    paragraphs: ["Choose your area for local details, FAQs and how we work there:"],
    list: [
      "Web Design Bradford (our home city)",
      "SEO Bradford",
      "Digital Marketing Agency Bradford",
      "Web Design Leeds and SEO Leeds",
      "Web Design Huddersfield",
      "Web Design Halifax",
    ],
  },
  includes: webIncludes("West Yorkshire", [
    { icon: "layers", title: "Multi-area structure", text: "If you cover several towns, we plan a clear page structure so each area has useful, honest content." },
    { icon: "chart", title: "Search Console and Analytics", text: "Connected at launch, so you can see which towns and searches bring you enquiries." },
  ]),
  local: {
    heading: "Based in Bradford, Working Across the County",
    paragraphs: [
      "We are based at 6 Club Street, Bradford BD7 2PB. We do not claim offices in towns where we have none; instead we work with clients across West Yorkshire online, which keeps projects quick and costs down.",
      "Our local pages for Leeds, Huddersfield and Halifax explain how we help businesses in each area, which neighbourhoods we cover and answer the questions local customers ask most.",
    ],
    link: { label: "Start with Bradford web design", href: "/web-design-bradford/" },
  },
  areas: {
    heading: "Towns and Cities We Cover",
    text: "We work with businesses across West Yorkshire, including:",
    list: ["Bradford", "Leeds", "Huddersfield", "Halifax", "Wakefield", "Keighley", "Shipley", "Dewsbury", "Batley", "Brighouse", "Pontefract", "Castleford"],
  },
  showDemos: true,
  how: webHow,
  pricing: webPricing("West Yorkshire"),
  faqTitle: "West Yorkshire Web Design FAQs",
  faqs: [
    {
      question: "Where are you based?",
      answer: "udoso Digital Marketing is based at 6 Club Street, Bradford BD7 2PB. We work with businesses across West Yorkshire and the UK, mostly by phone, WhatsApp and video call.",
    },
    {
      question: "Do you cover Wakefield and Keighley?",
      answer: "Yes. We work with businesses in Wakefield, Keighley and across West Yorkshire. We create dedicated local pages only where we have something useful to say about an area.",
    },
    {
      question: "How much does a website cost in West Yorkshire?",
      answer: "It depends on the number of pages and the features you need. We confirm the price in writing before work starts.",
      link: { href: "/contact/", label: "Get a Quote" },
    },
    {
      question: "Do you also do SEO and ads?",
      answer: "Yes. We offer SEO, Google Ads, Meta Ads and mobile apps, on their own or combined in one plan.",
      link: { href: "/services/", label: "View Services" },
    },
    ownershipFaq,
  ],
  related: { heading: "Our Services", items: relatedFromWeb },
  cta: {
    title: "Need a Website Anywhere in West Yorkshire?",
    text: "Tell us your business, services and the areas you cover. We will reply with a simple plan and a written quote.",
  },
};
