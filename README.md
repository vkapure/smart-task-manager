# Smart Task Manager

A task manager built with React, Vite, Tailwind CSS and shadcn/ui.

- Sign up, log in, reset your password and edit your profile
- Create, edit and delete tasks with a priority, status and due date
- Search, filter and sort your tasks
- Dashboard with totals, progress and what's due soon
- Light and dark mode, on desktop and phone

## Getting started

```sh
npm install
npm run dev
```

Open http://localhost:5173 and log in with `test@example.com` and `12345678`, or
sign up.

This is **demo mode**: there is no backend, and everything is saved in your
browser. Passwords are saved as plain text, so don't use a real one.

## Using a real API

Copy `.env.example` to `.env.local`, set `VITE_API_URL` to the address of the API
and restart `npm run dev`. [docs/API.md](docs/API.md) describes what the API has
to do.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app for development |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the app into `dist` |
| `npm run preview` | Runs the built app |

## Where things are

| Folder in `src` | What's in it |
| --- | --- |
| `pages` | One file per page |
| `route` | Which URL shows which page, and who may see it |
| `layouts` | The frame around the pages |
| `component` | The app's own components |
| `components/ui` | shadcn/ui components |
| `context`, `hooks` | Shared state: the user, the tasks and the theme |
| `services` | All communication with the API, and the demo server |
| `utils` | Validation, dates, and task filtering and sorting |
