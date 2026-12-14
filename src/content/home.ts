import { offerHref } from "@/config/site";
import type { FAQ } from "./services";

/** Homepage FAQs, exactly as written in udoso-homepage-content.md. Links are shown after the answer only. */
export const homeFaqs: FAQ[] = [
  {
    question: "How much does a website cost in the UK?",
    answer:
      "The cost depends on the number of pages, design needs and features. Send us your requirements and we will confirm the price in writing before work starts.",
    link: { href: "/services/web-development/", label: "Explore Web Development" },
  },
  {
    question: "What does the Christmas 20% offer cover?",
    answer:
      "The offer gives 20% off udoso Digital Marketing service fees for web development, mobile app development, SEO, Google Ads and Meta Ads. Google and Meta ad spend is separate and is not discounted.",
    link: { href: offerHref, label: "Claim 20% Off" },
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A simple business website usually takes less time than a large website with booking or payment features. We confirm your timeline in writing before the project starts.",
    link: { href: "/services/web-development/", label: "Explore Web Development" },
  },
  {
    question: "Do you work with businesses outside London?",
    answer:
      "Yes. We work with businesses in every part of the UK, and all meetings and reports are handled online.",
  },
  {
    question: "How long does SEO take to work?",
    answer:
      "SEO is a long-term service, and results depend on your market and competition. We fix technical issues first, then improve content and track progress every month.",
    link: { href: "/services/seo/", label: "Explore SEO" },
  },
  {
    question: "Should I choose Google Ads or Meta Ads?",
    answer:
      "Choose Google Ads when people already search for your service. Choose Meta Ads when you want to reach new customers on Facebook and Instagram before they search.",
    link: { href: "/services/google-ads/", label: "Explore Google Ads" },
  },
  {
    question: "Can you improve my existing website?",
    answer:
      "Yes. We can check your current website, fix speed and mobile issues, and improve pages that do not bring enquiries. If a rebuild is better, we will explain why in simple words.",
    link: { href: "/services/web-development/", label: "Explore Web Development" },
  },
  {
    question: "Do you build apps for iOS and Android?",
    answer:
      "Yes. We build mobile apps for both iOS and Android. We plan the key features first, so your app stays simple, fast and useful.",
    link: { href: "/services/mobile-app-development/", label: "Explore Mobile App Development" },
  },
  {
    question: "Will I own my website and domain?",
    answer:
      "Yes. Your domain, website content and business accounts should stay under your control. We set everything up openly, so you always know what you own.",
  },
  {
    question: "How do I start a project with udoso Digital Marketing?",
    answer:
      "Send us a message with your business name, your city and the service you need. We will reply with the next step and a written quote.",
    link: { href: "/contact/", label: "Contact udoso Digital Marketing" },
  },
];

export const ukCities = [
  "London",
  "Manchester",
  "Birmingham",
  "Leeds",
  "Glasgow",
  "Edinburgh",
  "Bristol",
  "Liverpool",
  "Sheffield",
  "Cardiff",
  "Belfast",
  "Newcastle",
];

/** Local landing pages linked from the homepage, so Google finds them from the strongest page. */
export const localPageLinks = [
  { label: "SEO Agency Dudley", href: "/seo-agency-dudley/" },
  { label: "SEO Bradford", href: "/seo-bradford/" },
  { label: "SEO Leeds", href: "/seo-leeds/" },
  { label: "Digital Marketing Agency Bradford", href: "/digital-marketing-agency-bradford/" },
  { label: "Digital Marketing Agency Leeds", href: "/digital-marketing-agency-leeds/" },
  { label: "Web Design West Yorkshire", href: "/web-design-west-yorkshire/" },
];

/**
 * Real case studies only. TODO: add approved client projects here.
 * Each entry must be real, checkable and approved by the client.
 */
export type CaseStudy = { client: string; problem: string; work: string; result: string };
export const caseStudies: CaseStudy[] = [];
