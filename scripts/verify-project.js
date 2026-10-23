import fs from 'fs';
import path from 'path';
import { projects, getProjectStats } from '../src/data/projects.js';
import { siteConfig } from '../src/data/siteConfig.js';

console.log('=== STARTING PROJECT AUDIT & VERIFICATION ===\n');

let errors = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    errors++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

// 1. Check Site Config
assert(siteConfig.name === 'Sangeet', 'siteConfig.name is Sangeet');
assert(siteConfig.socialLinks.github === 'https://github.com/Sangeet-30', 'GitHub link matches requirement');
assert(siteConfig.socialLinks.linkedin === 'https://linkedin.com/in/sangeet-a62094255', 'LinkedIn link matches requirement');

// 2. Check Project Count & Stats (Derived solely from actual software projects in projects.js)
assert(projects.length === 11, `Expected exactly 11 projects (FitTrack excluded, Airbnb as 1), got ${projects.length}`);

// Ensure configuration files (vite.config.js, package.json, etc.) cannot inflate project counts
const configNames = ['vercel', 'vite', 'package', 'manifest', 'sw.js', 'sw'];
const hasConfigAsProject = projects.some(p => configNames.some(c => p.id.toLowerCase() === c || p.name.toLowerCase().includes(c)));
assert(!hasConfigAsProject, 'No configuration files (vite.config.js, package.json, etc.) are counted as projects');

const stats = getProjectStats();
console.log('Calculated Stats:', stats);
assert(stats.total === 11, 'Total projects calculated is 11');
assert(stats.backend === 1, 'Airbnb Backend counted as 1 backend project');
assert(stats.fullstack === 1, 'TodoFlow counted as 1 fullstack project');
assert(stats.frontend === 9, 'Frontend projects count is 9');
assert(stats.deployed === 11, `All 11 actual projects have configured live URLs (deployed: ${stats.deployed})`);

// 3. Inspect FitTrack is completely excluded
const hasFitTrack = projects.some(p => p.name.toLowerCase().includes('fittrack') || p.id.toLowerCase().includes('fittrack'));
assert(!hasFitTrack, 'FitTrack is completely excluded as required');

// 4. Verify Featured Projects Order
const featuredProjects = projects.filter(p => p.featured);
const expectedFeaturedOrder = ['todoflow', 'airbnb-backend', 'weather-app', 'myntra-clone'];
assert(featuredProjects.length === 4, `Expected 4 featured projects, got ${featuredProjects.length}`);
featuredProjects.forEach((p, idx) => {
  assert(p.id === expectedFeaturedOrder[idx], `Featured project #${idx + 1} is ${expectedFeaturedOrder[idx]} (got ${p.id})`);
});

const shopping = projects.find(p => p.id === 'shopping-website');
assert(shopping && !shopping.featured, 'Shopping Website is retained in regular grid (featured: false)');

const calculator = projects.find(p => p.id === 'react-calculator');
assert(calculator && !calculator.featured, 'React Calculator is in regular grid (featured: false)');

// 5. Verify Specific Project URLs
const todoflow = projects.find(p => p.id === 'todoflow');
assert(todoflow.liveUrl === 'https://full-stack-todo-app-sigma-hazel.vercel.app/', 'TodoFlow live demo URL verified');
assert(todoflow.githubUrl === 'https://github.com/Sangeet-30/Full-Stack-Todo-App', 'TodoFlow GitHub URL verified');

const myntra = projects.find(p => p.id === 'myntra-clone');
assert(myntra.liveUrl === 'https://myntra-frontend-sangeet1.vercel.app', 'Myntra Clone live demo URL verified');
assert(myntra.githubUrl === 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Myntra-clone', 'Myntra Clone GitHub URL verified');

const reactTodo = projects.find(p => p.id === 'react-todo-app');
assert(reactTodo.liveUrl === 'https://sangeet-30.github.io/React_Projects/Todo-App/', 'React Todo live demo URL verified');
assert(reactTodo.githubUrl === 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Todo-App', 'React Todo GitHub URL verified');

const reactCalc = projects.find(p => p.id === 'react-calculator');
assert(reactCalc.liveUrl === 'https://sangeet-30.github.io/React_Projects/Calculator/', 'React Calculator live demo URL verified');
assert(reactCalc.githubUrl === 'https://github.com/Sangeet-30/React_Projects/tree/Sangeet-30/Calculator', 'React Calculator GitHub URL verified');

// 6. Verify Airbnb Backend configuration & versions
const airbnb = projects.find(p => p.id === 'airbnb-backend');
assert(Boolean(airbnb), 'Airbnb Backend project exists');
assert(airbnb.isVersioned === true, 'Airbnb Backend is configured as versioned');
assert(airbnb.defaultVersion === 'V5', 'Airbnb Backend defaults to V5');
assert(airbnb.versions && airbnb.versions.length === 5, 'Airbnb Backend has exactly 5 versions (V1 to V5)');

const expectedAirbnbGithub = {
  V1: 'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-1_Normal',
  V2: 'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-2_MySQL',
  V3: 'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-3_MongoDB',
  V4: 'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-4_Mongoose_Cookies_Sessions',
  V5: 'https://github.com/Sangeet-30/airbnb-Backend-Project/tree/Sangeet-30/Version-5_Auth-Upload-Download'
};

const expectedAirbnbThumbnails = {
  V1: '/projects/airbnb-backend-v1.webp',
  V2: '/projects/airbnb-backend-v2.webp',
  V3: '/projects/airbnb-backend-v3.webp',
  V4: '/projects/airbnb-backend-v4.webp',
  V5: '/projects/airbnb-backend.webp'
};

airbnb.versions.forEach(ver => {
  assert(Boolean(ver.liveUrl), `Version ${ver.id} has configured live URL: ${ver.liveUrl}`);
  assert(ver.githubUrl === expectedAirbnbGithub[ver.id], `Version ${ver.id} has exact verified GitHub URL: ${ver.githubUrl}`);
  assert(ver.thumbnail === expectedAirbnbThumbnails[ver.id], `Version ${ver.id} has verified thumbnail: ${ver.thumbnail}`);
  assert(Boolean(ver.thumbnailAlt && ver.thumbnailAlt.trim().length > 10), `Version ${ver.id} has meaningful thumbnailAlt: "${ver.thumbnailAlt}"`);
});

// 7. Inspect Every Project for Placeholders or Broken paths
projects.forEach(p => {
  const checkUrl = (url, label) => {
    if (typeof url === 'string') {
      assert(!url.includes('ADD_'), `${p.name} ${label} does not contain ADD_ placeholder: ${url}`);
      assert(url.startsWith('http://') || url.startsWith('https://'), `${p.name} ${label} is valid HTTP/S url`);
    }
  };

  checkUrl(p.liveUrl, 'liveUrl');
  checkUrl(p.githubUrl, 'githubUrl');

  if (p.thumbnail) {
    const pubThumb = path.join('public', p.thumbnail.replace(/^\//, ''));
    const distThumb = path.join('dist', p.thumbnail.replace(/^\//, ''));
    assert(fs.existsSync(pubThumb), `${p.name} thumbnail exists at ${pubThumb}`);
    assert(fs.existsSync(distThumb), `${p.name} thumbnail exists at ${distThumb}`);
    assert(Boolean(p.thumbnailAlt && p.thumbnailAlt.trim().length > 10), `${p.name} has meaningful thumbnailAlt: "${p.thumbnailAlt}"`);
  }

  if (p.isVersioned && p.versions) {
    p.versions.forEach(v => {
      if (v.thumbnail) {
        const pubThumb = path.join('public', v.thumbnail.replace(/^\//, ''));
        const distThumb = path.join('dist', v.thumbnail.replace(/^\//, ''));
        assert(fs.existsSync(pubThumb), `${p.name} ${v.id} thumbnail exists at ${pubThumb}`);
        assert(fs.existsSync(distThumb), `${p.name} ${v.id} thumbnail exists at ${distThumb}`);
      }
    });
  }
});

// 7b. Verify WebP thumbnails in public/projects/ (all webp, no non-webp files)
const projectFiles = fs.readdirSync('public/projects');
assert(projectFiles.length === 15, `Expected exactly 15 files in public/projects/ (11 projects + 4 Airbnb version thumbnails), found ${projectFiles.length}`);
const nonWebpFiles = projectFiles.filter(f => !f.endsWith('.webp'));
assert(nonWebpFiles.length === 0, `Expected 0 non-webp files in public/projects/, found: ${nonWebpFiles.join(', ')}`);

// 8. Check Manifest
const manifestPath = path.join('public', 'manifest.webmanifest');
assert(fs.existsSync(manifestPath), 'manifest.webmanifest exists in public');
const manifestContent = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
assert(manifestContent.name === "Sangeet's Project Hub", 'Manifest name matches');
assert(manifestContent.short_name === 'Sangeet Hub', 'Manifest short_name matches');
assert(manifestContent.start_url === '/', 'Manifest start_url is /');
assert(manifestContent.display === 'standalone', 'Manifest display is standalone');

manifestContent.icons.forEach(icon => {
  const iconPath = path.join('public', icon.src.replace(/^\//, ''));
  assert(fs.existsSync(iconPath), `Manifest icon exists at ${iconPath}`);
});

// 9. Check Service Worker
const swPath = path.join('public', 'sw.js');
assert(fs.existsSync(swPath), 'sw.js exists in public');
const swContent = fs.readFileSync(swPath, 'utf-8');
assert(!swContent.includes("caches.match('/index.html') || caches.match('/')"), 'sw.js correctly awaits cache lookups in offline fallback');
assert(swContent.includes('const cachedIndex = await cache.match(\'/index.html\');'), 'sw.js contains safe awaited cache lookup');

const distSwPath = path.join('dist', 'sw.js');
assert(fs.existsSync(distSwPath), 'sw.js exists in dist');

console.log(`\n=== AUDIT COMPLETE with ${errors} error(s) ===`);
if (errors > 0) process.exit(1);
