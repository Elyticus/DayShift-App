export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
  return (
    <header className="px-4 pb-2 pt-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">{today}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">DayShift</h1>
      <p className="mt-0.5 text-sm text-slate-400">Frontend in the morning, Okta by noon, TAM by four.</p>
    </header>
  )
}
