// Zero-dependency static site builder.
// Reads data/*.json, writes finished pages to dist/.
// Run with: node build.js

const fs = require('fs');
const path = require('path');
const { renderCityPage } = require('./templates/city-page');
const { renderHomePage } = require('./templates/home-page');
const { renderServicePage } = require('./templates/service-page');
const { renderServicesPage } = require('./templates/services-page');
const { renderLocationsPage } = require('./templates/locations-page');
const { renderAboutPage } = require('./templates/about-page');
const { renderContactPage } = require('./templates/contact-page');
const { renderTermsPage } = require('./templates/terms-page');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const PREVIEW = process.argv.includes('--preview');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

let LEAD_HOOK = '';
function writePage(dir, html) {
  if (LEAD_HOOK) html = html.replace('</head>', `<meta name="lead-webhook" content="${LEAD_HOOK}">\n</head>`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// A city is published when it is marked live. A missing or placeholder phone
// number, or unconfirmed partner coverage, prints a warning but never blocks.
function requiredCategories(liveServices) {
  return [...new Set(liveServices.map(s => s.category))];
}

function passesGate(city) {
  return PREVIEW || city.live === true;     // preview build: every city, noindex
}

// 555-01xx numbers are reserved for fiction: they never connect to anyone.
function launchWarnings(city, required) {
  const confirmed = city.categoriesConfirmed || {};
  const missing = required.filter(cat => confirmed[cat] !== true);
  const out = [];
  if (!city.phoneTel || !city.phoneDisplay) out.push('no phone number set');
  else if (/55501\d\d$/.test(city.phoneTel)) out.push('using a placeholder phone number');
  if (missing.length) out.push(`partner not confirmed for: ${missing.join(', ')}`);
  return out;
}

function build() {
  const site = readJson('data/site.json');
  const cities = readJson('data/cities.json');
  const services = readJson('data/services.json');
  const terms = readJson('data/terms.json');

  const liveServices = services.filter(s => s.live);
  const required = requiredCategories(liveServices);
  if (PREVIEW) site.__preview = true;
  LEAD_HOOK = site.leadWebhookUrl || '';

  const publiclyLiveCities = cities.filter(passesGate);

  for (const city of publiclyLiveCities) {
    for (const w of launchWarnings(city, required)) console.warn(`  ⚠ ${city.cityName}, ${city.stateAbbr}: ${w}`);
  }

  // Clean dist/
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // Copy static assets (CSS, JS) as-is
  copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
  // Root-level static files (favicon.ico, favicon.svg, apple-touch-icon.png)
  if (fs.existsSync(path.join(ROOT, 'public'))) copyDir(path.join(ROOT, 'public'), DIST);

  // Global Cities directory
  writePage(DIST, renderHomePage(publiclyLiveCities, site, liveServices));

  // Site-wide Terms and Conditions & Partnership Policy
  writePage(path.join(DIST, 'terms'), renderTermsPage(site, terms));

  // Five pages per city (Home/Services/Locations/About/Contact), plus one
  // deep SEO page per live service within that city. `publiclyLiveCities`
  // (never the raw `cities` array) is threaded through every render call so
  // a gated-out city can never leak into another page's cross-links.
  let builtCities = 0;
  let builtServices = 0;
  const urlPaths = ['/', '/terms/'];
  for (const city of publiclyLiveCities) {
    const cityDir = path.join(DIST, city.slug);
    urlPaths.push(`/${city.slug}/`, `/${city.slug}/services/`, `/${city.slug}/locations/`, `/${city.slug}/about/`, `/${city.slug}/contact/`);

    writePage(cityDir, renderCityPage(city, site, publiclyLiveCities, liveServices));
    writePage(path.join(cityDir, 'services'), renderServicesPage(city, site, liveServices, publiclyLiveCities));
    writePage(path.join(cityDir, 'locations'), renderLocationsPage(city, site, publiclyLiveCities));
    writePage(path.join(cityDir, 'about'), renderAboutPage(city, site, publiclyLiveCities));
    writePage(path.join(cityDir, 'contact'), renderContactPage(city, site, liveServices, publiclyLiveCities));
    builtCities++;

    for (const service of liveServices) {
      writePage(path.join(cityDir, service.slug), renderServicePage(service, city, site, liveServices, publiclyLiveCities));
      urlPaths.push(`/${city.slug}/${service.slug}/`);
      builtServices++;
    }
  }

  if (builtCities === 0) {
    console.error('BUILD FAILED: no city is marked live in data/cities.json. Nothing published.');
    process.exit(1);
  }

  // sitemap.xml + robots.txt, built from the same live-URL base (site.siteUrl)
  // as every canonical tag and JSON-LD url, so they can never disagree.
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlPaths.map(p => `  <url><loc>${site.siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(DIST, 'robots.txt'), PREVIEW ? `User-agent: *\nDisallow: /\n` : `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`);

  console.log(`Built ${builtCities} live city page(s) (Home/Services/Locations/About/Contact), ${builtServices} service page(s), + the global Cities directory into dist/`);
  for (const city of cities) {
    const live = publiclyLiveCities.includes(city);
    console.log(`  ${live ? '✓' : '○'} ${city.cityName}, ${city.stateAbbr} → ${live ? `/${city.slug}/` : '(not live)'}`);
  }
  for (const service of services) {
    console.log(`    ${service.live ? '✓' : '○'} ${service.name} → ${service.live ? `/{city}/${service.slug}/` : '(not live)'}`);
  }
}

build();
