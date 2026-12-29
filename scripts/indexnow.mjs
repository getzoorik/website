// Tells Bing (and the other IndexNow engines) which zoorik.com addresses changed.
// Usage: node scripts/indexnow.mjs [file of extra addresses, one per line]
// It sends every address in the live sitemap plus the extra ones, such as addresses that moved or were removed.
// The key is the file public/<key>.txt, which the engines fetch from zoorik.com to trust the list.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const host = "zoorik.com";
const keyFile = readdirSync(join(import.meta.dirname, "..", "public")).find((name) =>
  /^[0-9a-f]{32}\.txt$/.test(name),
);
if (!keyFile) throw new Error("No IndexNow key file in public/");
const key = keyFile.slice(0, -4);

const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const extra = process.argv[2]
  ? readFileSync(process.argv[2], "utf8")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((path) => (path.startsWith("http") ? path : `https://${host}${path}`))
  : [];
const urlList = [...new Set([...listed, ...extra])];

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList }),
});
console.log(`${urlList.length} addresses sent: ${response.status} ${response.statusText}`);
if (!response.ok) process.exit(1);
