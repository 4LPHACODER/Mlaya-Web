import React from 'react'
import { BatteryFull, Signal, Wifi } from 'lucide-react'
import { arrivalSteps } from '../../../data/home'

export type ArrivalStep = typeof arrivalSteps[number]['id']

export function PhoneStatusBar() {
  return <div aria-hidden="true" className="flex items-center justify-between bg-forest-dark px-3 py-1 text-[11px] text-surface">
    <span>9:41</span><span className="flex gap-1"><Signal className="size-3" /><Wifi className="size-3" /><BatteryFull className="size-3" /></span>
  </div>
}

export function PhoneAppBar() {
  return <div className="border-b border-stone bg-surface px-3 py-2 text-[11px] font-semibold text-forest">Arrivals · Tandag City</div>
}

export function PhoneTabBar({ active, onSelect }: { active: ArrivalStep; onSelect: (id: ArrivalStep) => void }) {
  return <div role="group" aria-label="Arrival dashboard views" className="grid grid-cols-4 border-t border-stone bg-surface">
    {arrivalSteps.map(({ id, tab, icon: Icon }) => (
      <button key={id} type="button" aria-pressed={active === id} onClick={() => onSelect(id)}
        className="flex min-h-11 flex-col items-center justify-center gap-0.5 text-[11px] text-forest aria-pressed:bg-forest aria-pressed:text-surface">
        <Icon aria-hidden="true" className="size-3.5" />{tab}
      </button>
    ))}
  </div>
}
