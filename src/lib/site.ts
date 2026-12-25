import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { cities, getCity, type City } from '@/data/cities'

export const BRAND = "Appliance Hero's"
export const SITE_URL = 'https://centralvalleyapplianceheros.netlify.app'

export interface SiteContext {
  city: City | undefined
  /** "/" or "/springfield-mo/" */
  base: string
  /** "Springfield, MO" or all three cities */
  place: string
  /** Cities or neighborhoods, for "across ..." sentences */
  areaList: string
  phoneDisplay: string
  phoneTel: string
  serviceUrl: (slug: string) => string
}

// Placeholder for pages that are not tied to one city.
const GENERAL_PHONE = { phoneDisplay: '(555) 555-0100', phoneTel: '+15555550100' }

export const isPlaceholderPhone = (tel: string) => /55501\d\d$/.test(tel)

export function getSite(pathname: string): SiteContext {
  const city = getCity(pathname.split('/')[1])
  if (!city) {
    return {
      city,
      base: '/',
      place: 'Springfield, Topeka & Columbia',
      areaList: `${cities.map((c) => c.name).join(', ')} and nearby communities`,
      ...GENERAL_PHONE,
      serviceUrl: (slug) => `/services/${slug}/`,
    }
  }
  const nearby = city.areas.filter((a) => !a.includes(city.name) && !a.includes('&') && !/(side|town)$/.test(a)).slice(0, 2)
  return {
    city,
    base: `/${city.slug}/`,
    place: `${city.name}, ${city.state}`,
    areaList: `${[city.name, ...nearby].join(', ')} and nearby neighborhoods`,
    phoneDisplay: city.phoneDisplay,
    phoneTel: city.phoneTel,
    serviceUrl: (slug) => `/${city.slug}/${slug}/`,
  }
}

export function useSite(): SiteContext {
  return getSite(useLocation().pathname)
}

/** Fill {place}, {areas} and {city} in any piece of site copy. */
export function fillCopy<T>(value: T, site: SiteContext): T {
  const text = JSON.stringify(value)
    .replace(/\{place\}/g, site.place)
    .replace(/\{areas\}/g, site.areaList)
    .replace(/\{city\}/g, site.city?.name ?? 'my area')
  return JSON.parse(text) as T
}

/** Scroll to a section, going to the current city's home page first if needed. */
export function useSectionNav() {
  const { base } = useSite()
  const navigate = useNavigate()
  return useCallback(
    (id: string) => {
      const el = document.querySelector(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
      navigate(`${base}${id}`)
    },
    [base, navigate],
  )
}
