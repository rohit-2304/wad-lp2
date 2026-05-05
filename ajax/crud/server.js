const http = require("http");

let tasks = [];

const server = http.createServer((req,res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json");

    if(req.method === "GET" && req.url === "/tasks"){
        res.end(JSON.stringify(tasks));
    }

    else if(req.method === "POST" && req.url === "/add"){
        let body = "";
        req.on("data", chunk => body+=chunk);
        req.on("end", () => {
            tasks.push(JSON.parse(body));
            res.end(JSON.stringify({ msg: "Task Added" }));
        })
    }

    else if (req.method === "POST" && req.url === "/delete") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
        let { index } = JSON.parse(body);
        tasks.splice(index, 1);
        res.end(JSON.stringify({ msg: "Deleted" }));
    });
    }
    else if (req.method === "POST" && req.url === "/update") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            let { index, text } = JSON.parse(body);
            tasks[index] = text;
            res.end(JSON.stringify({ msg: "Updated" }));
        });
    }
});

server.listen(8080, () => {console.log("Server running on port 8080")});