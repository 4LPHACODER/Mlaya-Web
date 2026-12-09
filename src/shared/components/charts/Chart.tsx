import React, { createContext, useContext, useId, useState } from 'react'

const PointContext = createContext<(label: string | null) => void>(() => {})

export const forest = 'var(--color-forest)'
export const sunset = 'var(--color-sunset)'
export const muted = 'var(--color-muted)'
export const stone = 'var(--color-stone-strong)'
export const sand = 'var(--color-sand)'

export function Chart({ title, description, height = 150, width = 300, children }: {
  title: string; description: string; height?: number; width?: number; children: React.ReactNode
}) {
  const id = useId()
  const [point, setPoint] = useState<string | null>(null)
  return (
    <div>
      <svg role="img" aria-labelledby={id + '-title'} aria-describedby={id + '-desc'} viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        <title id={id + '-title'}>{title}</title>
        <desc id={id + '-desc'}>{description}</desc>
        <PointContext.Provider value={setPoint}>{children}</PointContext.Provider>
      </svg>
      <p aria-live="polite" className="min-h-5 text-[11px] text-muted">{point ?? '\u00a0'}</p>
    </div>
  )
}

export function ChartPoint({ label, children }: { label: string; children: React.ReactNode }) {
  const setPoint = useContext(PointContext)
  return (
    <g role="img" tabIndex={0} aria-label={label} onFocus={() => setPoint(label)} onBlur={() => setPoint(null)}
      onMouseEnter={() => setPoint(label)} onMouseLeave={(event) => {
        if (document.activeElement !== event.currentTarget) setPoint(null)
      }} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest">
      <title>{label}</title>{children}
    </g>
  )
}
