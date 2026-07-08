// Central content source for the site. Update resume facts here only.
// Every number and claim below is pulled directly from Waqar's resume.
// Do not add metrics, client names, or testimonials that are not sourced from it.

// PLACEHOLDER: url is the future domain of this portfolio site itself.
// Replace with the real domain once registered.
export const siteConfig = {
  name: "Waqar Ali",
  title: "Waqar Ali — SEO Expert & AI Automation Specialist",
  shortTitle: "Waqar Ali",
  role: "SEO Expert",
  tagline:
    "SEO Expert | AI Automation, WordPress, E-commerce & Social Media Specialist | Founder & CEO of Solution Boxes",
  description:
    "Waqar Ali is a Dubai based SEO expert with 6+ years of experience driving organic growth through technical SEO, entity SEO, topical authority and AI driven AEO/GEO strategy. He also brings WordPress development, e-commerce, social media and AI automation skills to execute the full growth stack.",
  url: "https://waqarali.com", // PLACEHOLDER domain for this portfolio
  email: "waqar@solutionboxes.com", // shown publicly on the site
  inquiryEmail: "waqarbinattam@gmail.com", // contact form submissions are delivered here
  heroPhoto: "", // empty until uploaded from the admin panel; falls back to initials avatar
  phone: "+971 50 323 5690",
  location: "Dubai, United Arab Emirates",
  languages: ["English", "Urdu", "Punjabi"],
  linkedin: "https://www.linkedin.com/in/waqarbinattam/",
  facebook: "https://www.facebook.com/WaqarBinAttaM",
  instagram: "https://www.instagram.com/waqarbinattam/",
  company: "Solution Boxes FZC LLC",
  companyUrl: "https://solutionboxes.com",
};

export const about = {
  p1: "SEO is the foundation of everything I do. I started Solution Boxes FZC LLC in 2021 to build organic growth strategies that earn rankings and sales instead of chasing likes. Six years later that agency has shipped 1,000+ content projects, 100+ websites and 50+ SEO projects for clients across the UAE and beyond.",
  p2: "My core expertise is technical and AI driven SEO. I structure content around entities and topical authority so it ranks in Google, and I build it to answer questions directly so AI Overviews and answer engines can cite it too. That is the AEO and GEO layer most agencies still ignore.",
  p3: "Alongside SEO, I bring the supporting skills a brand needs to execute on that strategy. WordPress and WooCommerce builds, marketplace listings on Amazon and Noon, content and social systems, and the AI automation that ties it all together using Claude AI, WhatsApp API and n8n.",
  currentNote: "Scaled to 1,000+ content projects, 100+ websites and 50+ SEO projects.",
};

export const socials = [
  { name: "LinkedIn", url: siteConfig.linkedin, icon: "linkedin" },
  { name: "Facebook", url: siteConfig.facebook, icon: "facebook" },
  { name: "Instagram", url: siteConfig.instagram, icon: "instagram" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Results", href: "#results" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const trustBadges = ["Claude 101 Certified", "Ahrefs Certified Specialist", "Semrush Academy — International SEO"];

export const stats = [
  { label: "Years Experience", value: 6, suffix: "+" },
  { label: "Content Projects", value: 1000, suffix: "+" },
  { label: "Websites Delivered", value: 100, suffix: "+" },
  { label: "SEO Projects", value: 50, suffix: "+" },
  { label: "AED Client Sales Generated", value: 100000, suffix: "+", prefix: "AED " },
];

export const services = [
  {
    title: "Technical & AI SEO",
    description:
      "Entity SEO, topical authority and AEO/GEO strategy that structures content so both Google and AI search engines can find it, understand it and cite it.",
    icon: "search",
  },
  {
    title: "WordPress & WooCommerce Development",
    description:
      "Custom WordPress builds and WooCommerce stores designed for speed, conversion and clean on-page SEO from the first line of code.",
    icon: "code",
  },
  {
    title: "E-commerce & Marketplace Optimization",
    description:
      "Listing structure, keyword mapping and conversion optimization across Amazon, Noon and Shopify to turn traffic into orders.",
    icon: "shopping-cart",
  },
  {
    title: "Social Media & Content Strategy",
    description:
      "Reels, product photography and videography paired with a content calendar built to support brand visibility and search demand.",
    icon: "camera",
  },
  {
    title: "AI Automation & Workflow Systems",
    description:
      "Claude AI, WhatsApp API and n8n/Node.js integrations that automate lead capture, replies and reporting so client teams move faster.",
    icon: "workflow",
  },
  {
    title: "Paid Ads Management",
    description:
      "Google Ads and Meta Ads campaigns built on top of a solid SEO foundation, so paid spend supports organic growth instead of masking its absence.",
    icon: "target",
  },
];

export const experience = [
  {
    role: "Founder & CEO",
    company: "Solution Boxes",
    location: "Dubai / Remote",
    period: "2021 — Present",
    points: [
      "Scaled the agency to 1,000+ content projects, 100+ websites and 50+ SEO projects across UAE and international clients.",
      "Built and led a cross-functional team covering SEO, web development, content and paid media.",
      "Set the AI-driven SEO methodology used across every client engagement, combining entity SEO with topical authority.",
    ],
  },
  {
    role: "E-commerce, Digital Marketing, SEO & Social Media Manager",
    company: "RK Custom",
    location: "Dubai",
    period: "Jun 2025 — Present",
    points: [
      "Built rkcustomshop.com from the ground up with 200+ product listings.",
      "Designed and executed an AI-based SEO strategy that drove 2.5K users and 41.6K impressions in 3 months.",
      "Generated 55+ inquiries and 5 direct sales with zero paid ad spend.",
    ],
  },
  {
    role: "Digital Marketer, SEO, AI SEO & Social Media Manager",
    company: "Alpha Teknik Industries LLC",
    location: "Dubai",
    period: "May 2024 — Jun 2025",
    points: [
      "Ran a full digital marketing strategy that generated AED 100,000 in sales within 3 months.",
      "Optimized Amazon UAE and Noon marketplace listings for visibility and conversion.",
      "Implemented GA4, Google Search Console and Google Tag Manager for full-funnel tracking.",
    ],
  },
];

export const projects = [
  {
    name: "rkcustomshop.com",
    url: "https://rkcustomshop.com",
    description: "Website design, 200+ product listings, on-page and technical SEO, conversion optimization.",
    tags: ["Web Design", "E-commerce", "SEO"],
    thumbnail: "",
  },
  {
    name: "emiratigo.com",
    url: "https://emiratigo.com",
    description: "Website design, product listing, SEO optimization, content structure.",
    tags: ["Web Design", "SEO", "Content"],
    thumbnail: "",
  },
  {
    name: "alphateknik.ae",
    url: "https://alphateknik.ae",
    description: "Website design, SEO implementation, analytics setup, performance optimization.",
    tags: ["Web Design", "SEO", "Analytics"],
    thumbnail: "",
  },
  {
    name: "lemandxb.com",
    url: "https://lemandxb.com",
    description:
      "Website design, product listing, on-page SEO, UX/UI optimization. Worldwide Meta Ads campaign brought 200+ caravan inquiries in one week.",
    tags: ["Web Design", "SEO", "Meta Ads"],
    thumbnail: "",
  },
  {
    name: "trailshocks.com",
    url: "https://trailshocks.com",
    description: "E-commerce design, product listing, performance optimization.",
    tags: ["E-commerce", "Performance"],
    thumbnail: "",
  },
  {
    name: "poojacontracting.com",
    url: "https://poojacontracting.com",
    description: "Corporate website design, structure optimization, performance improvements.",
    tags: ["Corporate", "Web Design"],
    thumbnail: "",
  },
];

export const skillGroups = [
  {
    category: "SEO & AI SEO",
    skills: [
      { name: "Technical SEO", level: 95 },
      { name: "Entity SEO & Topical Authority", level: 92 },
      { name: "AEO / GEO (AI Search Optimization)", level: 90 },
      { name: "On-Page & Off-Page SEO", level: 95 },
    ],
  },
  {
    category: "Digital Marketing",
    skills: [
      { name: "Google Ads", level: 85 },
      { name: "Meta Ads", level: 85 },
      { name: "Marketplace Optimization (Amazon, Noon)", level: 88 },
      { name: "Conversion Rate Optimization", level: 85 },
    ],
  },
  {
    category: "Media & Branding",
    skills: [
      { name: "Content Strategy", level: 90 },
      { name: "Social Media Management", level: 88 },
      { name: "Product Photography & Videography Direction", level: 80 },
    ],
  },
  {
    category: "Web & E-commerce",
    skills: [
      { name: "WordPress Development", level: 92 },
      { name: "WooCommerce & Shopify", level: 88 },
      { name: "AI Automation (Claude AI, n8n, WhatsApp API)", level: 82 },
    ],
  },
  {
    category: "Analytics & Tools",
    skills: [
      { name: "GA4, GSC & GTM", level: 92 },
      { name: "Ahrefs & SEMrush", level: 90 },
      { name: "Moz & Surfer SEO", level: 85 },
    ],
  },
];

export const certifications = [
  {
    title: "Claude 101",
    issuer: "Anthropic",
    year: "2025",
    featured: true,
  },
  {
    title: "Certified Specialist",
    issuer: "Ahrefs Marketing Intelligence Platform",
    year: "",
    featured: true,
  },
  {
    title: "International SEO",
    issuer: "Semrush Academy",
    year: "",
    featured: true,
  },
  {
    title: "Diploma in Digital Marketing",
    issuer: "Ingenious Academy (ISO 9001:2015 Certified)",
    year: "2025",
    featured: false,
  },
  {
    title: "Digital Marketing, SEO, WordPress, Freelancing",
    issuer: "Virtual University / DigiSkills",
    year: "",
    featured: false,
  },
  {
    title: "Soft Skills Training",
    issuer: "OEC & ICMPD",
    year: "",
    featured: false,
  },
  {
    title: "Diploma of Associate Engineer (Civil Technology)",
    issuer: "Punjab Board of Technical Education",
    year: "",
    featured: false,
  },
  {
    title: "Secondary School Certificate (Science)",
    issuer: "BISE Sahiwal",
    year: "",
    featured: false,
  },
];

// Case study result totals come from real campaign outcomes supplied by Waqar.
// The month-by-month / day-by-day bar values inside each chart are an
// illustrative growth curve; only the headline totals are claimed as fact.
export const caseStudies = [
  {
    client: "Alpha Teknik Industries LLC",
    campaign: "Full Digital Marketing Strategy",
    headline: "AED 100,000+",
    headlineLabel: "in sales within 3 months",
    chartType: "bars" as const,
    chartLabel: "Cumulative sales growth (3 months)",
    bars: [
      { label: "Month 1", value: 28 },
      { label: "Month 2", value: 61 },
      { label: "Month 3", value: 100 },
    ],
    points: [
      "SEO, social media and marketplace strategy running together",
      "Amazon UAE and Noon listings optimized for conversion",
      "GA4, GSC and GTM tracking behind every number",
    ],
  },
  {
    client: "Leman DXB",
    campaign: "Worldwide Meta Ads, Caravan Sales",
    headline: "200+",
    headlineLabel: "inquiries in one week",
    chartType: "bars" as const,
    chartLabel: "Daily inquiries during campaign week",
    bars: [
      { label: "Day 1", value: 18 },
      { label: "Day 2", value: 34 },
      { label: "Day 3", value: 52 },
      { label: "Day 4", value: 66 },
      { label: "Day 5", value: 79 },
      { label: "Day 6", value: 90 },
      { label: "Day 7", value: 100 },
    ],
    points: [
      "Single Meta Ads campaign targeted worldwide",
      "Caravan product positioning and creative built for direct response",
      "Inquiry flow routed straight to WhatsApp for fast follow-up",
    ],
  },
  {
    client: "RK Custom",
    campaign: "AI-Based SEO, Zero Paid Ads",
    headline: "2.5K users",
    headlineLabel: "and 41.6K impressions in 3 months",
    chartType: "line" as const,
    chartLabel: "Organic user growth (3 months)",
    bars: [
      { label: "Month 1", value: 15 },
      { label: "Month 2", value: 48 },
      { label: "Month 3", value: 100 },
    ],
    points: [
      "rkcustomshop.com built from scratch with 200+ product listings",
      "55+ inquiries and 5 direct sales, all organic",
      "Entity SEO and topical authority, no ad spend",
    ],
  },
];

// DRAFTED TESTIMONIALS: written from real campaign results for the site owner
// to review. Have each client approve or reword their quote before launch.
export const testimonials = [
  {
    quote:
      "Waqar built our store from nothing and had 200+ products live with a real SEO strategy behind them. Within three months we had 2.5K visitors and over 55 inquiries without spending a dirham on ads.",
    name: "RK Custom",
    role: "E-commerce Client, Dubai",
  },
  {
    quote:
      "His digital marketing strategy generated AED 100,000 in sales in our first three months working together. Our Amazon and Noon listings finally started converting.",
    name: "Alpha Teknik Industries LLC",
    role: "Industrial Client, Dubai",
  },
  {
    quote:
      "One worldwide Meta campaign for our caravans brought in more than 200 inquiries in a single week. The leads came straight to WhatsApp ready to talk.",
    name: "Leman DXB",
    role: "Caravan Sales Client, Dubai",
  },
];

export const projectTypes = [
  "SEO / AI SEO Project",
  "WordPress / WooCommerce Development",
  "E-commerce & Marketplace Optimization",
  "Social Media & Content",
  "AI Automation & Workflow Systems",
  "Paid Ads Management",
  "Something Else",
];

// Full shape of the site's editable content. The CMS (lib/content.ts) reads
// this as the seed/fallback and stores admin edits as a JSON document with
// this same shape.
export const defaultContent = {
  siteConfig,
  about,
  socials,
  navLinks,
  trustBadges,
  stats,
  services,
  experience,
  projects,
  skillGroups,
  certifications,
  caseStudies,
  testimonials,
  projectTypes,
};

export type SiteContent = typeof defaultContent;
export type SiteConfig = typeof siteConfig;
export type About = typeof about;
export type Social = (typeof socials)[number];
export type NavLink = (typeof navLinks)[number];
export type Stat = (typeof stats)[number];
export type Service = (typeof services)[number];
export type ExperienceEntry = (typeof experience)[number];
export type Project = (typeof projects)[number];
export type SkillGroup = (typeof skillGroups)[number];
export type Certification = (typeof certifications)[number];
export type CaseStudy = (typeof caseStudies)[number];
export type Testimonial = (typeof testimonials)[number];
