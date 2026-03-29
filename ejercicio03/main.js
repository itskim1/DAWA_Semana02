const http = require("http");
const repo = require("./repository/studentsRepository");
const PORT = 4000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    let body = "";
    req.on("data", c => body += c);
    req.on("end", () => {
        const { method, url } = req;
        const data = body ? JSON.parse(body) : {};

        if (url === "/students" && method === "GET") res.end(JSON.stringify(repo.getAll()));
        else if (url.startsWith("/students/") && method === "GET") {
            const id = parseInt(url.split("/")[2]);
            const s = repo.getById(id);
            s ? res.end(JSON.stringify(s)) : (res.statusCode = 404, res.end(JSON.stringify({error: "No encontrado"})));
        }
        
        else if (url === "/students" && method === "POST") {
            if (!data.name || !data.email || !data.career || !data.phone) {
                res.statusCode = 400;
                return res.end(JSON.stringify({ error: "Faltan campos obligatorios" }));
            }
            res.statusCode = 201;
            res.end(JSON.stringify(repo.create(data)));
        }

        else if (url === "/ListByStatus" && method === "POST") res.end(JSON.stringify(repo.listByStatus(data.status)));
        else if (url === "/ListByGrade" && method === "POST") res.end(JSON.stringify(repo.listByGrade(data.grade)));

        else if (url.startsWith("/students/") && method === "PUT") {
            const id = parseInt(url.split("/")[2]);
            const updated = repo.update(id, data);
            updated ? res.end(JSON.stringify(updated)) : (res.statusCode = 404, res.end(JSON.stringify({error: "No encontrado"})));
        }

        else if (url.startsWith("/students/") && method === "DELETE") {
            const id = parseInt(url.split("/")[2]);
            const deleted = repo.remove(id);
            deleted ? res.end(JSON.stringify(deleted)) : (res.statusCode = 404, res.end(JSON.stringify({error: "No encontrado"})));
        }
        
        else { res.statusCode = 404; res.end(JSON.stringify({ error: "No encontrado" })); }
    });
});

server.listen(PORT, () => console.log(`API en puerto ${PORT}`));