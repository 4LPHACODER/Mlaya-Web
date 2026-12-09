import { ForecastPaper } from '../shared/components/research/ForecastPaper'
import React, { useMemo } from 'react'
import { ArrowRight, BarChart3, CloudSun, Wind, MapPin, ChartNoAxesCombined, WifiOff, Server, Users, FlaskConical, BookOpen, Download, LayoutGrid } from 'lucide-react'
import { SiteLayout } from '../shared/components/layout/SiteLayout'
import { PageHero } from '../shared/components/layout/PageHero'
import { Breadcrumbs } from '../shared/components/layout/Breadcrumbs'
import { EmptyState } from '../shared/components/ui/Feedback'
import { Callout } from '../shared/components/ui/Callout'
import { Link } from '../shared/router/Router'
import { Logo } from '../shared/components/product/Logo'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { ContourField } from '../shared/components/features/ContourField'
import { usePageMeta } from '../shared/config/seo'
import { assets } from '../shared/config/assets'
import { screenshots } from '../shared/data/screenshots'
import { team, affiliations } from '../shared/data/team'
import { challenges } from '../shared/data/home'

type Props = Partial<typeof args>
type Page = 'about' | 'project' | 'team' | 'research'

export default function About(props: Props) {
  const { page } = { ...args, ...props }
  const p = (['about', 'project', 'team', 'research'].includes(page) ? page : 'about') as Page
  usePageMeta(useMemo(() => meta[p], [p]))
  return (
    <SiteLayout>
      {p === 'about' && <AboutHome />}
      {p === 'project' && <Project />}
      {p === 'team' && <Team />}
      {p === 'research' && <Research />}
    </SiteLayout>
  )
}

export const args = {
  page: 'about',
}

export const argTypes = {
  page: { control: 'radio', options: ['about', 'project', 'team', 'research'] },
}

const meta: Record<Page, { title: string; description: string; path: string }> = {
  about: { title: 'About MLAYA — Technology for More Informed Journeys', description: 'Why MLAYA exists, what it offers tourists and resort owners in Tandag City, and how it is being developed.', path: '/about' },
  project: { title: 'Project Background — MLAYA', description: 'The tourism information needs and objectives behind MLAYA.', path: '/about/project' },
  team: { title: 'Development Team — MLAYA', description: 'The people behind MLAYA.', path: '/about/team' },
  research: { title: 'Research and Technology — MLAYA', description: 'Weather API optimisation, TTL caching, Random Forest cache-hit prediction, arrival forecasting and software quality evaluation.', path: '/about/research' },
}

const offers = [
  { icon: CloudSun, name: 'Weather intelligence', to: '/features/weather' },
  { icon: Wind, name: 'Wind and wave information', to: '/features/weather/wind' },
  { icon: MapPin, name: 'Destination discovery', to: '/features/destinations' },
  { icon: ChartNoAxesCombined, name: 'Tourist arrival estimates', to: '/features/arrival-prediction' },
  { icon: WifiOff, name: 'Offline retained-data access', to: '/features/offline' },
  { icon: Server, name: 'Research-oriented API optimisation', to: '/features/technology' },
]

function AboutHome() {
  return (
    <>
      <section aria-labelledby="about-title" className="relative overflow-hidden bg-ivory">
        <ContourField className="text-sage" opacity={0.3} />
        <div className="container-site relative grid items-center gap-12 pb-14 pt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Breadcrumbs path="/about" />
            <p className="mt-10 text-small font-semibold tracking-[0.06em] text-sunset-text">ABOUT MLAYA</p>
            <h1 id="about-title" className="mt-3 text-h1 text-forest-dark">
              Technology for more informed journeys.
            </h1>
            <p className="measure mt-5 text-lead text-muted">
              MLAYA brings together weather information, destination discovery and tourism planning to support tourists and resort owners in Tandag City, Surigao del Sur.
            </p>
          </div>
          <figure className="relative lg:col-span-5 lg:col-start-8">
            <img src={assets.photos.coast.src} alt={assets.photos.coast.alt} width={928} height={1152} className="ml-auto aspect-[4/5] w-[78%] rounded-[var(--radius-panel)] object-cover" />
            <div className="absolute bottom-[-4%] left-0 w-[34%] max-w-[170px]">
              <PhoneMockup>
                <ApplicationScreenshot screenshot={screenshots.dashboard} priority />
              </PhoneMockup>
            </div>
            <Logo surface="plate" decorative className="absolute right-3 top-3 w-20 p-0.5 shadow-[var(--shadow-raise)]" />
            <figcaption className="ml-auto mt-3 w-[78%] text-caption font-normal text-muted">Representative coastal image, not a specific Tandag location. Inset: actual app screen.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="who" className="section-y bg-surface">
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <h2 id="who" className="text-h2 lg:col-span-4">
            Who we are
          </h2>
          <div className="flex flex-col gap-4 text-lead text-muted lg:col-span-7 lg:col-start-6">
            <p>MLAYA is a locally focused technology project that connects weather information with tourism planning.</p>
            <p>
              It is built for tourists and local travellers exploring Tandag City, and for resort owners who want to prepare for changing visitor demand. MLAYA is a
              research-oriented project, not a commercial company or government service.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="why" className="section-y border-t border-stone bg-ivory">
        <div className="container-site">
          <h2 id="why" className="text-h2">
            Why MLAYA exists
          </h2>
          <p className="mt-3 max-w-2xl text-muted">The motivations behind the project — practical needs, not research conclusions.</p>
          <ul className="mt-10 grid gap-x-10 border-t border-stone-strong/60 md:grid-cols-2">
            {[...challenges.map((c) => [c.challenge, c.body]), ['Efficient weather retrieval', 'Repeatedly requesting the same weather data wastes bandwidth and API capacity — a problem the research investigates.']].map(([t, b]) => (
              <li key={t} className="border-b border-stone-strong/60 py-5">
                <h3 className="font-display text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-small text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="offers" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="offers" className="text-h2 lg:col-span-4">
            What MLAYA offers
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {offers.map((o) => (
              <li key={o.name}>
                <Link to={o.to} className="group flex min-h-14 items-center gap-3 border-b border-stone py-3">
                  <o.icon aria-hidden strokeWidth={1.75} className="size-5 text-forest" />
                  <span className="font-semibold group-hover:text-forest">{o.name}</span>
                  <ArrowRight aria-hidden className="ml-auto size-4 text-muted transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="approach" className="section-y bg-forest-dark text-on-dark">
        <div className="container-site">
          <h2 id="approach" className="text-h2 text-on-dark">
            Our approach
          </h2>
          <p className="mt-3 max-w-2xl text-on-dark-muted">Design principles the website and app are built around. They are goals, not certified commitments.</p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['User-centred', 'Start from what tourists and owners need to decide.'],
              ['Locally relevant', 'Focus on Tandag City’s tourism context.'],
              ['Responsible forecasting', 'Estimates are labelled as estimates, with their limits.'],
              ['Accessible', 'Readable, keyboard-friendly interfaces.'],
              ['Efficient', 'Avoid unnecessary data requests.'],
              ['Improving', 'Refine based on evaluation and feedback.'],
            ].map(([t, b]) => (
              <div key={t} className="border-t border-on-dark-line pt-4">
                <dt className="font-display text-lg font-semibold text-sand">{t}</dt>
                <dd className="mt-1 text-small text-on-dark-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="dev" className="section-y bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="dev" className="text-h2">
              Project development
            </h2>
            <p className="mt-4 text-muted">
              MLAYA is being developed through a research process that, according to the project brief, includes beneficiary consultation, requirements gathering,
              application development, algorithm experimentation, software quality evaluation, and testing and refinement.
            </p>
            <p className="mt-4 text-small text-muted">The forecasting benchmark reports the arrival dataset and model evaluation results. <Link className="font-semibold text-forest underline" to="/about/research#paper">Read the research paper</Link>.</p>
          </div>
          <nav aria-label="Learn more" className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-caption font-semibold uppercase tracking-[0.08em] text-muted">Learn more</h3>
            <ul className="mt-3 border-t border-stone">
              {[
                [FlaskConical, 'Research and Technology', '/about/research'],
                [BarChart3, 'Project Background', '/about/project'],
                [Users, 'Development Team', '/about/team'],
                [LayoutGrid, 'Application Features', '/features'],
                [BookOpen, 'User Manual', '/docs'],
                [Download, 'Download Center', '/download'],
              ].map(([Icon, l, to]) => {
                const I = Icon as typeof Users
                return (
                  <li key={to as string} className="border-b border-stone">
                    <Link to={to as string} className="group flex min-h-13 items-center gap-3 py-3">
                      <I aria-hidden strokeWidth={1.75} className="size-5 text-forest" />
                      <span className="font-semibold group-hover:text-forest">{l as string}</span>
                      <ArrowRight aria-hidden className="ml-auto size-4 text-muted" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </section>
    </>
  )
}

function Project() {
  return (
    <>
      <PageHero path="/about/project" title="Built around real tourism information needs." lead="The context and intended objectives behind MLAYA, in Tandag City, Surigao del Sur." />
      <section className="section-y bg-surface">
        <div className="container-prose">
          <Callout tone="note" title="Wording awaiting approval">
            The objectives below summarise the project brief. They are not the exact approved research objectives, which have not been supplied.
          </Callout>
          <h2 className="mt-12 text-h3">General objective</h2>
          <p className="mt-3 text-ink">To support tourism-related planning through weather information, destination discovery and analytical capabilities.</p>
          <h2 className="mt-12 text-h3">Supporting objectives</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-sage">
            <li>Provide accessible weather information for tourism planning.</li>
            <li>Support destination exploration.</li>
            <li>Improve the efficiency of weather-information retrieval.</li>
            <li>Investigate TTL-based caching.</li>
            <li>Evaluate Random Forest cache-hit prediction.</li>
            <li>Provide tourist arrival estimates for planning.</li>
            <li>Improve user experience and software quality.</li>
          </ul>
          <h2 className="mt-12 text-h3">Vision, mission and timeline</h2>
          <p className="mt-3 text-muted">
            No official vision or mission statement and no dated milestones have been supplied, so none are published. They will appear here once approved.
          </p>
        </div>
      </section>
    </>
  )
}

function Team() {
  return (
    <>
      <PageHero path="/about/team" title="Meet the people behind MLAYA." lead="The contributors involved in the research, development, design and improvement of MLAYA." />
      <section className="section-y bg-surface">
        <div className="container-site">
          {team.length === 0 ? (
            <EmptyState
              icon={Users}
              title="Team profiles awaiting approval"
              body="Names, roles, photos and affiliations will be published only once the MLAYA team approves them. No placeholder profiles are shown."
            />
          ) : (
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <li key={m.name}>
                  {m.photo && <img src={m.photo.src} alt={m.photo.alt} className="aspect-[4/5] w-full rounded-[var(--radius-card)] object-cover" loading="lazy" />}
                  <h2 className="mt-4 text-h4">{m.name}</h2>
                  <p className="text-small font-semibold text-forest">{m.role}</p>
                  {m.affiliation && <p className="text-small text-muted">{m.affiliation}</p>}
                  {m.bio && <p className="mt-2 text-small text-ink">{m.bio}</p>}
                </li>
              ))}
            </ul>
          )}
          {affiliations.length > 0 && (
            <div className="mt-14 border-t border-stone pt-8">
              <h2 className="text-h4">Affiliations</h2>
              <ul className="mt-4 flex flex-wrap gap-6">
                {affiliations.map((a) => (
                  <li key={a.name}>{a.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Research() {
  const areas = [
    { id: 'api', t: 'A · Weather API optimisation', b: 'Reduce unnecessary external API requests while keeping weather data appropriately fresh.' },
    { id: 'ttl', t: 'B · TTL-based caching', b: 'Keep retrieved data for a defined validity period and reuse it while valid. Expired weather data must never be presented as current.' },
    { id: 'rf', t: 'C · Random Forest cache-hit prediction', b: 'Investigates whether machine learning can predict cache-hit behaviour to support cache management. Model inputs, dataset, hyperparameters, metrics and production status are not published.' },
    { id: 'forecast', t: 'D · Tourist arrival forecasting', b: 'A separate analytical capability for visitor-demand estimates. The research benchmark compares twelve forecasting families on Tandag City’s arrival record. The model used in the app remains unconfirmed.' },
    { id: 'quality', t: 'E · Software quality evaluation', b: 'The app’s quality is evaluated with an instrument covering characteristics such as functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability and portability. The instrument and its results have not been supplied; using a framework is not a certification.' },
  ]
  return (
    <>
      <PageHero path="/about/research" title="Research-driven technology for tourism planning." lead="MLAYA’s research explores weather information retrieval, caching, machine-learning-assisted cache prediction, tourism forecasting and mobile application quality." />
      <ForecastPaper />
      <section aria-labelledby="caching-study-title" className="section-y bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="caching-study-title" className="text-h3 text-forest-dark">
              “MLAYA: Performance Evaluation of a TTL-Based Caching Algorithm with Random Forest Cache-Hit Prediction for API Optimization in a Mobile Weather Application
              for Tandag City Tourist Destinations.”
            </h2>
            <ul className="mt-10 border-t border-stone">
              {areas.map((a) => (
                <li key={a.id} id={a.id} className="scroll-mt-24 border-b border-stone py-6">
                  <h3 className="text-h4">{a.t}</h3>
                  <p className="mt-2 text-muted">{a.b}</p>
                  {a.id === 'forecast' && <Link to="#paper" className="mt-2 inline-block font-semibold text-forest underline">See the forecasting benchmark</Link>}
                </li>
              ))}
            </ul>
          </div>
          <aside className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9">
            <div className="rounded-[var(--radius-card)] border border-stone p-5">
              <h2 className="font-semibold">Try the concepts</h2>
              <p className="mt-1 text-small text-muted">The Technology page has a TTL cache simulation and the Random Forest concept diagram.</p>
              <Link to="/features/technology" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline">
                Open Technology &amp; Research <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <aside className="section-y bg-surface">
        <div className="container-site">
          <EmptyState icon={BarChart3} title="Caching research results not yet published" body="Results for TTL caching and Random Forest cache-hit prediction are pending." />
        </div>
      </aside>
    </>
  )
}
