const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { buildSync } = require("esbuild");
const chromiumModule = require("@sparticuz/chromium");
const puppeteer = require("puppeteer-core");
const deck = require("./build.js");

const OUT_DIR = path.join(__dirname, "../../exports");
const OUT = path.join(OUT_DIR, "mlops-interactive-presentation.html");
const WIDTH = 1920, HEIGHT = 1080;
const DATA_URL = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;

function chromium() { return chromiumModule.default || chromiumModule; }
async function makeBackgrounds() {
  const slidesWithoutModels = deck.slides.map((s) => ({
    ...s,
    els: s.els.filter((e) => e.t !== "model")
  }));
  const fonts = path.join(deck.SCH, "node_modules/@fontsource");
  const htmlPages = require(path.join(deck.SCH, "lib.js")).toHtml(slidesWithoutModels, path.join(__dirname, "assets"), fonts);
  const c = chromium();
  if (!fs.existsSync("/tmp/al/lib/libnspr4.so")) {
    const zlib = require("zlib");
    fs.mkdirSync("/tmp/al", { recursive: true });
    const archive = require.resolve("@sparticuz/chromium").replace(/build\/.*$/, "bin/al2023.tar.br");
    fs.writeFileSync("/tmp/al/al.tar", zlib.brotliDecompressSync(fs.readFileSync(archive)));
    require("child_process").execSync("tar xf al.tar", { cwd: "/tmp/al" });
  }
  process.env.LD_LIBRARY_PATH = [process.env.LD_LIBRARY_PATH || "", "/tmp/al/lib"].filter(Boolean).join(":");
  const browser = await puppeteer.launch({
    args: [...c.args, "--allow-file-access-from-files"],
    executablePath: await c.executablePath(),
    headless: true
  });
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  const backgrounds = [];
  try {
    for (let i = 0; i < htmlPages.length; i++) {
      const temp = path.join(OUT_DIR, `.mlops-slide-${i + 1}.html`);
      fs.writeFileSync(temp, htmlPages[i]);
      await page.goto(pathToFileURL(temp).href, { waitUntil: "networkidle0" });
      await page.evaluate(() => document.fonts.ready);
      const png = await page.screenshot({ type: "png" });
      backgrounds.push(`data:image/png;base64,${png.toString("base64")}`);
      fs.unlinkSync(temp);
    }
  } finally {
    await browser.close();
  }
  return backgrounds;
}

function makeSlideData() {
  const used = new Map();
  const data = deck.slides.map((slide) => {
    const model = slide.els.find((e) => e.t === "model" && !e.ghost);
    if (!model) return null;
    if (!used.has(model.key)) {
      const file = path.join(deck.MODELS, "glb", `${model.key}.glb`);
      used.set(model.key, fs.readFileSync(file).toString("base64"));
    }
    return { key: model.key, x: model.x, y: model.y, s: model.s, rot: model.rot || [0, 0, 0] };
  });
  return { slides: data, glb: Object.fromEntries(used) };
}

function htmlDocument(backgrounds, modelData, bundle) {
  const payload = JSON.stringify({ slides: modelData.slides, backgrounds, glb: modelData.glb, titles: deck.HEADS });
  const safePayload = payload.replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#080d1c">
<title>MLOps — интерактивная презентация</title>
<style>
:root{color-scheme:dark;--bg:#080d1c;--panel:#101a2d;--line:#26374a;--cyan:#43dde0;--lime:#b9f16a;--text:#f3f7f5;--muted:#9baec0}
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#18283b 0,#080d1c 68%);color:var(--text);font-family:Arial,"Noto Sans",sans-serif}button{font:inherit;color:inherit;border:1px solid #314358;background:#111e30;border-radius:9px;padding:9px 14px;cursor:pointer;transition:.18s ease}button:hover{border-color:var(--cyan);background:#172a3c}button:focus-visible{outline:2px solid var(--lime);outline-offset:2px}.app{height:100dvh;display:grid;grid-template-rows:54px minmax(0,1fr) 74px;gap:8px;padding:10px 20px 12px;max-width:1920px;margin:auto}.topbar{display:flex;align-items:center;gap:14px;min-width:0}.brand{font-size:12px;letter-spacing:.15em;font-weight:700;color:var(--cyan);white-space:nowrap}.slide-title{font-size:14px;color:#dce7ec;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.counter{font-variant-numeric:tabular-nums;font-size:13px;color:var(--muted);white-space:nowrap}.stage-area{display:grid;place-items:center;min-height:0}.viewer{position:relative;width:min(100%,calc((100dvh - 174px)*1.7777778));aspect-ratio:16/9;max-height:100%;overflow:hidden;border:1px solid #2d4053;border-radius:13px;background:#080d1c;box-shadow:0 20px 90px #0009;touch-action:pan-y}.slide-image{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}.model-layer{position:absolute;inset:0}.model-window{position:absolute;touch-action:none;cursor:grab}.model-window:active{cursor:grabbing}.model-window canvas{display:block;width:100%;height:100%}.loading{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);padding:8px 12px;border-radius:8px;background:#07111ed9;color:#d8e8eb;font-size:12px;opacity:0;pointer-events:none;white-space:nowrap}.loading.visible{opacity:1}.bottombar{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px}.controls{display:flex;align-items:center;gap:7px;white-space:nowrap}.controls button{font-size:12px;padding:8px 11px}.controls .selected{border-color:#5a8193;color:var(--lime)}.thumbs{display:flex;gap:5px;justify-content:center;overflow-x:auto;scrollbar-width:thin;padding:5px 2px}.thumb{min-width:30px;height:29px;padding:0 5px;font-size:10px;color:#9eafbe;border-radius:7px}.thumb.active{background:#16383e;border-color:var(--cyan);color:#eaffff}.hint{font-size:10px;color:#8296a8;text-align:right;white-space:nowrap}.progress{position:absolute;left:0;bottom:0;height:3px;background:var(--cyan);transition:width .2s}.fullscreen .app{padding:12px 22px}.fullscreen .viewer{border-radius:5px}@media(max-width:820px){.app{grid-template-rows:44px minmax(0,1fr) 96px;padding:7px;gap:4px}.brand{display:none}.topbar{gap:8px}.slide-title{font-size:12px}.viewer{width:min(100%,calc((100dvh - 160px)*1.7777778));border-radius:8px}.bottombar{grid-template-columns:1fr;grid-template-rows:auto auto;gap:2px}.controls{justify-content:center}.controls button{font-size:11px;padding:7px 9px}.hint{display:none}.thumbs{grid-row:2}.thumb{min-width:26px;height:24px}.app{grid-template-rows:36px minmax(0,1fr) 89px}}@media(max-width:520px){.controls #auto-rotate,.controls #play{display:none}.controls{gap:4px}.controls button{padding:7px 8px}.thumbs{justify-content:flex-start}}
</style></head><body><main class="app" id="app"><header class="topbar"><div class="brand">MLOPS&nbsp; / &nbsp;ПУТЬ МОДЕЛИ</div><div class="slide-title" id="slide-title"></div><div class="counter" id="counter"></div></header>
<section class="stage-area"><div class="viewer" id="viewer"><img class="slide-image" id="slide-image" alt="Слайд презентации"><div class="model-layer" id="model-layer"></div><div class="loading" id="loading">Загружаю 3D-сцену…</div><div class="progress" id="progress"></div></div></section>
<footer class="bottombar"><nav class="controls"><button id="previous" title="Предыдущий слайд (←)">← Назад</button><button id="next" title="Следующий слайд (→)">Далее →</button><button id="play" title="Автопоказ (пробел)">▶ Автопоказ</button><button id="auto-rotate" class="selected" title="Включить/выключить автоматическое вращение модели">⟳ Автоповорот: вкл.</button><button id="fullscreen" title="На весь экран (F)">⛶</button></nav><nav class="thumbs" id="thumbnails" aria-label="Переход к слайду"></nav><div class="hint">← → слайды&nbsp; · &nbsp;перетаскивайте 3D-модель</div></footer></main>
<script>window.MLOPS_DATA=${safePayload};</script><script>${bundle}</script></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  deck.prepareModels();
  console.log("Рендерю фоны слайдов без статичных 3D-моделей…");
  const backgrounds = await makeBackgrounds();
  const modelData = makeSlideData();
  const built = buildSync({ entryPoints: [path.join(__dirname, "player.js")], bundle: true, write: false, platform: "browser", format: "iife", target: ["es2020"], minify: true });
  const bundle = built.outputFiles[0].text;
  const html = htmlDocument(backgrounds, modelData, bundle);
  fs.writeFileSync(OUT, html);
  console.log(`Готово: ${OUT} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MB, ${backgrounds.length} слайдов, ${Object.keys(modelData.glb).length} анимированных GLB-моделей)`);
})().catch((error) => { console.error(error); process.exit(1); });
