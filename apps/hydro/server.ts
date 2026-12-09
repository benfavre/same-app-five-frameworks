import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import catalog from "../../products.json" with { type: "json" };
import { Page } from "./dist/showcase.js";

// build.ts bundles this file into dist/server.js, next to the client assets.
const [client, css] = await Promise.all([
  readFile(new URL("./client.js", import.meta.url)),
  readFile(new URL("./style.css", import.meta.url), "utf8"),
]);
const products = catalog.map((product) => ({
  ...product,
  searchName: product.name.toLowerCase(),
}));

function pathnameOf(target: string) {
  if (target.charCodeAt(0) !== 47) {
    try {
      return new URL(target).pathname;
    } catch {
      return "";
    }
  }
  const query = target.indexOf("?");
  return query === -1 ? target : target.slice(0, query);
}

createServer((request, response) => {
  const pathname = pathnameOf(request.url!);
  if (request.method === "GET" && pathname === "/") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end(
      `<!doctype html>${Page({ css, products, renderedAt: Date.now() })}`,
    );
  } else if (request.method === "GET" && pathname === "/client.js") {
    response.setHeader("Content-Type", "text/javascript; charset=utf-8");
    response.end(client);
  } else {
    response.writeHead(404).end();
  }
}).listen(Number(process.env.PORT ?? 8105), "127.0.0.1");
