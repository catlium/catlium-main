import type { TechnologyCategory } from "./types"

export const technologyCategories: TechnologyCategory[] = [
  {
    title: "Web Design & Development",
    description:
      "Modern technologies used to build beautiful, responsive and high-performing websites.",
    items: [
      { name: "HTML5", icon: "simple-icons:html5" },
      { name: "CSS3", icon: "simple-icons:css" },
      { name: "JavaScript", icon: "simple-icons:javascript" },
      { name: "TypeScript", icon: "simple-icons:typescript" },
      { name: "React", icon: "simple-icons:react" },
      { name: "Next.js", icon: "simple-icons:nextdotjs" },
      { name: "Tailwind CSS", icon: "simple-icons:tailwindcss" },
      { name: "GSAP", icon: "simple-icons:greensock" },
      { name: "Shadcn UI", icon: "simple-icons:shadcnui" },
    ],
  },

  {
    title: "Backend & APIs",
    description:
      "Robust backend systems powering custom business applications.",
    items: [
      { name: "Node.js", icon: "simple-icons:nodedotjs" },
      { name: "Express.js", icon: "simple-icons:express" },
      { name: "REST APIs", icon: "material-symbols:api" },
      { name: "JWT", icon: "mdi:key-chain" },
      { name: "Zod", icon: "simple-icons:zod" },
      { name: "Mongoose", icon: "simple-icons:mongoose" },
    ],
  },

  {
    title: "Databases & Storage",
    description: "Reliable data storage for modern web applications.",
    items: [
      { name: "MongoDB", icon: "simple-icons:mongodb" },
      { name: "Redis", icon: "simple-icons:redis" },
      { name: "SQLite", icon: "simple-icons:sqlite" },
    ],
  },

  {
    title: "DevOps & Deployment",
    description: "Production-ready deployments and infrastructure management.",
    items: [
      { name: "Docker", icon: "simple-icons:docker" },
      { name: "Linux", icon: "simple-icons:linux" },
      { name: "Nginx", icon: "simple-icons:nginx" },
      { name: "Cloudflare", icon: "simple-icons:cloudflare" },
      { name: "Git", icon: "simple-icons:git" },
      { name: "GitHub", icon: "simple-icons:github" },
      { name: "PNPM", icon: "simple-icons:pnpm" },
    ],
  },

  {
    title: "Design & Creative",
    description: "Design tools used to craft engaging digital experiences.",
    items: [
      { name: "Figma", icon: "simple-icons:figma" },
      { name: "Adobe Photoshop", icon: "simple-icons:adobephotoshop" },
      { name: "Canva", icon: "simple-icons:canva" },
    ],
  },

  {
    title: "Video Production",
    description: "Professional tools for promotional and social media content.",
    items: [
      { name: "Premiere Pro", icon: "simple-icons:adobepremierepro" },
      { name: "After Effects", icon: "simple-icons:adobeaftereffects" },
      { name: "DaVinci Resolve", icon: "simple-icons:davinciresolve" },
    ],
  },

  {
    title: "Marketing & Growth",
    description: "Helping businesses grow through digital marketing and SEO.",
    items: [
      { name: "SEO", icon: "mdi:chart-line" },
      { name: "Google Analytics", icon: "simple-icons:googleanalytics" },
      { name: "Search Console", icon: "simple-icons:googlesearchconsole" },
      { name: "Meta", icon: "simple-icons:meta" },
      { name: "Instagram", icon: "simple-icons:instagram" },
      { name: "Facebook", icon: "simple-icons:facebook" },
      { name: "LinkedIn", icon: "simple-icons:linkedin" },
    ],
  },

  {
    title: "Platforms & CMS",
    description: "Flexible website platforms for different business needs.",
    items: [
      { name: "WordPress", icon: "simple-icons:wordpress" },
      { name: "Shopify", icon: "simple-icons:shopify" },
      { name: "Framer", icon: "simple-icons:framer" },
    ],
  },
]
