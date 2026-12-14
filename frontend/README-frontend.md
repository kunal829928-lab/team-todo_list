# Team To-Do frontend

React and Vite frontend for the team To-Do List project.

## Frontend structure

- `src/components/` contains reusable navigation, filters, task form, task list, task item, and loading UI.
- `src/pages/` contains the home page and not-found page.
- `src/hooks/useTasks.js` owns task state, filtering, and browser storage.
- `src/services/api.js` provides the shared API request helper and health check.
- `src/assets/` and `public/` are ready for images and other static files.

## Run locally

1. Install Node.js (LTS).
2. In a terminal, open this `frontend` folder.
3. Run `npm install` once.
4. Run `npm run dev` and open the local URL printed by Vite.

## Current data behavior

Tasks are stored in this browser's local storage for the frontend prototype. The repository's API document currently provides only the backend base URL and does not define task endpoints, so task data is not connected to the backend yet. `src/services/api.js` includes a health-check helper for the documented `/health` route. Add task CRUD requests after the team agrees on the API contract.
