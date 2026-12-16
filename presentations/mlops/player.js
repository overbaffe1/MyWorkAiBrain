import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const { slides, backgrounds: images, glb: glbData, titles: slideTitles } = window.MLOPS_DATA;
const viewer = document.getElementById("viewer");
const slideImage = document.getElementById("slide-image");
const modelLayer = document.getElementById("model-layer");
const counter = document.getElementById("counter");
const loading = document.getElementById("loading");
const title = document.getElementById("slide-title");
const autoButton = document.getElementById("auto-rotate");
const fullscreenButton = document.getElementById("fullscreen");
const progress = document.getElementById("progress");
const thumbnails = document.getElementById("thumbnails");

let index = 0;
let active = null;
let token = 0;
let autoRotate = true;
let autoplay = false;
let autoplayTimer = null;
const clock = new THREE.Clock();
const loader = new GLTFLoader();


function makeThumbs() {
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "thumb";
    b.type = "button";
    b.textContent = String(i + 1).padStart(2, "0");
    b.title = `${i + 1}. ${slideTitles[i]}`;
    b.addEventListener("click", () => show(i));
    thumbnails.appendChild(b);
  });
}

function setProgress() {
  counter.textContent = `${String(index + 1).padStart(2, "0")} / ${slides.length}`;
  title.textContent = slideTitles[index] || "MLOps: как довести прогноз до реальной работы";
  progress.style.width = `${((index + 1) / slides.length) * 100}%`;
  [...thumbnails.children].forEach((b, i) => b.classList.toggle("active", i === index));
}

function disposeActive() {
  if (!active) return;
  cancelAnimationFrame(active.raf);
  active.mixer?.stopAllAction();
  active.renderer.dispose();
  active.pmrem?.dispose();
  active.renderer.domElement.remove();
  active.element.remove();
  active = null;
}

function bytesFromBase64(base64) {
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes.buffer;
}

function mountModel(meta, myToken) {
  if (!meta?.key || !glbData[meta.key]) return;
  loading.classList.add("visible");
  const element = document.createElement("div");
  element.className = "model-window";
  element.style.left = `${(meta.x / 13.3333333333) * 100}%`;
  element.style.top = `${(meta.y / 7.5) * 100}%`;
  element.style.width = `${(meta.s / 13.3333333333) * 100}%`;
  element.style.height = `${(meta.s / 7.5) * 100}%`;
  modelLayer.appendChild(element);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch (err) {
    loading.textContent = "Для вращения 3D включите аппаратное ускорение в браузере.";
    loading.classList.add("visible");
    element.remove();
    console.error("WebGL is unavailable", err);
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(element.clientWidth, element.clientHeight, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  element.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, element.clientWidth / element.clientHeight, 0.01, 100);
  camera.up.set(0, 1, 0);
  const rendererWidth = element.clientWidth;
  const rendererHeight = element.clientHeight;
  const resize = () => {
    if (!active || active.element !== element) return;
    const w = element.clientWidth, h = element.clientHeight;
    if (w === rendererWidth && h === rendererHeight) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const hemi = new THREE.HemisphereLight(0xe7f4ff, 0x17243f, 2.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe7c4, 3.0);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x63d9ee, 2.4);
  rim.position.set(3, 2, -4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 1.25);
  fill.position.set(1, -2, 4);
  scene.add(fill);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();

  const turntable = new THREE.Group();
  const orientation = new THREE.Group();
  scene.add(turntable);
  turntable.add(orientation);
  const [rx, ry, rz] = meta.rot || [0, 0, 0];
  orientation.rotation.set(THREE.MathUtils.degToRad(rx), THREE.MathUtils.degToRad(ry), THREE.MathUtils.degToRad(rz), "XYZ");

  const dragState = { down: false, x: 0, y: 0 };
  const pointerDown = (ev) => {
    dragState.down = true; dragState.x = ev.clientX; dragState.y = ev.clientY;
    renderer.domElement.setPointerCapture?.(ev.pointerId);
  };
  const pointerMove = (ev) => {
    if (!dragState.down) return;
    const dx = ev.clientX - dragState.x, dy = ev.clientY - dragState.y;
    dragState.x = ev.clientX; dragState.y = ev.clientY;
    turntable.rotation.y += dx * 0.009;
    orientation.rotation.x = THREE.MathUtils.clamp(orientation.rotation.x + dy * 0.006, -1.1, 1.1);
  };
  const pointerUp = () => { dragState.down = false; };
  renderer.domElement.addEventListener("pointerdown", pointerDown);
  renderer.domElement.addEventListener("pointermove", pointerMove);
  renderer.domElement.addEventListener("pointerup", pointerUp);
  renderer.domElement.addEventListener("pointercancel", pointerUp);

  const state = { element, renderer, scene, camera, turntable, orientation, pmrem, mixer: null, raf: 0 };
  active = state;
  loader.parse(bytesFromBase64(glbData[meta.key]), "", (gltf) => {
    if (myToken !== token || active !== state) {
      gltf.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      return;
    }
    const model = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const maxSide = Math.max(size.x, size.y, size.z) || 1;
    model.scale.setScalar(1 / maxSide);
    model.position.set(-center.x / maxSide, -center.y / maxSide, -center.z / maxSide);
    orientation.add(model);
    const radius = Math.hypot(size.x, size.y, size.z) / (2 * maxSide);
    camera.position.set(0, 0, radius / Math.sin(THREE.MathUtils.degToRad(22.5)));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    if (gltf.animations?.length) {
      state.mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach((clip) => state.mixer.clipAction(clip).play());
    }
    loading.classList.remove("visible");
    let lastTime = 0;
    const tick = (now) => {
      if (active !== state) return;
      state.raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (state.mixer) state.mixer.update(dt);
      if (autoRotate && !dragState.down) turntable.rotation.y += dt * 0.22;
      resize();
      renderer.render(scene, camera);
      lastTime = now;
    };
    state.raf = requestAnimationFrame(tick);
  }, (err) => {
    if (myToken === token) {
      loading.textContent = "Не удалось загрузить 3D-модель.";
      loading.classList.add("visible");
      console.error("GLB load error", err);
    }
  });
}

function show(next) {
  index = (next + slides.length) % slides.length;
  token++;
  disposeActive();
  slideImage.src = images[index];
  modelLayer.replaceChildren();
  loading.textContent = "Загружаю 3D-сцену…";
  loading.classList.remove("visible");
  setProgress();
  mountModel(slides[index], token);
}

function next() { show(index + 1); }
function previous() { show(index - 1); }

document.getElementById("next").addEventListener("click", next);
document.getElementById("previous").addEventListener("click", previous);
autoButton.addEventListener("click", () => {
  autoRotate = !autoRotate;
  autoButton.classList.toggle("selected", autoRotate);
  autoButton.textContent = autoRotate ? "⟳ Автоповорот: вкл." : "⟳ Автоповорот: выкл.";
});
fullscreenButton.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (e) { console.warn("Fullscreen unavailable", e); }
});
document.getElementById("play").addEventListener("click", (e) => {
  autoplay = !autoplay;
  e.currentTarget.textContent = autoplay ? "Ⅱ Пауза" : "▶ Автопоказ";
  clearInterval(autoplayTimer);
  if (autoplay) autoplayTimer = setInterval(next, 9000);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); previous(); }
  if (e.key === "Home") show(0);
  if (e.key === "End") show(slides.length - 1);
  if (e.key.toLowerCase() === "f") fullscreenButton.click();
  if (e.key === " ") { e.preventDefault(); document.getElementById("play").click(); }
  if (e.key.toLowerCase() === "r") autoButton.click();
});
let touchX = null;
viewer.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 70) dx < 0 ? next() : previous();
  touchX = null;
}, { passive: true });
window.addEventListener("resize", () => {
  if (!active) return;
  const w = active.element.clientWidth, h = active.element.clientHeight;
  active.renderer.setSize(w, h, false);
  active.camera.aspect = w / h;
  active.camera.updateProjectionMatrix();
});
makeThumbs();
show(0);
