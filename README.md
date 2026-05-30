# Bun + Server-Rendered JSX
I've been experimenting with this idea for a few personal projects lately: **JSX, without React. Just serve the HTML.**

With a [single tiny dependency](https://github.com/preactjs/preact-render-to-string) and a 5-line [`serveHTML` helper function](https://github.com/xkcdstickfig/bun-jsx/blob/main/serve.ts#L24), you can just do this:

```js
Bun.serve({
    routes: {
        "/:username": async (req) => {
            const [account] = await Bun.sql<Account[]>`select * from account where username = ${req.params.username}`
            if (!account) throw new Error("Account not found!")

            return serveHtml(<ProfilePage account={account} />)
        }
    }
})
```

Of course, this won't work for everything. If you're doing anything that will require a lot of interactivity, stick with React + tRPC (though do check out Bun's React bundler if you haven't already - it's really cool).

But I really don't think every single website needs to be a "web app". The logic can run exclusively on the server, and the browser can just be served a pure, vanilla HTML document.

Have a look through this repo. Let me know what you think.
