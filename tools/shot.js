// Screenshots do site em local: node shot.js <url> <w> <h> <outPrefix> <pos1,pos2,...> [mobile] [intro]
// pos = número (scrollY), "sel:<css>" (scroll até ao elemento), "full" (página inteira) ou "click:<css>" (clica e espera).
const puppeteer = require("puppeteer-core");
const [, , url, w, h, out, posArg = "0", ...flags] = process.argv;
const exe = "C:/Program Files (x86)/Microsoft/EdgeCore/157.0.4341.46/msedge.exe";
(async () => {
  const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--no-sandbox", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const mobile = flags.includes("mobile");
  await page.setViewport({ width: +w, height: +h, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  if (!flags.includes("intro")) await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem("gsl-intro", "1"); } catch {} });
  if (flags.includes("reduce")) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(m.type() + ": " + m.text()); });
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  page.on("requestfailed", (r) => errs.push("failed: " + r.url()));
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1800));
  let i = 0;
  for (const p of posArg.split(",")) {
    if (p === "full") {
      await page.screenshot({ path: `${out}-${String(i++).padStart(2, "0")}-full.png`, fullPage: true });
      continue;
    }
    if (p.startsWith("click:")) {
      await page.click(p.slice(6)); await new Promise((r) => setTimeout(r, 1100));
    } else if (p.startsWith("eval:")) {
      await page.evaluate(p.slice(5)); await new Promise((r) => setTimeout(r, 900));
    } else {
      await page.evaluate(async (pp) => {
        let y = pp.startsWith("sel:") ? (document.querySelector(pp.slice(4))?.getBoundingClientRect().top || 0) + scrollY : Number(pp);
        // percorre até lá aos poucos para os ScrollTriggers dispararem
        const steps = 12, y0 = scrollY;
        for (let s = 1; s <= steps; s++) { const yy = y0 + ((y - y0) * s) / steps; window.__lenis ? window.__lenis.scrollTo(yy, { immediate: true }) : scrollTo(0, yy); await new Promise((r) => setTimeout(r, 40)); }
      }, p);
      await new Promise((r) => setTimeout(r, 1200));
    }
    await page.screenshot({ path: `${out}-${String(i++).padStart(2, "0")}.png` });
  }
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log("height", H);
  console.log(errs.slice(0, 20).join("\n") || "sem erros");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
