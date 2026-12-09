import { paperMeta } from './research/forecastPaper'
import { articles } from './docs/articles'
import { faqItems } from './faq'
import { issues } from './troubleshooting'

/**
 * Local search over the real documentation, FAQ and troubleshooting content.
 * Built once in memory — no server, no external library. Results are plain
 * text; highlighting splits strings into parts (no HTML injection).
 */
export type SearchEntry = { id: string; kind: 'Guide' | 'FAQ' | 'Troubleshooting' | 'Download' | 'Research'; title: string; section?: string; to: string; text: string; keywords: string }

const join = (...parts: (string | string[] | undefined)[]) => parts.flat().filter(Boolean).join(' ')

export const searchIndex: SearchEntry[] = [
  { id: 'tourist-arrivals-paper', kind: 'Research', title: paperMeta.title, to: '/about/research#paper',
    text: 'Tandag City monthly tourist arrivals, model accuracy and computational cost. Accepted manuscript, ICMLDE 2026.',
    keywords: paperMeta.keywords.join(' ') },
  ...articles.flatMap((a) => [
    { id: a.id, kind: 'Guide' as const, title: a.title, to: a.path, text: a.description, keywords: a.keywords.join(' ') },
    ...a.sections.map((s) => ({
      id: `${a.id}#${s.id}`,
      kind: 'Guide' as const,
      title: a.title,
      section: s.heading,
      to: `${a.path}#${s.id}`,
      text: join(s.paragraphs, s.steps, s.bullets, s.callout && [s.callout.title, s.callout.body], s.table?.rows.map((r) => r.join(' ')), s.hotspots?.map((h) => `${h.label} ${h.body}`)),
      keywords: a.keywords.join(' '),
    })),
  ]),
  ...faqItems.map((q) => ({ id: `faq-${q.id}`, kind: 'FAQ' as const, title: q.question, section: q.category, to: `/help/faq#q-${q.id}`, text: q.answer, keywords: '' })),
  ...issues.map((i) => ({ id: `ts-${i.id}`, kind: 'Troubleshooting' as const, title: i.title, to: `/help/troubleshooting#${i.id}`, text: join(i.description, i.symptoms, i.steps), keywords: i.category })),
  { id: 'dl', kind: 'Download', title: 'Download Center', to: '/download', text: 'Download the official MLAYA APK for Android. Release information, QR code and requirements.', keywords: 'download apk install android' },
  { id: 'dl-install', kind: 'Download', title: 'Installation Guide', to: '/download/installation', text: 'Install MLAYA on your Android device step by step.', keywords: 'install mlaya apk android installation' },
  { id: 'dl-verify', kind: 'Download', title: 'Verify the APK', to: '/download/verification', text: 'SHA-256 checksum and security guidance.', keywords: 'checksum sha256 verify security' },
]

export type SearchResult = SearchEntry & { score: number; snippet: string }

export function search(query: string, opts: { kinds?: SearchEntry['kind'][]; limit?: number } = {}): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return []
  const terms = q.split(/\s+/).filter((t) => t.length > 1)
  const results: SearchResult[] = []
  for (const e of searchIndex) {
    if (opts.kinds && !opts.kinds.includes(e.kind)) continue
    const title = e.title.toLowerCase()
    const section = (e.section ?? '').toLowerCase()
    const body = e.text.toLowerCase()
    const kw = e.keywords.toLowerCase()
    let score = 0
    if (title === q || section === q) score += 100
    if (title.includes(q)) score += 40
    if (section.includes(q)) score += 30
    if (kw.includes(q)) score += 20
    if (body.includes(q)) score += 15
    let allTerms = true
    for (const t of terms) {
      const hit = title.includes(t) || section.includes(t) || kw.includes(t) || body.includes(t)
      if (!hit) allTerms = false
      if (title.includes(t)) score += 6
      if (section.includes(t)) score += 5
      if (kw.includes(t)) score += 3
      if (body.includes(t)) score += 2
    }
    if (!allTerms || score === 0) continue
    results.push({ ...e, score, snippet: snippetFor(e.text, terms) })
  }
  results.sort((a, b) => b.score - a.score)
  return results.slice(0, opts.limit ?? 12)
}

function snippetFor(text: string, terms: string[]) {
  const lower = text.toLowerCase()
  const at = Math.max(0, Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0), text.length))
  const start = Math.max(0, at - 50)
  const s = text.slice(start, start + 160)
  return (start > 0 ? '…' : '') + s + (start + 160 < text.length ? '…' : '')
}

/** Split text into highlighted / plain parts for safe rendering. */
export function highlightParts(text: string, query: string): { text: string; match: boolean }[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter((t) => t.length > 1)
  if (!terms.length) return [{ text, match: false }]
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text.split(re).filter(Boolean).map((p) => ({ text: p, match: terms.includes(p.toLowerCase()) }))
}

export const suggestedQueries = ['Install MLAYA', 'Download APK', 'Weather Radar', 'Wind Forecast', 'Wave Forecast', 'Tourist spots', 'Saved locations', 'Add Spot', 'Resort Owner', 'Tourist arrival prediction', 'Offline mode', 'Location permission', 'Sign-in problem', 'Update weather', 'Notifications']
