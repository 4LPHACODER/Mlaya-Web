import React from 'react'
import { TextLink } from '../../shared/components/ui/TextLink'

const rows = [
  ['Weather information', 'Travel preparation', 'Operational preparation'],
  ['Wind and wave information', 'Coastal activity planning', 'Environmental awareness'],
  ['Destination discovery', 'Explore and save places', 'Where supported by the build'],
  ['Arrival forecasting', 'Subject to role — not documented for tourists', 'Intended planning feature (authorised accounts)'],
  ['Offline access', 'Retained information, when available', 'Retained information, when available'],
  ['Notifications', 'Available messages', 'Available messages'],
  ['Settings', 'Available preferences', 'Available preferences'],
]

/** Table on wide screens; stacked definition lists on phones, so the page never scrolls sideways. */
export function UserRoleComparison() {
  return (
    <div>
      <table className="hidden w-full text-left md:table">
        <thead>
          <tr className="border-b-2 border-stone-strong text-small text-muted">
            <th scope="col" className="w-1/4 py-3 pr-4 font-semibold">Capability</th>
            <th scope="col" className="py-3 pr-4 font-semibold">Tourist experience</th>
            <th scope="col" className="py-3 font-semibold">Resort owner experience</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([cap, t, o]) => (
            <tr key={cap} className="border-b border-stone">
              <th scope="row" className="py-4 pr-4 font-semibold">{cap}</th>
              <td className="py-4 pr-4 text-muted">{t}</td>
              <td className="py-4 text-muted">{o}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-col md:hidden">
        {rows.map(([cap, t, o]) => (
          <div key={cap} className="border-b border-stone py-4">
            <p className="font-semibold">{cap}</p>
            <dl className="mt-2 grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1 text-small">
              <dt className="text-muted">Tourist</dt>
              <dd>{t}</dd>
              <dt className="text-muted">Resort owner</dt>
              <dd>{o}</dd>
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-6">
        <TextLink to="/docs/tourist-guide" arrow>
          Tourist Guide
        </TextLink>
        <TextLink to="/docs/resort-owner-guide" arrow>
          Resort Owner Guide
        </TextLink>
      </div>
    </div>
  )
}
