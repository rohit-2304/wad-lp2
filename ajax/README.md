# AJAX Practicals — WAD LP2

AJAX-based practicals demonstrating asynchronous communication between the browser and a Node.js backend using both the native `http` module and Express.js.

---

## 📁 Structure

```
ajax/
├── PS11/           # Express server — Registration + Login + User List
│   ├── index.html
│   ├── display.html
│   ├── server.js
│   └── package.json
├── crud/           # Node http — Task CRUD (Create, Read, Update, Delete)
│   ├── index.html
│   └── server.js
└── login/          # Node http — Registration, Login & User Listing
    ├── index.html
    ├── list.html
    └── server.js
```

---

## 📋 Practicals

### 1. PS11 — User Registration & Login (`PS11/`)
An Express.js server that handles:
- **POST `/register`** — Registers a user (stores in-memory)
- **GET `/user-list`** — Returns all registered users as JSON
- **POST `/login`** — Validates email and password

The front-end uses AJAX (Fetch API) to communicate with these endpoints.

**How to run:**
```bash
cd PS11
npm install
node server.js
# Open http://localhost:8080 in browser
```

---

### 2. CRUD Task Manager (`crud/`)
A pure Node.js (`http` module) CRUD app for managing tasks:
- **GET `/tasks`** — Fetch all tasks
- **POST `/add`** — Add a new task
- **POST `/update`** — Update a task by index
- **POST `/delete`** — Delete a task by index

Data is stored in-memory (resets on server restart).

**How to run:**
```bash
cd crud
node server.js
# Open index.html in browser (CORS enabled, runs on port 8080)
```

---

### 3. Login & Registration (`login/`)
A Node.js HTTP server that:
- Serves `index.html` (registration form) at `/`
- Serves `list.html` (user list) at `/list`
- Handles **POST `/register`** — stores user in memory
- Handles **GET `/users`** — returns all users as JSON

**How to run:**
```bash
cd login
node server.js
# Open http://localhost:8080 in browser
```

---

## 🔧 Technologies
- Vanilla JavaScript (Fetch API / XMLHttpRequest)
- Node.js (`http` module)
- Express.js (PS11)
- HTML5 / CSS3
