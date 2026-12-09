import { useEffect, useState } from 'react'

/** One verdict per page load: once a device is found too slow, keep the lighter experience. */
let verdict: boolean | null = null

/**
 * Graceful degradation for decorative motion. After `delayMs` (once one-off entrances have
 * finished) it samples `frames` animation frames while `active`; if the median frame takes longer
 * than `budgetMs` (≈ under 40 fps), it reports false and the caller turns its ambient loops off.
 * Measured case: software-composited Chromium ran the hero's ambient layers at ~12 fps.
 */
export function useFrameBudget(active: boolean, { delayMs = 1900, frames = 30, budgetMs = 24 } = {}) {
  const [smooth, setSmooth] = useState(verdict ?? true)

  useEffect(() => {
    if (!active || verdict !== null || typeof requestAnimationFrame === 'undefined') return
    let raf = 0
    const stamps: number[] = []
    const sample = (t: number) => {
      stamps.push(t)
      if (stamps.length <= frames) {
        raf = requestAnimationFrame(sample)
        return
      }
      const gaps = stamps.slice(1).map((v, i) => v - stamps[i]).sort((a, b) => a - b)
      verdict = gaps[Math.floor(gaps.length / 2)] <= budgetMs
      setSmooth(verdict)
    }
    const timer = window.setTimeout(() => (raf = requestAnimationFrame(sample)), delayMs)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [active, delayMs, frames, budgetMs])

  return smooth
}
