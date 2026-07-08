import { useEffect, useState } from 'react'
import { api } from './api'
import Header from './components/Header'
import TabBar from './components/TabBar'
import TodayView from './components/TodayView'
import TasksView from './components/TasksView'

export default function App() {
  const [tab, setTab] = useState('today')
  const [schedule, setSchedule] = useState([])
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    Promise.all([api.getSchedule(), api.getTasks()])
      .then(([scheduleData, tasksData]) => {
        if (cancelled) return
        setSchedule(scheduleData)
        setTasks(tasksData)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function addTask(draft) {
    const task = await api.createTask(draft)
    setTasks((prev) => [...prev, task])
  }

  async function toggleTask(task) {
    const updated = await api.updateTask(task.id, { done: !task.done })
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
  }

  async function removeTask(id) {
    await api.deleteTask(id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col sm:border-x sm:border-slate-800/60">
      <Header />
      <main className="flex-1 px-4 pb-28">
        {status === 'loading' && (
          <p className="pt-16 text-center text-sm text-slate-500">Loading…</p>
        )}
        {status === 'error' && (
          <p className="pt-16 text-center text-sm text-rose-400">
            Could not reach the API. Is the server running on port 3001?
          </p>
        )}
        {status === 'ready' &&
          (tab === 'today' ? (
            <TodayView schedule={schedule} />
          ) : (
            <TasksView tasks={tasks} onAdd={addTask} onToggle={toggleTask} onRemove={removeTask} />
          ))}
      </main>
      <TabBar tab={tab} onChange={setTab} />
    </div>
  )
}
