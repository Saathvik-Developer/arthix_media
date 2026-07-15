import {
  Megaphone,
  Camera,
  Fingerprint,
  Target,
  Globe,
  Search,
  Lightbulb,
  Palette,
  Rocket,
  TrendingUp,
  Users,
  BarChart3,
  MessageSquare,
  Shield,
  Zap,
  Heart,
  type LucideIcon,
} from "lucide-react";

/* ═══════════════════════════════════════════════════
   Navigation
   ═══════════════════════════════════════════════════ */

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* ═══════════════════════════════════════════════════
   Social Proof / Trust Metrics
   ═══════════════════════════════════════════════════ */

export interface TrustMetric {
  value: number;
  suffix: string;
  label: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 30, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "M+", label: "Impressions Generated" },
];

/* ═══════════════════════════════════════════════════
   Services
   ═══════════════════════════════════════════════════ */

export interface ServiceItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "social-media",
    icon: Megaphone,
    title: "Social Media Marketing",
    description:
      "Strategic social media management that builds engagement, grows audiences, and drives real business results across every platform.",
    features: [
      "Social Media Strategy",
      "Instagram & Facebook Management",
      "LinkedIn Management",
      "Content Calendar & Planning",
      "Reels Strategy & Editing",
      "Community Management",
      "Analytics & Competitor Analysis",
    ],
  },
  {
    id: "content-creation",
    icon: Camera,
    title: "Content Creation",
    description:
      "Professional content that tells your brand story — from photography and videography to scripts and short-form video production.",
    features: [
      "Photography & Videography",
      "Product & Corporate Shoots",
      "Script Writing",
      "Video Editing",
      "Short-form Content",
      "AI Video Production",
    ],
  },
  {
    id: "branding",
    icon: Fingerprint,
    title: "Branding & Identity",
    description:
      "Build a distinctive brand identity that positions you as an authority. From personal branding to complete brand strategy.",
    features: [
      "Personal & Founder Branding",
      "CEO & LinkedIn Branding",
      "Executive Positioning",
      "Thought Leadership",
      "Brand Strategy & Positioning",
      "Brand Voice & Messaging",
    ],
  },
  {
    id: "performance",
    icon: Target,
    title: "Performance Marketing",
    description:
      "Data-driven ad campaigns that generate qualified leads, lower acquisition costs, and maximize your return on investment.",
    features: [
      "Meta Ads & Google Ads",
      "Lead Generation",
      "Sales Funnels",
      "Retargeting Campaigns",
      "Conversion Tracking",
      "Campaign Optimization",
    ],
  },
  {
    id: "web-development",
    icon: Globe,
    title: "Website Development",
    description:
      "Premium, SEO-optimized websites designed to convert visitors into customers. Built for speed, accessibility, and growth.",
    features: [
      "Business & Corporate Websites",
      "Landing Pages",
      "Portfolio Websites",
      "SEO-Friendly Development",
    ],
  },
];

/* ═══════════════════════════════════════════════════
   Why Choose Arthix
   ═══════════════════════════════════════════════════ */

export interface Differentiator {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const DIFFERENTIATORS: Differentiator[] = [
  {
    icon: Search,
    title: "Strategy Before Content",
    description:
      "We don't post and pray. Every piece of content is backed by research, data, and a clear strategic objective.",
  },
  {
    icon: BarChart3,
    title: "Results-Driven Marketing",
    description:
      "Vanity metrics don't pay bills. We focus on the numbers that drive actual business growth — leads, conversions, revenue.",
  },
  {
    icon: Users,
    title: "Founder-Led Execution",
    description:
      "Your projects are handled directly by our founding team — not passed off to junior staff or outsourced teams.",
  },
  {
    icon: Palette,
    title: "Creative + Performance",
    description:
      "We bridge the gap between beautiful creative work and measurable marketing performance. You get both.",
  },
  {
    icon: TrendingUp,
    title: "Personalized Growth Plans",
    description:
      "No cookie-cutter packages. Every strategy is tailored to your business goals, industry, and growth stage.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "Regular updates, clear reporting, and honest conversations. You always know what's happening with your brand.",
  },
  {
    icon: Shield,
    title: "Data-Driven Decisions",
    description:
      "Every recommendation is backed by analytics. We test, measure, and optimize continuously for better results.",
  },
  {
    icon: Zap,
    title: "End-to-End Solutions",
    description:
      "From branding to content to ads to websites — everything under one roof. Consistent brand experience, zero coordination headaches.",
  },
];

/* ═══════════════════════════════════════════════════
   Process Steps
   ═══════════════════════════════════════════════════ */

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Discover",
    description:
      "We learn your business, goals, audience, and competitive landscape inside out.",
    icon: Search,
  },
  {
    step: 2,
    title: "Strategize",
    description:
      "We build a tailored marketing and content strategy aligned with your growth objectives.",
    icon: Lightbulb,
  },
  {
    step: 3,
    title: "Create",
    description:
      "Our team produces high-quality content, designs, and campaigns that resonate with your audience.",
    icon: Palette,
  },
  {
    step: 4,
    title: "Execute",
    description:
      "We launch and manage campaigns across all channels with precision and attention to detail.",
    icon: Rocket,
  },
  {
    step: 5,
    title: "Grow",
    description:
      "We analyze results, optimize performance, and scale what works to accelerate your growth.",
    icon: TrendingUp,
  },
];

/* ═══════════════════════════════════════════════════
   Industries
   ═══════════════════════════════════════════════════ */

export const INDUSTRIES: string[] = [
  "Real Estate",
  "Healthcare",
  "Restaurants & Cafés",
  "Retail & E-Commerce",
  "Education",
  "Technology",
  "Finance",
  "Fashion",
  "NGOs & Non-Profits",
  "Professional Services",
  "Personal Brands",
  "Startups",
];

/* ═══════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════ */

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What makes Arthix different from other marketing agencies?",
    answer:
      "We combine strategic thinking with creative execution, led directly by our founding team. Unlike agencies that hand off work to junior staff, every project gets senior-level attention. We focus on measurable business outcomes — not just likes and followers.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "While some improvements are visible within the first month, meaningful results typically emerge within 60–90 days. Branding and organic growth require consistency — we set realistic expectations and provide transparent progress updates along the way.",
  },
  {
    question: "Do you work with small businesses and startups?",
    answer:
      "Absolutely. A significant portion of our clients are founders, small businesses, and startups looking to establish a strong digital presence. We tailor our strategies to your budget and growth stage.",
  },
  {
    question: "What's included in a strategy call?",
    answer:
      "During the free strategy call, we'll discuss your business goals, current marketing efforts, target audience, and challenges. We'll share initial insights and outline how we can help you grow — with no obligation or pressure.",
  },
  {
    question: "Can you handle everything from branding to ads?",
    answer:
      "Yes. We offer end-to-end digital marketing services — branding, content creation, social media management, performance marketing, and website development. Having everything under one roof ensures brand consistency and eliminates coordination overhead.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We've worked across real estate, healthcare, restaurants, retail, education, technology, finance, fashion, and professional services. Our strategic approach adapts to any industry — we study your market deeply before creating a single piece of content.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We establish clear KPIs at the start of every engagement — whether that's lead generation, brand awareness, engagement rates, or revenue growth. Monthly reports break down performance against these goals with complete transparency.",
  },
];

/* ═══════════════════════════════════════════════════
   Testimonials (Placeholders)
   ═══════════════════════════════════════════════════ */

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  isPlaceholder: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rahul Sharma",
    role: "Founder",
    company: "TechStart Solutions",
    content:
      "Arthix transformed our social media presence completely. Within three months, our engagement tripled and we started getting qualified leads directly from Instagram.",
    isPlaceholder: true,
  },
  {
    name: "Priya Menon",
    role: "CEO",
    company: "Bloom Healthcare",
    content:
      "The team's strategic approach to personal branding helped me establish thought leadership on LinkedIn. The quality of content and consistency has been outstanding.",
    isPlaceholder: true,
  },
  {
    name: "Arjun Patel",
    role: "Managing Director",
    company: "Horizon Real Estate",
    content:
      "From branding to performance marketing, Arthix delivered everything under one roof. Our lead generation improved by 4x and the brand finally feels premium.",
    isPlaceholder: true,
  },
];

/* ═══════════════════════════════════════════════════
   Contact Information
   ═══════════════════════════════════════════════════ */

export const CONTACT = {
  phone: "+91 93980 98710",
  phoneRaw: "919398098710",
  email: "arthixmediaworks@gmail.com",
  social: {
    instagram: "#",
    linkedin: "#",
    facebook: "#",
  },
} as const;

/* ═══════════════════════════════════════════════════
   Featured Work (Placeholders)
   ═══════════════════════════════════════════════════ */

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  isPlaceholder: boolean;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "project-1",
    title: "TechStart Brand Launch",
    category: "Branding & Social Media",
    description:
      "Complete brand identity and social media strategy for a B2B tech startup. 300% increase in engagement within 90 days.",
    isPlaceholder: true,
  },
  {
    id: "project-2",
    title: "Bloom Healthcare Campaign",
    category: "Performance Marketing",
    description:
      "Multi-channel lead generation campaign for a healthcare provider. Achieved 4x ROAS and 200+ qualified leads per month.",
    isPlaceholder: true,
  },
  {
    id: "project-3",
    title: "Horizon Real Estate Rebrand",
    category: "Branding & Web Development",
    description:
      "Full rebrand and premium website development for a luxury real estate company. 150% increase in online inquiries.",
    isPlaceholder: true,
  },
];
