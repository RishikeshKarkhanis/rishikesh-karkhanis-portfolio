import pixgram from "../assets/images/pixgram.png";
import minisend from "../assets/images/minisend.png";
import ainexus from "../assets/images/ainexus.png";
import edgevoice from "../assets/images/edgevoice.png";
import nl2sql from "../assets/images/nl2sql.png";
import acropolis from "../assets/images/acropolisone.png";

const projects = [
  {
    id: 4,
    slug: "edgevoice",
    title: "EdgeVoice",
    subtitle: "Offline AI-Powered Voice Assistant",

    description: "An offline AI-powered voice assistant that interprets natural language commands and performs system-level operations without relying on cloud APIs. Built using a modular architecture integrating speech recognition, local LLM inference, structured command generation, and system automation. Supports application launching, keyboard automation, screenshots, browser searches, and system controls.",

    thumbnail: edgevoice,

    technologies: ["Python", "FastAPI", "LangChain", "llama.cpp", "Whisper", "Qwen", "PyAutoGUI"],

    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/RishikeshKarkhanis/EdgeVoice",
      },
    ],

    featured: true,
  },

  {
    id: 5,
    slug: "ai-nexus",
    title: "AI Nexus Management Portal",
    subtitle: "Event & Club Management Platform",

    description: "A full-stack event management platform developed for the AI Nexus Club to streamline hackathon registrations, team management, payment processing, and participant attendance. Features role-based access, Razorpay payment integration, automated email notifications, QR-based tickets, and administrative dashboards. The backend is deployed on AWS EC2.",

    thumbnail: ainexus,

    technologies: ["React", "Tailwind CSS", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Supabase", "AWS EC2", "Razorpay", "Brevo", "JWT"],

    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/RishikeshKarkhanis/ainexus-portal",
      },
      {
        label: "Live Demo",
        type: "live",
        url: "https://ainexus-portal-frontend-jet.vercel.app/",
      },
    ],

    featured: true,
  },

  {
    id: 6,
    slug: "acropolis-one",
    title: "Acropolis One",
    subtitle: "Smart Attendance Management System",

    description: "A mobile-first attendance management system designed to reduce proxy attendance through location-based verification and time-limited lecture codes. Features geofencing, role-based access for students, faculty, and administrators, attendance analytics, and Excel/CSV reporting. Developed using a modular backend architecture and a cross-platform mobile application.",

    thumbnail: acropolis,

    technologies: ["React Native", "Expo", "Spring Boot", "Spring Data JPA", "Supabase", "PostgreSQL", "JWT", "Geofencing"],

    links: [],

    featured: true,
  },

  {
    id: 7,
    slug: "nl2sql",
    title: "NL2SQL",
    subtitle: "Local LLM-Powered Text-to-SQL System",

    description: "An AI-powered application that converts natural language queries into SQL statements using locally hosted large language models. Integrates a React frontend with a FastAPI backend and llama.cpp inference server, enabling SQL generation without external LLM APIs. Explores quantized models, prompt engineering, and efficient local inference.",

    thumbnail: nl2sql,

    technologies: ["React", "Python", "FastAPI", "Qwen", "llama.cpp", "GGUF", "SQL", "Prompt Engineering"],

    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/ClarityChaos/NL2SQL",
      },
    ],

    featured: true,
  },

  {
    id: 2,
    slug: "pixgram",
    title: "Pixgram",
    subtitle: "Full Stack Social Media Platform",

    description: "A full-stack social media platform inspired by Instagram, supporting secure JWT authentication, post creation, likes, comments, follow systems, notifications, and Firebase Storage integration. Demonstrates practical backend architecture, database modeling, and media management workflows.",

    thumbnail: pixgram,

    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Firebase"],

    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/RishikeshKarkhanis/Pixgram",
      },
    ],

    featured: true,
  },

  {
    id: 3,
    slug: "minisend",
    title: "MiniSend",
    subtitle: "Local Network File Sharing Platform",

    description: "A LocalSend-inspired web application that enables seamless file transfers between devices connected to the same Wi-Fi network. Built using Express.js and Socket.IO, it focuses on real-time communication, peer discovery, and lightweight local file sharing without relying on cloud storage.",

    thumbnail: minisend,

    technologies: ["Node.js", "Express.js", "Socket.IO", "HTML", "CSS", "JavaScript"],

    links: [
      {
        label: "GitHub",
        type: "github",
        url: "https://github.com/RishikeshKarkhanis/mini-send",
      },
      {
        label: "Live Demo",
        type: "live",
        url: "https://mini-send.onrender.com",
      },
    ],

    featured: true,
  },
];

export default projects;
