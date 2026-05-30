// I wish both of these were built in to Bun's standard library!
import { serveDir, serveHtml } from "./serve"

type Account = {
    username: string,
    name: string
}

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
                        <h1>Bun + Server-Rendered JSX</h1>
                        <p>Give it a try!</p>
                    </body>
                </html>
            )
        },

        "/:username": async (req) => {
            const [account] = await Bun.sql<Account[]>`select * from account where username = ${req.params.username}`
            if (!account) throw new Error("Account not found!")

            return serveHtml(
                <html>
                    <head>
                        <title>{account.name}</title>
                        <link rel="stylesheet" href="/assets/style.css" />
                    </head>
                    <body>
                        <h1>{account.name}'s profile</h1>
                    </body>
                </html>
            )
        },

        "/assets/*": req => serveDir(req, "assets/")
    }
})

console.log(`🚀 Server running at ${server.url}`)
