import { serveHtml } from "./serve"

const server = Bun.serve({
    routes: {
        "/": () => {
            return serveHtml(
                <html>
                    <head>
                        <title>Bun FTW!</title>
                    </head>
                    <body>
                        <h1>Hello world</h1>
                    </body>
                </html>
            )
        }
    }
})

console.log(`🚀 Server running at ${server.url}`)
