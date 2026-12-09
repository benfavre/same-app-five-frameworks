import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build, transform } from "esbuild";
import { compileSSR } from "hydro-js-integrations/compiler";

const output = new URL("./dist/", import.meta.url);
const filename = "showcase.tsx";
const { code: source } = await transform(
  await readFile(new URL(filename, import.meta.url), "utf8"),
  {
    loader: "tsx",
    jsx: "transform",
    jsxFactory: "h",
    format: "esm",
    sourcefile: filename,
  },
);
const compiled = compileSSR(source, { entries: ["Page"], filename });
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const root = fileURLToPath(new URL(".", import.meta.url));
await Promise.all([
  writeFile(
    new URL("showcase.d.ts", output),
    'export declare const Page: typeof import("../showcase.tsx").Page;\n',
  ),
  copyFile(
    new URL("../next/app/globals.css", import.meta.url),
    new URL("style.css", output),
  ),
  build({
    absWorkingDir: root,
    entryPoints: ["client.ts"],
    outfile: "dist/client.js",
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
  }),
  // Plain JavaScript starts faster than type stripping at runtime and keeps
  // the compiled page and product data in one module.
  build({
    absWorkingDir: root,
    entryPoints: ["server.ts"],
    outfile: "dist/server.js",
    bundle: true,
    minify: true,
    format: "esm",
    platform: "node",
    plugins: [
      {
        name: "compiled-showcase",
        setup({ onLoad, onResolve }) {
          onResolve({ filter: /^\.\/dist\/showcase\.js$/ }, () => ({
            path: "showcase.js",
            namespace: "hydro-compiled",
          }));
          onLoad({ filter: /.*/, namespace: "hydro-compiled" }, () => ({
            contents: compiled,
          }));
        },
      },
    ],
  }),
]);
