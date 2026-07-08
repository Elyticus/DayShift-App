import { useEffect, useState } from 'react'
import { CATEGORY_META, formatTime, toMinutes } from '../lib/meta'

function currentMinutes() {
  const d = new Date()
  return d.getHours() * 60 + d.getMinutes()
}

function isActive(block, now) {
  const start = toMinutes(block.start)
  let end = toMinutes(block.end)
  // A block like 16:00 → 01:00 crosses midnight; shift its end past 24h and
  // also test "now" shifted a day forward so 00:30 still matches.
  if (end <= start) end += 1440
  return (now >= start && now < end) || (now + 1440 >= start && now + 1440 < end)
}

export default function TodayView({ schedule }) {
  const [now, setNow] = useState(currentMinutes)

  useEffect(() => {
    const id = setInterval(() => setNow(currentMinutes()), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="space-y-3 pt-2">
      {schedule.map((block) => {
        const meta = CATEGORY_META[block.category]
        const active = isActive(block, now)
        return (
          <article
            key={block.id}
            className={`rounded-2xl border p-4 transition-colors ${
              active ? 'border-indigo-500/60 bg-indigo-500/10' : 'border-slate-800 bg-slate-900/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-400">
                {formatTime(block.start)} – {formatTime(block.end)}
              </p>
              {active && (
                <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  Now
                </span>
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dot}`} />
              <h2 className="font-semibold leading-snug">{block.title}</h2>
            </div>
            {block.note && <p className="mt-1 pl-4 text-sm text-slate-400">{block.note}</p>}
          </article>
        )
      })}
    </section>
  )
}
