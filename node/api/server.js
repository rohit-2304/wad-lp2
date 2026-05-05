const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {

    // ✅ CORS headers
    res.setHeader("Access-Control-Allow-Origin", "*");

    // 🔹 Serve HTML
    if (req.url === "/") {
        fs.readFile("index.html", (err, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

    // 🔹 API for users
    else if (req.url === "/users") {
        fs.readFile("users.json", (err, data) => {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(data);
        });
    }

    // 🔹 Not found
    else {
        res.writeHead(404);
        res.end("Not Found");
    }

}).listen(8080, () => console.log("Server running at http://localhost:8080"));