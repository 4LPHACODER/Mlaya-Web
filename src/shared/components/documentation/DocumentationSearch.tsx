import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Search, X, CornerDownLeft } from 'lucide-react'
import { useRouter } from '../../router/Router'
import { search, highlightParts, suggestedQueries, type SearchEntry } from '../../data/searchIndex'
import { cn } from '../../utils/cn'

/**
 * Combobox search over the local documentation index. ↑/↓ move, Enter opens,
 * Escape clears. Ctrl/⌘+K focuses it (only when not typing elsewhere).
 */
export function DocumentationSearch({
  placeholder = 'Search the MLAYA user manual...',
  kinds,
  size = 'md',
  shortcut = true,
  className,
}: {
  placeholder?: string
  kinds?: SearchEntry['kind'][]
  size?: 'md' | 'lg'
  shortcut?: boolean
  className?: string
}) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const { navigate } = useRouter()
  const listId = useId()
  const results = useMemo(() => search(q, { kinds, limit: 8 }), [q, kinds])

  useEffect(() => {
    if (!shortcut) return
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest('input, textarea, select, [contenteditable]')
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !typing) {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [shortcut])

  useEffect(() => {
    const onDown = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  useEffect(() => setActive(0), [q])

  const go = (to: string) => {
    setOpen(false)
    setQ('')
    navigate(to)
  }

  const showPanel = open && (q.trim().length >= 2 || q.length === 0)

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <label htmlFor={`${listId}-input`} className="sr-only">
        {placeholder}
      </label>
      <div className="relative">
        <Search aria-hidden className={cn('pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted', size === 'lg' ? 'size-5' : 'size-4')} />
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="search"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          value={q}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((a) => Math.min(a + 1, results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            } else if (e.key === 'Enter' && results[active]) {
              e.preventDefault()
              go(results[active].to)
            } else if (e.key === 'Escape') {
              if (q) setQ('')
              else setOpen(false)
            }
          }}
          className={cn(
            'w-full rounded-[var(--radius-button)] border border-stone-strong bg-surface pr-20 text-ink placeholder:text-muted/80 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20',
            size === 'lg' ? 'h-14 pl-11 text-lead' : 'h-11 pl-10',
          )}
        />
        {q ? (
          <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:text-ink">
            <X aria-hidden className="size-4" />
          </button>
        ) : (
          shortcut && <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-stone bg-ivory px-1.5 text-caption text-muted sm:block">Ctrl K</kbd>
        )}
      </div>

      {showPanel && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 max-h-[60vh] overflow-y-auto rounded-[var(--radius-card)] border border-stone bg-surface p-2 shadow-[var(--shadow-float)]">
          {q.length === 0 ? (
            <div className="p-2">
              <p className="text-caption text-muted">Try</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {suggestedQueries.slice(0, 8).map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="min-h-9 rounded-[var(--radius-control)] bg-ivory px-2.5 text-small text-ink hover:bg-sage-soft">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p role="status" className="p-3 text-small text-muted">
              No matches for “{q}”. Try a feature name such as “Layers” or “Saved”.
            </p>
          ) : (
            <ul id={listId} role="listbox" aria-label="Search results">
              {results.map((r, i) => (
                <li
                  key={r.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    go(r.to)
                  }}
                  className={cn('flex cursor-pointer gap-3 rounded-[var(--radius-control)] px-3 py-2.5', i === active && 'bg-ivory')}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-caption text-muted">
                      {r.kind}
                      {r.section && ` · ${r.title}`}
                    </p>
                    <p className="font-semibold text-ink">
                      <Highlight text={r.section ?? r.title} q={q} />
                    </p>
                    <p className="line-clamp-2 text-small text-muted">
                      <Highlight text={r.snippet} q={q} />
                    </p>
                  </div>
                  {i === active && <CornerDownLeft aria-hidden className="mt-1 size-4 shrink-0 text-muted" />}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <p role="status" className="sr-only">
        {q.length >= 2 ? `${results.length} results` : ''}
      </p>
    </div>
  )
}

function Highlight({ text, q }: { text: string; q: string }) {
  return (
    <>
      {highlightParts(text, q).map((p, i) =>
        p.match ? (
          <mark key={i} className="rounded-sm bg-sand-soft px-0.5 text-ink">
            {p.text}
          </mark>
        ) : (
          <React.Fragment key={i}>{p.text}</React.Fragment>
        ),
      )}
    </>
  )
}
