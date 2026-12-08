import type { BlogPost } from "./types";

/**
 * Keyword cluster: app development cost uk, how much does it cost to build an app uk,
 * cost to make an app uk, mobile app cost uk, app maintenance cost uk, apple developer fee uk.
 * Supports /services/mobile-app-development/. udoso does not publish app prices, so this post
 * shows market figures only and never a udoso price.
 */
export const appCostUk: BlogPost = {
  slug: "how-much-does-it-cost-to-build-an-app-uk",
  title: "How Much Does It Cost to Build an App in the UK? A Plain-English Guide for Small Businesses",
  metaTitle: "How Much Does an App Cost to Build in the UK? (2026)",
  description:
    "What a mobile app really costs a UK business in 2026: build prices by app type, developer day rates, iOS vs Android, app store fees and yearly upkeep.",
  published: "2026-12-08",
  updated: "2026-12-08",
  readingMinutes: 9,
  category: "Mobile Apps",
  authorId: "junaid-mazhar",
  heroCta: { label: "Get a Free App Scope Check", href: "/contact/" },
  summary:
    "Building a mobile app in the UK usually costs £15,000 to £40,000 for a simple first version (MVP), £40,000 to £100,000 for a business app with accounts, payments or bookings, and £100,000 or more for complex or regulated platforms, according to Softomate Solutions' 2026 UK guide. On top of the build, budget about 15% to 25% of the build price every year for maintenance, plus Apple's yearly developer fee and Google Play's one-off fee.",
  intro: [
    "\"How much will my app cost?\" is usually the first question a business owner asks, and the answers online range from a few thousand pounds to half a million. Both can be true, because an app can be anything from three simple screens to a full booking and payments platform.",
    "This guide explains what UK businesses typically pay in 2026, what pushes the price up or down, the costs that come after launch and how to plan a sensible first version. Market figures come from the sources listed at the end, and each figure says whose it is.",
  ],
  sections: [
    {
      heading: "How app development is priced",
      paragraphs: [
        "Every app quote is really an estimate of time: how many days of design, development, testing and project management the work will take, multiplied by a day rate. That is why the feature list matters far more than the type of business.",
        "UK providers usually charge in one of three ways:",
      ],
      list: [
        "Fixed price: one agreed price for an agreed scope. Good for a clearly defined first version.",
        "Day or hourly rate: you pay for the time used. Common when the idea is still changing.",
        "Phased build: a small first version (often called an MVP) is built and launched, then later features are priced separately.",
      ],
    },
    {
      heading: "How much an app costs in the UK by type",
      paragraphs: [
        "Softomate Solutions' 2026 UK guide gives one of the clearest breakdowns by app type and build time:",
      ],
      table: {
        caption: "Typical UK app build cost and time by app type (Softomate Solutions, 2026)",
        head: ["App type", "Typical UK cost", "Typical build time"],
        rows: [
          ["Simple internal tool (one platform)", "£12,000 to £30,000", "2 to 4 months"],
          ["Basic MVP or proof of concept", "£15,000 to £40,000", "3 to 6 months"],
          ["Mid-complexity business app", "£40,000 to £100,000", "6 to 9 months"],
          ["Enterprise or regulated platform", "£100,000 to £150,000+", "9 to 18+ months"],
        ],
      },
      after: [
        "Other UK guides land in a similar place. Arch's 2026 guide quotes Clutch data, reported by Red Eagle, putting the average UK app project budget at about £90,780 in February 2026. Most small business apps sit in the middle band, not at either end.",
        "These are market ranges, not a quote. Two apps for the same kind of business can cost very different amounts if one needs accounts, payments and an admin panel and the other does not.",
      ],
      cta: {
        title: "Not sure which band your app idea fits?",
        text: "Send us your app idea and the must-have features. We will tell you, in writing and for free, which features belong in a first version and which can wait.",
        primary: { label: "Get a Free App Scope Check", href: "/contact/" },
        secondary: "whatsapp",
      },
    },
    {
      heading: "UK app developer day rates",
      paragraphs: [
        "Because every quote is built on day rates, it helps to know what is normal. Arch's 2026 guide, citing Red Eagle, puts the median UK contract software developer at £500 a day in April 2026, and £530 a day in London.",
        "Agencies charge more than a single developer because a project also needs design, testing and project management. Softomate Solutions puts a blended UK agency team at £600 to £1,200 a day, with junior developers at £250 to £350 and senior developers at £450 to £700 a day.",
        "Location matters too. Inoxoft's 2026 guide says regional agencies in cities such as Manchester, Leeds and Bristol typically charge £55 to £85 an hour for senior developers, while London agencies sit higher.",
      ],
    },
    {
      heading: "iOS, Android or both?",
      paragraphs: [
        "Building two separate native apps, one for iPhone and one for Android, means much of the work is done twice. A cross-platform app is built once with a tool such as Flutter or React Native and runs on both.",
        "Softomate Solutions estimates that cross-platform development costs 30% to 40% less than building separate native iOS and Android apps. For most small business apps, such as bookings, orders, loyalty or customer accounts, cross-platform is the sensible choice. Native builds make more sense for apps that rely heavily on the phone's hardware, advanced graphics or very high performance.",
      ],
    },
    {
      heading: "What changes the price of an app",
      list: [
        "Number of screens and user journeys: every screen has to be designed, built and tested.",
        "User accounts and logins: sign-up, password reset and profiles add a lot of work.",
        "Payments: card payments, subscriptions or in-app purchases need careful set-up and testing.",
        "Admin panel: a place for your staff to manage orders, bookings or content is often a project of its own.",
        "Integrations: connecting to your booking system, CRM, stock system or maps adds time.",
        "Real-time features: live chat, tracking and instant notifications cost more than static content.",
        "Regulated data: health, finance and children's data need extra security and compliance work.",
        "Design: a custom, branded design costs more than a clean standard layout.",
      ],
    },
    {
      heading: "Costs after launch that people forget",
      paragraphs: [
        "The build is not the last bill. Apple and Google update their systems every year, and apps need updates to keep working, stay secure and pass store reviews.",
      ],
      list: [
        "Maintenance: Softomate Solutions advises budgeting 15% to 25% of the build price every year.",
        "Hosting and backend: Softomate Solutions puts cloud hosting and backend running costs at £200 to £2,000 a month, depending on the app and number of users.",
        "Apple Developer Program: Apple charges 99 US dollars a year, shown in local currency when you sign up.",
        "Google Play Console: a one-off registration fee of 25 US dollars, according to Google's published fee as reported by several 2026 guides.",
        "Store commission: if you sell digital goods or subscriptions inside the app, Apple and Google take a share of that revenue.",
        "New features: most apps grow after launch, and each new feature is extra work.",
      ],
      after: [
        "Over time these add up. Softomate Solutions' worked example shows a £60,000 app costing roughly £147,000 over three years once upkeep is included. That is not a reason to avoid an app, but it is a reason to start with a focused first version.",
        "Arch's guide makes the same point: hosting, monitoring, release management and support carry on after launch and should be in the budget from day one.",
      ],
    },
    {
      heading: "Red flags in cheap app quotes",
      list: [
        "No written feature list: if the quote does not say what each screen does, you cannot hold anyone to it.",
        "No testing included: an app that has not been tested on real phones will fail store review or upset users.",
        "You do not own the code or store accounts: your app should be published under your own Apple and Google developer accounts.",
        "No mention of the admin panel or backend: the \"cheap\" price may only cover the screens users see.",
        "Fixed price with no change process: new ideas always come up, so ask how changes are priced.",
        "No plan after launch: ask what happens when Apple or Google release a new system update.",
      ],
    },
    {
      heading: "How to keep your app budget under control",
      paragraphs: [
        "Start with the one job your app must do well, such as taking bookings or repeat orders, and launch that first. A smaller first version reaches customers sooner and shows you which features people really use before you pay for more.",
        "Ask yourself whether you need an app at all. If customers only need to find your services and contact you, a fast mobile-friendly [website](/services/web-development/) is cheaper and easier to find on Google. Our guide to [how much a website costs in the UK](/blog/how-much-does-a-website-cost-uk/) explains those prices.",
        "Ask every developer for the same things: the full feature list, what is not included, who owns the code and accounts, how testing works and what support costs after launch.",
      ],
    },
    {
      heading: "How udoso Digital Marketing prices app projects",
      paragraphs: [
        "We start by planning the key features with you and recommending the simplest version that does the job. Then we confirm the scope and final price in writing before any work starts, including what is not included and which third-party fees, such as the Apple and Google developer accounts, are separate. You publish under your own developer accounts. See our [mobile app development service](/services/mobile-app-development/) for how the process works.",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does it cost to build an app in the UK?",
      answer:
        "Most UK apps cost £15,000 to £40,000 for a simple first version, £40,000 to £100,000 for a business app with accounts, payments or bookings, and £100,000 or more for complex or regulated platforms, according to Softomate Solutions' 2026 UK guide.",
    },
    {
      question: "Can I get an app built for under £10,000?",
      answer:
        "Sometimes, for a very simple app with a few screens and no accounts, payments or admin panel. Check carefully what is included, especially testing, the backend and store publishing.",
    },
    {
      question: "How much does it cost to maintain an app each year?",
      answer:
        "Budget roughly 15% to 25% of the build price every year for updates, fixes and security, plus hosting costs. Softomate Solutions puts hosting and backend running costs at £200 to £2,000 a month depending on the app.",
    },
    {
      question: "How much does it cost to put an app on the App Store and Google Play?",
      answer:
        "Apple's Developer Program costs 99 US dollars a year, charged in local currency. Google Play has a one-off 25 US dollar registration fee. These are paid to Apple and Google, separate from the build price.",
    },
    {
      question: "Is it cheaper to build for iPhone and Android at the same time?",
      answer:
        "Usually, yes. A cross-platform app built once with Flutter or React Native costs about 30% to 40% less than two separate native apps, according to Softomate Solutions.",
    },
    {
      question: "How long does it take to build an app?",
      answer:
        "A basic first version usually takes about 3 to 6 months, and a mid-complexity business app about 6 to 9 months, according to Softomate Solutions. Simple internal tools can be quicker.",
    },
  ],
  sources: [
    {
      label: "Softomate Solutions: Mobile app development cost in the UK (2026)",
      url: "https://www.softomatesolutions.com/blog/mobile-app-development-cost-uk/",
    },
    { label: "Arch: App development cost UK, a 2026 budget guide", url: "https://wearearch.com/blog/app-development-cost" },
    {
      label: "Inoxoft: How much does it cost to build an app in the UK?",
      url: "https://inoxoft.com/blog/how-much-does-it-cost-to-build-an-app-in-the-uk/",
    },
    { label: "Apple Developer: Membership purchase and fees", url: "https://developer.apple.com/support/purchase-activation" },
    {
      label: "Choicely: How much does it cost to publish an app?",
      url: "https://www.choicely.com/tutorials/how-much-does-it-cost-to-publish-an-app",
    },
  ],
  related: [
    { label: "Mobile app development for UK businesses", href: "/services/mobile-app-development/" },
    { label: "Web development services", href: "/services/web-development/" },
    { label: "How much does a website cost in the UK?", href: "/blog/how-much-does-a-website-cost-uk/" },
    { label: "How much does SEO cost in the UK?", href: "/blog/how-much-does-seo-cost-uk/" },
    { label: "How much do Facebook ads cost in the UK?", href: "/blog/facebook-ads-cost-uk/" },
  ],
  cta: {
    title: "Want to Know What Your App Would Cost?",
    text: "Send your business name, your app idea and the must-have features. We will recommend the simplest first version and send the scope and price in writing.",
  },
};
