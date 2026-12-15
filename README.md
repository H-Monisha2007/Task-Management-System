# Task Management System – Local MongoDB Edition

A REST API built with Node.js, Express, MongoDB Community Server and Mongoose. This edition uses a local MongoDB database, following the database connection approach in the reference project, while retaining the Milestone 3 features from the supplied project.

## Requirements
- Node.js 18 or later
- MongoDB Community Server running locally as a Windows service
- npm
- Postman (for API testing)
- MongoDB Compass (optional, for viewing database records)

## Setup on Windows

1. Install Node.js and MongoDB Community Server.
2. During MongoDB installation, enable **Install MongoD as a Service**.
3. Open PowerShell in this project folder.
4. Install dependencies:

   ```powershell
   npm install
   ```

5. Copy `.env.example` to a new file named `.env`:

   ```powershell
   Copy-Item .env.example .env
   ```

6. The default `.env` values are:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/TaskManagementDB
   NODE_ENV=development
   ```

7. Check that MongoDB is running:

   ```powershell
   Get-Service MongoDB
   ```

   If it is stopped, open PowerShell as Administrator and run:

   ```powershell
   Start-Service MongoDB
   ```

8. Start the API:

   ```powershell
   npm run dev
   ```

Expected startup messages include `MongoDB connected successfully!`, `Database: TaskManagementDB`, and `Server running on port 3000`.

## Postman

Import `postman_collection.json` into Postman. Its `baseUrl` is already set to `http://localhost:3000`. Run **Health check**, then **Create task**. The collection automatically saves the created task's ID for the later Get, Update and Delete requests.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome response |
| GET | `/api/health` | Health check |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | List tasks with filters, sorting and pagination |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/summary` | Task counts by status and high priority |
| GET | `/api/tasks/overdue` | Non-completed tasks with past due dates |

## Task JSON example

```json
{
  "title": "Complete Node.js assignment",
  "description": "Build and test the task API",
  "priority": "High",
  "status": "Pending",
  "category": "Study",
  "dueDate": "2026-12-20"
}
```

Allowed statuses: `Pending`, `In Progress`, `Completed`.
Allowed priorities: `Low`, `Medium`, `High`.

## List query examples

- `/api/tasks?status=Pending`
- `/api/tasks?priority=High`
- `/api/tasks?search=assignment`
- `/api/tasks?category=Study`
- `/api/tasks?sort=newest` (also `oldest`, `dueDate`, `priority`)
- `/api/tasks?page=1&limit=5`
- Filters can be combined.

## MongoDB Compass

Connect using `mongodb://127.0.0.1:27017`. The `TaskManagementDB` database and `tasks` collection are created automatically when the first task is saved.

## Important

- This project uses local MongoDB; no Atlas account, Atlas IP allowlist or Atlas password is needed for local execution.
- Local MongoDB data is separate from any data previously stored in MongoDB Atlas. Atlas records are not copied automatically.
- Do not commit `.env`, credentials or `node_modules` to GitHub.
- The server intentionally does not override Windows DNS settings.
