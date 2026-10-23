/**
 * Projects Data Source
 * Single source of truth for all projects, versions, and statistics.
 * Missing URLs are kept strictly as null.
 */

export const projects = [
  {
    id: "todoflow",
    name: "TodoFlow",
    category: "Full Stack",
    description: "A full-stack task management application designed for streamlined productivity and workflow coordination.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST API"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    thumbnail: "/projects/todoflow.png",
    gradient: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)"
  },
  {
    id: "airbnb-backend",
    name: "Airbnb Backend",
    category: "Backend",
    isVersioned: true,
    featured: true,
    defaultVersion: "V5",
    description: "An Airbnb-style backend developed across five versions, progressing from JSON file storage and database integration to authentication, authorization, sessions, and cloud image uploads.",
    thumbnail: "/projects/airbnb-backend.png",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #881337 100%)",
    versions: [
      {
        id: "V1",
        label: "V1",
        badge: "V1 — JSON File Storage",
        description: "Initial backend prototype using local JSON file storage for data persistence and core REST API routing.",
        technologies: ["Node.js", "Express.js", "JSON Storage", "REST APIs"],
        liveUrl: "https://airbnb-backend-v1-rsow.onrender.com",
        githubUrl: null,
        note: null
      },
      {
        id: "V2",
        label: "V2",
        badge: "V2 — MySQL Integration",
        description: "Relational database integration replacing JSON files with MySQL schemas, relationships, and structured queries.",
        technologies: ["Node.js", "Express.js", "MySQL", "Relational DB", "REST APIs"],
        liveUrl: "https://airbnb-backend-v2.onrender.com",
        githubUrl: null,
        note: null
      },
      {
        id: "V3",
        label: "V3",
        badge: "V3 — Native MongoDB Driver",
        description: "Transitioned to document-based NoSQL storage using the official native MongoDB driver for collection operations.",
        technologies: ["Node.js", "Express.js", "MongoDB Driver", "NoSQL", "CRUD Operations"],
        liveUrl: "https://airbnb-backend-v3.onrender.com",
        githubUrl: null,
        note: null
      },
      {
        id: "V4",
        label: "V4",
        badge: "V4 — Mongoose, Cookies & Sessions",
        description: "Robust schema modeling with Mongoose ODM, accompanied by secure HTTP cookies and session management.",
        technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose ODM", "Sessions", "Cookies"],
        liveUrl: "https://airbnb-backend-v4.onrender.com",
        githubUrl: null,
        note: null
      },
      {
        id: "V5",
        label: "V5",
        badge: "V5 — Auth, RBAC & Cloudinary",
        description: "Comprehensive backend architecture featuring user authentication, role-based access control (RBAC), persistent sessions, and Cloudinary media uploads.",
        technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Auth & RBAC", "Cloudinary"],
        liveUrl: "https://airbnb-backend-v5.onrender.com",
        githubUrl: null,
        note: "Requires verification before publication"
      }
    ]
  },
  {
    id: "myntra-clone",
    name: "Myntra Clone",
    category: "Frontend",
    description: "E-commerce frontend built with React and Redux, featuring product listings, filtering, and responsive shopping cart interactions.",
    technologies: ["React", "Redux", "JavaScript", "CSS3", "Responsive UI"],
    liveUrl: "https://myntra-frontend-sangeet1.vercel.app",
    githubUrl: null,
    featured: true,
    thumbnail: "/projects/myntra-clone.png",
    gradient: "linear-gradient(135deg, #ec4899 0%, #831843 100%)"
  },
  {
    id: "shopping-website",
    name: "Shopping Website",
    category: "Frontend",
    description: "Product catalogue website with product cards, category selection, search, and dynamic API-based product data integration.",
    technologies: ["JavaScript", "HTML5", "CSS3", "REST APIs", "DOM Manipulation"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-API_Projects/shopping-site/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Shopping_Site",
    featured: true,
    thumbnail: "/projects/shopping-website.png",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)"
  },
  {
    id: "weather-app",
    name: "Weather App",
    category: "Frontend",
    description: "Weather dashboard displaying current weather conditions, temperature, humidity, wind, and a five-day forecast using weather APIs.",
    technologies: ["JavaScript", "Weather API", "CSS3", "Async/Await", "Responsive UI"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-API_Projects/weather-app/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Weather_App",
    featured: false,
    thumbnail: "/projects/weather-app.png",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)"
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    category: "Frontend",
    description: "Real-time currency converter utilizing exchange-rate data with instantaneous conversion calculations between international currencies.",
    technologies: ["JavaScript", "Exchange Rate API", "HTML5", "CSS3"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-API_Projects/currency-converter/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-API_Projects/tree/Sangeet-30/Currency_Converter",
    featured: false,
    thumbnail: "/projects/currency-converter.png",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #4c1d95 100%)"
  },
  {
    id: "react-todo-app",
    name: "React Todo App",
    category: "Frontend",
    description: "Task management application built using React, featuring task creation, editing, status toggling, and clean state updates.",
    technologies: ["React", "JavaScript", "CSS Modules", "State Management"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    thumbnail: "/projects/react-todo-app.png",
    gradient: "linear-gradient(135deg, #6366f1 0%, #312e81 100%)"
  },
  {
    id: "react-calculator",
    name: "React Calculator",
    category: "Frontend",
    description: "Interactive arithmetic calculator application built using React with state handling, chained calculations, and clear display formatting.",
    technologies: ["React", "JavaScript", "CSS Grid", "Component State"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    thumbnail: "/projects/react-calculator.png",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #78350f 100%)"
  },
  {
    id: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    category: "Frontend",
    description: "Interactive Rock Paper Scissors game featuring automated computer moves, live score tracking, and clean gameplay animations.",
    technologies: ["JavaScript", "DOM Manipulation", "Game Logic", "CSS3"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-Mini_Projects/rock-paper-scissors/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Rock-Paper-Scissors",
    featured: false,
    thumbnail: "/projects/rock-paper-scissors.png",
    gradient: "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)"
  },
  {
    id: "stopwatch",
    name: "Stopwatch",
    category: "Frontend",
    description: "Precision stopwatch application featuring millisecond accuracy, start, pause, and reset controls built with vanilla JavaScript.",
    technologies: ["JavaScript", "Interval Timers", "DOM Events", "CSS3"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-Mini_Projects/stopwatch/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Stopwatch",
    featured: false,
    thumbnail: "/projects/stopwatch.png",
    gradient: "linear-gradient(135deg, #14b8a6 0%, #134e4a 100%)"
  },
  {
    id: "countdown-timer",
    name: "Countdown Timer",
    category: "Frontend",
    description: "Countdown timer with hours, minutes, and seconds input, sound cues, progress tracking, and intuitive pause/reset functionality.",
    technologies: ["JavaScript", "Time Calculation", "DOM Events", "CSS3"],
    liveUrl: "https://sangeet-30.github.io/JavaScript-Mini_Projects/countdown-timer/",
    githubUrl: "https://github.com/Sangeet-30/JavaScript-Mini_Projects/tree/Sangeet-30/Countdown-Timer",
    featured: false,
    thumbnail: "/projects/countdown-timer.png",
    gradient: "linear-gradient(135deg, #0284c7 0%, #082f49 100%)"
  }
];

/**
 * Computes live project stats dynamically from the project dataset.
 * Airbnb counts as ONE project.
 */
export function getProjectStats() {
  const totalCount = projects.length;
  
  // A project is considered deployed if it has a non-null liveUrl,
  // or for versioned projects, if any of its versions have a liveUrl.
  const deployedCount = projects.filter(p => {
    if (p.isVersioned && p.versions?.length) {
      return p.versions.some(v => Boolean(v.liveUrl));
    }
    return Boolean(p.liveUrl);
  }).length;

  const frontendCount = projects.filter(p => p.category === "Frontend").length;
  const backendCount = projects.filter(p => p.category === "Backend").length;
  const fullstackCount = projects.filter(p => p.category === "Full Stack").length;

  return {
    total: totalCount,
    deployed: deployedCount,
    frontend: frontendCount,
    backend: backendCount,
    fullstack: fullstackCount
  };
}

