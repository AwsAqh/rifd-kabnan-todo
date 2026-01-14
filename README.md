# Rifd - Kanban Board (Front End Assignment)


## Setup

```bash
npm install
npm run dev
```

## Decisions

- Vite + React + TypeScript for a small, fast setup.
- Single source of truth: tasks array in React state.
- `localStorage` persistence with a small helper (`src/storage.ts`).
- Add/Edit use the same modal form component for simplicity.

