import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_FILE = path.join(__dirname, '..', 'data', 'data.json')

const CATEGORIES = ['okta', 'frontend', 'work', 'personal']
const PRIORITIES = ['high', 'medium', 'low']

const seed = {
  schedule: [
    { id: 'b1', start: '09:30', end: '10:00', title: 'Morning reset', note: 'Coffee, breakfast — no work email yet', category: 'personal' },
    { id: 'b2', start: '10:00', end: '11:30', title: 'Frontend deep work', note: 'Course or project — protect this block', category: 'frontend' },
    { id: 'b3', start: '11:30', end: '12:00', title: 'Lunch & break', note: '', category: 'personal' },
    { id: 'b4', start: '12:00', end: '13:00', title: 'Okta product learning', note: 'Learning paths, docs, sandbox org', category: 'okta' },
    { id: 'b5', start: '13:00', end: '16:00', title: 'Pre-shift prep', note: 'Tickets, email, meeting prep, shadowing', category: 'work' },
    { id: 'b6', start: '16:00', end: '01:00', title: 'TAM shift', note: '', category: 'work' },
    { id: 'b7', start: '01:00', end: '02:00', title: 'Wind down', note: 'Off screens — in bed by 2:00 AM', category: 'personal' },
  ],
  tasks: [
    { id: 't1', title: 'Finish one Okta Admin Console learning module', category: 'okta', priority: 'high', done: false, createdAt: '2026-07-08T09:00:00.000Z' },
    { id: 't2', title: 'Review open customer accounts before shift', category: 'work', priority: 'high', done: false, createdAt: '2026-07-08T09:01:00.000Z' },
    { id: 't3', title: 'React practice: build one small component', category: 'frontend', priority: 'medium', done: false, createdAt: '2026-07-08T09:02:00.000Z' },
  ],
}

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true })
    fs.writeFileSync(DATA_FILE, JSON.stringify(seed, null, 2))
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
}

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/schedule', (req, res) => {
  res.json(readData().schedule)
})

app.get('/api/tasks', (req, res) => {
  res.json(readData().tasks)
})

app.post('/api/tasks', (req, res) => {
  const { title, category, priority } = req.body ?? {}
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title must be a non-empty string' })
  }
  if (!CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `category must be one of: ${CATEGORIES.join(', ')}` })
  }
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `priority must be one of: ${PRIORITIES.join(', ')}` })
  }
  const data = readData()
  const task = {
    id: randomUUID(),
    title: title.trim(),
    category,
    priority,
    done: false,
    createdAt: new Date().toISOString(),
  }
  data.tasks.push(task)
  writeData(data)
  res.status(201).json(task)
})

app.patch('/api/tasks/:id', (req, res) => {
  const data = readData()
  const task = data.tasks.find((t) => t.id === req.params.id)
  if (!task) {
    return res.status(404).json({ error: 'task not found' })
  }
  const { title, category, priority, done } = req.body ?? {}
  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title must be a non-empty string' })
    }
    task.title = title.trim()
  }
  if (category !== undefined) {
    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `category must be one of: ${CATEGORIES.join(', ')}` })
    }
    task.category = category
  }
  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `priority must be one of: ${PRIORITIES.join(', ')}` })
    }
    task.priority = priority
  }
  if (done !== undefined) {
    if (typeof done !== 'boolean') {
      return res.status(400).json({ error: 'done must be a boolean' })
    }
    task.done = done
  }
  writeData(data)
  res.json(task)
})

app.delete('/api/tasks/:id', (req, res) => {
  const data = readData()
  const index = data.tasks.findIndex((t) => t.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'task not found' })
  }
  data.tasks.splice(index, 1)
  writeData(data)
  res.status(204).end()
})

// Deliberately not process.env.PORT — dev launchers often set PORT for the
// client app, and the API must stay on 3001 to match the Vite proxy.
const PORT = process.env.API_PORT || 3001
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})
