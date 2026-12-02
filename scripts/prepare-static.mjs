// Los dos idiomas comparten layout, que escribe <html lang="es">. Las páginas
// exportadas de /en reciben aquí su propio lang.
import { readdir, readFile, writeFile } from "node:fs/promises";

const nested = (await readdir("out/en", { recursive: true })).filter((name) => name.endsWith(".html"));

for (const file of ["out/en.html", ...nested.map((name) => `out/en/${name}`)]) {
  const html = await readFile(file, "utf8");
  if (!html.includes('<html lang="es"')) throw new Error(`${file}: no se encontró <html lang="es">`);
  await writeFile(file, html.replace('<html lang="es"', '<html lang="en"'));
}
