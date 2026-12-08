import {
  caseStudies as rawCases,
  faqs,
  industries,
  services as rawServices,
} from "@/lib/content";

/** House style: no em or en dashes in page copy. */
export const undash = (t: string) => t.replace(/\s*[—–]\s*/g, ", ");
const services = rawServices.map((s) => ({ ...s, summary: undash(s.summary) }));
const caseStudies = rawCases.map((c) => ({ ...c, summary: undash(c.summary) }));

/** GoHighLevel "Simplufy Intro Call" calendar (docs/ghl-simplufy-intro-call-and-form-setup.md). */
export const BOOKING_URL =
  "https://api.leadconnectorhq.com/widget/booking/gu9pNbbTiPcWRzbYZyjR";

/** Menu items open their own page when there is one; the rest are homepage section anchors. */
export const navItems: { label: string; href: string; page?: string }[] = [
  { label: "How it works", href: "#how-it-works", page: "/how-it-works" },
  { label: "Services", href: "#services", page: "/services" },
  { label: "Results", href: "#results", page: "/case-studies" },
  { label: "Plans", href: "#plans" },
  { label: "Industries", href: "#industries", page: "/industries" },
];

export const channels = [
  "Google Search",
  "Local Services Ads",
  "Performance Max",
  "Meta",
  "Instagram",
  "TikTok",
  "YouTube",
  "GoHighLevel",
  "Google Business Profile",
  "GA4",
  "Search Console",
];

/** Illustrative example search ads for fictional service businesses. */
export const sampleAds = [
  {
    url: "halyardroofing.com",
    title: "Roof Leak After the Storm? | Inspection This Week, Not Next Month",
    body: "Photos of every problem, a written estimate the same day and a crew that shows up when it says it will.",
    links: ["Roof Repair", "Storm Damage", "Financing"],
    call: "Licensed and Insured · Free Inspection",
  },
  {
    url: "brightwakedetail.com",
    title: "Ceramic Coating That Outlasts the Lease | Book a Free Paint Check",
    body: "Pick your package online, see the price up front and get a reminder the night before.",
    links: ["Packages", "Before and After", "Book Now"],
    call: "5-Year Coating · Mobile Service",
  },
  {
    url: "lumenskinstudio.com",
    title: "Botox in St. Pete | Same-Week Consults With a Nurse Injector",
    body: "Real before and after photos, honest pricing and a consult you can book in under a minute.",
    links: ["Treatments", "Pricing", "Book a Consult"],
    call: "Nurse Injectors · Evening Hours",
  },
  {
    url: "quickvalveplumbing.com",
    title: "Burst Pipe? A Plumber Calls You Back in 5 Minutes",
    body: "Upfront pricing before we start. Texts with your tech's name and arrival time.",
    links: ["Emergency", "Water Heaters", "Drains"],
    call: "24/7 Dispatch · Upfront Pricing",
  },
  {
    url: "fernrowlawn.com",
    title: "Your Lawn, Handled Every Other Week | Quote in 60 Seconds",
    body: "Measure your yard from a satellite photo and get a price without a sales visit.",
    links: ["Mowing", "Landscaping", "Get a Quote"],
    call: "Locally Owned · No Contracts",
  },
  {
    url: "antlerpest.com",
    title: "Seeing Roaches at Night? We Treat This Week",
    body: "Kid- and pet-safe treatments with free re-service between visits if they come back.",
    links: ["Pest Plans", "Termites", "Schedule"],
    call: "Free Re-Service · Same-Week Visits",
  },
];

export const sampleAdsB = [
  {
    url: "clearpanewindows.com",
    title: "Hurricane Windows, Installed Before Storm Season | Free Quote",
    body: "Impact-rated windows with financing options and a timeline you can plan around.",
    links: ["Impact Windows", "Doors", "Financing"],
    call: "Impact Rated · Financing Available",
  },
  {
    url: "northpointowners.com",
    title: "Stuck at the Same Revenue for 2 Years? | Book a Strategy Call",
    body: "A 12-week program for owners who want a plan, a scorecard and someone to answer to.",
    links: ["Program", "Results", "Apply"],
    call: "1:1 Coaching · Weekly Calls",
  },
  {
    url: "coolwickhvac.com",
    title: "AC Out in July? Same-Day Repair Across Pinellas",
    body: "A real person answers, you get a window and a text when the tech is on the way.",
    links: ["AC Repair", "New Systems", "Maintenance Plans"],
    call: "Same-Day Service · Financing",
  },
  {
    url: "wirewellhome.com",
    title: "Whole-Home Wi-Fi and Cameras, Installed in One Day",
    body: "A free walkthrough, a fixed quote and one team for networking, cameras and audio.",
    links: ["Cameras", "Networking", "Home Theater"],
    call: "Certified Installers · Fixed Quotes",
  },
  {
    url: "chromalinewraps.com",
    title: "Color-Change Wraps and PPF | See Your Car in 40+ Colors",
    body: "Book a design consult and see a mockup before a single panel is wrapped.",
    links: ["Wraps", "PPF", "Window Tint"],
    call: "Warranty Included · Design Consults",
  },
  {
    url: "ledgerlinepartners.com",
    title: "Your Sales Team Is Losing Leads in the Inbox | Fix It in 30 Days",
    body: "A CRM, follow-up and reporting setup for B2B service firms that sell on calls.",
    links: ["How It Works", "Case Studies", "Book a Call"],
    call: "B2B Services · 30-Day Setup",
  },
];

export const steps = [
  {
    n: "01",
    title: "Audit",
    body: "We start with what you already have: your site, ad accounts, call tracking, CRM and how fast leads get a reply. Then we find the biggest leak.",
    bullets: ["Website, speed and service pages", "Ad accounts and tracking", "Lead response time and CRM stages"],
    you: false,
  },
  {
    n: "02",
    title: "Plan",
    body: "You get a short plan: which channels to run, which pages to build, what the budget does and what a booked call should cost.",
    bullets: ["Channel and budget split", "Pages to build or fix", "Target cost per booked call"],
    you: false,
  },
  {
    n: "03",
    title: "Build",
    body: "We build the pages, write the ads and wire the CRM so every form, call and missed call lands in one pipeline with an instant reply.",
    bullets: ["Service and city landing pages", "Search, LSA and Meta campaigns", "GoHighLevel forms, calendars and texts"],
    you: false,
  },
  {
    n: "04",
    title: "Review",
    body: "Nothing goes live until you sign off. Check the pages, the ad copy and the follow-up texts in one pass. Change anything you want.",
    bullets: ["Approve pages and ad copy", "Edit follow-up texts and emails", "Sign off on budget and tracking"],
    you: true,
  },
  {
    n: "05",
    title: "Launch and improve",
    body: "We launch and watch the numbers that matter: calls, forms, booked jobs and cost per booked job. Every month you get a plain-English report.",
    bullets: ["Checkpoints on days 1, 7, 14 and 30", "Budget moves to what books jobs", "A monthly report you can read in 5 minutes"],
    you: false,
  },
];

export const nightLog = [
  { time: "9:41 PM", title: "New form lead.", body: "Roof repair request from Google LSA. Text sent in 38 seconds." },
  { time: "9:44 PM", title: "Lead replied.", body: "Picked Thursday 10:00 AM. Inspection booked on the calendar." },
  { time: "11:15 PM", title: "Missed call caught.", body: "Auto-text went out: “Sorry we missed you. Repair or new roof?”" },
  { time: "7:30 AM", title: "Morning summary sent.", body: "3 new leads overnight, 2 booked, 1 needs a call back today." },
];

export const servicePick = (slug: string) => services.find((s) => s.slug === slug)!;

export const featuredCase = caseStudies[0];
export const otherCases = caseStudies.slice(1);

export const plans = [
  {
    name: "Free audit",
    badge: "Start here",
    price: "$0",
    unit: "30-minute call",
    note: "We review your site, ads and follow-up live on the call and show you the biggest leak first.",
    cta: "Book your free audit",
    main: true,
    ticks: [
      "Website and landing page review",
      "Ad account and tracking check",
      "Lead response time test",
      "CRM and booking path walkthrough",
      "A short list of what to fix first",
    ],
  },
  {
    name: "Build",
    badge: "",
    price: "Project",
    unit: "fixed scope",
    note: "A new website or landing pages, CRM setup and tracking, built once and handed over working.",
    cta: "Talk about a build",
    main: false,
    ticks: [
      "Website or landing pages",
      "Service and city page structure",
      "GoHighLevel forms, calendars and texts",
      "Call tracking and analytics",
      "SEO, AEO and GEO foundations",
    ],
  },
  {
    name: "Growth partner",
    badge: "",
    price: "Monthly",
    unit: "ongoing",
    note: "We run the ads, the follow-up and the reporting every month and keep improving what books jobs.",
    cta: "Talk about growth",
    main: false,
    ticks: [
      "Google, LSA, Meta and TikTok ads",
      "Landing page tests",
      "CRM automations and follow-up",
      "SEO content and local pages",
      "Monthly report and strategy call",
    ],
  },
];

const faqPick = [
  "What industries does Simplufy work with?",
  "What does Simplufy actually build?",
  "How do you decide what to fix first?",
  "Can the website use GoHighLevel forms and booking calendars?",
  "Do you offer paid advertising management?",
  "What is the difference between SEO, AEO, and GEO?",
  "What kind of AI implementation does Simplufy provide?",
  "How do we get started?",
];

/** Keeps the first two sentences so the accordion reads like the reference. */
const shorten = (text: string) => {
  const parts = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  return undash(parts.slice(0, 2).join("").trim());
};

export const faqItems = faqPick
  .map((q) => faqs.find((f) => f.question === q))
  .filter((f): f is (typeof faqs)[number] => Boolean(f))
  .map((f) => ({ question: f.question, answer: shorten(f.answer) }));

export { caseStudies, industries, services };

/**
 * The How it works sales video. Set `src` to an .mp4/.webm path in /public (e.g. "/video/vsl.mp4")
 * or a YouTube or Vimeo link. Optional `poster` is a still shown before play.
 */
export const vsl: { src: string; poster?: string } = {
  src: "/video/how-it-works.mp4",
  poster: "/video/how-it-works-poster.jpg",
};
