// Renders the Home page for a single city: /{city.slug}/
// Split hero (headline + embedded quick-request form), trust badges,
// a 2-card category preview linking to /services/, FAQ, and a contact teaser.

const { bizName, fill, renderServiceAreaSchema, icon, renderServiceSelect, renderFormHidden, renderJobFields, renderHeader, renderFooter, renderFavicons, renderTermsNote } = require('./partials');

function renderOfferSchema(site, city) {
  return site.offers.map(o => `    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "${fill(o.title, city, site)}",
        "description": "${fill(o.promise, city, site)}"
      }
    }`).join(',\n');
}

function renderFaqSchema(site, city) {
  return site.faq.map(f => `    {
      "@type": "Question",
      "name": "${f.q}",
      "acceptedAnswer": { "@type": "Answer", "text": "${fill(f.a, city, site)}" }
    }`).join(',\n');
}

function renderFaqItem(f, city, site) {
  return `    <div class="faq-item">
      <h3>${f.q}</h3>
      <p>${fill(f.a, city, site)}</p>
    </div>`;
}

const TRUST_ICONS = ['shield', 'tag', 'wrench'];

function renderTrustBadges(site) {
  return site.trustBadges.map((b, i) =>
    `      <div class="badge">${icon(TRUST_ICONS[i % TRUST_ICONS.length])}<span>${b}</span></div>`
  ).join('\n');
}

function renderCategoryPreview(site, city) {
  return site.offers.map(o => `      <div class="location-card">
        <h3>${o.categoryName}</h3>
        <p class="region">${fill(o.promise, city, site)}</p>
        <div class="location-links">
          <a class="ticket-cta request" href="/${city.slug}/services/#${o.id}">Explore ${o.categoryName} →</a>
        </div>
      </div>`).join('\n');
}

function heroIllustration() {
  return `<div class="hero-illustration" aria-hidden="true">
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF7A2F" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#FF7A2F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="900" cy="220" r="260" fill="url(#beaconGlow)"/>
      <g stroke="#2A3038" stroke-width="2" fill="none" opacity="0.7">
        <circle cx="900" cy="220" r="60"/>
        <circle cx="900" cy="220" r="110"/>
        <circle cx="900" cy="220" r="165"/>
      </g>
      <g stroke="#2A3038" stroke-width="2" fill="none" opacity="0.6">
        <path d="M-100 700 L520 220 L1300 700"/>
        <path d="M-100 700 L520 320 L1300 700"/>
        <path d="M-100 700 L520 420 L1300 700"/>
      </g>
    </svg>
  </div>`;
}

function renderCityPage(city, site, allCities, services) {
  const cityFull = `${city.cityName}, ${city.stateAbbr}`;
  const hasGeo = typeof city.lat === 'number' && typeof city.lng === 'number';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${fill(site.copy.cityTitle, city, site)}</title>
<meta name="description" content="${fill(site.copy.cityMetaDescription, city, site)}">
<meta property="og:title" content="${fill(site.copy.cityTitle, city, site)}">
<meta property="og:description" content="${fill(site.copy.cityMetaDescription, city, site)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0F1A24">${site.__preview ? '\n<meta name="robots" content="noindex,nofollow">' : ''}
${hasGeo ? `<meta name="geo.region" content="${city.stateCode || ('US-' + city.stateAbbr)}">
<meta name="geo.placename" content="${cityFull}">
<meta name="geo.position" content="${city.lat};${city.lng}">
<meta name="ICBM" content="${city.lat}, ${city.lng}">
` : ''}<link rel="canonical" href="${site.siteUrl}/${city.slug}/">
<link rel="stylesheet" href="/assets/styles.css">
${renderFavicons()}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "${bizName(city, site)}",
  "url": "${site.siteUrl}/${city.slug}/",
  "telephone": "${city.phoneTel}",
  "description": "${fill(site.copy.schemaDescription, city, site)}",
  "areaServed": "${cityFull}"${renderServiceAreaSchema(city)},
  "makesOffer": [
${renderOfferSchema(site, city)}
  ]
}
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
${renderFaqSchema(site, city)}
  ]
}
</script>
</head>
<body>

<div class="status-bar">
  <span class="dot"></span><span class="mono">${fill(site.copy.statusBar, city, site)}</span>
</div>

${renderHeader('home', city, site)}

<section class="hero">
  ${heroIllustration()}
  <div class="wrap">
    <div class="hero-split">
      <div>
        <div class="hero-eyebrow">${icon('beacon')} ${fill(site.copy.heroEyebrow, city, site)}</div>
        <h1>${fill(site.copy.heroH1, city, site)}</h1>
        <p>${fill(site.copy.heroText, city, site)}</p>
        <div class="hero-ctas">
          <a class="btn-primary" href="tel:${city.phoneTel}">${icon('phone')}${site.copy.heroCallCta}</a>
          <a class="btn-ghost" href="/${city.slug}/services/">See All Services</a>
        </div>
        <div class="trust-badges">
${renderTrustBadges(site)}
        </div>
      </div>
      <div class="hero-form-card">
        <div class="hero-eyebrow">${icon('beacon')} ${site.copy.formEyebrow}</div>
        <h2>${site.copy.formTitle}</h2>
        <p class="avg-response">${fill(site.copy.formSub, city, site)}</p>
        <form name="quick-request-${city.slug}" method="POST" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="quick-request-${city.slug}">
          <input type="hidden" name="City" value="${cityFull}">
          ${renderFormHidden()}
          <div class="row2">
            <div>
              <label for="hero-name">Name</label>
              <input type="text" id="hero-name" name="Name" placeholder="Name" required>
            </div>
            <div>
              <label for="hero-phone">Phone</label>
              <input type="tel" id="hero-phone" name="Phone" placeholder="Phone Number" required>
            </div>
          </div>
          <div>
            <label for="hero-location">Location</label>
            <input type="text" id="hero-location" name="Location" placeholder="Home address or cross streets" required>
          </div>
          <div>
            <label for="service">Service Needed</label>
            <select id="service" name="Service" required>
${renderServiceSelect(services, site)}
            </select>
          </div>
          ${renderJobFields(site)}
          <div>
            <label for="hero-details">Description</label>
            <textarea id="hero-details" name="Details" placeholder="Describe the issue (optional)"></textarea>
          </div>
          <button class="submit-btn" type="submit">${icon('phone')}${site.copy.formButton}</button>
          ${renderTermsNote()}
        </form>
      </div>
    </div>
  </div>
</section>

<div class="stripe-rule"></div>

<section class="offers" id="offers">
  <div class="wrap">
    <div class="section-head">
      <div class="eyebrow">What We Handle</div>
      <h2>${fill(site.copy.offersHeading, city, site)}</h2>
    </div>
    <div class="location-grid">
${renderCategoryPreview(site, city)}
    </div>
  </div>
</section>

<div class="stripe-rule"></div>

<section class="faq" id="faq">
  <div class="wrap" style="max-width:760px;">
    <div class="section-head">
      <div class="eyebrow">Common Questions</div>
      <h2>Before you call</h2>
    </div>
${site.faq.map(f => renderFaqItem(f, city, site)).join('\n')}
  </div>
</section>

<section class="coverage">
  <div class="wrap">
    <div class="coverage-box">
      <div>
        <h3>Need something more specific?</h3>
        <p>Full request form${city.email ? ', click-to-call, and email' : ' and click-to-call'} — the fastest way to reach us directly.</p>
      </div>
      <div class="coverage-tags">
        <a class="btn-primary" href="/${city.slug}/contact/">${icon('phone')}Go to Contact</a>
      </div>
    </div>
  </div>
</section>

${renderFooter(city, site, allCities)}

<script src="/assets/main.js"></script>

</body>
</html>
`;
}

module.exports = { renderCityPage };
