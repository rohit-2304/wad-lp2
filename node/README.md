# Node.js Practicals — WAD LP2

Node.js backend practicals covering REST API development, MongoDB integration (native driver and Mongoose), and full-stack MERN patterns.

---

## 📁 Structure

```
node/
├── api/                    # Simple HTTP server — serves users from JSON file
│   ├── server.js
│   ├── index.html
│   └── users.json
├── mern/                   # Express + MongoDB (native driver) — Songs CRUD
│   ├── server.js
│   ├── db.js
│   ├── models/
│   │   └── songModel.js
│   ├── routes/
│   │   └── songs.js
│   └── package.json
└── mern_mongoose/          # Express + Mongoose — Students CRUD
    ├── server.js
    ├── config/
    │   └── db.js
    ├── models/
    │   └── Student.js
    ├── routes/
    │   └── routes.js
    └── package.json
```

---

## 📋 Practicals

### 1. Simple HTTP API (`api/`)
A bare-bones Node.js HTTP server that:
- Reads user data from `users.json`
- Serves the data as a JSON API endpoint
- Serves `index.html` as the front-end

**How to run:**
```bash
cd api
node server.js
# Open http://localhost:8080
```

---

### 2. MERN — Songs CRUD (`mern/`)
A full-stack Express + MongoDB backend for managing songs:
- **GET `/songs`** — Fetch all songs
- **POST `/songs`** — Add a new song
- **PUT `/songs/:id`** — Update a song
- **DELETE `/songs/:id`** — Delete a song

Uses **MongoDB native driver** for database operations.

**Prerequisites:** MongoDB running locally on `mongodb://localhost:27017`

**How to run:**
```bash
cd mern
npm install
node server.js
# Server starts on http://localhost:3000
```

**Dependencies:**
- `express` ^5.2.1
- `mongodb` ^7.2.0

---

### 3. MERN with Mongoose — Students CRUD (`mern_mongoose/`)
A full-stack Express + Mongoose backend for managing students:
- **GET `/students`** — Fetch all students
- **POST `/students`** — Add a new student
- **PUT `/students/:id`** — Update a student
- **DELETE `/students/:id`** — Delete a student

Uses **Mongoose ODM** for schema definition and database operations with a separate config module.

**Prerequisites:** MongoDB running locally or a MongoDB Atlas connection string set in `config/db.js`

**How to run:**
```bash
cd mern_mongoose
npm install
node server.js
# Server starts on http://localhost:3000
```

**Dependencies:**
- `express` ^5.2.1
- `mongoose` ^9.6.1

---

## 🔧 Technologies
- Node.js
- Express.js
- MongoDB (native driver)
- Mongoose ODM
- REST API design
- JSON data handling

---

## 📌 Notes

- All practicals use **in-memory or local MongoDB** — no cloud credentials required for local testing.
- `node_modules/` is excluded from version control via `.gitignore`.
- Run `npm install` in each project directory before starting the server.
