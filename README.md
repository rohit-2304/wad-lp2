# WAD LP2 — Web Application Development Lab Practicals

A collection of Web Application Development (WAD) lab practicals covering core concepts from HTML/CSS to AJAX, jQuery Mobile, and Node.js full-stack development.

---

## 📁 Folder Structure

```
lp-prep/
├── html/           # HTML & CSS practicals (Bootstrap, Tables, Forms)
├── ajax/           # AJAX-based practicals (CRUD, Login, Registration)
├── jquery/         # jQuery Mobile multi-page website
├── angular/        # Angular practicals (placeholder)
├── node/           # Node.js backend practicals (REST API, MERN, Mongoose)
└── facebook.html   # Facebook-style UI clone using HTML/CSS
```

---

## 🗂️ Modules

### 🔷 HTML (`html/`)
- **Bootstrap** — Responsive form and layout using Bootstrap components
- **Table** — Dynamic HTML tables with user input and client-side pagination

### 🔷 AJAX (`ajax/`)
- **PS11** — Express server with user registration, login, and user-list display using AJAX
- **CRUD** — Task manager with Create, Read, Update, Delete using vanilla AJAX and Node `http` module
- **Login** — Registration and login flow with AJAX + Node.js serving HTML pages

### 🔷 jQuery Mobile (`jquery/`)
- Multi-page jQuery Mobile website for a college (PICT) with navigation, collapsibles, and listviews

### 🔷 Angular (`angular/`)
- Angular practicals (work in progress)

### 🔷 Node.js (`node/`)
- **api/** — Simple Node.js HTTP server serving user data from a JSON file
- **mern/** — Express + MongoDB CRUD backend with Mongoose-style custom model (Songs)
- **mern_mongoose/** — Express + Mongoose backend with Student model, config-based DB connection, and RESTful routes

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16+
- [MongoDB](https://www.mongodb.com/) (local or Atlas) for `mern` and `mern_mongoose` projects

### Running a Node.js project

```bash
cd node/mern        # or node/mern_mongoose or ajax/PS11
npm install
node server.js
```

### Opening HTML practicals
Simply open any `.html` file in your browser, or for AJAX practicals that need a server:

```bash
cd ajax/crud
node server.js
# then open index.html at http://localhost:8080
```

---

## 📚 Topics Covered

| Topic              | Technology Used                        |
|--------------------|----------------------------------------|
| Responsive UI      | HTML5, Bootstrap 5                     |
| Dynamic Tables     | Vanilla JS, DOM Manipulation           |
| AJAX Requests      | XMLHttpRequest / Fetch API             |
| Server-side JS     | Node.js (`http` module, Express)       |
| Mobile UI          | jQuery Mobile 1.4.5                    |
| REST API           | Express.js                             |
| Database           | MongoDB (native driver + Mongoose)     |

---

## 🏫 Course Info

**Subject:** Web Application Development (WAD)  
**Lab:** LP2 Practicals  
**Institute:** PICT, Pune
