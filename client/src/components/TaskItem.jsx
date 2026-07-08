import { CATEGORY_META, PRIORITY_META } from '../lib/meta'

export default function TaskItem({ task, onToggle, onRemove }) {
  const category = CATEGORY_META[task.category]
  const priority = PRIORITY_META[task.priority]
  return (
    <li
      className={`flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 ${
        task.done ? 'opacity-50' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(task)}
        aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
          task.done ? 'border-indigo-500 bg-indigo-500' : 'border-slate-600'
        }`}
      >
        {task.done && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium leading-snug ${task.done ? 'text-slate-400 line-through' : ''}`}>
          {task.title}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${category.chip}`}>
            {category.label}
          </span>
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${priority.chip}`}>
            {priority.label}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onRemove(task.id)}
        aria-label="Delete task"
        className="mt-0.5 text-slate-600 transition-colors hover:text-rose-400"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </li>
  )
}
