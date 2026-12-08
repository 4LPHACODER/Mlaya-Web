import React, { useMemo, useState } from 'react'
import { Bell, RotateCcw } from 'lucide-react'
import { FeatureDetailLayout } from '../shared/components/features/FeatureDetailLayout'
import { FeatureAvailabilityNotice } from '../shared/components/features/FeatureAvailabilityNotice'
import { PhoneMockup } from '../shared/components/product/PhoneMockup'
import { ApplicationScreenshot } from '../shared/components/product/ApplicationScreenshot'
import { usePageMeta } from '../shared/config/seo'
import { getFeature } from '../shared/data/featureRegistry'
import { screenshots } from '../shared/data/screenshots'
import { cn } from '../shared/utils/cn'

export default function NotificationsSettings() {
  const lead = 'Read in-app messages and adjust map style, weather notifications and measurement units.'
  usePageMeta(useMemo(() => ({ title: 'Notifications and Settings — MLAYA', description: lead, path: '/features/notifications-settings' }), []))
  const n = getFeature('notifications')
  const s = getFeature('settings')
  return (
    <FeatureDetailLayout
      path="/features/notifications-settings"
      category="shared"
      eyebrow="SHARED FEATURES"
      title="Your messages and preferences."
      lead={lead}
      related={[
        { label: 'User Manual', to: '/docs', kind: 'doc' },
        { label: 'Download MLAYA', to: '/download', kind: 'feature' },
      ]}
    >
      <section aria-labelledby="notif-title" className="section-y bg-surface">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <figure className="mx-auto w-[58%] max-w-[270px] lg:col-span-4 lg:w-[78%]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.notifications} />
            </PhoneMockup>
            <figcaption className="mt-3 text-center text-caption font-normal text-muted">Actual Notifications screen</figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="notif-title" className="flex items-center gap-3 text-h2">
              <Bell aria-hidden className="size-7 text-forest" /> Notifications
            </h2>
            <ol className="mt-6 flex flex-col gap-3 text-ink">
              <li>1. Tap the bell on the dashboard.</li>
              <li>2. Read available messages — for example outdoor-weather notes and saved-spot confirmations.</li>
              <li>3. Use Mark all as read or Clear all.</li>
              <li>4. Turn weather notifications on or off in Settings.</li>
            </ol>
            <p className="mt-6 text-small text-muted">
              These are in-app messages. They are not official emergency warnings, and real-time severe-weather alerting is not verified.
            </p>
            <FeatureAvailabilityNotice evidence={n.evidence} note={n.evidenceNote} className="mt-6" />
          </div>
        </div>
      </section>

      <section id="settings" aria-labelledby="settings-title" className="section-y scroll-mt-20 border-t border-stone bg-ivory">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="settings-title" className="text-h2">
              Settings
            </h2>
            <p className="mt-4 text-muted">The app’s Settings screen offers map style, weather notifications, and temperature and wind-speed units.</p>
            <FeatureAvailabilityNotice evidence={s.evidence} note={s.evidenceNote} className="mt-4" />
            <div className="mt-10">
              <SettingsPreview />
            </div>
          </div>
          <figure className="mx-auto w-[58%] max-w-[270px] lg:col-span-4 lg:col-start-9 lg:w-[78%]">
            <PhoneMockup>
              <ApplicationScreenshot screenshot={screenshots.settings} />
            </PhoneMockup>
            <figcaption className="mt-3 text-center text-caption font-normal text-muted">Actual Settings screen · account email hidden</figcaption>
          </figure>
        </div>
      </section>
    </FeatureDetailLayout>
  )
}

/** Local-only preview of the documented preferences. Saves nothing; requests no browser permission. */
function SettingsPreview() {
  const initial = { map: 'Satellite', notify: true, temp: 'C' as 'C' | 'F', wind: 'm/s' as 'm/s' | 'km/h' }
  const [st, setSt] = useState(initial)
  const tempC = 26.1
  const windMs = 2.0
  const temp = st.temp === 'C' ? `${tempC.toFixed(1)}°C` : `${(tempC * 1.8 + 32).toFixed(1)}°F`
  const wind = st.wind === 'm/s' ? `${windMs.toFixed(1)} m/s` : `${(windMs * 3.6).toFixed(1)} km/h`

  return (
    <div className="rounded-[var(--radius-panel)] border border-stone bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display font-semibold">Settings preview</p>
        <span className="rounded-[var(--radius-control)] bg-warning-soft px-2 py-1 text-caption text-warning">Website demo · not your app settings</span>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Segment label="Map style" value={st.map} options={['Satellite', 'Standard']} onChange={(v) => setSt({ ...st, map: v })} note="Satellite is shown in the app; other styles aren’t documented." />
        <div>
          <p className="text-small font-semibold">Weather notifications</p>
          <button
            type="button"
            role="switch"
            aria-checked={st.notify}
            onClick={() => setSt({ ...st, notify: !st.notify })}
            className="mt-2 inline-flex min-h-11 items-center gap-3"
          >
            <span className={cn('relative h-6 w-11 rounded-full transition-colors duration-150', st.notify ? 'bg-forest' : 'bg-stone-strong')}>
              <span className={cn('absolute top-0.5 size-5 rounded-full bg-surface shadow transition-transform duration-150', st.notify ? 'translate-x-5' : 'translate-x-0.5')} />
            </span>
            <span className="text-small">{st.notify ? 'On' : 'Off'}</span>
          </button>
          <p className="mt-1 text-caption font-normal text-muted">No browser permission is requested.</p>
        </div>
        <Segment label="Temperature unit" value={st.temp} options={['C', 'F']} onChange={(v) => setSt({ ...st, temp: v as 'C' | 'F' })} />
        <Segment label="Wind speed unit" value={st.wind} options={['m/s', 'km/h']} onChange={(v) => setSt({ ...st, wind: v as 'm/s' | 'km/h' })} note="m/s is shown in the app; other units aren’t documented." />
      </div>
      <div aria-live="polite" className="mt-8 rounded-[var(--radius-card)] bg-ivory p-4">
        <p className="text-caption text-muted">Example reading from the captured timeline, in your chosen units</p>
        <p className="mt-1 font-display text-h4">
          Temp {temp} · Wind {wind}
        </p>
        <p className="text-caption font-normal text-muted">Map: {st.map} · Notifications {st.notify ? 'on' : 'off'}</p>
      </div>
      <button type="button" onClick={() => setSt(initial)} className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-muted hover:text-ink">
        <RotateCcw aria-hidden className="size-4" /> Reset
      </button>
    </div>
  )
}

function Segment({ label, value, options, onChange, note }: { label: string; value: string; options: string[]; onChange: (v: string) => void; note?: string }) {
  return (
    <div>
      <p className="text-small font-semibold">{label}</p>
      <div role="radiogroup" aria-label={label} className="mt-2 inline-flex rounded-[var(--radius-button)] border border-stone-strong p-1">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            onClick={() => onChange(o)}
            className={cn('min-h-9 rounded-[var(--radius-control)] px-3 text-small font-semibold transition-colors duration-150', value === o ? 'bg-forest text-surface' : 'text-muted hover:text-ink')}
          >
            {o}
          </button>
        ))}
      </div>
      {note && <p className="mt-1 text-caption font-normal text-muted">{note}</p>}
    </div>
  )
}
