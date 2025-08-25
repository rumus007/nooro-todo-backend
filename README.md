# Todo Backend (Express + Prisma + MySQL + TypeScript)

REST API for the Todo List app.

## Endpoints

- `GET /tasks` — list tasks
- `POST /tasks` — create task `{ title: string, color: 'red'|'blue'|'green'|'yellow'|'purple', completed?: boolean }`
- `PUT /tasks/:id` — update any subset of `{ title?, color?, completed? }`
- `DELETE /tasks/:id` — delete by id

## Local Setup

1) Install deps
```bash
npm install
```

2) Copy env and edit
```bash
cp .env.example .env
# edit DATABASE_URL and ORIGIN
```


### Database setup : MySQL
Create a database (e.g., `todo_db`) and set DATABASE_URL in `.env`:
`mysql://USER:PASSWORD@HOST:3306/todo_db`

3) Initialize Prisma
```bash
npx prisma generate
npx prisma migrate dev --name init
```

4) Run dev
```bash
npm run dev
# server runs on http://localhost:4000
```

5) Health check
```bash
curl http://localhost:4000/health
```

