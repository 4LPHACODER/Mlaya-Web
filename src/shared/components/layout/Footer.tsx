import React from 'react'
import { MapPin } from 'lucide-react'
import { Link } from '../../router/Router'
import { footerNav } from '../../config/navigation'
import { siteConfig } from '../../config/site'
import { Logo } from '../product/Logo'
import { affiliations } from '../../data/team'

/** Global footer on deep forest. Social and affiliation rows appear only when verified entries exist in siteConfig. */
export function Footer() {
  const { social, copyrightHolder, copyrightYear } = siteConfig
  return (
    <footer className="focus-scope-dark bg-forest-dark text-on-dark">
      <div className="container-site pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="MLAYA home" className="inline-block">
              <Logo surface="plate" decorative className="w-32 p-1" />
            </Link>
            <p className="mt-6 font-display text-h4 font-semibold text-sand">{siteConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-small text-on-dark-muted">
              Weather intelligence and destination discovery for visitors, and arrival estimates for resort owners.
            </p>
            <p className="mt-5 flex items-start gap-2 text-small text-on-dark-muted">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-sand" />
              {siteConfig.coverage}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {footerNav.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="font-sans text-caption font-semibold uppercase tracking-[0.08em] text-on-dark">{col.heading}</h2>
                <ul className="mt-4 flex flex-col gap-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        to={l.href}
                        className="inline-flex min-h-9 items-center text-small text-on-dark-muted transition-colors duration-150 hover:text-on-dark hover:underline underline-offset-4"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-on-dark-line pt-8">
          <p className="measure text-caption font-normal leading-relaxed text-on-dark-muted">{siteConfig.disclaimer}</p>
          <div className="mt-6 flex flex-col gap-4 text-caption font-normal text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {copyrightYear} {copyrightHolder ?? siteConfig.productName}. {siteConfig.coverageShort}.
            </p>
            {(social.length > 0 || affiliations.length > 0) && (
              <ul className="flex flex-wrap gap-4">
                {[...social, ...affiliations.filter((a) => a.href).map((a) => ({ label: a.name, href: a.href! }))].map((s) => (
                  <li key={s.href}>
                    <Link to={s.href} className="hover:text-on-dark hover:underline">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
