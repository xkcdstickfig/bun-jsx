Bun.serve({
    routes: {
        "/": () => {
            return new Response("hello world")
        }
    }
})