import studentView from "./pages/studentView/studentView.html" with { type: "text" };
import teacherView from "./pages/teacherView/teacherView.html" with { type: "text" };
import backendUI from "./pages/backendUI/backendUI.html" with { type: "text" };
//import {Service} from "./backend/service.ts"

console.log("Hello via Bun!");

//const service = new Service();

const API_URL = "http://localhost:8000"

const ALLOWED_IPS = new Set<string>([
    // insert allowed IPs
]);

// Zentrale Zugriffskontrolle
function protectedRoute(
    handler: (
        req: Request,
        server: Bun.Server<undefined>
    ) => Response | Promise<Response>
) {
    return (
        req: Request,
        server: Bun.Server<undefined>
    ): Response | Promise<Response> => {

        const clientIP = server.requestIP(req)?.address;

        if (!clientIP || (ALLOWED_IPS.size > 0 && !ALLOWED_IPS.has(clientIP))) {
            console.warn(
                `[ACCESS DENIED] ${clientIP ?? "Unknown"} - ${req.method} ${new URL(req.url).pathname}`
            );

            return new Response("403 - Zugriff verweigert", {
                status: 403,
                headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                },
            });
        }

        console.log(
            `[ACCESS GRANTED] ${clientIP} - ${req.method} ${new URL(req.url).pathname}`
        );

        return handler(req, server);
    };
}


const server = Bun.serve({

    routes: {
        // Hauptseite
        "/": protectedRoute(() =>
            Response.redirect("/aula")
        ),

        // HTML-Seiten
        "/aula": protectedRoute(() =>
            new Response(studentView, {
                headers: {
                    "Content-Type": "text/html; charset=utf-8",
                },
            })
        ),

        "/lehrer": protectedRoute(() =>
            new Response(teacherView, {
                headers: {
                    "Content-Type": "text/html; charset=utf-8",
                },
            })
        ),

        "/verwaltung": protectedRoute(() =>
            new Response(backendUI, {
                headers: {
                    "Content-Type": "text/html; charset=utf-8",
                },
            })
        ),

        // API
        "/api/*": protectedRoute(async req => {
            const url = new URL(req.url);

            const targetUrl =
                `${API_URL}${url.pathname}${url.search}`;

            return fetch(targetUrl, {
                method: req.method,
                headers: req.headers,
                body: ["GET", "HEAD"].includes(req.method)
                    ? undefined
                    : req.body,
            });
        }),

        // Konfiguration
        "/config/all": protectedRoute(() =>
            Response.json("Does not exist yet", { status: 404 })
        ),

        "/config/elements": {
            GET: protectedRoute(() =>
                Response.json("Does not exist yet", { status: 404 })
            ),

            POST: protectedRoute(() =>
                Response.json("Does not exist yet", { status: 404 })
            ),
        },

        "/config": {
            GET: protectedRoute(() =>
                Response.json("Does not exist yet", { status: 404 })
            ),

            POST: protectedRoute(() =>
                Response.json("Does not exist yet", { status: 404 })
            ),
        },

        // Alle unbekannten URLs
        "/*": protectedRoute(() =>
            new Response("404 - Not Found", { status: 404 })
        ),
    }
})

console.log(`Running on ${server.url}`)
console.log(`Teacher view on ${server.url}teacherView`)
console.log(`Student view on ${server.url}studentView`)
console.log(`Backend view on ${server.url}backendUI`)