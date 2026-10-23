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
assert(siteConfig.socialLinks.linkedin === null, 'LinkedIn link is null or genuine (not invented)');

// 2. Check Project Count & Stats
assert(projects.length === 11, `Expected exactly 11 projects (FitTrack excluded, Airbnb as 1), got ${projects.length}`);

const stats = getProjectStats();
console.log('Calculated Stats:', stats);
assert(stats.total === 11, 'Total projects calculated is 11');
assert(stats.backend === 1, 'Airbnb Backend counted as 1 backend project');
assert(stats.fullstack === 1, 'TodoFlow counted as 1 fullstack project');
assert(stats.frontend === 9, 'Frontend projects count is 9');
assert(stats.deployed > 0, `Deployed projects calculated correctly: ${stats.deployed}`);

// 3. Inspect FitTrack is completely excluded
const hasFitTrack = projects.some(p => p.name.toLowerCase().includes('fittrack') || p.id.toLowerCase().includes('fittrack'));
assert(!hasFitTrack, 'FitTrack is completely excluded as required');

// 4. Verify Airbnb Backend configuration
const airbnb = projects.find(p => p.id === 'airbnb-backend');
assert(Boolean(airbnb), 'Airbnb Backend project exists');
assert(airbnb.isVersioned === true, 'Airbnb Backend is configured as versioned');
assert(airbnb.defaultVersion === 'V5', 'Airbnb Backend defaults to V5');
assert(airbnb.versions && airbnb.versions.length === 5, 'Airbnb Backend has exactly 5 versions (V1 to V5)');

// Check V1 to V5 data
const expectedVersions = ['V1', 'V2', 'V3', 'V4', 'V5'];
airbnb.versions.forEach(ver => {
  assert(expectedVersions.includes(ver.id), `Version ${ver.id} is recognized`);
  assert(ver.liveUrl.startsWith('https://airbnb-backend-v'), `Version ${ver.id} has valid live URL: ${ver.liveUrl}`);
  assert(ver.githubUrl === null, `Version ${ver.id} has null githubUrl (no placeholders)`);
});

// 5. Inspect Every Project for Placeholders or Broken paths
projects.forEach(p => {
  // Check URLs do not contain placeholder strings
  const checkUrl = (url, label) => {
    if (typeof url === 'string') {
      assert(!url.includes('ADD_'), `${p.name} ${label} does not contain ADD_ placeholder: ${url}`);
      assert(url.startsWith('http://') || url.startsWith('https://'), `${p.name} ${label} is valid HTTP/S url`);
    }
  };

  checkUrl(p.liveUrl, 'liveUrl');
  checkUrl(p.githubUrl, 'githubUrl');

  // Check thumbnails exist on disk
  if (p.thumbnail) {
    const pubThumb = path.join('public', p.thumbnail.replace(/^\//, ''));
    const distThumb = path.join('dist', p.thumbnail.replace(/^\//, ''));
    assert(fs.existsSync(pubThumb), `${p.name} thumbnail exists at ${pubThumb}`);
    assert(fs.existsSync(distThumb), `${p.name} thumbnail exists at ${distThumb}`);
  }
});

// 6. Check Manifest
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

// 7. Check Service Worker
const swPath = path.join('public', 'sw.js');
assert(fs.existsSync(swPath), 'sw.js exists in public');
const swContent = fs.readFileSync(swPath, 'utf-8');
assert(!swContent.includes("caches.match('/index.html') || caches.match('/')"), 'sw.js correctly awaits cache lookups in offline fallback');
assert(swContent.includes('const cachedIndex = await cache.match(\'/index.html\');'), 'sw.js contains safe awaited cache lookup');

const distSwPath = path.join('dist', 'sw.js');
assert(fs.existsSync(distSwPath), 'sw.js exists in dist');

console.log(`\n=== AUDIT COMPLETE with ${errors} error(s) ===`);
if (errors > 0) process.exit(1);

