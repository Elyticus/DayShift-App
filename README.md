# DayShift — Time Management App

A simple, mobile-only time-management app for a shifted workday (4:00 PM – 1:00 AM). Two screens:

- **Today** — your daily schedule as a timeline; the current block is highlighted live.
- **Tasks** — a prioritized to-do list (High / Medium / Low) with categories (Okta, Frontend, Work, Personal) and a daily progress bar.

## Stack

| Layer    | Tech                                            |
| -------- | ----------------------------------------------- |
| Client   | React 19 + Vite + Tailwind CSS v4 (port `5173`) |
| Server   | Node.js + Express (port `3001`)                 |
| Storage  | JSON file (`server/data/data.json`), auto-seeded on first run |

## Getting started

```bash
npm install     # installs client + server (npm workspaces)
npm run dev     # starts both: API on :3001, app on :5173
```

Open http://localhost:5173 (best viewed at phone width — it's a mobile-only UI).

## API

| Method   | Route            | Body                              |
| -------- | ---------------- | --------------------------------- |
| `GET`    | `/api/schedule`  | —                                 |
| `GET`    | `/api/tasks`     | —                                 |
| `POST`   | `/api/tasks`     | `{ title, category, priority }`   |
| `PATCH`  | `/api/tasks/:id` | any of `{ title, category, priority, done }` |
| `DELETE` | `/api/tasks/:id` | —                                 |

Categories: `okta`, `frontend`, `work`, `personal`. Priorities: `high`, `medium`, `low`.

## Project structure

```
├── server/src/index.js   # Express API + JSON-file storage + seed data
└── client/src/
    ├── App.jsx           # tabs, data loading, task actions
    ├── api.js            # fetch wrapper (proxied /api → :3001)
    ├── lib/meta.js       # category/priority styles + time helpers
    └── components/       # Header, TabBar, TodayView, TasksView, TaskItem, AddTaskSheet
```

To reset the seeded data, delete `server/data/data.json` and restart the server.
# DayShift-App
