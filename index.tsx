// I wish both of these were built in to Bun's standard library!
import { serveDir, serveHtml } from "./serve"

const server = Bun.serve({
    routes: {
        "/": () => {
            return serveHtml(
                <html>
                    <head>
                        <title>Bun FTW!</title>
                        <link rel="stylesheet" href="/assets/style.css" />
                    </head>
                    <body>
                        <h1>Hello world</h1>
                    </body>
                </html>
            )
        },

        "/assets/*": req => serveDir(req, "assets/")
    }
})

console.log(`🚀 Server running at ${server.url}`)
