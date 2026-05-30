import path from "node:path";
import renderToString from "preact-render-to-string";

// I wish Bun had this in the standard lib. Deno does.
// https://jsr.io/@std/http/doc/~/serveDir
export const serveDir = async (req: Request, basePath: string) => {
    const url = new URL(req.url);
    const assetPath = url.pathname.split("/").slice(2).join("/");
    const fullPath = path.join(basePath, assetPath);
    if (!fullPath.startsWith(basePath)) throw new Error("not allowed path");

    const file = Bun.file(fullPath);
    if (!(await file.exists())) {
        return new Response("file not found", { status: 404 });
    }

    return new Response(file, {
        headers: {
            'Cache-Control': `max-age=${60 * 60}`
        }
    });
};

export const serveHtml = (jsx: any) => {
    return new Response("<!DOCTYPE html>" + renderToString(jsx), {
        headers: {
            "Content-Type": "text/html; charset=utf8",
        },
    });
};
