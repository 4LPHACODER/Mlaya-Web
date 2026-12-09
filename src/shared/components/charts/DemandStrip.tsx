import React from 'react'
import { demandLevel, monthLabel, type MonthPoint } from '../../data/research/tandagArrivals'

const colors = { Busier: 'bg-sunset-soft text-sunset-text', Typical: 'bg-stone text-ink', Quieter: 'bg-sand-soft text-earth', Unavailable: 'bg-ivory text-muted' }
const glyphs = { Busier: '▲', Typical: '●', Quieter: '▼', Unavailable: '—' }

export function DemandStrip({ months, active, onSelect }: { months: MonthPoint[]; active?: string; onSelect?: (month: string) => void }) {
  return (
    <>
      <div className={onSelect ? 'grid grid-cols-3 gap-1' : 'flex flex-wrap gap-0.5'} aria-label="Monthly demand levels" role="group">
        {months.map(({ month, total }) => {
          const level = demandLevel(total)
          const label = `${monthLabel(month)}: ${level}`
          const style = `rounded px-1 py-0.5 text-center text-[11px] ${colors[level]}`
          return onSelect ? (
            <button key={month} type="button" aria-label={label} aria-pressed={active === month} onClick={() => onSelect(month)}
              className={`${style} min-h-8 aria-pressed:ring-2 aria-pressed:ring-forest`}>{monthLabel(month).slice(0, 3)} {glyphs[level]}</button>
          ) : <span key={month} title={label} className={style}><span aria-hidden="true">{glyphs[level]}</span><span className="sr-only">{label}</span></span>
        })}
      </div>
      <p className="mt-1 text-[11px] text-muted">▲ Busier · ● Typical · ▼ Quieter · — Pending</p>
    </>
  )
}
