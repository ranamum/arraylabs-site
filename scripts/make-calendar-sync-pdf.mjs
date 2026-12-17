// Prints the unlocked /calendar-sync/ page to public/downloads/two-calendar-fix.pdf.
// Build the site and serve it first, then: node scripts/make-calendar-sync-pdf.mjs [page-url]
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const URL_ = process.argv[2] || "http://localhost:8766/calendar-sync/";
const DIR = fileURLToPath(new URL("../public/downloads/", import.meta.url));
const OUT = join(DIR, "two-calendar-fix.pdf");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), "pdf-chrome-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); } catch {}
  }
  if (!target) throw new Error("Chrome did not start");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    pending.set(n, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

  await send("Page.enable");
  await send("Page.navigate", { url: URL_ });
  await sleep(1500);
  await evaluate(`localStorage.setItem("arraylabs-calendar-sync-email", "pdf@arraylabs.ai")`);
  await send("Page.reload");
  await sleep(2000);
  await evaluate(`document.fonts.ready.then(() => true)`);
  const ok = await evaluate(`!!document.getElementById("limits") && !document.querySelector("[inert]")`);
  if (!ok) throw new Error("Guide did not unlock");

  const { data } = await send("Page.printToPDF", {
    printBackground: true,
    paperWidth: 8.5, paperHeight: 11,
    marginTop: 0.5, marginBottom: 0.6, marginLeft: 0.5, marginRight: 0.5,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font:9px Helvetica,Arial,sans-serif;color:#5f5d58;padding:0 0.5in;display:flex;justify-content:space-between"><span>The two-calendar fix · arraylabs.ai/calendar-sync</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  mkdirSync(DIR, { recursive: true });
  writeFileSync(OUT, Buffer.from(data, "base64"));
  console.log("Wrote", OUT);
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
