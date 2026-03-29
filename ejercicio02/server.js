const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

handlebars.registerHelper('notaMayor15', function (nota) {
    return nota > 15;
});

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    let templatePath = "";
    let data = {};

    if (req.url === "/") {
        templatePath = "home.hbs";
        data = {
            title: "Inicio ",
            welcomeMessage: "Bienvenido al Lab de Node.js",
            day: new Date().toLocaleDateString("es-PE"),
            students: ["Ana", "Luis", "Pedro", "María"]
        };
    } 
    else if (req.url === "/about") {
        templatePath = "about.hbs";
        data = {
            curso: "Desarrollo de Aplicaciones en Internet",
            profesor: "Ing. Perez",
            fecha: "28 de Marzo, 2026"
        };
    } 
    else if (req.url === "/students") {
        templatePath = "students.hbs";
        data = {
            alumnos: [
                { nombre: "Ana", nota: 18 },
                { nombre: "Luis", nota: 12 },
                { nombre: "Pedro", nota: 16 },
                { nombre: "María", nota: 14 }
            ]
        };
    }

    if (templatePath) {
        const filePath = path.join(__dirname, "views", templatePath);
        fs.readFile(filePath, "utf8", (err, content) => {
            if (err) {
                res.statusCode = 500;
                res.end("Error al cargar la vista");
                return;
            }
            const template = handlebars.compile(content);
            res.end(template(data));
        });
    } else {
        res.statusCode = 404;
        res.end("<h1>404 - No encontrado</h1>");
    }
});

server.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));