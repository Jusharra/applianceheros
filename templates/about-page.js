// Renders the About page: /{city.slug}/about/
// Company story, how the dispatch model works, and the shared "How It
// Works" 3-step block. Never names a specific provider — only the brand's
// own name and number ever appear on the public site.

const { bizName, fill, icon, renderHeader, renderFooter, renderFavicons } = require('./partials');

function renderBreadcrumbSchema(city, cityFull, site) {
  return `{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "${site.siteUrl}/" },
    { "@type": "ListItem", "position": 2, "name": "${cityFull}", "item": "${site.siteUrl}/${city.slug}/" },
    { "@type": "ListItem", "position": 3, "name": "About", "item": "${site.siteUrl}/${city.slug}/about/" }
  ]
}`;
}

function renderHowStep(step, i, city, site) {
  return `      <div class="how-step">
        <div class="step-num mono">0${i + 1}</div>
        <h3>${step.title}</h3>
        <p>${fill(step.text, city, site)}</p>
      </div>`;
}

function renderAboutPage(city, site, publiclyLiveCities) {
  const cityFull = `${city.cityName}, ${city.stateAbbr}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>About Us in ${cityFull} | ${site.brandName}</title>
<meta name="description" content="How ${site.brandName} works in ${cityFull} — price confirmed before work starts, vetted independent local pros.">
<meta name="theme-color" content="#0F1A24">${site.__preview ? '\n<meta name="robots" content="noindex,nofollow">' : ''}
<link rel="canonical" href="${site.siteUrl}/${city.slug}/about/">
<link rel="stylesheet" href="/assets/styles.css">
${renderFavicons()}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<script type="application/ld+json">
${renderBreadcrumbSchema(city, cityFull, site)}
</script>
</head>
<body>

<div class="status-bar">
  <span class="dot"></span><span class="mono">${fill(site.copy.statusBar, city, site)}</span>
</div>

${renderHeader('about', city, site)}

<section class="hero">
  <div class="wrap">
    <div class="hero-eyebrow">${icon('shield')} ABOUT US</div>
    <h1>${fill(site.copy.aboutH1, city, site)}</h1>
    <p>${fill(site.copy.aboutText, city, site)}</p>
  </div>
</section>

<div class="stripe-rule"></div>

<section class="offers">
  <div class="wrap about-body">
${site.copy.aboutBody.map(b => `    <h2>${fill(b.heading, city, site)}</h2>\n    <p>${fill(b.text, city, site)}</p>`).join('\n')}
  </div>
</section>

<div class="stripe-rule"></div>

<section class="how">
  <div class="wrap">
    <div class="section-head">
      <div class="eyebrow">How It Works</div>
      <h2>${site.copy.howHeading}</h2>
    </div>
    <div class="how-grid">
${site.howItWorks.map((s, i) => renderHowStep(s, i, city, site)).join('\n')}
    </div>
  </div>
</section>

<section class="coverage">
  <div class="wrap">
    <div class="coverage-box">
      <div>
        <h3>Ready when you are</h3>
        <p>Call now or send a request online — we'll text you back with an ETA and price.</p>
      </div>
      <div class="coverage-tags">
        <a class="btn-primary" href="tel:${city.phoneTel}">${icon('phone')}Call ${city.phoneDisplay}</a>
      </div>
    </div>
  </div>
</section>

${renderFooter(city, site, publiclyLiveCities)}

<script src="/assets/main.js"></script>

</body>
</html>
`;
}

module.exports = { renderAboutPage };
