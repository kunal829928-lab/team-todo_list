# Team To-Do frontend

React and Vite frontend for the **Daymark** team To-Do List project.

## Frontend structure

- `src/components/` contains reusable navigation, filters, task form (`TaskForm.jsx`), task list (`TaskList.jsx`), task item, and loading UI (`Loading.jsx`).
- `src/pages/` contains the home page (`Home.jsx`) and not-found page (`NotFound.jsx`).
- `src/hooks/useTasks.js` manages task state, filtering, search, loading/error states, retry logic, and API-backed CRUD actions.
- `src/services/api.js` centralizes all FastAPI requests with network and validation error handling.
- `src/assets/` and `public/` are ready for images and other static files.

## Run locally

1. Install Node.js (LTS).
2. In a terminal, open this `frontend` folder.
3. Run `npm install` once.
4. (Optional) Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` (defaults to `http://localhost:8000` for local development).
5. Run `npm run dev` and open the local URL printed by Vite (typically `http://localhost:5173`).

## Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for the FastAPI backend | `http://localhost:8000` |

For production deployments (such as Vercel), set `VITE_API_BASE_URL` in the project's environment variables to the live backend URL.

## Build for production

Run:

```bash
npm run build