import React, { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

/** Accordion of FAQItems. Each header is a real button with aria-expanded/controls. */
export function Accordion({ items, defaultOpen = 0 }: { items: { question: string; answer: React.ReactNode }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item, i) => (
        <FAQItem key={item.question} {...item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  )
}

export function FAQItem({ question, answer, open, onToggle }: { question: string; answer: React.ReactNode; open: boolean; onToggle: () => void }) {
  const id = useId()
  const reduce = useReducedMotion()
  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-display text-h4 transition-colors duration-150 hover:text-forest"
        >
          {question}
          <Plus aria-hidden className={cn('size-5 shrink-0 text-forest transition-transform duration-200 ease-[var(--ease-out-strong)]', open && 'rotate-45')} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="measure pb-5 text-muted">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
