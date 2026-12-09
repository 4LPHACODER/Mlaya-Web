import React, { useState } from 'react'
import { GroupedBars } from '../../charts/GroupedBars'

export function SeasonScreen() {
  const [change, setChange] = useState(false)
  return (
    <>
      <h3 className="text-base font-semibold text-forest-dark">Compare the season</h3>
      <p className="text-muted">January–June 2025 and 2026</p>
      <div className="my-3 flex gap-1" role="group" aria-label="Season chart scale">
        {['Totals', 'Change %'].map((label, i) => <button key={label} type="button" aria-pressed={change === Boolean(i)}
          onClick={() => setChange(Boolean(i))} className="min-h-8 rounded-full border border-stone px-2 aria-pressed:bg-forest aria-pressed:text-surface">{label}</button>)}
      </div>
      {!change && <p className="text-muted">Light: 2025 · Dark: 2026</p>}
      <GroupedBars change={change} />
      <p className="mt-3 rounded-lg border border-stone bg-surface p-2">March arrivals fell 18% and April arrivals rose 18%. The paper reports January–June arrivals were 1.6% below 2025.</p>
    </>
  )
}
