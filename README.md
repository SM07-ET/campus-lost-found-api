# Campus Lost & Found API

## About the Project
A backend-only REST API for a campus lost-and-found service. Students can report lost or found items, browse and filter reports, update report details, claim an open item, and delete a report. Data is stored in an in-memory array (no database).

## Features
- Six initial lost and found items in memory.
- Full CRUD: list, view one, create, update, claim, delete.
- Filtering by `type` and `status` with `400` on unknown query values.
- Claim protection: second claim returns `409 Conflict`.
- General `PATCH` cannot change `status` directly.
- Custom request logger middleware.
- Reusable validation middleware for `POST` and `PATCH`.
- Server-owned `DEMO_ROLE` guard on `DELETE` (not real authentication).
- `404` fallback and centralized four-argument error handler.

## Technologies Used
- JavaScript (Node.js) with ES Modules
- Express 4
- dotenv
- In-memory array storage

## Project Structure
```text
campus-lost-found-api/
├── src/
│   ├── server.js
│   ├── routes/itemRoutes.js
│   ├── controllers/itemController.js
│   ├── services/itemService.js
│   └── middleware/
│       ├── requestLogger.js
│       ├── validateItem.js
│       ├── demoGuard.js
│       └── errorHandler.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Installation and How to Run
1. Clone the repo and enter the folder:
   ```bash
   git clone https://github.com/YOUR-USERNAME/campus-lost-found-api.git
   cd campus-lost-found-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment example:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm start
   ```
   Runs at `http://localhost:3000`.

## API Endpoints

| Method | Path | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/items` | List all items (optional `?type=` and `?status=`) | `200` |
| `GET` | `/api/items/:id` | Get one item | `200` |
| `POST` | `/api/items` | Create a new open report | `201` |
| `PATCH` | `/api/items/:id` | Update allowed fields | `200` |
| `PATCH` | `/api/items/:id/claim` | Claim an open item | `200` |
| `DELETE` | `/api/items/:id` | Delete item (admin demo role only) | `204` |

## Sample Requests
```bash
# Create a report
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"USB-C Charger","description":"White 65W laptop charger","location":"Engineering Building","type":"found"}'

# Filter
curl "http://localhost:3000/api/items?type=found&status=open"

# Claim
curl -X PATCH http://localhost:3000/api/items/7/claim
```

## Validation and Business Rules
- `name`, `description`, and `location` must be non-empty strings.
- `type` must be `lost` or `found`.
- New items always start with `status: "open"`.
- Only open items can be claimed; second claim returns `409`.
- `PATCH` cannot change `status` or `id` directly (`400`).
- Malformed IDs return `400`; unknown IDs return `404`.
- `DELETE` returns `403` unless `DEMO_ROLE=admin`.

## Middleware and Request Lifecycle
Order in `src/server.js`:
1. `requestLogger` — logs method and URL.
2. `express.json()` — parses JSON body.
3. Item routes at `/api/items`.
4. `notFoundHandler` — `404` for unmatched routes.
5. `errorHandler` — four-argument centralized error handler.

Route-level middleware:
- `validateCreateItem` on `POST`
- `validateUpdateItem` on `PATCH`
- `demoAdminGuard` on `DELETE`

## Testing Evidence (success + failure cases)
1. `GET /api/items/1` -> `200 OK` (Black Backpack JSON)
2. `GET /api/items/999` -> `404 {"error":"Item not found"}`
3. `GET /api/items/abc` -> `400 {"error":"Invalid item ID"}`
4. `GET /api/items?type=stolen` -> `400` invalid filter
5. `POST /api/items` valid -> `201 Created` with id `7`
6. `POST` empty name -> `400 {"error":"A valid name is required"}`
7. `POST` malformed JSON -> `400 {"error":"Malformed JSON in request body"}`
8. `PATCH` status bypass -> `400` cannot update status directly
9. `PATCH /api/items/7/claim` -> `200` status `claimed`
10. Second claim -> `409 {"error":"Item already claimed"}`
11. `DELETE` as student -> `403 {"error":"Admin access required"}`
12. `DELETE` as admin -> `204 No Content`

## Known Limitations
- Data resets when server restarts (in-memory only).
- `DEMO_ROLE` is not real authentication; it is a middleware exercise.
- No database, frontend, or file uploads.

## Author
Yabets Kumsa — Backend Cohort 2, Week 04