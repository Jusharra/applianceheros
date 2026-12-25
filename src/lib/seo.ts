import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { cities, serviceFaqs, type Faq } from '@/data/cities'
import { getServiceBySlug, services } from '@/data/services'
import { BRAND, SITE_URL, fillCopy, getSite, isPlaceholderPhone, type SiteContext } from '@/lib/site'

export interface Seo {
  title: string
  description: string
  canonical: string
  schema: object[]
  found: boolean
}

export const cityPages = ['services', 'locations', 'about', 'contact'] as const

/** Every public URL. The sitemap and the prerendered pages both come from this list. */
export const allRoutes: string[] = [
  '/',
  ...services.map((s) => `/services/${s.slug}/`),
  ...cities.flatMap((c) => [
    `/${c.slug}/`,
    ...cityPages.map((p) => `/${c.slug}/${p}/`),
    ...services.map((s) => `/${c.slug}/${s.slug}/`),
  ]),
]

function businessSchema(site: SiteContext) {
  const { city } = site
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: city ? `${BRAND} ${site.place}` : BRAND,
    url: `${SITE_URL}${site.base}`,
    image: `${SITE_URL}/main-logo.jpg`,
    email: 'applianceheroscv@gmail.com',
    // A placeholder number is never handed to search engines.
    ...(isPlaceholderPhone(site.phoneTel) ? {} : { telephone: site.phoneTel }),
    priceRange: '$$',
    areaServed: city
      ? [{ '@type': 'City', name: site.place }]
      : cities.map((c) => ({ '@type': 'City', name: `${c.name}, ${c.state}` })),
    ...(city
      ? {
          serviceArea: {
            '@type': 'GeoCircle',
            geoMidpoint: { '@type': 'GeoCoordinates', latitude: city.lat, longitude: city.lng },
            geoRadius: Math.round(city.radiusMiles * 1609.34),
          },
        }
      : {}),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '19:00',
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '17:00' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Water Heater Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}${site.serviceUrl(s.slug)}` },
      })),
    },
  }
}

function breadcrumbSchema(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}

function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function getSeo(pathname: string): Seo {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const site = getSite(path)
  const { city, base, place } = site
  const parts = path.split('/').filter(Boolean)
  const canonical = `${SITE_URL}${path}`
  const home: [string, string][] = city ? [['Home', '/'], [place, base]] : [['Home', '/']]

  if (path === '/') {
    return {
      title: `${BRAND} | Water Heater Repair & Replacement`,
      description: 'Water heater repair, replacement, installation and maintenance in Springfield MO, Topeka KS and Columbia MO. Same-day service, upfront pricing, 90-day warranty.',
      canonical,
      schema: [businessSchema(site)],
      found: true,
    }
  }

  if (city && parts.length === 1) {
    return {
      title: `Water Heater Repair & Replacement in ${place} | ${BRAND}`,
      description: `No hot water or a leaking tank in ${place}? Water heater repair, replacement and installation with same-day service and upfront pricing.`,
      canonical,
      schema: [businessSchema(site), breadcrumbSchema(home), faqSchema(city.faqs)],
      found: true,
    }
  }

  const service = parts.length === 2 && (city || parts[0] === 'services') ? getServiceBySlug(parts[1]) : undefined
  if (service) {
    const faqs = fillCopy(serviceFaqs[service.slug] ?? [], site)
    return {
      title: city ? fillCopy(service.metaTitle, site) : `${service.name} | ${BRAND}`,
      description: fillCopy(service.metaDescription, site),
      canonical,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: service.name,
          name: `${service.name} in ${place}`,
          description: fillCopy(service.metaDescription, site),
          areaServed: city ? place : cities.map((c) => `${c.name}, ${c.state}`),
          provider: { '@type': 'LocalBusiness', name: city ? `${BRAND} ${place}` : BRAND, url: `${SITE_URL}${base}` },
        },
        breadcrumbSchema([...home, [service.name, path]]),
        faqSchema(faqs),
      ],
      found: true,
    }
  }

  const pages: Record<string, [string, string, string]> = {
    services: ['Services', `Water Heater Services in ${place} | ${BRAND}`, `Compare water heater repair, replacement, installation, maintenance and emergency service in ${place}. See starting prices and book online.`],
    locations: ['Service Areas', `Water Heater Service Areas Near ${place} | ${BRAND}`, `See where we cover around ${place}, including ${city?.areas.slice(-3).join(', ')}. Water heater repair and replacement near you.`],
    about: ['About', `About ${BRAND} in ${place}`, `How ${BRAND} handles water heater repair and replacement in ${place}: upfront pricing, licensed local plumbers, and a 90-day warranty.`],
    contact: ['Contact', `Book Water Heater Service in ${place} | ${BRAND}`, `Book water heater repair, replacement or installation in ${place}. Send your details online and get a call back to confirm your appointment.`],
  }
  const page = city && parts.length === 2 ? pages[parts[1]] : undefined
  if (page) {
    return {
      title: page[1],
      description: page[2],
      canonical,
      schema: [businessSchema(site), breadcrumbSchema([...home, [page[0], path]])],
      found: true,
    }
  }

  return { title: `Page not found | ${BRAND}`, description: '', canonical, schema: [], found: false }
}

function setMeta(name: string, content: string | null) {
  let el = document.querySelector(`meta[name="${name}"]`)
  if (content === null) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Keeps the page head correct when visitors move between pages without a reload. */
export function usePageMeta() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    setMeta('description', seo.description)
    setMeta('robots', seo.found ? null : 'noindex')
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', seo.canonical)
    const ld = document.getElementById('ld-json')
    if (ld) ld.textContent = JSON.stringify(seo.schema)
  }, [pathname])

  // New page: start at the top, or at the section named in the address (#booking).
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}
