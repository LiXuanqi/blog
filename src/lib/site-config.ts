export const SITE_CONFIG = {
  // Personal Information
  name: "Xuanqi",
  copyrightName: "Xuanqi Li",
  title: "Xuanqi.dev",
  description:
    "Xuanqi Li, software engineer at OpenAI, writes about databases, developer tools, and the craft of building software.",

  // Site Metadata
  siteTitle: "Xuanqi.dev",
  siteUrl: "https://www.xuanqi.dev",

  // Page Descriptions
  blog: {
    title: "Writing",
    description:
      "Essays and notes on systems, developer tools, and the craft of building software.",
  },

  featuredPostSlug: "lessons-from-the-best-code-reviewers",

  // Navigation
  navigation: [
    { text: "Writing", url: "/posts", icon: "blog" },
    { text: "Projects", url: "/projects", icon: "projects" },
    { text: "Links", url: "/links", icon: "links" },
    { text: "Resume", url: "/resume", icon: "resume" },
  ],

  // Assets
  assets: {
    logo: "/logo.png",
    profileImage: "/home-logo-2.png",
  },

  // Contact & Social
  contact: {
    email: "", // Add your email if needed
    social: {
      github: "https://github.com/LiXuanqi",
      twitter: "", // Add your Twitter if needed
      linkedin: "https://www.linkedin.com/in/xuanqi-li",
    },
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
