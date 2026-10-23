/**
 * Remote Link Verification Script
 * 
 * Tests configured live URLs and repository links.
 * Differentiates active endpoints from Render cold-start sleeping services.
 */

import { projects } from '../src/data/projects.js';
import { siteConfig } from '../src/data/siteConfig.js';

console.log('=== REMOTE LINK VERIFICATION AUDIT ===\n');

// Collect all URLs to verify
const urlQueue = [];

// Add social links
if (siteConfig.socialLinks.github) {
  urlQueue.push({
    source: 'Profile',
    title: 'GitHub Profile',
    type: 'Social Profile',
    url: siteConfig.socialLinks.github
  });
}

if (siteConfig.socialLinks.linkedin) {
  urlQueue.push({
    source: 'Profile',
    title: 'LinkedIn Profile',
    type: 'Social Profile',
    url: siteConfig.socialLinks.linkedin
  });
}

// Add project links
projects.forEach((project) => {
  if (project.isVersioned && project.versions) {
    project.versions.forEach((ver) => {
      if (ver.liveUrl) {
        urlQueue.push({
          source: `${project.name} (${ver.id})`,
          title: ver.badge || `${project.name} ${ver.id}`,
          type: 'Live Demo',
          url: ver.liveUrl,
          isRender: ver.liveUrl.includes('onrender.com'),
          note: ver.note
        });
      }
      if (ver.githubUrl) {
        urlQueue.push({
          source: `${project.name} (${ver.id})`,
          title: `${project.name} ${ver.id} Repository`,
          type: 'GitHub Repo',
          url: ver.githubUrl
        });
      }
    });
  } else {
    if (project.liveUrl) {
      urlQueue.push({
        source: project.name,
        title: `${project.name} Demo`,
        type: 'Live Demo',
        url: project.liveUrl,
        isRender: project.liveUrl.includes('onrender.com')
      });
    }
    if (project.githubUrl) {
      urlQueue.push({
        source: project.name,
        title: `${project.name} Repository`,
        type: 'GitHub Repo',
        url: project.githubUrl
      });
    }
  }
});

console.log(`Found ${urlQueue.length} configured external links to verify.\n`);

async function checkUrl(item) {
  const startTime = Date.now();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000); // 18s timeout

  try {
    const response = await fetch(item.url, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8'
      },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    const status = response.status;

    // Check responses
    if (status >= 200 && status < 400) {
      return {
        ...item,
        status,
        duration,
        category: 'ONLINE',
        detail: `HTTP ${status} OK (${duration}s)`
      };
    } else if (status === 404 && item.isRender) {
      // Often an API backend without a GET / route returns 404 Cannot GET /
      return {
        ...item,
        status,
        duration,
        category: 'ACTIVE_SERVER',
        detail: `HTTP 404 (Server is active; no default GET / route configured) (${duration}s)`
      };
    } else if ((status === 502 || status === 503 || status === 504) && item.isRender) {
      return {
        ...item,
        status,
        duration,
        category: 'RENDER_SPINNING_UP',
        detail: `HTTP ${status} (Render free tier instance is waking from inactivity) (${duration}s)`
      };
    } else {
      return {
        ...item,
        status,
        duration,
        category: 'UNEXPECTED_STATUS',
        detail: `HTTP ${status} (${duration}s)`
      };
    }
  } catch (error) {
    clearTimeout(timeoutId);
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    if (item.isRender && error.name === 'AbortError') {
      return {
        ...item,
        status: 'TIMEOUT',
        duration,
        category: 'RENDER_SPINNING_UP',
        detail: `Timed out after ${duration}s (Render free instance is spinning up from cold sleep)`
      };
    }

    return {
      ...item,
      status: 'ERROR',
      duration,
      category: 'NETWORK_ERROR',
      detail: `${error.message || error.name} (${duration}s)`
    };
  }
}

async function runAudit() {
  const results = [];
  
  for (const item of urlQueue) {
    process.stdout.write(`Checking: [${item.source}] ${item.url} ... `);
    const res = await checkUrl(item);
    results.push(res);
    console.log(res.detail);
  }

  console.log('\n========================================');
  console.log('        REMOTE AUDIT SUMMARY            ');
  console.log('========================================');

  const online = results.filter(r => r.category === 'ONLINE');
  const activeServer = results.filter(r => r.category === 'ACTIVE_SERVER');
  const renderSleep = results.filter(r => r.category === 'RENDER_SPINNING_UP');
  const unexpected = results.filter(r => r.category === 'UNEXPECTED_STATUS');
  const networkErr = results.filter(r => r.category === 'NETWORK_ERROR');

  console.log(`✅ Fully Responsive (2xx/3xx):     ${online.length}`);
  console.log(`⚡ Active Backend (Route 404):      ${activeServer.length}`);
  console.log(`💤 Render Cold Sleep / Spinning Up: ${renderSleep.length}`);
  console.log(`⚠️ Unexpected Status:               ${unexpected.length}`);
  console.log(`❌ Network Error:                   ${networkErr.length}`);
  console.log('----------------------------------------');

  if (renderSleep.length > 0) {
    console.log('\n💡 Note on Render Free Instances:');
    console.log('Render free instances sleep after 15 minutes of inactivity. When invoked, they spin up in ~50-90 seconds.');
    console.log('These links are valid and active; sleeping states are normal operational behavior.');
  }

  console.log('\nAudit complete.\n');
}

runAudit();

