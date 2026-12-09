import { useEffect, useRef, useState } from 'react'

/**
 * Reports whether an element is on screen and the document is visible.
 * Ambient loops (contour drift, radar sweep, particles) should stop when this is false:
 * apply the `paused-ambient` utility, or skip requestAnimationFrame work.
 *
 *   const [ref, active] = usePauseOffscreen<HTMLDivElement>()
 *   <div ref={ref} className={active ? '' : 'paused-ambient'} />
 */
export function usePauseOffscreen<T extends Element>(rootMargin = '0px') {
  const ref = useRef<T>(null)
  const [onScreen, setOnScreen] = useState(true)
  const [visible, setVisible] = useState(() => typeof document === 'undefined' || document.visibilityState !== 'hidden')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return [ref, onScreen && visible] as const
}
