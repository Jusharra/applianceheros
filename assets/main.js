var yearEl = document.getElementById('year');
if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

// Mobile nav: toggle the dropdown, close it after picking a link.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var header = document.querySelector('header');
  if (!toggle || !header) { return; }
  toggle.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  header.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () {
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Prefill the request form's service dropdown based on which ticket's
// "Request Online" button was clicked, so the customer doesn't have to
// re-state what they already told us. Only works within a single page.
document.querySelectorAll('.ticket-cta.request').forEach(function (link) {
  link.addEventListener('click', function () {
    var service = link.getAttribute('data-service');
    var select = document.getElementById('service');
    if (service && select) { select.value = service; }
  });
});

// Prefill the service dropdown from a ?service={slug} query string, for
// links that navigate to a different page first (e.g. a service card on
// /{city}/services/ linking to /{city}/contact/?service=flat-tire-change-repair).
(function prefillServiceFromQuery() {
  var params = new URLSearchParams(window.location.search);
  var slug = params.get('service');
  var select = document.getElementById('service');
  if (!slug || !select) { return; }
  var option = select.querySelector('option[value="' + slug.replace(/"/g, '') + '"]');
  if (option) { select.value = slug; }
})();

// Build the form-encoded body Netlify turns into the notification email:
// dropdowns send their readable label (not the internal slug), fields go
// out in lead-sheet order, and empty optional fields are left out.
var EMAIL_FIELD_ORDER = ['form-name', 'Service', 'Name', 'Phone', 'City', 'Location',
  'Water Heater Type', 'Fuel Type', 'Details', 'Page'];

function buildSubmission(form) {
  var data = new FormData(form);
  ['Service', 'City'].forEach(function (field) {
    var el = form.elements[field];
    if (el && el.tagName === 'SELECT' && el.value) {
      data.set(field, el.options[el.selectedIndex].text.trim());
    }
  });
  if (form.elements['Page']) { data.set('Page', window.location.pathname); }

  var params = new URLSearchParams();
  EMAIL_FIELD_ORDER.forEach(function (key) {
    var value = data.get(key);
    if (value !== null && String(value).trim() !== '') { params.append(key, value); }
    data.delete(key);
  });
  data.forEach(function (value, key) {
    if (key === 'bot-field' && !String(value).trim()) { return; }
    params.append(key, value);
  });
  return params.toString();
}

// Submit request forms in place (Netlify Forms via fetch) so the customer
// stays on the page and sees a confirmation instead of a redirect. No price
// or estimate is ever shown here.
document.querySelectorAll('form[data-netlify="true"]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; }

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: buildSubmission(form)
    }).then(function (res) {
      if (!res.ok) { throw new Error('bad status ' + res.status); }
      // Optional: also send the lead to a Make webhook (set leadWebhookUrl in data/site.json).
      var hook = document.querySelector('meta[name="lead-webhook"]');
      if (hook && hook.content) {
        var obj = {};
        new URLSearchParams(buildSubmission(form)).forEach(function (v, k) { obj[k] = v; });
        obj.submittedAt = new Date().toISOString();
        obj.source = window.location.hostname;
        try { fetch(hook.content, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj), keepalive: true }); } catch (e) {}
      }
      var done = document.createElement('div');
      done.className = 'form-result';
      done.setAttribute('role', 'status');
      done.innerHTML = '<p>Got it. We\'ll text or call you shortly with your price and arrival time.</p>';
      form.replaceWith(done);
    }).catch(function () {
      if (button) { button.disabled = false; }
      var old = form.querySelector('.form-result');
      if (old) { old.remove(); }
      var phone = document.querySelector('footer a[href^="tel:"], .contact a[href^="tel:"]') || document.querySelector('a[href^="tel:"]');
      var err = document.createElement('div');
      err.className = 'form-result is-error';
      err.setAttribute('role', 'alert');
      err.innerHTML = '<p>Something went wrong sending your request. Please try again' +
        (phone ? ' or call <a href="' + phone.getAttribute('href') + '">' + phone.textContent.trim() + '</a>' : '') + '.</p>';
      form.appendChild(err);
    });
  });
});
