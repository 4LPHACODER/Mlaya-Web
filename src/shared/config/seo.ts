import { useEffect } from 'react'
import { siteConfig } from './site'
import { assets } from './assets'
import { latestRelease } from './releases'
import { authors, paperMeta, authorProfilesApproved } from '../data/research/forecastPaper'

/**
 * Page metadata for every route: <title>, description, Open Graph, Twitter
 * card, canonical, robots and favicon. Anything that needs an absolute URL
 * (canonical, og:url, JSON-LD) is only emitted once siteConfig.websiteUrl is
 * set — no placeholder domain is ever published.
 */
export type PageMeta = { title: string; description: string; path: string; image?: string; imageAlt?: string; noindex?: boolean }

export const homeMeta: PageMeta = {
  title: 'MLAYA — Weather Intelligence and Tourism Planning in Tandag City',
  description:
    'Explore tourist destinations, review available weather conditions, and discover tourism planning information with MLAYA, a mobile application designed for Tandag City, Surigao del Sur.',
  path: '/',
}

function setMeta(attr: 'name' | 'property', key: string, value?: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!value) return void el?.remove()
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

function setLink(rel: string, href?: string | null, extra?: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!href) return void el?.remove()
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
  if (extra) Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v))
}

function setJsonLd(data: object | null) {
  let el = document.head.querySelector<HTMLScriptElement>('script[data-mlaya-jsonld]')
  if (!data) return void el?.remove()
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.dataset.mlayaJsonld = ''
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    const base = siteConfig.websiteUrl
    const url = base ? new URL(meta.path, base).toString() : null
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('name', 'robots', meta.noindex ? 'noindex' : null)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', siteConfig.productName)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:image', meta.image ?? assets.branding.logo)
    setMeta('property', 'og:image:alt', meta.imageAlt ?? 'The MLAYA logo')
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:card', 'summary')
    setLink('canonical', meta.noindex ? null : url)
    setLink('icon', assets.branding.logo, { type: 'image/jpeg' }) // the logo file is a JPEG
    setLink('apple-touch-icon', assets.branding.logo)

    // Structured data: WebSite always needs a URL; SoftwareApplication only with a verified release.
    setJsonLd(
      base && meta.path === '/about/research'
        ? {
            '@context': 'https://schema.org',
            '@type': 'ScholarlyArticle',
            '@id': url + '#paper',
            url: url + '#paper',
            headline: paperMeta.title,
            creativeWorkStatus: 'Accepted manuscript',
            keywords: paperMeta.keywords.join(', '),
            license: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
            isPartOf: { '@type': 'Periodical', name: 'Procedia Computer Science' },
            author: authors.map(([name, id]) => ({
              '@type': 'Person',
              name,
              ...(authorProfilesApproved ? { sameAs: `https://orcid.org/${id}` } : {}),
            })),
            encoding: { '@type': 'MediaObject', contentUrl: new URL(paperMeta.pdf, base).toString(), encodingFormat: 'application/pdf' },
          }
        : base && meta.path === '/'
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'WebSite', name: siteConfig.productName, url: base, description: meta.description },
              ...(latestRelease
                ? [
                    {
                      '@type': 'SoftwareApplication',
                      name: 'MLAYA',
                      operatingSystem: `Android ${latestRelease.minAndroid.label}+`,
                      applicationCategory: 'TravelApplication',
                      softwareVersion: latestRelease.versionName,
                      downloadUrl: new URL('/download', base).toString(),
                      description: siteConfig.description,
                    },
                  ]
                : []),
            ],
          }
        : null,
    )
  }, [meta])
}
