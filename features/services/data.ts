import {
  Brush,
  Clapperboard,
  Code2,
  Laptop,
  Megaphone,
  RefreshCcw,
  Search,
  ServerCog,
} from "lucide-react"

import type { Service } from "./types"

export const services: Service[] = [
  {
    slug: "web-design",
    title: "Web Design",
    description:
      "Beautiful, responsive websites focused on user experience and brand identity.",
    summary:
      "Websites that look premium, load fast, and turn visitors into customers.",
    icon: Brush,
    problem:
      "Your website is often the first impression customers get of your business. An outdated or generic design can make even a great business look untrustworthy, and a confusing or slow experience drives visitors away before they ever reach out.",
    solution:
      "We design around your brand, your audience, and your business goals — not templates. From layout and content structure to color, typography, and mobile experience, every decision is intentional and built to help your business grow.",
    features: [
      "Custom UI/UX design matched to your brand identity",
      "Mobile-first, responsive layouts",
      "Conversion-focused structure and clear calls to action",
      "Fast, accessible, SEO-friendly design",
      "Design review and approval before development",
    ],
  },

  {
    slug: "web-development",
    title: "Web Development",
    description:
      "Modern websites built for performance, scalability and long-term growth.",
    summary: "Fast, secure, scalable websites built on modern technology.",
    icon: Code2,
    problem:
      "Many websites look fine but fall apart under real use — slow load times, broken on mobile, difficult to update, and fragile as your business grows.",
    solution:
      "We build with modern frameworks like React and Next.js and clean, maintainable TypeScript, so your website is fast, secure, and easy to extend as your needs change.",
    features: [
      "Modern development with React and Next.js",
      "Performance and Core Web Vitals optimization",
      "Secure, maintainable, well-structured code",
      "CMS or headless CMS integration",
      "Analytics, tracking, and search setup",
    ],
  },

  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    description:
      "Business systems including HRMS, CMS, dashboards and internal portals.",
    summary:
      "Custom internal systems and business software built around your workflows.",
    icon: Laptop,
    problem:
      "Off-the-shelf software rarely fits how you actually work. Manual spreadsheets and disconnected tools waste time, create errors, and stop scaling with your organization.",
    solution:
      "We design and build custom web applications — management systems, dashboards, internal portals, and business tools — that match your real workflows and grow with your organization.",
    features: [
      "Custom management systems and internal portals",
      "Dashboards, reporting, and data views",
      "Role-based access control and permissions",
      "Secure APIs and reliable data storage",
      "Ongoing maintenance and support",
    ],
    relatedWork: ["ngo-management-system"],
  },

  {
    slug: "website-redesign",
    title: "Website Redesign",
    description: "Transform outdated websites into modern digital experiences.",
    summary: "A fresh, modern website that keeps what already works for you.",
    icon: RefreshCcw,
    problem:
      "An outdated website quietly costs you credibility and customers. Redesigning can feel risky, but keeping an old, slow, or dated site is often the bigger risk.",
    solution:
      "We redesign without throwing away what works. We audit your existing site, preserve your content and SEO value, and rebuild it into a modern, fast, conversion-focused experience.",
    features: [
      "Full website audit and redesign strategy",
      "Modern design that preserves your brand",
      "SEO value and content preserved through migration",
      "Performance and mobile improvements",
      "Smooth launch with minimal downtime",
    ],
  },

  {
    slug: "deployment-maintenance",
    title: "Deployment & Maintenance",
    description: "Hosting, monitoring, updates and continuous technical support.",
    summary: "Your website deployed securely and looked after long after launch.",
    icon: ServerCog,
    problem:
      "Launching is only the beginning. Websites need hosting, security patches, updates, backups, and monitoring — work that's easy to neglect until something breaks.",
    solution:
      "We handle deployment, hosting, monitoring, updates, and backups so your website stays secure, fast, and reliable while you focus on running your business.",
    features: [
      "Secure deployment and hosting setup",
      "Uptime monitoring and incident response",
      "Regular updates and security patching",
      "Backups and recovery planning",
      "Priority technical support",
    ],
  },

  {
    slug: "seo-performance",
    title: "SEO & Performance",
    description: "Improve visibility, speed and search engine rankings.",
    summary: "More visibility and faster pages that rank higher in search.",
    icon: Search,
    problem:
      "A great website does nothing if customers can't find it. Slow pages frustrate users and hurt rankings, and technical issues can stop search engines from indexing you properly.",
    solution:
      "We make your website fast and searchable — technical SEO, speed optimization, and content best practices that help you show up when customers search.",
    features: [
      "Technical SEO audits and fixes",
      "Core Web Vitals and page-speed optimization",
      "On-page SEO and keyword structure",
      "Search Console and Analytics setup",
      "Ongoing visibility improvements",
    ],
  },

  {
    slug: "social-media-management",
    title: "Social Media Management",
    description: "Build your online presence with strategic content and engagement.",
    summary: "A consistent, professional social presence that builds your brand.",
    icon: Megaphone,
    problem:
      "Running a business leaves little time for social media. Inconsistent posting and generic content make it hard to build an audience or look professional online.",
    solution:
      "We manage your social presence end to end — strategy, content creation, scheduling, and engagement — so your brand shows up consistently and professionally.",
    features: [
      "Content strategy and editorial planning",
      "Professional graphics and video content",
      "Scheduling and publishing",
      "Engagement and community management",
      "Performance reporting and refinement",
    ],
  },

  {
    slug: "creative-content",
    title: "Creative Content",
    description: "Professional graphics and video production for digital marketing.",
    summary: "Professional graphics and video that make your brand stand out.",
    icon: Clapperboard,
    problem:
      "Marketing without quality visuals looks unprofessional and fails to hold attention — in feeds, in ads, and on your website.",
    solution:
      "We produce professional graphics and video for social media, ads, websites, and campaigns that communicate your message clearly and look great.",
    features: [
      "Social media graphics and reusable templates",
      "Promotional and explainer videos",
      "Brand asset design",
      "Ad creatives that convert",
      "Content consistent with your brand",
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
