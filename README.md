# Task Management System – Milestone 3

A REST API built with Node.js, Express.js, MongoDB Atlas and Mongoose. It supports task CRUD, validation, filtering, search, sorting, pagination, summary statistics and overdue tasks.

## Requirements
- Node.js 18 or later
- MongoDB Atlas account (free tier is sufficient)
- Postman

## Run locally
1. Extract this project folder.
2. Open the folder in VS Code or your terminal.
3. Run `npm install`.
4. Copy `.env.example` and rename the copy to `.env`.
5. Create a MongoDB Atlas cluster and database user. Add your connection string to `MONGODB_URI` in `.env`. Replace the username/password placeholders and URL-encode special characters in the password.
6. In Atlas Network Access, allow your current IP address. For a temporary learning setup you may allow `0.0.0.0/0`, but restrict it again after testing.
7. Run `npm run dev` (or `npm start`).
8. Open `http://localhost:5000/` in a browser. Use Postman for the task endpoints.

Never upload `.env` or database credentials to GitHub.

## API endpoints
Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Health check |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update selected fields |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/summary` | Task counts by status and priority |
| GET | `/api/tasks/overdue` | Non-completed tasks past their due date |

### Create task JSON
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

### Query examples
- `/api/tasks?status=Pending`
- `/api/tasks?priority=High`
- `/api/tasks?search=assignment`
- `/api/tasks?category=Study`
- `/api/tasks?sort=oldest`
- `/api/tasks?page=1&limit=5`
- Filters can be combined, e.g. `/api/tasks?status=Pending&priority=High&page=1&limit=5`

Allowed status values: `Pending`, `In Progress`, `Completed`.
Allowed priority values: `Low`, `Medium`, `High`.

## HTTP status codes
- `200`: successful retrieval, update or deletion
- `201`: task created
- `400`: invalid input or ID
- `404`: task or route not found
- `500`: unexpected server error

## Postman testing checklist
1. GET `/api/health` – expect 200.
2. POST `/api/tasks` with the sample JSON – expect 201. Copy `_id` from the response.
3. GET `/api/tasks` – verify the saved task appears.
4. GET `/api/tasks/<id>` – verify one task.
5. PATCH `/api/tasks/<id>` with `{ "status": "In Progress" }` – expect 200.
6. Test filters and `/api/tasks/summary`.
7. Test `/api/tasks/overdue` using a task with a past due date.
8. DELETE `/api/tasks/<id>` – expect 200.
9. Test invalid input (empty title), invalid ID and unknown route – expect 400/404.
10. Restart the server and GET tasks again to demonstrate MongoDB persistence.

## Deployment (Render)
1. Push the project to a public GitHub repository. Do not commit `.env` or `node_modules`.
2. In Render, create a new **Web Service** and connect the repository.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Add environment variables `MONGODB_URI` (your Atlas connection string) and `NODE_ENV=production` in Render's environment settings.
6. Deploy and test the live URL plus `/api/health` and the CRUD endpoints in Postman.

## GitHub and submission checklist
- Public repository with `.gitignore` excluding `.env` and `node_modules`.
- Live deployed API URL.
- MongoDB Atlas database.
- This README with live link added after deployment.
- Exported Postman collection and screenshots of successful CRUD and error responses.
- At least 12 meaningful commits (make commits as you complete real steps; do not create fake history).
- 2–3 minute demo if requested.

## Suggested meaningful commits
1. Initialize Node project and scripts
2. Add Express server and health route
3. Configure MongoDB connection
4. Create task schema and model
5. Add task routes
6. Implement task creation
7. Implement task listing
8. Implement get task by ID
9. Implement task update
10. Implement task deletion
11. Add validation and error middleware
12. Add filters, search and sorting
13. Add pagination and summary endpoints
14. Document API and Postman tests

## AI usage note
AI assistance was used to draft and explain parts of the project structure and code. The learner should review, test, understand and be able to explain every submitted file, and should disclose any further AI assistance according to trainer instructions.
