# Sangeet's Project Hub

A personal project launcher to explore my web development projects, open live demos, and view source code on GitHub.

## Features

- Responsive project cards
- Search projects by name or technology
- Filter projects by category
- Light and dark themes
- Featured projects section
- Live demo and GitHub repository links
- Copy project links
- Airbnb Backend version selector (V1–V5)
- Installable Progressive Web App (PWA)
- Offline support for cached application assets
- Project thumbnails and responsive layouts

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Progressive Web App (PWA)
- Git and GitHub
- Vercel

## Projects

The hub contains **11 distinct projects**.

| Category | Count |
|---|---:|
| Frontend | 9 |
| Backend | 1 |
| Full Stack | 1 |
| **Total** | **11** |

Airbnb Backend V1–V5 are different versions of one project and are counted only once. Deployment configuration files and other technical assets are not counted as projects.

All projects are managed through the central project data in `src/data/projects.js`.

## Featured Projects

The featured section follows the order configured in the application:

1. TodoFlow
2. Airbnb Backend
3. Weather App
4. Myntra Clone

Other projects remain available through the regular project grid, search, and category filters.

## Airbnb Backend Versions

The Airbnb Backend card provides a selector for five implementations:

- **V1:** JSON file storage
- **V2:** MySQL
- **V3:** MongoDB native driver
- **V4:** Mongoose, cookies, and sessions
- **V5:** Authentication, authorization, and Cloudinary integration

Version 5 is selected by default. Selecting another version updates the corresponding live demo, GitHub link, and thumbnail.

## Project Structure

```text
Sangeet-project-hub/
├── public/       # Icons, project thumbnails, and PWA assets
├── scripts/      # Project and link verification
├── src/          # React application source
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Run Locally

### Requirements

- Node.js
- npm

### Installation

Clone the repository and enter the project directory:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Sangeet-project-hub
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Build for Production

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Vite generates the production files in the `dist/` directory.

## Verification

Run the project audit:

```bash
npm run test:audit
```

If the remote-link verification script is available, check configured project links with:

```bash
npm run test:links
```

The audit checks project data, configured project counts, featured ordering, Airbnb versions, and required assets. Remote-link results may vary because of network restrictions, authentication, or hosting cold starts.

## Deployment

### Deploy with Vercel

The project uses React and Vite and does not require a custom `vercel.json` for its current single-page layout.

1. Push the project to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Select the Vite framework preset if it is not detected automatically.
4. Use the following build settings:

   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Install command:** `npm ci`

5. Deploy the application.
6. Open the deployed URL and test project links, search, filters, theme switching, Airbnb versions, and PWA installation.

Redeploy after pushing subsequent changes to the connected branch.

## PWA and Offline Support

The application includes a web app manifest, icons, and a service worker.

- The app can be installed in supported browsers.
- Previously cached assets may remain available offline.
- New deployments may require the service worker to update its cached assets on subsequent visits.

## License

This project is created and maintained by Sangeet. Individual project repositories and assets are subject to their respective terms and licenses.
