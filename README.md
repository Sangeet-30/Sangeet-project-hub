# Sangeet's Project Hub

> A modern, responsive personal website and installable Progressive Web App (PWA) serving as the unified launcher for my deployed web development projects across frontend, backend, and full-stack development.

![Sangeet's Project Hub](public/icons/icon-512.png)

---

## 🌟 Highlights & Features

- **Personal Brand & About Section**: Genuine introduction highlighting my transition from Mechanical Engineering & Quality Engineering into software engineering, backed by structured technical skill categories.
- **Dynamic Stats Bar**: Automatically calculates deployed projects, frontend, backend, and full-stack applications directly from the project dataset. Airbnb Backend is counted as one project with multiple architectures.
- **Unified Architecture Switcher (Airbnb Backend)**: Seamless inline version selector for **V1, V2, V3, V4, and V5**. Selecting a version dynamically updates the card description, technology tags, live demo endpoint, and GitHub repository URL while preserving card focus. Defaults to **V5** on every fresh page load.
- **Combined Search & Multi-Category Filtering**: Real-time search across project names, descriptions, and technology stacks, combined with category pill filters (All, Frontend, Backend, Full Stack) and an empty-state reset.
- **Installable PWA (Progressive Web App)**:
  - Valid `manifest.webmanifest` configured with responsive 192×192 and 512×512 icons (including maskable icons).
  - Standalone home-screen app experience on Android, iOS, Windows, macOS, and Linux.
  - Native browser install prompt trigger with status feedback and tailored iOS "Add to Home Screen" modal guide.
  - Service worker caching app shell and static assets for quick repeat visits and resilient offline fallback.
- **Dark & Light Mode**: Default dark theme with a smooth transition to light theme, synchronized with the system `theme-color` meta tag and persisted in `localStorage`.
- **One-Click Live URL Copy**: Instant copy button for live demo URLs with animated toast notifications.
- **Accessibility & Performance**: Fully responsive (tested down to 320px up to 4K displays), semantic HTML5, keyboard navigation support, and `prefers-reduced-motion` compliance.

---

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG Brand Glyphs
- **Styling**: CSS Custom Properties (Theme tokens, glassmorphism, responsive CSS Grid & Flexbox)
- **Offline / PWA**: Native Service Worker (`sw.js`) + Web App Manifest
- **Hosting Target**: [Vercel](https://vercel.com/) (Free Static Hosting)

---

## 📁 Project Structure

```text
Sangeet-project-hub/
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── manifest.webmanifest      # PWA Web App Manifest
│   ├── sw.js                     # PWA Service Worker (App Shell caching)
│   ├── icons/                    # App icons (192x192, 512x512, maskable, apple-touch)
│   └── projects/                 # Project card thumbnails
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Sticky navigation bar with mobile drawer
│   │   ├── Header.css
│   │   ├── Hero.jsx              # Intro banner + dynamic project statistics
│   │   ├── Hero.css
│   │   ├── About.jsx             # Education, quality engineering background, skills
│   │   ├── About.css
│   │   ├── ProjectGrid.jsx       # Responsive 3-col/2-col/1-col card grid
│   │   ├── ProjectGrid.css
│   │   ├── ProjectCard.jsx       # Individual project card with thumbnail fallback
│   │   ├── ProjectCard.css
│   │   ├── ProjectFilters.jsx    # Live search bar + category tabs
│   │   ├── ProjectFilters.css
│   │   ├── AirbnbVersionSelector.jsx # V1-V5 architecture switcher
│   │   ├── AirbnbVersionSelector.css
│   │   ├── ThemeToggle.jsx       # Dark / Light theme toggle button
│   │   ├── ThemeToggle.css
│   │   ├── InstallAppButton.jsx  # PWA install prompt button + iOS instructions modal
│   │   ├── InstallAppButton.css
│   │   ├── Icons.jsx             # Custom GitHub & brand SVG components
│   │   ├── Footer.jsx            # Copyright, navigation & back to top
│   │   └── Toast.jsx             # Toast notification alerts
│   ├── data/
│   │   ├── siteConfig.js         # Single source of truth for personal info & bio
│   │   └── projects.js           # Single source of truth for all projects & versions
│   ├── hooks/
│   │   ├── useTheme.js           # Theme state manager with localStorage sync
│   │   └── useInstallPrompt.js   # PWA installation event & status tracker
│   ├── styles/
│   │   └── global.css            # Color tokens, typography, button styles & reset
│   ├── App.jsx
│   └── main.jsx                  # Entry point with production SW registration
├── scripts/
│   ├── generate-assets.py        # Python asset generator for icons & thumbnails
│   ├── verify-project.js         # Automated sanity & audit test suite
│   └── verify-remote-links.js    # External URL & sleeping service verifier
├── vercel.json                   # Vercel deployment routing & cache headers
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (Tested on Node v24)
- **npm**: v9.0.0 or higher

### 2. Installation
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```
The optimized static build will be generated in the `dist/` directory.

### 5. Preview Production Build Locally
```bash
npm run preview
```

### 6. Run Project Sanity Verification
```bash
node scripts/verify-project.js
```

### 7. Run Remote Link Verification
```bash
node scripts/verify-remote-links.js
```

---

## 🌐 Deploying to Vercel (Free)

The project includes `vercel.json` configured with appropriate SPA routing and cache headers for `sw.js` and `manifest.webmanifest`.

### Option A: Via GitHub (Recommended)
1. Initialize git and commit:
   ```bash
   git add .
   git commit -m "feat: complete Sangeet Project Hub with PWA"
   ```
2. Create a new repository on your GitHub account (`https://github.com/Sangeet-30/sangeet-project-hub`).
3. Push your repository:
   ```bash
   git remote add origin https://github.com/Sangeet-30/sangeet-project-hub.git
   git branch -M main
   git push -u origin main
   ```
4. Visit [vercel.com](https://vercel.com/), log in with GitHub, click **Add New... > Project**, and select `sangeet-project-hub`.
5. Vercel automatically detects Vite. Leave default build settings (`npm run build`, output: `dist`) and click **Deploy**.

### Option B: Via Vercel CLI
```bash
npx vercel
# Follow prompts to link and deploy to preview or production
npx vercel --prod
```

---

## 📝 Pending Project URLs & Manual Configuration Checklist

The following items are kept as `null` in `src/data/projects.js` to adhere to the strict requirement of not inventing placeholder URLs:

| Project | Missing Item | File to Update | Notes |
| :--- | :--- | :--- | :--- |
| **TodoFlow** | Live Demo URL & GitHub URL | `src/data/projects.js` | Update `liveUrl` and `githubUrl` when deployed |
| **Airbnb Backend** | V1–V5 GitHub Repository URLs | `src/data/projects.js` | Add respective repository links to each version object in `versions` array |
| **Airbnb Backend (V5)** | Verify Live URL | `src/data/projects.js` | Note flag set: `Requires verification before publication` |
| **Myntra Clone** | GitHub URL | `src/data/projects.js` | Add repository link |
| **React Todo App** | Live Demo URL & GitHub URL | `src/data/projects.js` | Add URLs when available |
| **React Calculator** | Live Demo URL & GitHub URL | `src/data/projects.js` | Add URLs when available |
| **LinkedIn Profile** | Profile URL | `src/data/siteConfig.js` | Update `socialLinks.linkedin` when available |

### How to Add Real Screenshots:
Place your captured image file into `public/projects/` (e.g. `todoflow.png`), matching the filename defined in `src/data/projects.js`.
The card component automatically loads the image, with a graceful CSS gradient fallback if an image is ever missing.

