const http = require("http");
const fs = require("fs");

let users = []; // acts like database

const server = http.createServer((req, res) => {

    // CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST");

    // 🔹 Serve index.html
    if (req.url === "/") {
        fs.readFile("index.html", (err, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

    // 🔹 Serve list.html
    else if (req.url === "/list") {
        fs.readFile("list.html", (err, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

    // 🔹 Register (AJAX POST)
    else if (req.url === "/register" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            let user = JSON.parse(body);
            users.push(user);
            res.end(JSON.stringify({ msg: "Registered" }));
        });
    }

    // 🔹 Get users
    else if (req.url === "/users") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(users));
    }

});

server.listen(8080, () => console.log("Server running at http://localhost:3000"));