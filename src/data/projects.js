/**
 * Projects Data Source
 * Single source of truth for all projects, versions, and statistics.
 *
 * Counting Rules:
 * - Total Projects: Count of distinct projects (Airbnb Backend counts as 1 project).
 * - Deployed Projects: Count of projects having a configured, non-null live demo URL.
 * - Category Counts: Count of all projects in each respective category (Frontend, Backend, Full Stack).
 */

export const projects = [
  {
    id: "todoflow",
    name: "TodoFlow",
    category: "Full Stack",
    description:
      "A full-stack task management application designed for streamlined productivity, persistent task state, and workflow coordination.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST API"],
    liveUrl: "https://full-stack-todo-app-sigma-hazel.vercel.app/",
    githubUrl: "https://github.com/Sangeet-30/Full-Stack-Todo-App",
    featured: true,
    thumbnail: "/projects/todoflow.webp",
    thumbnailAlt: "TodoFlow full-stack task management dashboard screenshot",
    gradient: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)",
  },
  {
    id: "airbnb-backend",
    name: "Airbnb Backend",
    category: "Backend",
    isVersioned: true,
    featured: true,
    defaultVersion: "V5",
    description:
      "An Airbnb-style backend developed across five versions, progressing from JSON file storage and database integration to authentication, authorization, sessions, and cloud image uploads.",
    thumbnail: "/projects/airbnb-backend.webp",
    thumbnailAlt:
      "Airbnb Backend V5 authentication and exploration interface screenshot",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #881337 100%)",
    versions: [
      {
        id: "V1",
        label: "V1",
        badge: "V1 — Normal (JSON File Storage)",
        description:
          "Initial backend prototype using local JSON file storage for data persistence and core REST API routing.",
        technologies: ["Node.js", "Express.js", "JSON Storage", "REST APIs"],
        liveUrl: "https://airbnb-backend-v1-rsow.onrender.com",
        githubUrl:
          "https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-1_Normal",
        thumbnail: "/projects/airbnb-backend-v1.webp",
        thumbnailAlt:
          "Airbnb Backend V1 JSON file storage exploration interface screenshot",
        note: null,
      },
      {
        id: "V2",
        label: "V2",
        badge: "V2 — MySQL Integration",
        description:
          "Relational database integration replacing JSON files with MySQL schemas, relationships, and structured queries.",
        technologies: [
          "Node.js",
          "Express.js",
          "MySQL",
          "Relational DB",
          "REST APIs",
        ],
        liveUrl: "https://airbnb-backend-v2.onrender.com",
        githubUrl:
          "https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-2_MySQL",
        thumbnail: "/projects/airbnb-backend-v2.webp",
        thumbnailAlt: "Airbnb Backend V2 MySQL interface screenshot",
        note: null,
      },
      {
        id: "V3",
        label: "V3",
        badge: "V3 — MongoDB Native",
        description:
          "Transitioned to document-based NoSQL storage using the official native MongoDB driver for collection operations.",
        technologies: [
          "Node.js",
          "Express.js",
          "MongoDB Driver",
          "NoSQL",
          "CRUD Operations",
        ],
        liveUrl: "https://airbnb-backend-v3.onrender.com",
        githubUrl:
          "https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-3_MongoDB",
        thumbnail: "/projects/airbnb-backend-v3.webp",
        thumbnailAlt:
          "Airbnb Backend V3 MongoDB exploration interface screenshot",
        note: null,
      },
      {
        id: "V4",
        label: "V4",
        badge: "V4 — Mongoose, Cookies & Sessions",
        description:
          "Robust schema modeling with Mongoose ODM, accompanied by secure HTTP cookies and session management.",
        technologies: [
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose ODM",
          "Sessions",
          "Cookies",
        ],
        liveUrl: "https://airbnb-backend-v4.onrender.com",
        githubUrl:
          "https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-4_Mongoose_Cookies_Sessions",
        thumbnail: "/projects/airbnb-backend-v4.webp",
        thumbnailAlt:
          "Airbnb Backend V4 Mongoose, cookies and sessions interface screenshot",
        note: null,
      },
      {
        id: "V5",
        label: "V5",
        badge: "V5 — Auth, Upload & Download",
        description:
          "Comprehensive backend architecture featuring user authentication, role-based access control (RBAC), persistent sessions, and Cloudinary media uploads.",
        technologies: [
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "Auth & RBAC",
          "Cloudinary",
        ],
        liveUrl: "https://airbnb-backend-v5.onrender.com",
        githubUrl:
          "https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download",
        thumbnail: "/projects/airbnb-backend.webp",
        thumbnailAlt:
          "Airbnb Backend V5 authentication and exploration interface screenshot",
        note: "Render service (free instance cold start on request)",
      },
    ],
  },

  {
    id: "weather-app",
    name: "Weather App",
    category: "Frontend",
    description:
      "Weather dashboard displaying current weather conditions, temperature, humidity, wind, and a five-day forecast using weather APIs.",
    technologies: [
      "JavaScript",
      "Weather API",
      "CSS3",
      "Async/Await",
      "Responsive UI",
    ],
    liveUrl:
      "https://sangeet-30.github.io/JavaScript-API_Projects/weather-app/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Weather_App",
    featured: true,
    thumbnail: "/projects/weather-app.webp",
    thumbnailAlt: "Weather App meteorological dashboard interface screenshot",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)",
  },
  {
    id: "myntra-clone",
    name: "Myntra Clone",
    category: "Frontend",
    description:
      "E-commerce frontend built with React and Redux, featuring product listings, filtering, and responsive shopping cart interactions.",
    technologies: ["React", "Redux", "JavaScript", "CSS3", "Responsive UI"],
    liveUrl: "https://myntra-frontend-sangeet1.vercel.app",
    githubUrl:
      "https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Myntra-clone",
    featured: true,
    thumbnail: "/projects/myntra-clone.webp",
    thumbnailAlt:
      "Myntra Clone React e-commerce catalogue interface screenshot",
    gradient: "linear-gradient(135deg, #ec4899 0%, #831843 100%)",
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    category: "Frontend",
    description:
      "Real-time currency converter utilizing exchange-rate data with instantaneous conversion calculations between international currencies.",
    technologies: ["JavaScript", "Exchange Rate API", "HTML5", "CSS3"],
    liveUrl:
      "https://sangeet-30.github.io/JavaScript-API_Projects/currency-converter/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Currency_Converter",
    featured: false,
    thumbnail: "/projects/currency-converter.webp",
    thumbnailAlt: "Currency Converter real-time rates interface screenshot",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #4c1d95 100%)",
  },
  {
    id: "react-calculator",
    name: "React Calculator",
    category: "Frontend",
    description:
      "Interactive arithmetic calculator application built using React with state handling, chained calculations, and clear display formatting.",
    technologies: ["React", "JavaScript", "CSS Grid", "Component State"],
    liveUrl: "https://sangeet-30.github.io/React_Projects/Calculator/",
    githubUrl:
      "https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Calculator",
    featured: false,
    thumbnail: "/projects/react-calculator.webp",
    thumbnailAlt: "React Calculator arithmetic keypad and display screenshot",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #78350f 100%)",
  },
  {
    id: "shopping-website",
    name: "Shopping Website",
    category: "Frontend",
    description:
      "Product catalogue website with product cards, category selection, search, and dynamic API-based product data integration.",
    technologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "REST APIs",
      "DOM Manipulation",
    ],
    liveUrl:
      "https://sangeet-30.github.io/JavaScript-API_Projects/shopping-site/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Shopping_Site",
    featured: false,
    thumbnail: "/projects/shopping-website.webp",
    thumbnailAlt: "Shopping Website product catalogue interface screenshot",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
  },
  {
    id: "react-todo-app",
    name: "React Todo App",
    category: "Frontend",
    description:
      "Task management application built using React, featuring task creation, editing, status toggling, and clean state updates.",
    technologies: ["React", "JavaScript", "CSS Modules", "State Management"],
    liveUrl: "https://sangeet-30.github.io/React_Projects/Todo-App/",
    githubUrl:
      "https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Todo-App",
    featured: false,
    thumbnail: "/projects/react-todo-app.webp",
    thumbnailAlt: "React Todo App interactive task list interface screenshot",
    gradient: "linear-gradient(135deg, #6366f1 0%, #312e81 100%)",
  },

  {
    id: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    category: "Frontend",
    description:
      "Interactive Rock Paper Scissors game featuring automated computer moves, live score tracking, and clean gameplay animations.",
    technologies: ["JavaScript", "DOM Manipulation", "Game Logic", "CSS3"],
    liveUrl:
      "https://sangeet-30.github.io/JavaScript-Mini_Projects/rock-paper-scissors/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Rock-Paper-Scissors",
    featured: false,
    thumbnail: "/projects/rock-paper-scissors.webp",
    thumbnailAlt: "Rock Paper Scissors interactive game board screenshot",
    gradient: "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)",
  },
  {
    id: "stopwatch",
    name: "Stopwatch",
    category: "Frontend",
    description:
      "Precision stopwatch application featuring millisecond accuracy, start, pause, and reset controls built with vanilla JavaScript.",
    technologies: ["JavaScript", "Interval Timers", "DOM Events", "CSS3"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-Mini_Projects/stopwatch/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Stopwatch",
    featured: false,
    thumbnail: "/projects/stopwatch.webp",
    thumbnailAlt: "Stopwatch digital millisecond timer controls screenshot",
    gradient: "linear-gradient(135deg, #14b8a6 0%, #134e4a 100%)",
  },
  {
    id: "countdown-timer",
    name: "Countdown Timer",
    category: "Frontend",
    description:
      "Countdown timer with hours, minutes, and seconds input, sound cues, progress tracking, and intuitive pause/reset functionality.",
    technologies: ["JavaScript", "Time Calculation", "DOM Events", "CSS3"],
    liveUrl:
      "https://sangeet-30.github.io/JavaScript-Mini_Projects/countdown-timer/",
    githubUrl:
      "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Countdown-Timer",
    featured: false,
    thumbnail: "/projects/countdown-timer.webp",
    thumbnailAlt: "Countdown Timer interval duration controls screenshot",
    gradient: "linear-gradient(135deg, #0284c7 0%, #082f49 100%)",
  },
];

/**
 * Computes live project stats dynamically from the project dataset.
 * Airbnb Backend counts as ONE project.
 */
export function getProjectStats() {
  const totalCount = projects.length;

  // A project is considered deployed if it has a non-null liveUrl,
  // or for versioned projects, if any of its versions have a liveUrl.
  const deployedCount = projects.filter((p) => {
    if (p.isVersioned && p.versions?.length) {
      return p.versions.some((v) => Boolean(v.liveUrl));
    }
    return Boolean(p.liveUrl);
  }).length;

  const frontendCount = projects.filter(
    (p) => p.category === "Frontend",
  ).length;
  const backendCount = projects.filter((p) => p.category === "Backend").length;
  const fullstackCount = projects.filter(
    (p) => p.category === "Full Stack",
  ).length;

  return {
    total: totalCount,
    deployed: deployedCount,
    frontend: frontendCount,
    backend: backendCount,
    fullstack: fullstackCount,
  };
}
