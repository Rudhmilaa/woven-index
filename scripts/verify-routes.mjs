import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const prefix = base.pathname.replace(/\/$/, "");
const route = path => prefix + path + (prefix && path !== "/" ? "/" : "");
async function page(path) {
  const response = await fetch(new URL(route(path), base), { redirect: "error" });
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
    assert.ok(html.includes('href="' + route(path) + '"'), "Missing project link " + path);
  }
  const study = await page(path);
  assert.match(study, /<h2[ >]/, "Missing case study section " + path);
  if (path !== "/work/forewarned") {
    const slug = path.split("/").pop();
    const assets = prefix + "/media/work/" + slug + "/";
    assert.match(study, /<video[^>]*controls/);
    assert.ok(study.includes('src="' + assets + 'demo.mp4"'));
    const stills = [...study.matchAll(/<img[^>]+src="([^"]+\.png)"/g)]
      .map(match => match[1]).filter(src => src.startsWith(assets));
    assert.equal(new Set(stills).size, 2, "Expected two screenshots for " + slug);
    await Promise.all([...stills, assets + "portrait.png", assets + "mobile.mp4", assets + "demo.mp4"]
      .map(async src => {
        const response = await fetch(new URL(src, base), { method: "HEAD" });
        assert.equal(response.status, 200, src);
        assert.ok(response.headers.get("content-type")?.startsWith(src.endsWith(".mp4") ? "video/mp4" : "image/png"), src);
      }));
    const demo = "https://rudhmilaa-" + path.split("/").pop() + ".onrender.com/";
    const repo = "https://github.com/Rudhmilaa/" + path.split("/").pop();
    for (const html of [work, study]) {
      assert.ok(html.includes('href="' + demo + '"'), "Missing demo " + demo);
      assert.ok(html.includes('href="' + repo + '"'), "Missing GitHub link " + repo);
    }
  }
}
await page("/about");
await page("/resume");
const poster = await fetch(new URL(prefix + "/media/hero/poster.svg", base));
assert.equal(poster.status, 200);
assert.match(poster.headers.get("content-type") ?? "", /image\/svg\+xml/);
console.log("OK poster");
