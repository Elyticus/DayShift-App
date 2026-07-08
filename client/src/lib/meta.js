export const CATEGORY_META = {
  okta: { label: 'Okta', dot: 'bg-sky-400', chip: 'border-sky-500/30 bg-sky-500/10 text-sky-300' },
  frontend: { label: 'Frontend', dot: 'bg-emerald-400', chip: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
  work: { label: 'Work', dot: 'bg-amber-400', chip: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  personal: { label: 'Personal', dot: 'bg-rose-400', chip: 'border-rose-500/30 bg-rose-500/10 text-rose-300' },
}

export const PRIORITY_META = {
  high: { label: 'High', rank: 0, chip: 'border-rose-500/30 bg-rose-500/10 text-rose-300' },
  medium: { label: 'Medium', rank: 1, chip: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  low: { label: 'Low', rank: 2, chip: 'border-slate-600 bg-slate-800/60 text-slate-400' },
}

export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h < 12 ? 'AM' : 'PM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}
