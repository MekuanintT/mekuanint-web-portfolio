
import { Icons } from "@/components/icons";
import { House } from "lucide-react";

import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Astro } from "@/components/ui/svgs/astro";

export const DATA = {
  name: "Mekuanint Habtamu Tewende",
  initials: "MH",

  url: "https://mekuanint-web-portfolio.vercel.app/",
  location: "Addis Ababa, Ethiopia",
  locationLink:
    "https://www.google.com/maps/place/Addis+Ababa,+Ethiopia",

  description:
    "Self-Taught Software Developer | Full-Stack Development | AI-Integrated Applications",

  summary:
    "I am a self-taught software developer driven by curiosity and a desire to solve practical problems through technology. My journey into software development has been shaped by independent learning, experimentation, and building real-world applications. I learn by writing code, exploring new technologies, debugging challenges, and turning ideas into working products. My interests include full-stack development, artificial intelligence, backend engineering, and automation. I believe technology should solve meaningful problems and create opportunities for people.",

  avatarUrl: "/picofme.jpg",
  ogImage: "/og_image.png",

  sections: {
    about: {
      order: 1,
      enabled: true,
      heading: "About Me",
    },

    work: {
      order: 2,
      enabled: false,
      heading: "Professional Experience",
      presentLabel: "Present",
    },

    education: {
      order: 7,
      enabled: false,
      heading: "Education",
    },

    skills: {
      order: 3,
      enabled: true,
      heading: "Technical Skills",
    },

    photos: {
      order: 5,
      enabled: true,
      heading: "My Recent Travels",
    },

    projects: {
      order: 4,
      enabled: true,
      label: "Selected Projects",
      heading: "Things I've Built",
      text:
        "I learn by building. These projects represent my exploration of software engineering, artificial intelligence, backend systems, and practical technology solutions.",
    },


    contact: {
      order: 6,
      enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text:
        "I welcome opportunities to collaborate, learn, exchange ideas, and build meaningful technology.",
    },
  },

  education: [] as {
    school: string;
    degree: string;
    start: string;
    end: string;
    href: string;
    logoUrl?: string;
  }[],

  photos: [] as { src: string; alt: string }[],

   photos: [
    { src: "/photos/photo1.jpg", alt: "Photo 1" },
    { src: "/photos/photo2.jpg", alt: "Photo 2" },
    { src: "/photos/photo3.jpg", alt: "Photo 3" },
    { src: "/photos/photo4.jpg", alt: "Photo 4" },
    { src: "/photos/photo5.jpg", alt: "Photo 5" },
    { src: "/photos/photo6.jpg", alt: "Photo 6" },
    { src: "/photos/photo7.jpg", alt: "Photo 7" },
    { src: "/photos/photo8.jpg", alt: "Photo 8" },
    { src: "/photos/photo9.jpg", alt: "Photo 9" },
  ],

  skills: [
    { name: "JavaScript", icon: Typescript },
    { name: "TypeScript", icon: Typescript },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Astro", icon: Astro },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "PostgreSQL", icon: Postgresql },
  ],

  navbar: [
    {
      href: "/",
      icon: House,
      label: "Home",
    },
  ],

  contact: {
    email: "mequaninthabtamu12@gmail.com",

    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/MekuanintT",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mekuanint-tewende-a04861256/",
        icon: Icons.linkedin,
        navbar: true,
      },

      email: {
        name: "Email",
        url: "mailto:mequaninthabtamu12@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [],

  projects: [
    {
      title: "FuelControl",
      href: "https://github.com/MekuanintT",
      dates: "January 2026",
      active: true,

      description:
        "A fuel station management platform designed to support operational workflows through role-based access control, secure authentication, database management, and an AI-powered copilot. The project explores multilingual accessibility with support for five Ethiopian languages.",

      technologies: [
        "React",
        "Vite",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "MySQL",
        "JWT",
        "AI Integration",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/MekuanintT",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "/project_3.jfif",
      video: "",
    },

    {
      title: "AI-Powered Forum & RAG",
      href: "https://github.com/MekuanintT/ai-powered-forum-project",
      dates: "March  2026",
      active: true,

      description:
  "An AI-enhanced discussion platform that explores retrieval-augmented generation. It uses Gemini embeddings and vector search to retrieve relevant discussion content and support contextual AI responses. It also supports clear, searchable, and useful community conversations.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "Gemini API",
        "Embeddings",
        "RAG",
        "Vector Search",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/MekuanintT/ai-powered-forum-project",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "/project_4.png",
      video: "",
    },

    // {
    //   title: "Weather Truck Routing",
    //   href: "https://github.com/MekuanintT/weather-truck-routing",
    //   dates: "December 2026",
    //   active: false,

    //   description:
    //     "A weather-aware truck routing project designed to evaluate potential weather-related risks along transportation routes. Its backend separates domain logic from external weather and mapping integrations.",

    //   technologies: [
    //     "Python",
    //     "Django",
    //     "REST API",
    //     "Mapbox",
    //     "Open-Meteo",
    //     "Vercel",
    //     "Render",
    //   ],

    //   links: [
    //     {
    //       type: "GitHub",
    //       href: "https://github.com/MekuanintT/weather-truck-routing",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],

    //   image: "/weather-routing.png",
    //   video: "",
    // },

    {
      title: "SalesPilot AI CRM",
      href: "https://github.com/MekuanintT",
      dates: "February 2026",
      active: false,

     description:
  "An AI-assisted customer relationship management project exploring how intelligent automation can support sales workflows, customer organization, and business productivity. It explores lead tracking, engagement, and organized sales data for stronger relationship management.",

      technologies: [
        "TypeScript",
        "React",
        "Node.js",
        "AI Integration",
        "REST APIs",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/MekuanintT",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "./project_1.jfif",
      video: "",
    },

    {
      title: "PayFlow HRMS",
      href: "https://github.com/MekuanintT",
      dates: " May 2026",
      active: false,

      description:
  "A human resource management system project focused on exploring digital employee management, administrative workflows, and database-backed business applications. It also reviews employee records and structured data management to support efficient human resource operations.",

      technologies: [
        "React",
        "Node.js",
        "TypeScript",
        "Database Management",
        "REST APIs",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/MekuanintT",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "/project_2.jfif",
      video: "",
    },
  ],

  hackathons: [
    {
      title: "Thrive 2024 Hackathon – Tech-Talent Competition",
      dates: "March 2024",
      location: "Ethiopia",

      description:
        "Participated in the Thrive 2024 Hackathon Tech-Talent Competition and received second place, recognizing innovation, technical skills, and problem-solving.",

      image: "",
      links: [],
    },
  ],
} as const;
