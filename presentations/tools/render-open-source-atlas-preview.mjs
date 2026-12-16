import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const MLOPS = path.join(ROOT, "presentations/mlops");
const OUT = path.join(ROOT, ".github/assets/open-source-atlas-preview.png");
const require = createRequire(path.join(MLOPS, "package.json"));
const { buildSync } = require("esbuild");
const chromiumModule = require("@sparticuz/chromium");
const puppeteer = require("puppeteer-core");
const chromium = chromiumModule.default || chromiumModule;

const source = `
import * as THREE from "three";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
const width = 1280, height = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setSize(width, height, false);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.28;
document.getElementById("stage").appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xffedcf, 0x1b202e, 2.2));
const key = new THREE.DirectionalLight(0xffd18b, 5.2); key.position.set(-5, -8, 12); scene.add(key);
const rim = new THREE.DirectionalLight(0x66d3e3, 3.8); rim.position.set(5, 4, 7); scene.add(rim);
const fill = new THREE.DirectionalLight(0xfff4de, 1.8); fill.position.set(5, -5, 1); scene.add(fill);
const b64 = window.MODEL_STL;
const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
const geometry = new STLLoader().parse(bytes.buffer);
geometry.computeVertexNormals();
const material = new THREE.MeshStandardMaterial({ color: 0xc99b5b, metalness: 0.74, roughness: 0.30, side: THREE.DoubleSide });
const model = new THREE.Mesh(geometry, material);
scene.add(model);
const box = new THREE.Box3().setFromObject(model);
const size = box.getSize(new THREE.Vector3());
const center = box.getCenter(new THREE.Vector3());
model.position.sub(center);
const radius = new THREE.Sphere().setFromPoints([
  new THREE.Vector3(-size.x/2,-size.y/2,-size.z/2),
  new THREE.Vector3(size.x/2,size.y/2,size.z/2)
]).radius;
const camera = new THREE.PerspectiveCamera(33, width/height, 0.01, 1000);
camera.up.set(0,0,1);
const target = new THREE.Vector3(0,0,0.30);
const direction = new THREE.Vector3(0.60,-1.0,0.48).normalize();
const distance = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov/2)) * 1.22;
camera.position.copy(target).addScaledVector(direction,distance);
camera.lookAt(target);
renderer.render(scene,camera);
`;
const bundle = buildSync({
  stdin: { contents: source, resolveDir: MLOPS, sourcefile: "atlas-preview.js" },
  bundle: true, write: false, platform: "browser", format: "iife", target: ["es2020"], minify: true
}).outputFiles[0].text;
const stl = fs.readFileSync(path.join(ROOT, ".github/assets/exhibits/open-source-atlas.stl")).toString("base64");
const html = `<!doctype html><html lang="ru"><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1280px;height:1080px;overflow:hidden;background:#0b0e17;color:#f7ecd9}
body{font-family:Arial,sans-serif;background:radial-gradient(ellipse at 50% 47%,#3b2a1b 0,#211922 44%,#0b0e17 82%)}
#stage{position:absolute;inset:0}canvas{position:absolute;inset:0;z-index:0}
header{position:absolute;z-index:1;top:48px;left:0;width:100%;text-align:center;text-shadow:0 3px 22px #080a10}
.kicker{font-size:13px;font-weight:700;letter-spacing:.28em;color:#72d5df}h1{font:700 42px Georgia,serif;letter-spacing:.035em;margin:17px 0 8px;color:#fff4de}
p{font:17px Georgia,serif;color:#d6c4aa;margin:0}.badge{display:inline-block;margin-top:18px;padding:9px 15px;border:1px solid #b78c50;border-radius:99px;background:#11131aa8;color:#f0ca85;font-size:11px;letter-spacing:.14em}
footer{position:absolute;z-index:1;bottom:34px;left:0;width:100%;text-align:center;color:#b7c3c7;font-size:12px;letter-spacing:.12em;text-shadow:0 2px 12px #080a10}
footer b{color:#71d8df}
</style><body><div id="stage"></div><header><div class="kicker">MYWORKAIBRAIN · GITHUB ORBIT</div><h1>АТЛАС ОТКРЫТОГО КОДА</h1><p>Он держит небосвод. А в небосводе — GitHub.</p><div class="badge">35 375 ТРЕУГОЛЬНИКОВ · ПРОЦЕДУРНАЯ СКУЛЬПТУРА</div></header><footer><b>КЛИКНИТЕ ПО ПРЕВЬЮ В README</b> — GitHub откроет вращаемую 3D-модель</footer><script>window.MODEL_STL="${stl}";</script><script>${bundle}</script></body></html>`;

(async () => {
  if (!fs.existsSync("/tmp/al/lib/libnspr4.so")) {
    const zlib = await import("node:zlib");
    const { execFileSync } = await import("node:child_process");
    fs.mkdirSync("/tmp/al", { recursive: true });
    const archive = require.resolve("@sparticuz/chromium").replace(/build\/.*$/, "bin/al2023.tar.br");
    fs.writeFileSync("/tmp/al/al.tar", zlib.brotliDecompressSync(fs.readFileSync(archive)));
    execFileSync("tar", ["xf", "al.tar"], { cwd: "/tmp/al" });
  }
  process.env.LD_LIBRARY_PATH = [process.env.LD_LIBRARY_PATH || "", "/tmp/al/lib"].filter(Boolean).join(":");
  const browser = await puppeteer.launch({ args: [...chromium.args, "--allow-file-access-from-files"], executablePath: await chromium.executablePath(), headless: true });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1080, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: OUT, type: "png" });
    console.log(`Wrote ${path.relative(ROOT, OUT)} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KiB)`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
