import { mtPackages } from "../metaAdsPage";
import type { BlogPost } from "./types";

/**
 * Keyword cluster: facebook ads cost uk, how much does facebook advertising cost uk, meta ads cost uk,
 * facebook ads management cost uk, instagram ads cost uk, facebook ads budget uk, facebook ads cpc uk.
 * Supports /services/meta-ads/ (Search Console: "meta ads services", "meta advertising services").
 * udoso package prices are read from mtPackages so this post always matches the Meta Ads page.
 */

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
const [starter, growth, pro] = mtPackages.plans;

export const facebookAdsCostUk: BlogPost = {
  slug: "facebook-ads-cost-uk",
  title: "How Much Does Facebook Advertising Cost in the UK? Ad Spend, Fees and Budgets Explained",
  metaTitle: "How Much Do Facebook Ads Cost in the UK? (2026)",
  description:
    "What Facebook and Instagram ads cost a UK business in 2026: cost per click and per lead, monthly budgets, agency fees and Meta's 2% UK location fee.",
  published: "2026-12-07",
  updated: "2026-12-07",
  readingMinutes: 9,
  category: "Meta Ads",
  authorId: "junaid-mazhar",
  heroCta: { label: "Get a Free Meta Ads Check", href: "/contact/" },
  summary:
    "Facebook ads in the UK cost about £0.72 per click and £8.50 per 1,000 views on average, with leads typically costing £8 to £25 each, according to Whito's 2026 UK figures. Most small businesses spend £300 to £2,500 a month on ads. If someone manages them for you, expect a separate fee: about £300 to £800 a month for a freelancer and £500 to £2,500 or more for an agency. Since July 2026 Meta also adds a 2% UK location fee, plus VAT.",
  intro: [
    "Facebook ads can start from a few pounds a day, so it is easy to think they are cheap. The real monthly cost is usually higher, because the money you pay Meta is only one part of the bill.",
    "This guide explains what UK businesses pay for Facebook and Instagram ads in 2026: the cost per click and per lead, sensible monthly budgets, what agencies and freelancers charge, and the extra costs most people miss. Every market figure says whose it is, and the sources are listed at the end. If you already know you want help, see our [Meta Ads management service](/services/meta-ads/).",
  ],
  sections: [
    {
      heading: "The three costs of running Facebook ads",
      paragraphs: [
        "When people ask what Facebook ads cost, they usually mean only the money paid to Meta. In practice there are three separate costs, and a fair quote shows each one on its own line:",
      ],
      list: [
        "Ad spend: the money you pay Meta to show your ads. You set this budget and can change it at any time. Since 1 July 2026 Meta adds a 2% location fee on ads shown in the UK, and VAT can apply on top.",
        "Management: the fee for someone to plan, set up, test and improve your campaigns. You avoid it by running ads yourself, but you pay in time instead.",
        "Creative: the images, videos and ad copy. Ads that run with the same picture for weeks get more expensive, so new creative is an ongoing cost.",
      ],
      after: [
        "There is often a fourth cost hidden in the background: the page your ad sends people to. If that page is slow or confusing, you pay for clicks that never turn into enquiries. Our guide on [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk/) covers landing page prices.",
      ],
    },
    {
      heading: "Average Facebook ad costs in the UK",
      paragraphs: [
        "Meta runs an auction, so there is no fixed price per click. What you pay depends on your audience, your industry, the time of year and how good your ad is. Whito's UK small business guide, updated in November 2026, gives these UK averages:",
      ],
      table: {
        caption: "Average Facebook ad costs in the UK (Whito, 2026)",
        head: ["Measure", "UK average", "Good result", "What it means"],
        rows: [
          ["Cost per click (CPC)", "£0.72", "Under £0.50", "What you pay each time someone clicks your ad"],
          ["Cost per 1,000 views (CPM)", "£8.50", "Under £6.00", "What it costs to show your ad 1,000 times"],
          ["Cost per lead (CPL)", "£8 to £25", "Under £10", "What you pay for each enquiry or form fill"],
        ],
      },
      after: [
        "Whito also gives Instagram's average cost per click as £0.88. Facebook and Instagram ads are run from the same Meta Ads Manager account, so one budget usually covers both.",
        "Treat these as starting points, not a price list. A local emergency plumber, a dental clinic and an online clothes shop will all see very different numbers. Costs also rise in late November and December, when big retailers spend heavily.",
      ],
    },
    {
      heading: "How much to spend on Facebook ads each month",
      paragraphs: [
        "Meta lets you start from about £1 a day, but very small budgets rarely give Meta enough data to learn who responds. Whito's guide says £300 a month is the minimum for meaningful data, and gives this rough guide to what each budget can reach:",
      ],
      table: {
        caption: "What a monthly Facebook ad budget can reach in the UK (Whito, 2026)",
        head: ["Monthly ad spend", "About per day", "Expected reach", "Expected clicks"],
        rows: [
          ["£100", "£3.30", "8,000 people", "140"],
          ["£300", "£10", "28,000 people", "420"],
          ["£500", "£16.50", "50,000 people", "700"],
          ["£1,000", "£33", "110,000 people", "1,400"],
          ["£2,000+", "£65+", "240,000+ people", "2,800+"],
        ],
      },
      after: [
        "Marketing consultant Lilach Bullock's 2026 guide sizes budgets by business instead. She puts a solo business or start-up at £300 to £600 a month in ad spend, a small business with 2 to 10 staff at £1,000 to £2,500, and an established business at £5,000 to £15,000.",
        "A simple way to set your own budget is to start from the value of one new customer. If a new customer is worth £300 to you and leads cost about £15, you can afford to test properly. If a customer is worth £20, Facebook ads need a much cheaper lead to make sense.",
      ],
      cta: {
        title: "Not sure what budget is right for you?",
        text: "Send us your service, the areas you cover and what a new customer is worth. We will check your page and suggest a sensible starting budget for free, in writing.",
        primary: { label: "Get a Free Budget Check", href: "/contact/" },
        secondary: "whatsapp",
      },
    },
    {
      heading: "How much Facebook ads management costs in the UK",
      paragraphs: [
        "If you do not run the ads yourself, you pay someone to manage them. This fee is separate from your ad spend. UK providers usually charge a flat monthly fee, an hourly rate, or a percentage of ad spend, often 10% to 20%.",
      ],
      table: {
        caption: "Typical UK Facebook ads management fees (2026)",
        head: ["Option", "Typical fee", "Source"],
        rows: [
          ["Do it yourself", "No fee, about 4 to 8 hours a week", "Lilach Bullock"],
          ["Freelancer", "£300 to £800 a month, or £35 to £75 an hour", "Lilach Bullock"],
          ["Small agency", "£750 to £2,500 a month, or 15% of ad spend", "Lilach Bullock"],
          ["Agency fees overall", "£300 to £1,500 a month, or 10% to 20% of spend", "Whito"],
        ],
      },
      after: [
        "Published agency prices fit these ranges. ExpertSure's guide, with prices checked in November 2026, lists one agency's starter plan at £500 a month plus a £99 setup fee, another at £550 a month plus a £495 setup fee with at least £750 a month paid to Meta, and a third starting from £1,650 a month. All of them keep ad spend separate.",
        "Before you compare quotes, check whether a fee includes ad design, how often ads are refreshed, whether there is a setup fee or minimum term, and whether VAT is added.",
      ],
    },
    {
      heading: "Hidden costs: creative, the 2% location fee and VAT",
      paragraphs: [
        "Three costs often surprise UK businesses after their first invoice:",
      ],
      list: [
        "Ad creative: Lilach Bullock puts a single video ad from a freelancer at £150 to £600, and static images from a designer at £30 to £80 each. Ads need refreshing every few weeks.",
        "Meta's UK location fee: from 1 July 2026 Meta adds a 2% fee to ads shown to people in the UK, to cover the UK Digital Services Tax. On £1,000 of ads, that is £20 more. It is based on where the ad is shown, not where your business is.",
        "VAT: Meta and most agencies charge VAT where it applies. VAT-registered businesses can usually reclaim it, but it still affects cash flow.",
      ],
    },
    {
      heading: "Example: what £500 a month could look like",
      paragraphs: [
        "This is a worked example using the averages above, not a forecast or a promise. A local business spends £500 a month on Facebook and Instagram ads aimed at people in its area.",
      ],
      list: [
        "Ad spend: £500, plus the 2% location fee (£10), so £510 before any VAT.",
        "At Whito's average cost per click of £0.72, that is roughly 690 clicks.",
        "At Whito's typical cost per lead of £8 to £25, that is roughly 20 to 60 enquiries.",
      ],
      after: [
        "Real results can be better or worse. They depend on your offer, your ad, how fast you reply and how good your landing page is. A lead form or WhatsApp button often brings cheaper enquiries than sending people to a slow website.",
      ],
    },
    {
      heading: "What makes Facebook ads cost more or less",
      list: [
        "Your audience: a small, specific audience usually costs more per 1,000 views than a broad local one.",
        "Your industry: finance, legal and B2B audiences cost more than most local consumer services.",
        "The time of year: late November and December are usually the most expensive months.",
        "Your ad: Meta charges less for ads that people react to, so a clear offer and strong image lower your costs.",
        "Your goal: paying for views is cheaper than paying for leads or sales, but views alone do not bring customers.",
        "Your tracking: without the Meta Pixel and conversion tracking, Meta cannot learn who becomes a customer.",
        "Your follow-up: slow replies to messages and forms waste leads you have already paid for.",
      ],
    },
    {
      heading: "Facebook ads or Google Ads: which costs less?",
      paragraphs: [
        "Whito's comparison puts the average UK click at £0.72 on Facebook and £1.45 on Google, so Facebook clicks are often cheaper. But the two do different jobs.",
        "Google Ads shows your business to people already searching for your service, such as \"emergency locksmith Leeds\". Those clicks cost more, but the person is ready to buy. Facebook ads reach people before they search, which suits offers, events, new products and local services people do not search for every day.",
        "Many small businesses use Google Ads for urgent searches and Facebook ads for offers and retargeting. Our guide on [how much Google Ads costs in the UK](/blog/google-ads-cost-uk/) explains search ad prices, and our [Google Ads management](/services/google-ads/) page explains how we run search campaigns.",
      ],
    },
    {
      heading: "Red flags when hiring a Facebook ads agency",
      list: [
        "Ad spend mixed into the fee: you should always see what goes to Meta and what goes to the agency.",
        "The agency owns your ad account: you should own your ad account, page and pixel, and keep them if you leave.",
        "Guaranteed leads or sales: nobody controls Meta's auction or your customers.",
        "Reports with only likes and reach: you need clicks, messages, leads and cost per lead from your own account.",
        "No plan for new creative: the same ad for months gets more expensive.",
        "Long contracts with no exit: a fair provider explains the minimum term and notice period up front.",
      ],
    },
    {
      heading: "udoso Digital Marketing's Facebook ads packages",
      paragraphs: [
        `We publish our management prices so you can compare them with the market figures above. Your ad spend is always paid directly to Meta and is never part of our fee. Full details are on our [Meta Ads management page](/services/meta-ads/).`,
      ],
      table: {
        caption: "udoso Digital Marketing Facebook ads management packages (management fee only)",
        head: ["Package", "Monthly fee", "Best for", "Ad spend range"],
        rows: [
          [starter.name, gbp(starter.price), starter.bestFor, starter.spendNote.replace("For ad spend", "Ad spend")],
          [growth.name, gbp(growth.price), growth.bestFor, growth.spendNote.replace("For ad spend", "Ad spend")],
          [pro.name, gbp(pro.price), pro.bestFor, pro.spendNote.replace("For ad spend", "Ad spend")],
        ],
      },
      after: [
        "Every package covers Facebook and Instagram. There is a one-off £149 setup fee, which is free when you start with 3 months, and any VAT is shown on your written quote. We do not promise leads or sales, and your monthly report uses your own Meta Ads account data.",
      ],
      cta: {
        title: "Want to see which package fits your budget?",
        text: "Tell us your service, your area and your rough ad budget. We will check your page and Meta setup for free and recommend a package in writing.",
        primary: { label: "Get a Free Meta Ads Check", href: "/contact/" },
        secondary: { label: "View All Packages", href: "/services/meta-ads/" },
      },
    },
  ],
  faqs: [
    {
      question: "How much do Facebook ads cost per month in the UK?",
      answer:
        "Most UK small businesses spend £300 to £2,500 a month on Facebook ad spend. Whito says £300 a month is the minimum for meaningful data. If someone manages the ads for you, their fee is extra: about £300 to £800 a month for a freelancer and £500 to £2,500 or more for an agency.",
    },
    {
      question: "What is the average cost per click for Facebook ads in the UK?",
      answer:
        "Whito's 2026 UK figures put the average Facebook cost per click at £0.72 and Instagram at £0.88. Under £0.50 is a good result. Your own cost depends on your audience, industry, ad and the time of year.",
    },
    {
      question: "How much does a Facebook lead cost in the UK?",
      answer:
        "Whito puts a typical UK cost per lead at £8 to £25, with under £10 being a good result. Specialist services, finance and B2B leads often cost more.",
    },
    {
      question: "Is £5 a day enough for Facebook ads?",
      answer:
        "£5 a day (about £150 a month) is enough for a small local test, but results can take longer and be less reliable. Whito suggests £300 a month as the minimum for meaningful data.",
    },
    {
      question: "Does Meta charge VAT or extra fees on UK ads?",
      answer:
        "Yes. From 1 July 2026 Meta adds a 2% location fee to ads shown in the UK, to cover the UK Digital Services Tax. VAT can also apply. VAT-registered businesses can usually reclaim the VAT.",
    },
    {
      question: "How much does udoso Digital Marketing charge for Facebook ads?",
      answer: `Our Facebook ads management starts at ${gbp(starter.price)} a month (${starter.name}), with ${growth.name} at ${gbp(growth.price)} and ${pro.name} at ${gbp(pro.price)}. Ad spend is paid directly to Meta and is not included. A one-off £149 setup fee applies, free when you start with 3 months.`,
    },
  ],
  sources: [
    {
      label: "Whito: Facebook and Instagram ads for UK small businesses (updated November 2026)",
      url: "https://whito.co.uk/guides/facebook-instagram-ads-uk-small-businesses/",
    },
    {
      label: "Lilach Bullock: What does running Facebook ads cost in 2026?",
      url: "https://www.lilachbullock.com/what-does-running-facebook-ads-cost/",
    },
    {
      label: "ExpertSure: Facebook advertising costs UK, ad spend and agency fees",
      url: "https://www.expertsure.com/uk/digital-marketing/facebook-advertising-costs/",
    },
    {
      label: "Search Engine Land: Meta is passing Europe's digital taxes directly to advertisers",
      url: "https://searchengineland.com/meta-is-passing-europes-digital-taxes-directly-to-advertisers-471303",
    },
    {
      label: "EMARKETER: Meta passes location fees onto businesses",
      url: "https://www.emarketer.com/content/meta-passes-location-fees-onto-businesses-raising-ad-costs-across-europe",
    },
  ],
  related: [
    { label: "Meta Ads management", href: "/services/meta-ads/", text: "Facebook and Instagram ads with clear monthly packages." },
    { label: "Google Ads management", href: "/services/google-ads/", text: "Search ads for people already looking for your service." },
    { label: "How much does Google Ads cost in the UK?", href: "/blog/google-ads-cost-uk/", text: "Cost per click, budgets and management fees for search ads." },
    { label: "How much does a website cost in the UK?", href: "/blog/how-much-does-a-website-cost-uk/", text: "Prices for websites and landing pages that turn clicks into enquiries." },
    { label: "How much does SEO cost in the UK?", href: "/blog/how-much-does-seo-cost-uk/", text: "Monthly SEO, local SEO and audit prices for small businesses." },
    { label: "SEO agency for Dudley businesses", href: "/seo-agency-dudley/", text: "Local SEO for Dudley, Stourbridge, Halesowen and Brierley Hill." },
    { label: "Websites for Tradesmen", href: "/websites-for-trades/", text: "Websites built to get calls and quote requests." },
  ],
  cta: {
    title: "Want Facebook Ads That Bring Real Enquiries?",
    text: "Send your service, your area and your rough budget. We will check your page and Meta setup for free and send a clear plan and price in writing.",
  },
};
