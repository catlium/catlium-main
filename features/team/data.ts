import type { TeamMember } from "./types"

export const teamMembers: TeamMember[] = [
  {
    slug: "ashif-shaikh",

    name: "Ashif Shaikh",

    role: "Founder & CEO",

    additionalRole: "CTO",

    summary:
      "Founder and CEO of CatLium, leading the company's business, product, and technology direction.",

    bio: [
      "Ashif Shaikh is the Founder and CEO of CatLium, a digital solutions company focused on helping businesses grow and operate more effectively through technology.",
      "As CEO, Ashif leads CatLium's overall direction, including business strategy, product decisions, client solutions, and the company's growth.",
      "He also currently serves as CTO, leading the technical direction of CatLium and its development team. As the most experienced developer on the current team, he is closely involved in software architecture, development decisions, technical standards, and mentoring the team.",
      "His technical background covers full-stack web development, modern frontend and backend systems, APIs, databases, authentication, deployment, and infrastructure. He focuses on turning real business requirements into practical and maintainable digital solutions.",
    ],

    skillGroups: [
      {
        title: "Core Skills",
        items: [
          "Business & Technical Leadership",
          "Product Development",
          "Software Architecture",
          "Full-Stack Development",
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "FastAPI",
          "REST APIs",
          "OpenAPI",
          "Authentication & Authorization",
          "PostgreSQL",
          "MongoDB",
          "MySQL",
          "Redis",
          "Docker",
          "Nginx",
          "Linux",
          "Git",
          "Vercel",
          "Cloudflare",
        ],
      },

      {
        title: "Additional Experience",
        items: [
          "Python",
          "Java",
          "C",
          "C++",
          "Angular",
          "Vite",
          "Socket.IO",
          "Grafana",
          "Prometheus",
          "Bash",
        ],
      },

      {
        title: "Leadership Focus",
        items: [
          "Company strategy",
          "Technical direction",
          "Product direction",
          "Software architecture",
          "Client solution development",
          "Development team leadership",
          "Developer mentoring",
        ],
      },
    ],

    socials: [
      { label: "LinkedIn", href: "https://linkedin.com/in/ashif-shaikh-ash" },
      { label: "GitHub", href: "https://github.com/BLACK-ASH" },
      { label: "Email", href: "mailto:ashif@catlium.in" },
      { label: "Personal Email", href: "mailto:ashifshaikh9a@gmail.com" },
    ],
  },
]

export function getTeamMember(slug: string) {
  return teamMembers.find((member) => member.slug === slug)
}
