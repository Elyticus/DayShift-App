import { useMemo, useState } from 'react'
import { PRIORITY_META } from '../lib/meta'
import TaskItem from './TaskItem'
import AddTaskSheet from './AddTaskSheet'

export default function TasksView({ tasks, onAdd, onToggle, onRemove }) {
  const [sheetOpen, setSheetOpen] = useState(false)

  const sorted = useMemo(
    () =>
      [...tasks].sort(
        (a, b) =>
          a.done - b.done ||
          PRIORITY_META[a.priority].rank - PRIORITY_META[b.priority].rank ||
          a.createdAt.localeCompare(b.createdAt),
      ),
    [tasks],
  )

  const doneCount = tasks.filter((t) => t.done).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  return (
    <section className="pt-2">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium text-slate-300">Today's progress</p>
          <p className="text-xs text-slate-400">
            {doneCount} of {tasks.length} done
          </p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-400 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {sorted.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
        ))}
        {tasks.length === 0 && (
          <li className="pt-10 text-center text-sm text-slate-500">No tasks yet — add your first one.</li>
        )}
      </ul>

      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-10 mx-auto flex w-full max-w-md justify-end px-4">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-label="Add task"
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400 active:scale-95"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <AddTaskSheet open={sheetOpen} onClose={() => setSheetOpen(false)} onAdd={onAdd} />
    </section>
  )
}
