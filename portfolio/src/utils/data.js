export const hasResume = import.meta.env.VITE_HAS_RESUME === "true";

export const personalInfo = {
  name: "Madhav Dhyani",
  role: "Backend developer",
  heroSummary:
    "I build and deploy web applications with secure APIs and real-time features.",
  email: "dhyani.pankaj811@gmail.com",
  github: "https://github.com/MadhavMDhyani",
  linkedin: "https://www.linkedin.com/in/madhav-dhyani-17b779235/",
  resume: "/resume.pdf",
};

export const aboutInfo = {
  bio: "I am a computer science student focused on backend development. I work with Java, Spring Boot, Node.js and MongoDB. I build projects through to deployment.",
  education: {
    degree: "B.Tech in Computer Science and Information Technology",
    institution: "IPS Academy, Indore",
    graduation: "Graduating 2029",
  },
};

export const skillGroups = [
  {
    id: "backend",
    category: "Backend",
    items: ["Java", "Spring Boot", "Node.js", "Express", "REST APIs", "Socket.IO"],
  },
  {
    id: "databases",
    category: "Databases",
    items: ["MongoDB", "Redis", "MySQL", "PostgreSQL"],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "tools",
    category: "Tools",
    items: ["Git", "GitHub Actions", "Docker", "Maven", "Postman", "Vite"],
  },
];

export const projects = [
  {
    id: "volaitile-friday",
    title: "Volaitile Friday",
    date: "Aug 2026 to Dec 2026",
    problem:
      "Developers need editing, team chat and AI help in one shared workspace.",
    contribution:
      "Built the project; hardened the API and fixed access-control flaws.",
    architecture:
      "React 19 and Monaco on Vercel; Express 5 and Socket.IO on Render; MongoDB, Redis with in-memory fallback, Gemini API.",
    result:
      "Deployed, with access control checked on the live site using two accounts.",
    stack: [
      "React 19",
      "Monaco",
      "Node.js",
      "Express 5",
      "Socket.IO",
      "MongoDB",
      "Redis",
      "Gemini API",
    ],
    image: "/projects/volatile-friday.png",
    imageAlt: "Screenshot of Volaitile Friday web workspace landing page",
    githubLink: "https://github.com/MadhavMDhyani/Volaitile-Friday-",
    liveLink: "https://volaitile-friday.vercel.app/",
  },
  {
    id: "kavach-anc",
    title: "KAVACH-ANC",
    context: "Smart India Hackathon, team ByteX",
    date: "2026",
    problem: "Reduce defence noise while keeping voice clear.",
    contribution:
      "Backend development and deployment in a six-person team.",
    architecture: "React, Vite and Firebase web demo.",
    stack: ["React", "Vite", "Firebase"],
    image: "/projects/kavach-anc.png",
    imageAlt: "Screenshot of KAVACH-ANC web demo interface",
    liveLink: "https://anc-ps-2-sih.vercel.app/",
  },
];
