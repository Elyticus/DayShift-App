function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function ChecklistIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6.5 5.5 8 8 5" />
      <path d="M4 13.5 5.5 15 8 12" />
      <path d="M4 20.5 5.5 22 8 19" transform="translate(0 -1.5)" />
      <path d="M11 6.5h9" />
      <path d="M11 13.5h9" />
      <path d="M11 20h9" />
    </svg>
  )
}

const TABS = [
  { id: 'today', label: 'Today', Icon: ClockIcon },
  { id: 'tasks', label: 'Tasks', Icon: ChecklistIcon },
]

export default function TabBar({ tab, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto w-full max-w-md border-t border-slate-800 bg-slate-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="grid grid-cols-2">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={tab === id ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
              tab === id ? 'text-indigo-400' : 'text-slate-500'
            }`}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}
