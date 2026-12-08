import { twMerge } from 'tailwind-merge'

/** Join class names, letting later Tailwind classes override earlier ones. */
export const cn = (...classes: (string | false | null | undefined)[]) => twMerge(classes.filter(Boolean).join(' '))
