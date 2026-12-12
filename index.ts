import studentView from "./pages/studentView/studentView.html"
import teacherView from "./pages/teacherView/teacherView.html"
import backendUI from "./pages/backendUI/backendUI.html"
//import {Service} from "./backend/service.ts"

console.log("Hello via Bun!");

//const service = new Service();

const API_URL = "http://localhost:8000"

const server = Bun.serve({
    routes: {
        "/aula" : studentView,
        "/lehrer" : teacherView,
        "/verwaltung" : backendUI,



        // Bei Zugriff auf Hauptseite automatisch auf Schülersicht
        "/" : Response.redirect("studentView"),

        // API

        "/api/*": async (req) => {
            const url = new URL(req.url);

            const targetUrl = `${API_URL}${url.pathname}${url.search}`;

            return fetch(targetUrl, {
                method: req.method,
                headers: req.headers,
                body: ["GET", "HEAD"].includes(req.method)
                    ? undefined
                    : req.body
            });
        }




    }
})

console.log(`Running on ${server.url}`)
console.log(`Teacher view on ${server.url}teacherView`)
console.log(`Student view on ${server.url}studentView`)
console.log(`Backend view on ${server.url}backendUI`)