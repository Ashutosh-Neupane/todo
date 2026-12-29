# Todo

A todo list in React that keeps its data in the browser.

## Features

- Add todos
- Mark todos as done and see them in a separate list
- Both lists are saved in `localStorage`

## Stack

React 19, Vite

## Run it locally

You need Node.js 24 (see `.nvmrc`).

```bash
git clone https://github.com/Ashutosh-Neupane/todo.git
cd todo
npm install
npm run dev
```

Open <http://localhost:5173>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |

## Structure

```
src/
├── App.jsx                 State and localStorage
└── components/
    ├── Addtodo.jsx         Input for a new todo
    ├── Todolist.jsx        Open todos
    └── Donelist.jsx        Finished todos
```
