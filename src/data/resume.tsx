import { Icons } from "@/components/icons";
import { HomeIcon, FileTextIcon } from "lucide-react";

export const DATA = {
  name: "Ayush Mishra",
  initials: "AM",
  url: "https://github.com/Ayush4569",
  location: "Mumbai, India",
  locationLink: "https://www.google.com/maps/place/navi+mumbai",
  description: "Curious learner with strong interest in building clean and scalable web applications.",
  summary:
    "I’m Ayush, a full-stack developer and IT undergraduate at RAIT, Mumbai. I like building the parts of an app that users never see but always notice when they break: background jobs, real-time updates, authentication, and payments. I mostly work with TypeScript, Node.js, and Next.js. I care about clean code and apps that keep working when things go wrong ",
  avatarUrl: "/photo.png", // Replace with your profile image
  skills: [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Redux toolkit",
    "Docker",
    "Node.js",
    "Express.js",
    "Redis",
    "Websockets",
    "Mongodb",
    "SQL",
    "Git",
    "Postman",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/resume.pdf", icon: FileTextIcon, label: "Resume" },
  ],
  contact: {
    email: "ayushm4569@gmail.com",
    tel: "+91 8850296453", // Add your phone number if you want
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Ayush4569",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ayush-mishra-659951293",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ayushm4569@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Urban Sabzi",
      href: "#",
      badges: ["Remote"],
      location: "Remote",
      title: "Full-Stack Developer",
      start: "June 2025",
      end: "March 2026",
      description:
        "Designed and implemented core engineering solutions to optimize logistics, order processing, and internal operational workflows.",
      highlights: [
        "Designed and implemented a geolocation-based order clustering system using the Google Maps API, reducing average delivery time by 20% and supporting 10 orders per dispatch cycle.",
        "Translated complex business requirements into technical solutions by optimizing route grouping, reducing redundant dispatch operations, and streamlining last-mile delivery workflows to improve operational performance and throughput.",
        "Collaborated with team members to implement robust coding standards and conducted regular code reviews, ensuring high-quality, maintainable, and consistent application code.",
        "Provided ongoing technical support by testing and validating API performance using Postman, ensuring seamless integration and resolving functional issues for internal stakeholders.",
      ],
      technologies: [
        "TypeScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AWS",
        "Google Maps API",
        "Postman",
        "REST APIs",
      ],
    },
  ],
  education: [
    {
      school: "DY Patil University",
      href: "https://dypatil.edu/",
      degree: "B.Tech Information Technology",
      logoUrl: "/college.webp",
      start: "2023",
      end: "2027",
    },
    {
      school: "Abhinav Vidyalay Junior College",
      href: "https://staff.abhinav.ac.in/",
      degree: "12th Science",
      logoUrl: "/abhinav.webp",
      start: "2021",
      end: "2023",
    },
    {
      school: "Omkar English Medium School CBSE",
      href: "https://www.omkarcbse.in/",
      degree: "10th CBSE",
      logoUrl: "/school.png",
      start: "2018",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "PulseWatch",
      href: "https://pulse-watch-hq.vercel.app",
      dates: "Feb 2026",
      active: true,
      description:
        "A production-grade uptime and incident monitoring platform. Features automated HTTP/HTTPS health checks via an autonomous BullMQ background worker, real-time WebSocket dashboard updates backed by Redis Pub/Sub without polling, automatic incident lifecycle tracking, and Google Gemini AI integration for intelligent latency diagnostics and health summaries.",
      technologies: [
        "Next.js 15",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "Socket.io",
        "Docker",
        "Gemini AI",
        "Tailwind CSS",
        "TanStack Query",
      ],
      links: [
        {
          type: "Website",
          href: "https://pulse-watch-hq.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ayush4569/PulseWatch",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Snipnote",
      href: "https://snipnote-v1.vercel.app",
      dates: "Jan 2026",
      active: true,
      description:
        "A full-stack AI platform that delivers instant, structured PDF summaries using LLM-driven prompts. Features secure cookie-based JWT authentication, React Query caching to eliminate redundant network calls, and Razorpay subscription billing for production readiness.",
      technologies: ["Next.js", "React.js", "Tailwind CSS", "Redux", "Node.js", "Express.js", "Prisma", "Tanstack query", "Docker", "Typescript", "Zod", "Gemini AI SDK", "Shadcn UI"],
      links: [
        {
          type: "Website",
          href: "https://snipnote-v1.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ayush4569/SnipNote",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Notecraft",
      href: "https://app.notecraft.tech",
      dates: "Aug 2025",
      active: true,
      description:
        "Notecraft is a modern, minimal, and AI-assisted note-taking platform inspired by Notion,designed with a full product mindset, not just as a CRUD project. It offers real-time document management, AI-powered formatting, secure file uploads, subscription billing, and production-grade system architecture including caching,rate limiting and infra based devops with ci/cd integration.",
      technologies: ["Next.js", "React.js", "Tailwind CSS", "Redux", "Node.js", "Express.js", "Prisma", "Redis", "Tanstack query", "Docker", "Typescript", "Zod", "AWS", "Grok AI SDK"],
      links: [
        {
          type: "Website",
          href: "https://app.notecraft.tech",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ayush4569/Notecraft",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Edunext",
      href: "https://github.com/Ayush4569/EduNext",
      dates: "March 2025",
      active: true,
      description:
        "EduNext is a modern and dynamic Learning Management System (LMS) designed to empower educators and learners alike. With an intuitive interface and powerful features, EduNext enables teachers to create and share both free and paid courses seamlessly while providing students with an engaging learning experience.",
      technologies: [
        "React",
        "Tailwind CSS",
        "Shadcn",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Multer",
        "AWS S3",
      ],
      links: [
        {
          type: "Website",
          href: "https://edunext-frontend.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Ayush4569/EduNext",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Ridesphere",
      href: "https://github.com/Ayush4569/Ridesphere",
      dates: "2024",
      active: true,
      description:
        "Built a real-time ride-booking platform inspired by Uber, featuring dynamic location suggestions, live fare calculation, and real-time ride tracking for an intuitive user experience. Implemented seamless and secure payments through PayPal integration, while leveraging WebSockets to deliver instant ride status updates. The application was thoughtfully optimized for scalability and high performance, ensuring a smooth and responsive interface for both riders and drivers.",
      technologies: ["React",
        "Tailwind CSS",
        "Leaflet Js",
        "Websockets",
        "Node.js",
        "Express.js",
        "MongoDB",],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ayush4569/Ridesphere",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
