import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
async function page(path) {
  const response = await fetch(new URL(path, base), { redirect: "error" });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.match(html, /<h1[ >]/, path);
  console.log("OK", path);
  return html;
}

const home = await page("/");
const work = await page("/work");
for (const path of ["/work/forewarned", "/work/run-of-show", "/work/forktrace"]) {
  for (const html of [home, work]) {
    assert.ok(html.includes('href="' + path + '"'), "Missing project link " + path);
  }
  assert.match(await page(path), /<h2[ >]/, "Missing case study section " + path);
}
await page("/about");
await page("/resume");
const poster = await fetch(new URL("/media/hero/poster.svg", base));
assert.equal(poster.status, 200);
assert.match(poster.headers.get("content-type") ?? "", /image\/svg\+xml/);
console.log("OK poster");
