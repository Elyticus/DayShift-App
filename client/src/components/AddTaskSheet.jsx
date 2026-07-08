import { useState } from 'react'
import { CATEGORY_META, PRIORITY_META } from '../lib/meta'

export default function AddTaskSheet({ open, onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('work')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  if (!open) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    setError('')
    try {
      await onAdd({ title: title.trim(), category, priority })
      setTitle('')
      setCategory('work')
      setPriority('medium')
      onClose()
    } catch (err) {
      setError(err.message || 'Could not save the task.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-20">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-md rounded-t-3xl border-t border-slate-800 bg-slate-900 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <h2 className="text-lg font-semibold">New task</h2>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to get done?"
          className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
        />
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Category</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {Object.entries(CATEGORY_META).map(([key, meta]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === key ? meta.chip : 'border-slate-700 bg-slate-800/40 text-slate-400'
              }`}
            >
              {meta.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Priority</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {Object.entries(PRIORITY_META).map(([key, meta]) => (
            <button
              key={key}
              type="button"
              onClick={() => setPriority(key)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                priority === key ? meta.chip : 'border-slate-700 bg-slate-800/40 text-slate-400'
              }`}
            >
              {meta.label}
            </button>
          ))}
        </div>
        {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="mt-5 w-full rounded-xl bg-indigo-500 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 active:scale-[0.98] disabled:opacity-40"
        >
          {saving ? 'Adding…' : 'Add task'}
        </button>
      </form>
    </div>
  )
}
