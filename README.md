<div align="center">

<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset=".github/assets/stage-cover-compact-still.svg">
  <source media="(max-width: 600px)" srcset=".github/assets/stage-cover-compact.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/stage-cover-still.svg">
  <img src=".github/assets/stage-cover.svg" width="100%" alt="MyWorkAiBrain — театр живых 3D-презентаций PowerPoint, собранных целиком из кода и единого скелета">
</picture>

<br/>

<sub><b>МАСТЕРСКАЯ ПРОГРАММНЫХ 3D-СЦЕН ДЛЯ POWERPOINT 365 / 2021+</b> · ПРОЦЕДУРНЫЙ BLENDER GLB · ИНЪЕКЦИЯ OPENXML · БЕСШОВНЫЙ MORPH</sub>

<br/><br/>

<a href="AGENTS.md"><img src=".github/assets/seal-agent.svg" width="148" alt="Плейбук ИИ — AGENTS.md"></a>&nbsp;&nbsp;<a href="train-ai/"><img src=".github/assets/seal-manual.svg" width="148" alt="Учебник в 7 главах — train-ai/"></a>&nbsp;&nbsp;<a href="presentations/"><img src=".github/assets/seal-scenes.svg" width="148" alt="Примеры презентаций — presentations/"></a>&nbsp;&nbsp;<a href="exports/"><img src=".github/assets/seal-exports.svg" width="148" alt="Примеры экспорта — exports/"></a>

</div>

---

## Зачем этот репозиторий

Обычный генератор слайдов кладёт на прямоугольник заголовок, три буллита и плоскую картинку. **MyWorkAiBrain** устроен иначе: здесь слайд трактуется как **театральная сцена с глубиной, светом, физикой костей и кулисами за пределами кадра**.

Репозиторий решает сразу три задачи:

1. **Учебник и плейбук для ИИ-агентов** ([`AGENTS.md`](AGENTS.md) + курс из 7 глав в [`train-ai/`](train-ai/)): помогает собирать валидные `.pptx` с настоящими анимированными `.glb`-моделями.
2. **Эталонная коллекция из 5 готовых спектаклей** ([«Примеры презентаций»](presentations/) в коде и [«Примеры экспорта»](exports/) в виде собранных `.pptx`, превью и текстов выступлений) — **46 слайдов** и **53 исходные трёхмерные модели**, созданных процедурно на Python в Blender без единого стороннего ассета.
3. **Показ без установленного PowerPoint или на старой версии, которая не умеет живое 3D**: автономная HTML-презентация воспроизводит те же слайды и анимированные модели в современном браузере, без интернета. Как её собирать для других проектов — в [`главе 07`](train-ai/07-html-fallback.md); готовый образец — [интерактивный MLOps HTML](exports/mlops-interactive-presentation.html).

```diff
- Плоский слайд: статичный PNG на фоне шаблона и ручная расстановка фигур мышью
+ Живая сцена: процедурный .glb с единым скелетом + Cycles-постер + OpenXML am3d:model3d + Morph !!
```

---

## Покрутить STL прямо здесь · Орбитариум

Вместо прежней перегруженной скульптуры — лаконичный **Орбитариум**: гладкая луна над точёным постаментом, три изящно пересекающиеся орбиты и крошечные спутники. Зажмите модель и вращайте; колесо приближает, `Wireframe` показывает сетку. Inline-модель содержит **1 080 треугольников** и занимает около **146 KiB**.

```stl
solid myworkaibrain_orbitarium
facet normal 0.444 0.119 -0.888 outer loop vertex 0.780 0.000 0.000 vertex 0.675 0.390 0.000 vertex 0.814 0.470 0.080 endloop endfacet
facet normal 0.444 0.119 -0.888 outer loop vertex 0.780 0.000 0.000 vertex 0.814 0.470 0.080 vertex 0.940 0.000 0.080 endloop endfacet
facet normal 0.325 0.325 -0.888 outer loop vertex 0.675 0.390 0.000 vertex 0.390 0.675 0.000 vertex 0.470 0.814 0.080 endloop endfacet
facet normal 0.325 0.325 -0.888 outer loop vertex 0.675 0.390 0.000 vertex 0.470 0.814 0.080 vertex 0.814 0.470 0.080 endloop endfacet
facet normal 0.119 0.444 -0.888 outer loop vertex 0.390 0.675 0.000 vertex 0.000 0.780 0.000 vertex 0.000 0.940 0.080 endloop endfacet
facet normal 0.119 0.444 -0.888 outer loop vertex 0.390 0.675 0.000 vertex 0.000 0.940 0.080 vertex 0.470 0.814 0.080 endloop endfacet
facet normal -0.119 0.444 -0.888 outer loop vertex 0.000 0.780 0.000 vertex -0.390 0.675 0.000 vertex -0.470 0.814 0.080 endloop endfacet
facet normal -0.119 0.444 -0.888 outer loop vertex 0.000 0.780 0.000 vertex -0.470 0.814 0.080 vertex 0.000 0.940 0.080 endloop endfacet
facet normal -0.325 0.325 -0.888 outer loop vertex -0.390 0.675 0.000 vertex -0.675 0.390 0.000 vertex -0.814 0.470 0.080 endloop endfacet
facet normal -0.325 0.325 -0.888 outer loop vertex -0.390 0.675 0.000 vertex -0.814 0.470 0.080 vertex -0.470 0.814 0.080 endloop endfacet
facet normal -0.444 0.119 -0.888 outer loop vertex -0.675 0.390 0.000 vertex -0.780 0.000 0.000 vertex -0.940 0.000 0.080 endloop endfacet
facet normal -0.444 0.119 -0.888 outer loop vertex -0.675 0.390 0.000 vertex -0.940 0.000 0.080 vertex -0.814 0.470 0.080 endloop endfacet
facet normal -0.444 -0.119 -0.888 outer loop vertex -0.780 0.000 0.000 vertex -0.675 -0.390 0.000 vertex -0.814 -0.470 0.080 endloop endfacet
facet normal -0.444 -0.119 -0.888 outer loop vertex -0.780 0.000 0.000 vertex -0.814 -0.470 0.080 vertex -0.940 0.000 0.080 endloop endfacet
facet normal -0.325 -0.325 -0.888 outer loop vertex -0.675 -0.390 0.000 vertex -0.390 -0.675 0.000 vertex -0.470 -0.814 0.080 endloop endfacet
facet normal -0.325 -0.325 -0.888 outer loop vertex -0.675 -0.390 0.000 vertex -0.470 -0.814 0.080 vertex -0.814 -0.470 0.080 endloop endfacet
facet normal -0.119 -0.444 -0.888 outer loop vertex -0.390 -0.675 0.000 vertex -0.000 -0.780 0.000 vertex -0.000 -0.940 0.080 endloop endfacet
facet normal -0.119 -0.444 -0.888 outer loop vertex -0.390 -0.675 0.000 vertex -0.000 -0.940 0.080 vertex -0.470 -0.814 0.080 endloop endfacet
facet normal 0.119 -0.444 -0.888 outer loop vertex -0.000 -0.780 0.000 vertex 0.390 -0.675 0.000 vertex 0.470 -0.814 0.080 endloop endfacet
facet normal 0.119 -0.444 -0.888 outer loop vertex -0.000 -0.780 0.000 vertex 0.470 -0.814 0.080 vertex -0.000 -0.940 0.080 endloop endfacet
facet normal 0.325 -0.325 -0.888 outer loop vertex 0.390 -0.675 0.000 vertex 0.675 -0.390 0.000 vertex 0.814 -0.470 0.080 endloop endfacet
facet normal 0.325 -0.325 -0.888 outer loop vertex 0.390 -0.675 0.000 vertex 0.814 -0.470 0.080 vertex 0.470 -0.814 0.080 endloop endfacet
facet normal 0.444 -0.119 -0.888 outer loop vertex 0.675 -0.390 0.000 vertex 0.780 0.000 0.000 vertex 0.940 0.000 0.080 endloop endfacet
facet normal 0.444 -0.119 -0.888 outer loop vertex 0.675 -0.390 0.000 vertex 0.940 0.000 0.080 vertex 0.814 -0.470 0.080 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex 0.940 0.000 0.080 vertex 0.814 0.470 0.080 vertex 0.814 0.470 0.180 endloop endfacet
facet normal 0.966 0.259 -0.000 outer loop vertex 0.940 0.000 0.080 vertex 0.814 0.470 0.180 vertex 0.940 0.000 0.180 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex 0.814 0.470 0.080 vertex 0.470 0.814 0.080 vertex 0.470 0.814 0.180 endloop endfacet
facet normal 0.707 0.707 -0.000 outer loop vertex 0.814 0.470 0.080 vertex 0.470 0.814 0.180 vertex 0.814 0.470 0.180 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex 0.470 0.814 0.080 vertex 0.000 0.940 0.080 vertex 0.000 0.940 0.180 endloop endfacet
facet normal 0.259 0.966 -0.000 outer loop vertex 0.470 0.814 0.080 vertex 0.000 0.940 0.180 vertex 0.470 0.814 0.180 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex 0.000 0.940 0.080 vertex -0.470 0.814 0.080 vertex -0.470 0.814 0.180 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex 0.000 0.940 0.080 vertex -0.470 0.814 0.180 vertex 0.000 0.940 0.180 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex -0.470 0.814 0.080 vertex -0.814 0.470 0.080 vertex -0.814 0.470 0.180 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex -0.470 0.814 0.080 vertex -0.814 0.470 0.180 vertex -0.470 0.814 0.180 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex -0.814 0.470 0.080 vertex -0.940 0.000 0.080 vertex -0.940 0.000 0.180 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex -0.814 0.470 0.080 vertex -0.940 0.000 0.180 vertex -0.814 0.470 0.180 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex -0.940 0.000 0.080 vertex -0.814 -0.470 0.080 vertex -0.814 -0.470 0.180 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex -0.940 0.000 0.080 vertex -0.814 -0.470 0.180 vertex -0.940 0.000 0.180 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex -0.814 -0.470 0.080 vertex -0.470 -0.814 0.080 vertex -0.470 -0.814 0.180 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex -0.814 -0.470 0.080 vertex -0.470 -0.814 0.180 vertex -0.814 -0.470 0.180 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex -0.470 -0.814 0.080 vertex -0.000 -0.940 0.080 vertex -0.000 -0.940 0.180 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex -0.470 -0.814 0.080 vertex -0.000 -0.940 0.180 vertex -0.470 -0.814 0.180 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex -0.000 -0.940 0.080 vertex 0.470 -0.814 0.080 vertex 0.470 -0.814 0.180 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex -0.000 -0.940 0.080 vertex 0.470 -0.814 0.180 vertex -0.000 -0.940 0.180 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex 0.470 -0.814 0.080 vertex 0.814 -0.470 0.080 vertex 0.814 -0.470 0.180 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex 0.470 -0.814 0.080 vertex 0.814 -0.470 0.180 vertex 0.470 -0.814 0.180 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex 0.814 -0.470 0.080 vertex 0.940 0.000 0.080 vertex 0.940 0.000 0.180 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex 0.814 -0.470 0.080 vertex 0.940 0.000 0.180 vertex 0.814 -0.470 0.180 endloop endfacet
facet normal 0.340 0.091 0.936 outer loop vertex 0.940 0.000 0.180 vertex 0.814 0.470 0.180 vertex 0.624 0.360 0.260 endloop endfacet
facet normal 0.340 0.091 0.936 outer loop vertex 0.940 0.000 0.180 vertex 0.624 0.360 0.260 vertex 0.720 0.000 0.260 endloop endfacet
facet normal 0.249 0.249 0.936 outer loop vertex 0.814 0.470 0.180 vertex 0.470 0.814 0.180 vertex 0.360 0.624 0.260 endloop endfacet
facet normal 0.249 0.249 0.936 outer loop vertex 0.814 0.470 0.180 vertex 0.360 0.624 0.260 vertex 0.624 0.360 0.260 endloop endfacet
facet normal 0.091 0.340 0.936 outer loop vertex 0.470 0.814 0.180 vertex 0.000 0.940 0.180 vertex 0.000 0.720 0.260 endloop endfacet
facet normal 0.091 0.340 0.936 outer loop vertex 0.470 0.814 0.180 vertex 0.000 0.720 0.260 vertex 0.360 0.624 0.260 endloop endfacet
facet normal -0.091 0.340 0.936 outer loop vertex 0.000 0.940 0.180 vertex -0.470 0.814 0.180 vertex -0.360 0.624 0.260 endloop endfacet
facet normal -0.091 0.340 0.936 outer loop vertex 0.000 0.940 0.180 vertex -0.360 0.624 0.260 vertex 0.000 0.720 0.260 endloop endfacet
facet normal -0.249 0.249 0.936 outer loop vertex -0.470 0.814 0.180 vertex -0.814 0.470 0.180 vertex -0.624 0.360 0.260 endloop endfacet
facet normal -0.249 0.249 0.936 outer loop vertex -0.470 0.814 0.180 vertex -0.624 0.360 0.260 vertex -0.360 0.624 0.260 endloop endfacet
facet normal -0.340 0.091 0.936 outer loop vertex -0.814 0.470 0.180 vertex -0.940 0.000 0.180 vertex -0.720 0.000 0.260 endloop endfacet
facet normal -0.340 0.091 0.936 outer loop vertex -0.814 0.470 0.180 vertex -0.720 0.000 0.260 vertex -0.624 0.360 0.260 endloop endfacet
facet normal -0.340 -0.091 0.936 outer loop vertex -0.940 0.000 0.180 vertex -0.814 -0.470 0.180 vertex -0.624 -0.360 0.260 endloop endfacet
facet normal -0.340 -0.091 0.936 outer loop vertex -0.940 0.000 0.180 vertex -0.624 -0.360 0.260 vertex -0.720 0.000 0.260 endloop endfacet
facet normal -0.249 -0.249 0.936 outer loop vertex -0.814 -0.470 0.180 vertex -0.470 -0.814 0.180 vertex -0.360 -0.624 0.260 endloop endfacet
facet normal -0.249 -0.249 0.936 outer loop vertex -0.814 -0.470 0.180 vertex -0.360 -0.624 0.260 vertex -0.624 -0.360 0.260 endloop endfacet
facet normal -0.091 -0.340 0.936 outer loop vertex -0.470 -0.814 0.180 vertex -0.000 -0.940 0.180 vertex -0.000 -0.720 0.260 endloop endfacet
facet normal -0.091 -0.340 0.936 outer loop vertex -0.470 -0.814 0.180 vertex -0.000 -0.720 0.260 vertex -0.360 -0.624 0.260 endloop endfacet
facet normal 0.091 -0.340 0.936 outer loop vertex -0.000 -0.940 0.180 vertex 0.470 -0.814 0.180 vertex 0.360 -0.624 0.260 endloop endfacet
facet normal 0.091 -0.340 0.936 outer loop vertex -0.000 -0.940 0.180 vertex 0.360 -0.624 0.260 vertex -0.000 -0.720 0.260 endloop endfacet
facet normal 0.249 -0.249 0.936 outer loop vertex 0.470 -0.814 0.180 vertex 0.814 -0.470 0.180 vertex 0.624 -0.360 0.260 endloop endfacet
facet normal 0.249 -0.249 0.936 outer loop vertex 0.470 -0.814 0.180 vertex 0.624 -0.360 0.260 vertex 0.360 -0.624 0.260 endloop endfacet
facet normal 0.340 -0.091 0.936 outer loop vertex 0.814 -0.470 0.180 vertex 0.940 0.000 0.180 vertex 0.720 0.000 0.260 endloop endfacet
facet normal 0.340 -0.091 0.936 outer loop vertex 0.814 -0.470 0.180 vertex 0.720 0.000 0.260 vertex 0.624 -0.360 0.260 endloop endfacet
facet normal 0.444 0.119 0.888 outer loop vertex 0.720 0.000 0.260 vertex 0.624 0.360 0.260 vertex 0.485 0.280 0.340 endloop endfacet
facet normal 0.444 0.119 0.888 outer loop vertex 0.720 0.000 0.260 vertex 0.485 0.280 0.340 vertex 0.560 0.000 0.340 endloop endfacet
facet normal 0.325 0.325 0.888 outer loop vertex 0.624 0.360 0.260 vertex 0.360 0.624 0.260 vertex 0.280 0.485 0.340 endloop endfacet
facet normal 0.325 0.325 0.888 outer loop vertex 0.624 0.360 0.260 vertex 0.280 0.485 0.340 vertex 0.485 0.280 0.340 endloop endfacet
facet normal 0.119 0.444 0.888 outer loop vertex 0.360 0.624 0.260 vertex 0.000 0.720 0.260 vertex 0.000 0.560 0.340 endloop endfacet
facet normal 0.119 0.444 0.888 outer loop vertex 0.360 0.624 0.260 vertex 0.000 0.560 0.340 vertex 0.280 0.485 0.340 endloop endfacet
facet normal -0.119 0.444 0.888 outer loop vertex 0.000 0.720 0.260 vertex -0.360 0.624 0.260 vertex -0.280 0.485 0.340 endloop endfacet
facet normal -0.119 0.444 0.888 outer loop vertex 0.000 0.720 0.260 vertex -0.280 0.485 0.340 vertex 0.000 0.560 0.340 endloop endfacet
facet normal -0.325 0.325 0.888 outer loop vertex -0.360 0.624 0.260 vertex -0.624 0.360 0.260 vertex -0.485 0.280 0.340 endloop endfacet
facet normal -0.325 0.325 0.888 outer loop vertex -0.360 0.624 0.260 vertex -0.485 0.280 0.340 vertex -0.280 0.485 0.340 endloop endfacet
facet normal -0.444 0.119 0.888 outer loop vertex -0.624 0.360 0.260 vertex -0.720 0.000 0.260 vertex -0.560 0.000 0.340 endloop endfacet
facet normal -0.444 0.119 0.888 outer loop vertex -0.624 0.360 0.260 vertex -0.560 0.000 0.340 vertex -0.485 0.280 0.340 endloop endfacet
facet normal -0.444 -0.119 0.888 outer loop vertex -0.720 0.000 0.260 vertex -0.624 -0.360 0.260 vertex -0.485 -0.280 0.340 endloop endfacet
facet normal -0.444 -0.119 0.888 outer loop vertex -0.720 0.000 0.260 vertex -0.485 -0.280 0.340 vertex -0.560 0.000 0.340 endloop endfacet
facet normal -0.325 -0.325 0.888 outer loop vertex -0.624 -0.360 0.260 vertex -0.360 -0.624 0.260 vertex -0.280 -0.485 0.340 endloop endfacet
facet normal -0.325 -0.325 0.888 outer loop vertex -0.624 -0.360 0.260 vertex -0.280 -0.485 0.340 vertex -0.485 -0.280 0.340 endloop endfacet
facet normal -0.119 -0.444 0.888 outer loop vertex -0.360 -0.624 0.260 vertex -0.000 -0.720 0.260 vertex -0.000 -0.560 0.340 endloop endfacet
facet normal -0.119 -0.444 0.888 outer loop vertex -0.360 -0.624 0.260 vertex -0.000 -0.560 0.340 vertex -0.280 -0.485 0.340 endloop endfacet
facet normal 0.119 -0.444 0.888 outer loop vertex -0.000 -0.720 0.260 vertex 0.360 -0.624 0.260 vertex 0.280 -0.485 0.340 endloop endfacet
facet normal 0.119 -0.444 0.888 outer loop vertex -0.000 -0.720 0.260 vertex 0.280 -0.485 0.340 vertex -0.000 -0.560 0.340 endloop endfacet
facet normal 0.325 -0.325 0.888 outer loop vertex 0.360 -0.624 0.260 vertex 0.624 -0.360 0.260 vertex 0.485 -0.280 0.340 endloop endfacet
facet normal 0.325 -0.325 0.888 outer loop vertex 0.360 -0.624 0.260 vertex 0.485 -0.280 0.340 vertex 0.280 -0.485 0.340 endloop endfacet
facet normal 0.444 -0.119 0.888 outer loop vertex 0.624 -0.360 0.260 vertex 0.720 0.000 0.260 vertex 0.560 0.000 0.340 endloop endfacet
facet normal 0.444 -0.119 0.888 outer loop vertex 0.624 -0.360 0.260 vertex 0.560 0.000 0.340 vertex 0.485 -0.280 0.340 endloop endfacet
facet normal 0.409 0.110 0.906 outer loop vertex 0.560 0.000 0.340 vertex 0.485 0.280 0.340 vertex 0.217 0.125 0.480 endloop endfacet
facet normal 0.409 0.110 0.906 outer loop vertex 0.560 0.000 0.340 vertex 0.217 0.125 0.480 vertex 0.250 0.000 0.480 endloop endfacet
facet normal 0.299 0.299 0.906 outer loop vertex 0.485 0.280 0.340 vertex 0.280 0.485 0.340 vertex 0.125 0.217 0.480 endloop endfacet
facet normal 0.299 0.299 0.906 outer loop vertex 0.485 0.280 0.340 vertex 0.125 0.217 0.480 vertex 0.217 0.125 0.480 endloop endfacet
facet normal 0.110 0.409 0.906 outer loop vertex 0.280 0.485 0.340 vertex 0.000 0.560 0.340 vertex 0.000 0.250 0.480 endloop endfacet
facet normal 0.110 0.409 0.906 outer loop vertex 0.280 0.485 0.340 vertex 0.000 0.250 0.480 vertex 0.125 0.217 0.480 endloop endfacet
facet normal -0.110 0.409 0.906 outer loop vertex 0.000 0.560 0.340 vertex -0.280 0.485 0.340 vertex -0.125 0.217 0.480 endloop endfacet
facet normal -0.110 0.409 0.906 outer loop vertex 0.000 0.560 0.340 vertex -0.125 0.217 0.480 vertex 0.000 0.250 0.480 endloop endfacet
facet normal -0.299 0.299 0.906 outer loop vertex -0.280 0.485 0.340 vertex -0.485 0.280 0.340 vertex -0.217 0.125 0.480 endloop endfacet
facet normal -0.299 0.299 0.906 outer loop vertex -0.280 0.485 0.340 vertex -0.217 0.125 0.480 vertex -0.125 0.217 0.480 endloop endfacet
facet normal -0.409 0.110 0.906 outer loop vertex -0.485 0.280 0.340 vertex -0.560 0.000 0.340 vertex -0.250 0.000 0.480 endloop endfacet
facet normal -0.409 0.110 0.906 outer loop vertex -0.485 0.280 0.340 vertex -0.250 0.000 0.480 vertex -0.217 0.125 0.480 endloop endfacet
facet normal -0.409 -0.110 0.906 outer loop vertex -0.560 0.000 0.340 vertex -0.485 -0.280 0.340 vertex -0.217 -0.125 0.480 endloop endfacet
facet normal -0.409 -0.110 0.906 outer loop vertex -0.560 0.000 0.340 vertex -0.217 -0.125 0.480 vertex -0.250 0.000 0.480 endloop endfacet
facet normal -0.299 -0.299 0.906 outer loop vertex -0.485 -0.280 0.340 vertex -0.280 -0.485 0.340 vertex -0.125 -0.217 0.480 endloop endfacet
facet normal -0.299 -0.299 0.906 outer loop vertex -0.485 -0.280 0.340 vertex -0.125 -0.217 0.480 vertex -0.217 -0.125 0.480 endloop endfacet
facet normal -0.110 -0.409 0.906 outer loop vertex -0.280 -0.485 0.340 vertex -0.000 -0.560 0.340 vertex -0.000 -0.250 0.480 endloop endfacet
facet normal -0.110 -0.409 0.906 outer loop vertex -0.280 -0.485 0.340 vertex -0.000 -0.250 0.480 vertex -0.125 -0.217 0.480 endloop endfacet
facet normal 0.110 -0.409 0.906 outer loop vertex -0.000 -0.560 0.340 vertex 0.280 -0.485 0.340 vertex 0.125 -0.217 0.480 endloop endfacet
facet normal 0.110 -0.409 0.906 outer loop vertex -0.000 -0.560 0.340 vertex 0.125 -0.217 0.480 vertex -0.000 -0.250 0.480 endloop endfacet
facet normal 0.299 -0.299 0.906 outer loop vertex 0.280 -0.485 0.340 vertex 0.485 -0.280 0.340 vertex 0.217 -0.125 0.480 endloop endfacet
facet normal 0.299 -0.299 0.906 outer loop vertex 0.280 -0.485 0.340 vertex 0.217 -0.125 0.480 vertex 0.125 -0.217 0.480 endloop endfacet
facet normal 0.409 -0.110 0.906 outer loop vertex 0.485 -0.280 0.340 vertex 0.560 0.000 0.340 vertex 0.250 0.000 0.480 endloop endfacet
facet normal 0.409 -0.110 0.906 outer loop vertex 0.485 -0.280 0.340 vertex 0.250 0.000 0.480 vertex 0.217 -0.125 0.480 endloop endfacet
facet normal 0.963 0.258 0.077 outer loop vertex 0.250 0.000 0.480 vertex 0.217 0.125 0.480 vertex 0.147 0.085 1.480 endloop endfacet
facet normal 0.963 0.258 0.077 outer loop vertex 0.250 0.000 0.480 vertex 0.147 0.085 1.480 vertex 0.170 0.000 1.480 endloop endfacet
facet normal 0.705 0.705 0.077 outer loop vertex 0.217 0.125 0.480 vertex 0.125 0.217 0.480 vertex 0.085 0.147 1.480 endloop endfacet
facet normal 0.705 0.705 0.077 outer loop vertex 0.217 0.125 0.480 vertex 0.085 0.147 1.480 vertex 0.147 0.085 1.480 endloop endfacet
facet normal 0.258 0.963 0.077 outer loop vertex 0.125 0.217 0.480 vertex 0.000 0.250 0.480 vertex 0.000 0.170 1.480 endloop endfacet
facet normal 0.258 0.963 0.077 outer loop vertex 0.125 0.217 0.480 vertex 0.000 0.170 1.480 vertex 0.085 0.147 1.480 endloop endfacet
facet normal -0.258 0.963 0.077 outer loop vertex 0.000 0.250 0.480 vertex -0.125 0.217 0.480 vertex -0.085 0.147 1.480 endloop endfacet
facet normal -0.258 0.963 0.077 outer loop vertex 0.000 0.250 0.480 vertex -0.085 0.147 1.480 vertex 0.000 0.170 1.480 endloop endfacet
facet normal -0.705 0.705 0.077 outer loop vertex -0.125 0.217 0.480 vertex -0.217 0.125 0.480 vertex -0.147 0.085 1.480 endloop endfacet
facet normal -0.705 0.705 0.077 outer loop vertex -0.125 0.217 0.480 vertex -0.147 0.085 1.480 vertex -0.085 0.147 1.480 endloop endfacet
facet normal -0.963 0.258 0.077 outer loop vertex -0.217 0.125 0.480 vertex -0.250 0.000 0.480 vertex -0.170 0.000 1.480 endloop endfacet
facet normal -0.963 0.258 0.077 outer loop vertex -0.217 0.125 0.480 vertex -0.170 0.000 1.480 vertex -0.147 0.085 1.480 endloop endfacet
facet normal -0.963 -0.258 0.077 outer loop vertex -0.250 0.000 0.480 vertex -0.217 -0.125 0.480 vertex -0.147 -0.085 1.480 endloop endfacet
facet normal -0.963 -0.258 0.077 outer loop vertex -0.250 0.000 0.480 vertex -0.147 -0.085 1.480 vertex -0.170 0.000 1.480 endloop endfacet
facet normal -0.705 -0.705 0.077 outer loop vertex -0.217 -0.125 0.480 vertex -0.125 -0.217 0.480 vertex -0.085 -0.147 1.480 endloop endfacet
facet normal -0.705 -0.705 0.077 outer loop vertex -0.217 -0.125 0.480 vertex -0.085 -0.147 1.480 vertex -0.147 -0.085 1.480 endloop endfacet
facet normal -0.258 -0.963 0.077 outer loop vertex -0.125 -0.217 0.480 vertex -0.000 -0.250 0.480 vertex -0.000 -0.170 1.480 endloop endfacet
facet normal -0.258 -0.963 0.077 outer loop vertex -0.125 -0.217 0.480 vertex -0.000 -0.170 1.480 vertex -0.085 -0.147 1.480 endloop endfacet
facet normal 0.258 -0.963 0.077 outer loop vertex -0.000 -0.250 0.480 vertex 0.125 -0.217 0.480 vertex 0.085 -0.147 1.480 endloop endfacet
facet normal 0.258 -0.963 0.077 outer loop vertex -0.000 -0.250 0.480 vertex 0.085 -0.147 1.480 vertex -0.000 -0.170 1.480 endloop endfacet
facet normal 0.705 -0.705 0.077 outer loop vertex 0.125 -0.217 0.480 vertex 0.217 -0.125 0.480 vertex 0.147 -0.085 1.480 endloop endfacet
facet normal 0.705 -0.705 0.077 outer loop vertex 0.125 -0.217 0.480 vertex 0.147 -0.085 1.480 vertex 0.085 -0.147 1.480 endloop endfacet
facet normal 0.963 -0.258 0.077 outer loop vertex 0.217 -0.125 0.480 vertex 0.250 0.000 0.480 vertex 0.170 0.000 1.480 endloop endfacet
facet normal 0.963 -0.258 0.077 outer loop vertex 0.217 -0.125 0.480 vertex 0.170 0.000 1.480 vertex 0.147 -0.085 1.480 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.675 0.390 0.000 vertex 0.780 0.000 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.390 0.675 0.000 vertex 0.675 0.390 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.000 0.780 0.000 vertex 0.390 0.675 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.390 0.675 0.000 vertex 0.000 0.780 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.675 0.390 0.000 vertex -0.390 0.675 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.780 0.000 0.000 vertex -0.675 0.390 0.000 endloop endfacet
facet normal -0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.675 -0.390 0.000 vertex -0.780 0.000 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.390 -0.675 0.000 vertex -0.675 -0.390 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex -0.000 -0.780 0.000 vertex -0.390 -0.675 0.000 endloop endfacet
facet normal 0.000 -0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.390 -0.675 0.000 vertex -0.000 -0.780 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.675 -0.390 0.000 vertex 0.390 -0.675 0.000 endloop endfacet
facet normal 0.000 0.000 -1.000 outer loop vertex 0.000 0.000 0.000 vertex 0.780 0.000 0.000 vertex 0.675 -0.390 0.000 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.170 0.000 1.480 vertex 0.147 0.085 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.147 0.085 1.480 vertex 0.085 0.147 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.085 0.147 1.480 vertex 0.000 0.170 1.480 endloop endfacet
facet normal 0.000 -0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.000 0.170 1.480 vertex -0.085 0.147 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.085 0.147 1.480 vertex -0.147 0.085 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.147 0.085 1.480 vertex -0.170 0.000 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.170 0.000 1.480 vertex -0.147 -0.085 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.147 -0.085 1.480 vertex -0.085 -0.147 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.085 -0.147 1.480 vertex -0.000 -0.170 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex -0.000 -0.170 1.480 vertex 0.085 -0.147 1.480 endloop endfacet
facet normal 0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.085 -0.147 1.480 vertex 0.147 -0.085 1.480 endloop endfacet
facet normal -0.000 0.000 1.000 outer loop vertex 0.000 0.000 1.480 vertex 0.147 -0.085 1.480 vertex 0.170 0.000 1.480 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.875 0.000 0.170 vertex 0.758 0.437 0.170 vertex 0.699 0.404 0.209 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.875 0.000 0.170 vertex 0.699 0.404 0.209 vertex 0.807 0.000 0.209 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex 0.807 0.000 0.209 vertex 0.699 0.404 0.209 vertex 0.699 0.404 0.131 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex 0.807 0.000 0.209 vertex 0.699 0.404 0.131 vertex 0.807 0.000 0.131 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.807 0.000 0.131 vertex 0.699 0.404 0.131 vertex 0.758 0.437 0.170 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.807 0.000 0.131 vertex 0.758 0.437 0.170 vertex 0.875 0.000 0.170 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.758 0.437 0.170 vertex 0.438 0.758 0.170 vertex 0.404 0.699 0.209 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.758 0.437 0.170 vertex 0.404 0.699 0.209 vertex 0.699 0.404 0.209 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex 0.699 0.404 0.209 vertex 0.404 0.699 0.209 vertex 0.404 0.699 0.131 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex 0.699 0.404 0.209 vertex 0.404 0.699 0.131 vertex 0.699 0.404 0.131 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.699 0.404 0.131 vertex 0.404 0.699 0.131 vertex 0.438 0.758 0.170 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.699 0.404 0.131 vertex 0.438 0.758 0.170 vertex 0.758 0.437 0.170 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.438 0.758 0.170 vertex 0.000 0.875 0.170 vertex 0.000 0.807 0.209 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.438 0.758 0.170 vertex 0.000 0.807 0.209 vertex 0.404 0.699 0.209 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex 0.404 0.699 0.209 vertex 0.000 0.807 0.209 vertex 0.000 0.807 0.131 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex 0.404 0.699 0.209 vertex 0.000 0.807 0.131 vertex 0.404 0.699 0.131 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.404 0.699 0.131 vertex 0.000 0.807 0.131 vertex 0.000 0.875 0.170 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.404 0.699 0.131 vertex 0.000 0.875 0.170 vertex 0.438 0.758 0.170 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.875 0.170 vertex -0.437 0.758 0.170 vertex -0.404 0.699 0.209 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.875 0.170 vertex -0.404 0.699 0.209 vertex 0.000 0.807 0.209 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.807 0.209 vertex -0.404 0.699 0.209 vertex -0.404 0.699 0.131 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.807 0.209 vertex -0.404 0.699 0.131 vertex 0.000 0.807 0.131 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.807 0.131 vertex -0.404 0.699 0.131 vertex -0.437 0.758 0.170 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.807 0.131 vertex -0.437 0.758 0.170 vertex 0.000 0.875 0.170 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.437 0.758 0.170 vertex -0.758 0.437 0.170 vertex -0.699 0.404 0.209 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.437 0.758 0.170 vertex -0.699 0.404 0.209 vertex -0.404 0.699 0.209 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.404 0.699 0.209 vertex -0.699 0.404 0.209 vertex -0.699 0.404 0.131 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.404 0.699 0.209 vertex -0.699 0.404 0.131 vertex -0.404 0.699 0.131 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.404 0.699 0.131 vertex -0.699 0.404 0.131 vertex -0.758 0.437 0.170 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.404 0.699 0.131 vertex -0.758 0.437 0.170 vertex -0.437 0.758 0.170 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.758 0.437 0.170 vertex -0.875 0.000 0.170 vertex -0.807 0.000 0.209 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.758 0.437 0.170 vertex -0.807 0.000 0.209 vertex -0.699 0.404 0.209 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.699 0.404 0.209 vertex -0.807 0.000 0.209 vertex -0.807 0.000 0.131 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.699 0.404 0.209 vertex -0.807 0.000 0.131 vertex -0.699 0.404 0.131 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.699 0.404 0.131 vertex -0.807 0.000 0.131 vertex -0.875 0.000 0.170 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.699 0.404 0.131 vertex -0.875 0.000 0.170 vertex -0.758 0.437 0.170 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.875 0.000 0.170 vertex -0.758 -0.437 0.170 vertex -0.699 -0.404 0.209 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.875 0.000 0.170 vertex -0.699 -0.404 0.209 vertex -0.807 0.000 0.209 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.807 0.000 0.209 vertex -0.699 -0.404 0.209 vertex -0.699 -0.404 0.131 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.807 0.000 0.209 vertex -0.699 -0.404 0.131 vertex -0.807 0.000 0.131 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.807 0.000 0.131 vertex -0.699 -0.404 0.131 vertex -0.758 -0.437 0.170 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.807 0.000 0.131 vertex -0.758 -0.437 0.170 vertex -0.875 0.000 0.170 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.758 -0.437 0.170 vertex -0.438 -0.758 0.170 vertex -0.404 -0.699 0.209 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.758 -0.437 0.170 vertex -0.404 -0.699 0.209 vertex -0.699 -0.404 0.209 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.699 -0.404 0.209 vertex -0.404 -0.699 0.209 vertex -0.404 -0.699 0.131 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.699 -0.404 0.209 vertex -0.404 -0.699 0.131 vertex -0.699 -0.404 0.131 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.699 -0.404 0.131 vertex -0.404 -0.699 0.131 vertex -0.438 -0.758 0.170 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.699 -0.404 0.131 vertex -0.438 -0.758 0.170 vertex -0.758 -0.437 0.170 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.438 -0.758 0.170 vertex -0.000 -0.875 0.170 vertex -0.000 -0.807 0.209 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.438 -0.758 0.170 vertex -0.000 -0.807 0.209 vertex -0.404 -0.699 0.209 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.404 -0.699 0.209 vertex -0.000 -0.807 0.209 vertex -0.000 -0.807 0.131 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.404 -0.699 0.209 vertex -0.000 -0.807 0.131 vertex -0.404 -0.699 0.131 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.404 -0.699 0.131 vertex -0.000 -0.807 0.131 vertex -0.000 -0.875 0.170 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.404 -0.699 0.131 vertex -0.000 -0.875 0.170 vertex -0.438 -0.758 0.170 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.875 0.170 vertex 0.438 -0.758 0.170 vertex 0.404 -0.699 0.209 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.875 0.170 vertex 0.404 -0.699 0.209 vertex -0.000 -0.807 0.209 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.807 0.209 vertex 0.404 -0.699 0.209 vertex 0.404 -0.699 0.131 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.807 0.209 vertex 0.404 -0.699 0.131 vertex -0.000 -0.807 0.131 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.807 0.131 vertex 0.404 -0.699 0.131 vertex 0.438 -0.758 0.170 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.807 0.131 vertex 0.438 -0.758 0.170 vertex -0.000 -0.875 0.170 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.438 -0.758 0.170 vertex 0.758 -0.438 0.170 vertex 0.699 -0.404 0.209 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.438 -0.758 0.170 vertex 0.699 -0.404 0.209 vertex 0.404 -0.699 0.209 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.404 -0.699 0.209 vertex 0.699 -0.404 0.209 vertex 0.699 -0.404 0.131 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.404 -0.699 0.209 vertex 0.699 -0.404 0.131 vertex 0.404 -0.699 0.131 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.404 -0.699 0.131 vertex 0.699 -0.404 0.131 vertex 0.758 -0.438 0.170 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.404 -0.699 0.131 vertex 0.758 -0.438 0.170 vertex 0.438 -0.758 0.170 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.758 -0.438 0.170 vertex 0.875 0.000 0.170 vertex 0.807 0.000 0.209 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.758 -0.438 0.170 vertex 0.807 0.000 0.209 vertex 0.699 -0.404 0.209 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.699 -0.404 0.209 vertex 0.807 0.000 0.209 vertex 0.807 0.000 0.131 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.699 -0.404 0.209 vertex 0.807 0.000 0.131 vertex 0.699 -0.404 0.131 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.699 -0.404 0.131 vertex 0.807 0.000 0.131 vertex 0.875 0.000 0.170 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.699 -0.404 0.131 vertex 0.875 0.000 0.170 vertex 0.758 -0.438 0.170 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.305 0.000 0.420 vertex 0.264 0.152 0.420 vertex 0.219 0.126 0.450 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.305 0.000 0.420 vertex 0.219 0.126 0.450 vertex 0.253 0.000 0.450 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex 0.253 0.000 0.450 vertex 0.219 0.126 0.450 vertex 0.219 0.126 0.390 endloop endfacet
facet normal -0.966 -0.259 -0.000 outer loop vertex 0.253 0.000 0.450 vertex 0.219 0.126 0.390 vertex 0.253 0.000 0.390 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.253 0.000 0.390 vertex 0.219 0.126 0.390 vertex 0.264 0.152 0.420 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.253 0.000 0.390 vertex 0.264 0.152 0.420 vertex 0.305 0.000 0.420 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.264 0.152 0.420 vertex 0.153 0.264 0.420 vertex 0.126 0.219 0.450 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.264 0.152 0.420 vertex 0.126 0.219 0.450 vertex 0.219 0.126 0.450 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex 0.219 0.126 0.450 vertex 0.126 0.219 0.450 vertex 0.126 0.219 0.390 endloop endfacet
facet normal -0.707 -0.707 -0.000 outer loop vertex 0.219 0.126 0.450 vertex 0.126 0.219 0.390 vertex 0.219 0.126 0.390 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.219 0.126 0.390 vertex 0.126 0.219 0.390 vertex 0.153 0.264 0.420 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.219 0.126 0.390 vertex 0.153 0.264 0.420 vertex 0.264 0.152 0.420 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.153 0.264 0.420 vertex 0.000 0.305 0.420 vertex 0.000 0.253 0.450 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.153 0.264 0.420 vertex 0.000 0.253 0.450 vertex 0.126 0.219 0.450 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex 0.126 0.219 0.450 vertex 0.000 0.253 0.450 vertex 0.000 0.253 0.390 endloop endfacet
facet normal -0.259 -0.966 -0.000 outer loop vertex 0.126 0.219 0.450 vertex 0.000 0.253 0.390 vertex 0.126 0.219 0.390 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.126 0.219 0.390 vertex 0.000 0.253 0.390 vertex 0.000 0.305 0.420 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.126 0.219 0.390 vertex 0.000 0.305 0.420 vertex 0.153 0.264 0.420 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.305 0.420 vertex -0.152 0.264 0.420 vertex -0.126 0.219 0.450 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.305 0.420 vertex -0.126 0.219 0.450 vertex 0.000 0.253 0.450 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.253 0.450 vertex -0.126 0.219 0.450 vertex -0.126 0.219 0.390 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.253 0.450 vertex -0.126 0.219 0.390 vertex 0.000 0.253 0.390 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.253 0.390 vertex -0.126 0.219 0.390 vertex -0.152 0.264 0.420 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.253 0.390 vertex -0.152 0.264 0.420 vertex 0.000 0.305 0.420 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.152 0.264 0.420 vertex -0.264 0.152 0.420 vertex -0.219 0.126 0.450 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.152 0.264 0.420 vertex -0.219 0.126 0.450 vertex -0.126 0.219 0.450 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.126 0.219 0.450 vertex -0.219 0.126 0.450 vertex -0.219 0.126 0.390 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.126 0.219 0.450 vertex -0.219 0.126 0.390 vertex -0.126 0.219 0.390 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.126 0.219 0.390 vertex -0.219 0.126 0.390 vertex -0.264 0.152 0.420 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.126 0.219 0.390 vertex -0.264 0.152 0.420 vertex -0.152 0.264 0.420 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.264 0.152 0.420 vertex -0.305 0.000 0.420 vertex -0.253 0.000 0.450 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.264 0.152 0.420 vertex -0.253 0.000 0.450 vertex -0.219 0.126 0.450 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.219 0.126 0.450 vertex -0.253 0.000 0.450 vertex -0.253 0.000 0.390 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.219 0.126 0.450 vertex -0.253 0.000 0.390 vertex -0.219 0.126 0.390 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.219 0.126 0.390 vertex -0.253 0.000 0.390 vertex -0.305 0.000 0.420 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.219 0.126 0.390 vertex -0.305 0.000 0.420 vertex -0.264 0.152 0.420 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.305 0.000 0.420 vertex -0.264 -0.152 0.420 vertex -0.219 -0.126 0.450 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.305 0.000 0.420 vertex -0.219 -0.126 0.450 vertex -0.253 0.000 0.450 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.253 0.000 0.450 vertex -0.219 -0.126 0.450 vertex -0.219 -0.126 0.390 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.253 0.000 0.450 vertex -0.219 -0.126 0.390 vertex -0.253 0.000 0.390 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.253 0.000 0.390 vertex -0.219 -0.126 0.390 vertex -0.264 -0.152 0.420 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.253 0.000 0.390 vertex -0.264 -0.152 0.420 vertex -0.305 0.000 0.420 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.264 -0.152 0.420 vertex -0.153 -0.264 0.420 vertex -0.126 -0.219 0.450 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.264 -0.152 0.420 vertex -0.126 -0.219 0.450 vertex -0.219 -0.126 0.450 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.219 -0.126 0.450 vertex -0.126 -0.219 0.450 vertex -0.126 -0.219 0.390 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.219 -0.126 0.450 vertex -0.126 -0.219 0.390 vertex -0.219 -0.126 0.390 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.219 -0.126 0.390 vertex -0.126 -0.219 0.390 vertex -0.153 -0.264 0.420 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.219 -0.126 0.390 vertex -0.153 -0.264 0.420 vertex -0.264 -0.152 0.420 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.153 -0.264 0.420 vertex -0.000 -0.305 0.420 vertex -0.000 -0.253 0.450 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.153 -0.264 0.420 vertex -0.000 -0.253 0.450 vertex -0.126 -0.219 0.450 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.126 -0.219 0.450 vertex -0.000 -0.253 0.450 vertex -0.000 -0.253 0.390 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.126 -0.219 0.450 vertex -0.000 -0.253 0.390 vertex -0.126 -0.219 0.390 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.126 -0.219 0.390 vertex -0.000 -0.253 0.390 vertex -0.000 -0.305 0.420 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.126 -0.219 0.390 vertex -0.000 -0.305 0.420 vertex -0.153 -0.264 0.420 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.305 0.420 vertex 0.153 -0.264 0.420 vertex 0.126 -0.219 0.450 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.305 0.420 vertex 0.126 -0.219 0.450 vertex -0.000 -0.253 0.450 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.253 0.450 vertex 0.126 -0.219 0.450 vertex 0.126 -0.219 0.390 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.253 0.450 vertex 0.126 -0.219 0.390 vertex -0.000 -0.253 0.390 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.253 0.390 vertex 0.126 -0.219 0.390 vertex 0.153 -0.264 0.420 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.253 0.390 vertex 0.153 -0.264 0.420 vertex -0.000 -0.305 0.420 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.153 -0.264 0.420 vertex 0.264 -0.153 0.420 vertex 0.219 -0.126 0.450 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.153 -0.264 0.420 vertex 0.219 -0.126 0.450 vertex 0.126 -0.219 0.450 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.126 -0.219 0.450 vertex 0.219 -0.126 0.450 vertex 0.219 -0.126 0.390 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.126 -0.219 0.450 vertex 0.219 -0.126 0.390 vertex 0.126 -0.219 0.390 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.126 -0.219 0.390 vertex 0.219 -0.126 0.390 vertex 0.264 -0.153 0.420 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.126 -0.219 0.390 vertex 0.264 -0.153 0.420 vertex 0.153 -0.264 0.420 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.264 -0.153 0.420 vertex 0.305 0.000 0.420 vertex 0.253 0.000 0.450 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.264 -0.153 0.420 vertex 0.253 0.000 0.450 vertex 0.219 -0.126 0.450 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.219 -0.126 0.450 vertex 0.253 0.000 0.450 vertex 0.253 0.000 0.390 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.219 -0.126 0.450 vertex 0.253 0.000 0.390 vertex 0.219 -0.126 0.390 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.219 -0.126 0.390 vertex 0.253 0.000 0.390 vertex 0.305 0.000 0.420 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.219 -0.126 0.390 vertex 0.305 0.000 0.420 vertex 0.264 -0.153 0.420 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.225 0.000 1.370 vertex 0.195 0.112 1.370 vertex 0.149 0.086 1.400 endloop endfacet
facet normal 0.496 0.133 0.858 outer loop vertex 0.225 0.000 1.370 vertex 0.149 0.086 1.400 vertex 0.173 0.000 1.400 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex 0.173 0.000 1.400 vertex 0.149 0.086 1.400 vertex 0.149 0.086 1.340 endloop endfacet
facet normal -0.966 -0.259 0.000 outer loop vertex 0.173 0.000 1.400 vertex 0.149 0.086 1.340 vertex 0.172 0.000 1.340 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.172 0.000 1.340 vertex 0.149 0.086 1.340 vertex 0.195 0.112 1.370 endloop endfacet
facet normal 0.496 0.133 -0.858 outer loop vertex 0.172 0.000 1.340 vertex 0.195 0.112 1.370 vertex 0.225 0.000 1.370 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.195 0.112 1.370 vertex 0.113 0.195 1.370 vertex 0.086 0.149 1.400 endloop endfacet
facet normal 0.363 0.363 0.858 outer loop vertex 0.195 0.112 1.370 vertex 0.086 0.149 1.400 vertex 0.149 0.086 1.400 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex 0.149 0.086 1.400 vertex 0.086 0.149 1.400 vertex 0.086 0.149 1.340 endloop endfacet
facet normal -0.707 -0.707 0.000 outer loop vertex 0.149 0.086 1.400 vertex 0.086 0.149 1.340 vertex 0.149 0.086 1.340 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.149 0.086 1.340 vertex 0.086 0.149 1.340 vertex 0.113 0.195 1.370 endloop endfacet
facet normal 0.363 0.363 -0.858 outer loop vertex 0.149 0.086 1.340 vertex 0.113 0.195 1.370 vertex 0.195 0.112 1.370 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.113 0.195 1.370 vertex 0.000 0.225 1.370 vertex 0.000 0.173 1.400 endloop endfacet
facet normal 0.133 0.496 0.858 outer loop vertex 0.113 0.195 1.370 vertex 0.000 0.173 1.400 vertex 0.086 0.149 1.400 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex 0.086 0.149 1.400 vertex 0.000 0.173 1.400 vertex 0.000 0.172 1.340 endloop endfacet
facet normal -0.259 -0.966 0.000 outer loop vertex 0.086 0.149 1.400 vertex 0.000 0.172 1.340 vertex 0.086 0.149 1.340 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.086 0.149 1.340 vertex 0.000 0.172 1.340 vertex 0.000 0.225 1.370 endloop endfacet
facet normal 0.133 0.496 -0.858 outer loop vertex 0.086 0.149 1.340 vertex 0.000 0.225 1.370 vertex 0.113 0.195 1.370 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.225 1.370 vertex -0.112 0.195 1.370 vertex -0.086 0.149 1.400 endloop endfacet
facet normal -0.133 0.496 0.858 outer loop vertex 0.000 0.225 1.370 vertex -0.086 0.149 1.400 vertex 0.000 0.173 1.400 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.173 1.400 vertex -0.086 0.149 1.400 vertex -0.086 0.149 1.340 endloop endfacet
facet normal 0.259 -0.966 0.000 outer loop vertex 0.000 0.173 1.400 vertex -0.086 0.149 1.340 vertex 0.000 0.172 1.340 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.172 1.340 vertex -0.086 0.149 1.340 vertex -0.112 0.195 1.370 endloop endfacet
facet normal -0.133 0.496 -0.858 outer loop vertex 0.000 0.172 1.340 vertex -0.112 0.195 1.370 vertex 0.000 0.225 1.370 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.112 0.195 1.370 vertex -0.195 0.112 1.370 vertex -0.149 0.086 1.400 endloop endfacet
facet normal -0.363 0.363 0.858 outer loop vertex -0.112 0.195 1.370 vertex -0.149 0.086 1.400 vertex -0.086 0.149 1.400 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.086 0.149 1.400 vertex -0.149 0.086 1.400 vertex -0.149 0.086 1.340 endloop endfacet
facet normal 0.707 -0.707 0.000 outer loop vertex -0.086 0.149 1.400 vertex -0.149 0.086 1.340 vertex -0.086 0.149 1.340 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.086 0.149 1.340 vertex -0.149 0.086 1.340 vertex -0.195 0.112 1.370 endloop endfacet
facet normal -0.363 0.363 -0.858 outer loop vertex -0.086 0.149 1.340 vertex -0.195 0.112 1.370 vertex -0.112 0.195 1.370 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.195 0.112 1.370 vertex -0.225 0.000 1.370 vertex -0.173 0.000 1.400 endloop endfacet
facet normal -0.496 0.133 0.858 outer loop vertex -0.195 0.112 1.370 vertex -0.173 0.000 1.400 vertex -0.149 0.086 1.400 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.149 0.086 1.400 vertex -0.173 0.000 1.400 vertex -0.172 0.000 1.340 endloop endfacet
facet normal 0.966 -0.259 0.000 outer loop vertex -0.149 0.086 1.400 vertex -0.172 0.000 1.340 vertex -0.149 0.086 1.340 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.149 0.086 1.340 vertex -0.172 0.000 1.340 vertex -0.225 0.000 1.370 endloop endfacet
facet normal -0.496 0.133 -0.858 outer loop vertex -0.149 0.086 1.340 vertex -0.225 0.000 1.370 vertex -0.195 0.112 1.370 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.225 0.000 1.370 vertex -0.195 -0.112 1.370 vertex -0.149 -0.086 1.400 endloop endfacet
facet normal -0.496 -0.133 0.858 outer loop vertex -0.225 0.000 1.370 vertex -0.149 -0.086 1.400 vertex -0.173 0.000 1.400 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.173 0.000 1.400 vertex -0.149 -0.086 1.400 vertex -0.149 -0.086 1.340 endloop endfacet
facet normal 0.966 0.259 0.000 outer loop vertex -0.173 0.000 1.400 vertex -0.149 -0.086 1.340 vertex -0.172 0.000 1.340 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.172 0.000 1.340 vertex -0.149 -0.086 1.340 vertex -0.195 -0.112 1.370 endloop endfacet
facet normal -0.496 -0.133 -0.858 outer loop vertex -0.172 0.000 1.340 vertex -0.195 -0.112 1.370 vertex -0.225 0.000 1.370 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.195 -0.112 1.370 vertex -0.113 -0.195 1.370 vertex -0.086 -0.149 1.400 endloop endfacet
facet normal -0.363 -0.363 0.858 outer loop vertex -0.195 -0.112 1.370 vertex -0.086 -0.149 1.400 vertex -0.149 -0.086 1.400 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.149 -0.086 1.400 vertex -0.086 -0.149 1.400 vertex -0.086 -0.149 1.340 endloop endfacet
facet normal 0.707 0.707 0.000 outer loop vertex -0.149 -0.086 1.400 vertex -0.086 -0.149 1.340 vertex -0.149 -0.086 1.340 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.149 -0.086 1.340 vertex -0.086 -0.149 1.340 vertex -0.113 -0.195 1.370 endloop endfacet
facet normal -0.363 -0.363 -0.858 outer loop vertex -0.149 -0.086 1.340 vertex -0.113 -0.195 1.370 vertex -0.195 -0.112 1.370 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.113 -0.195 1.370 vertex -0.000 -0.225 1.370 vertex -0.000 -0.173 1.400 endloop endfacet
facet normal -0.133 -0.496 0.858 outer loop vertex -0.113 -0.195 1.370 vertex -0.000 -0.173 1.400 vertex -0.086 -0.149 1.400 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.086 -0.149 1.400 vertex -0.000 -0.173 1.400 vertex -0.000 -0.172 1.340 endloop endfacet
facet normal 0.259 0.966 0.000 outer loop vertex -0.086 -0.149 1.400 vertex -0.000 -0.172 1.340 vertex -0.086 -0.149 1.340 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.086 -0.149 1.340 vertex -0.000 -0.172 1.340 vertex -0.000 -0.225 1.370 endloop endfacet
facet normal -0.133 -0.496 -0.858 outer loop vertex -0.086 -0.149 1.340 vertex -0.000 -0.225 1.370 vertex -0.113 -0.195 1.370 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.225 1.370 vertex 0.113 -0.195 1.370 vertex 0.086 -0.149 1.400 endloop endfacet
facet normal 0.133 -0.496 0.858 outer loop vertex -0.000 -0.225 1.370 vertex 0.086 -0.149 1.400 vertex -0.000 -0.173 1.400 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.173 1.400 vertex 0.086 -0.149 1.400 vertex 0.086 -0.149 1.340 endloop endfacet
facet normal -0.259 0.966 0.000 outer loop vertex -0.000 -0.173 1.400 vertex 0.086 -0.149 1.340 vertex -0.000 -0.172 1.340 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.172 1.340 vertex 0.086 -0.149 1.340 vertex 0.113 -0.195 1.370 endloop endfacet
facet normal 0.133 -0.496 -0.858 outer loop vertex -0.000 -0.172 1.340 vertex 0.113 -0.195 1.370 vertex -0.000 -0.225 1.370 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.113 -0.195 1.370 vertex 0.195 -0.113 1.370 vertex 0.149 -0.086 1.400 endloop endfacet
facet normal 0.363 -0.363 0.858 outer loop vertex 0.113 -0.195 1.370 vertex 0.149 -0.086 1.400 vertex 0.086 -0.149 1.400 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.086 -0.149 1.400 vertex 0.149 -0.086 1.400 vertex 0.149 -0.086 1.340 endloop endfacet
facet normal -0.707 0.707 0.000 outer loop vertex 0.086 -0.149 1.400 vertex 0.149 -0.086 1.340 vertex 0.086 -0.149 1.340 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.086 -0.149 1.340 vertex 0.149 -0.086 1.340 vertex 0.195 -0.113 1.370 endloop endfacet
facet normal 0.363 -0.363 -0.858 outer loop vertex 0.086 -0.149 1.340 vertex 0.195 -0.113 1.370 vertex 0.113 -0.195 1.370 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.195 -0.113 1.370 vertex 0.225 0.000 1.370 vertex 0.173 0.000 1.400 endloop endfacet
facet normal 0.496 -0.133 0.858 outer loop vertex 0.195 -0.113 1.370 vertex 0.173 0.000 1.400 vertex 0.149 -0.086 1.400 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.149 -0.086 1.400 vertex 0.173 0.000 1.400 vertex 0.172 0.000 1.340 endloop endfacet
facet normal -0.966 0.259 0.000 outer loop vertex 0.149 -0.086 1.400 vertex 0.172 0.000 1.340 vertex 0.149 -0.086 1.340 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.149 -0.086 1.340 vertex 0.172 0.000 1.340 vertex 0.225 0.000 1.370 endloop endfacet
facet normal 0.496 -0.133 -0.858 outer loop vertex 0.149 -0.086 1.340 vertex 0.225 0.000 1.370 vertex 0.195 -0.113 1.370 endloop endfacet
facet normal 0.156 0.031 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.222 0.000 2.925 vertex 0.206 0.085 2.925 endloop endfacet
facet normal 0.133 0.089 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.206 0.085 2.925 vertex 0.157 0.157 2.925 endloop endfacet
facet normal 0.089 0.133 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.157 0.157 2.925 vertex 0.085 0.206 2.925 endloop endfacet
facet normal 0.031 0.156 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.085 0.206 2.925 vertex 0.000 0.222 2.925 endloop endfacet
facet normal -0.031 0.156 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.000 0.222 2.925 vertex -0.085 0.206 2.925 endloop endfacet
facet normal -0.089 0.133 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.085 0.206 2.925 vertex -0.157 0.157 2.925 endloop endfacet
facet normal -0.133 0.089 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.157 0.157 2.925 vertex -0.206 0.085 2.925 endloop endfacet
facet normal -0.156 0.031 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.206 0.085 2.925 vertex -0.222 0.000 2.925 endloop endfacet
facet normal -0.156 -0.031 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.222 0.000 2.925 vertex -0.206 -0.085 2.925 endloop endfacet
facet normal -0.133 -0.089 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.206 -0.085 2.925 vertex -0.157 -0.157 2.925 endloop endfacet
facet normal -0.089 -0.133 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.157 -0.157 2.925 vertex -0.085 -0.206 2.925 endloop endfacet
facet normal -0.031 -0.156 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.085 -0.206 2.925 vertex -0.000 -0.222 2.925 endloop endfacet
facet normal 0.031 -0.156 0.987 outer loop vertex 0.000 0.000 2.960 vertex -0.000 -0.222 2.925 vertex 0.085 -0.206 2.925 endloop endfacet
facet normal 0.089 -0.133 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.085 -0.206 2.925 vertex 0.157 -0.157 2.925 endloop endfacet
facet normal 0.133 -0.089 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.157 -0.157 2.925 vertex 0.206 -0.085 2.925 endloop endfacet
facet normal 0.156 -0.031 0.987 outer loop vertex 0.000 0.000 2.960 vertex 0.206 -0.085 2.925 vertex 0.222 0.000 2.925 endloop endfacet
facet normal 0.452 0.090 0.887 outer loop vertex 0.222 0.000 2.925 vertex 0.423 0.000 2.822 vertex 0.391 0.162 2.822 endloop endfacet
facet normal 0.452 0.090 0.887 outer loop vertex 0.222 0.000 2.925 vertex 0.391 0.162 2.822 vertex 0.206 0.085 2.925 endloop endfacet
facet normal 0.383 0.256 0.887 outer loop vertex 0.206 0.085 2.925 vertex 0.391 0.162 2.822 vertex 0.299 0.299 2.822 endloop endfacet
facet normal 0.383 0.256 0.887 outer loop vertex 0.206 0.085 2.925 vertex 0.299 0.299 2.822 vertex 0.157 0.157 2.925 endloop endfacet
facet normal 0.256 0.383 0.887 outer loop vertex 0.157 0.157 2.925 vertex 0.299 0.299 2.822 vertex 0.162 0.391 2.822 endloop endfacet
facet normal 0.256 0.383 0.887 outer loop vertex 0.157 0.157 2.925 vertex 0.162 0.391 2.822 vertex 0.085 0.206 2.925 endloop endfacet
facet normal 0.090 0.452 0.887 outer loop vertex 0.085 0.206 2.925 vertex 0.162 0.391 2.822 vertex 0.000 0.423 2.822 endloop endfacet
facet normal 0.090 0.452 0.887 outer loop vertex 0.085 0.206 2.925 vertex 0.000 0.423 2.822 vertex 0.000 0.222 2.925 endloop endfacet
facet normal -0.090 0.452 0.887 outer loop vertex 0.000 0.222 2.925 vertex 0.000 0.423 2.822 vertex -0.162 0.391 2.822 endloop endfacet
facet normal -0.090 0.452 0.887 outer loop vertex 0.000 0.222 2.925 vertex -0.162 0.391 2.822 vertex -0.085 0.206 2.925 endloop endfacet
facet normal -0.256 0.383 0.887 outer loop vertex -0.085 0.206 2.925 vertex -0.162 0.391 2.822 vertex -0.299 0.299 2.822 endloop endfacet
facet normal -0.256 0.383 0.887 outer loop vertex -0.085 0.206 2.925 vertex -0.299 0.299 2.822 vertex -0.157 0.157 2.925 endloop endfacet
facet normal -0.383 0.256 0.887 outer loop vertex -0.157 0.157 2.925 vertex -0.299 0.299 2.822 vertex -0.391 0.162 2.822 endloop endfacet
facet normal -0.383 0.256 0.887 outer loop vertex -0.157 0.157 2.925 vertex -0.391 0.162 2.822 vertex -0.206 0.085 2.925 endloop endfacet
facet normal -0.452 0.090 0.887 outer loop vertex -0.206 0.085 2.925 vertex -0.391 0.162 2.822 vertex -0.423 0.000 2.822 endloop endfacet
facet normal -0.452 0.090 0.887 outer loop vertex -0.206 0.085 2.925 vertex -0.423 0.000 2.822 vertex -0.222 0.000 2.925 endloop endfacet
facet normal -0.452 -0.090 0.887 outer loop vertex -0.222 0.000 2.925 vertex -0.423 0.000 2.822 vertex -0.391 -0.162 2.822 endloop endfacet
facet normal -0.452 -0.090 0.887 outer loop vertex -0.222 0.000 2.925 vertex -0.391 -0.162 2.822 vertex -0.206 -0.085 2.925 endloop endfacet
facet normal -0.383 -0.256 0.887 outer loop vertex -0.206 -0.085 2.925 vertex -0.391 -0.162 2.822 vertex -0.299 -0.299 2.822 endloop endfacet
facet normal -0.383 -0.256 0.887 outer loop vertex -0.206 -0.085 2.925 vertex -0.299 -0.299 2.822 vertex -0.157 -0.157 2.925 endloop endfacet
facet normal -0.256 -0.383 0.887 outer loop vertex -0.157 -0.157 2.925 vertex -0.299 -0.299 2.822 vertex -0.162 -0.391 2.822 endloop endfacet
facet normal -0.256 -0.383 0.887 outer loop vertex -0.157 -0.157 2.925 vertex -0.162 -0.391 2.822 vertex -0.085 -0.206 2.925 endloop endfacet
facet normal -0.090 -0.452 0.887 outer loop vertex -0.085 -0.206 2.925 vertex -0.162 -0.391 2.822 vertex -0.000 -0.423 2.822 endloop endfacet
facet normal -0.090 -0.452 0.887 outer loop vertex -0.085 -0.206 2.925 vertex -0.000 -0.423 2.822 vertex -0.000 -0.222 2.925 endloop endfacet
facet normal 0.090 -0.452 0.887 outer loop vertex -0.000 -0.222 2.925 vertex -0.000 -0.423 2.822 vertex 0.162 -0.391 2.822 endloop endfacet
facet normal 0.090 -0.452 0.887 outer loop vertex -0.000 -0.222 2.925 vertex 0.162 -0.391 2.822 vertex 0.085 -0.206 2.925 endloop endfacet
facet normal 0.256 -0.383 0.887 outer loop vertex 0.085 -0.206 2.925 vertex 0.162 -0.391 2.822 vertex 0.299 -0.299 2.822 endloop endfacet
facet normal 0.256 -0.383 0.887 outer loop vertex 0.085 -0.206 2.925 vertex 0.299 -0.299 2.822 vertex 0.157 -0.157 2.925 endloop endfacet
facet normal 0.383 -0.256 0.887 outer loop vertex 0.157 -0.157 2.925 vertex 0.299 -0.299 2.822 vertex 0.391 -0.162 2.822 endloop endfacet
facet normal 0.383 -0.256 0.887 outer loop vertex 0.157 -0.157 2.925 vertex 0.391 -0.162 2.822 vertex 0.206 -0.085 2.925 endloop endfacet
facet normal 0.452 -0.090 0.887 outer loop vertex 0.206 -0.085 2.925 vertex 0.391 -0.162 2.822 vertex 0.423 0.000 2.822 endloop endfacet
facet normal 0.452 -0.090 0.887 outer loop vertex 0.206 -0.085 2.925 vertex 0.423 0.000 2.822 vertex 0.222 0.000 2.925 endloop endfacet
facet normal 0.700 0.139 0.700 outer loop vertex 0.423 0.000 2.822 vertex 0.582 0.000 2.663 vertex 0.538 0.223 2.663 endloop endfacet
facet normal 0.700 0.139 0.700 outer loop vertex 0.423 0.000 2.822 vertex 0.538 0.223 2.663 vertex 0.391 0.162 2.822 endloop endfacet
facet normal 0.594 0.397 0.700 outer loop vertex 0.391 0.162 2.822 vertex 0.538 0.223 2.663 vertex 0.412 0.412 2.663 endloop endfacet
facet normal 0.594 0.397 0.700 outer loop vertex 0.391 0.162 2.822 vertex 0.412 0.412 2.663 vertex 0.299 0.299 2.822 endloop endfacet
facet normal 0.397 0.594 0.700 outer loop vertex 0.299 0.299 2.822 vertex 0.412 0.412 2.663 vertex 0.223 0.538 2.663 endloop endfacet
facet normal 0.397 0.594 0.700 outer loop vertex 0.299 0.299 2.822 vertex 0.223 0.538 2.663 vertex 0.162 0.391 2.822 endloop endfacet
facet normal 0.139 0.700 0.700 outer loop vertex 0.162 0.391 2.822 vertex 0.223 0.538 2.663 vertex 0.000 0.582 2.663 endloop endfacet
facet normal 0.139 0.700 0.700 outer loop vertex 0.162 0.391 2.822 vertex 0.000 0.582 2.663 vertex 0.000 0.423 2.822 endloop endfacet
facet normal -0.139 0.700 0.700 outer loop vertex 0.000 0.423 2.822 vertex 0.000 0.582 2.663 vertex -0.223 0.538 2.663 endloop endfacet
facet normal -0.139 0.700 0.700 outer loop vertex 0.000 0.423 2.822 vertex -0.223 0.538 2.663 vertex -0.162 0.391 2.822 endloop endfacet
facet normal -0.397 0.594 0.700 outer loop vertex -0.162 0.391 2.822 vertex -0.223 0.538 2.663 vertex -0.412 0.412 2.663 endloop endfacet
facet normal -0.397 0.594 0.700 outer loop vertex -0.162 0.391 2.822 vertex -0.412 0.412 2.663 vertex -0.299 0.299 2.822 endloop endfacet
facet normal -0.594 0.397 0.700 outer loop vertex -0.299 0.299 2.822 vertex -0.412 0.412 2.663 vertex -0.538 0.223 2.663 endloop endfacet
facet normal -0.594 0.397 0.700 outer loop vertex -0.299 0.299 2.822 vertex -0.538 0.223 2.663 vertex -0.391 0.162 2.822 endloop endfacet
facet normal -0.700 0.139 0.700 outer loop vertex -0.391 0.162 2.822 vertex -0.538 0.223 2.663 vertex -0.582 0.000 2.663 endloop endfacet
facet normal -0.700 0.139 0.700 outer loop vertex -0.391 0.162 2.822 vertex -0.582 0.000 2.663 vertex -0.423 0.000 2.822 endloop endfacet
facet normal -0.700 -0.139 0.700 outer loop vertex -0.423 0.000 2.822 vertex -0.582 0.000 2.663 vertex -0.538 -0.223 2.663 endloop endfacet
facet normal -0.700 -0.139 0.700 outer loop vertex -0.423 0.000 2.822 vertex -0.538 -0.223 2.663 vertex -0.391 -0.162 2.822 endloop endfacet
facet normal -0.594 -0.397 0.700 outer loop vertex -0.391 -0.162 2.822 vertex -0.538 -0.223 2.663 vertex -0.412 -0.412 2.663 endloop endfacet
facet normal -0.594 -0.397 0.700 outer loop vertex -0.391 -0.162 2.822 vertex -0.412 -0.412 2.663 vertex -0.299 -0.299 2.822 endloop endfacet
facet normal -0.397 -0.594 0.700 outer loop vertex -0.299 -0.299 2.822 vertex -0.412 -0.412 2.663 vertex -0.223 -0.538 2.663 endloop endfacet
facet normal -0.397 -0.594 0.700 outer loop vertex -0.299 -0.299 2.822 vertex -0.223 -0.538 2.663 vertex -0.162 -0.391 2.822 endloop endfacet
facet normal -0.139 -0.700 0.700 outer loop vertex -0.162 -0.391 2.822 vertex -0.223 -0.538 2.663 vertex -0.000 -0.582 2.663 endloop endfacet
facet normal -0.139 -0.700 0.700 outer loop vertex -0.162 -0.391 2.822 vertex -0.000 -0.582 2.663 vertex -0.000 -0.423 2.822 endloop endfacet
facet normal 0.139 -0.700 0.700 outer loop vertex -0.000 -0.423 2.822 vertex -0.000 -0.582 2.663 vertex 0.223 -0.538 2.663 endloop endfacet
facet normal 0.139 -0.700 0.700 outer loop vertex -0.000 -0.423 2.822 vertex 0.223 -0.538 2.663 vertex 0.162 -0.391 2.822 endloop endfacet
facet normal 0.397 -0.594 0.700 outer loop vertex 0.162 -0.391 2.822 vertex 0.223 -0.538 2.663 vertex 0.412 -0.412 2.663 endloop endfacet
facet normal 0.397 -0.594 0.700 outer loop vertex 0.162 -0.391 2.822 vertex 0.412 -0.412 2.663 vertex 0.299 -0.299 2.822 endloop endfacet
facet normal 0.594 -0.397 0.700 outer loop vertex 0.299 -0.299 2.822 vertex 0.412 -0.412 2.663 vertex 0.538 -0.223 2.663 endloop endfacet
facet normal 0.594 -0.397 0.700 outer loop vertex 0.299 -0.299 2.822 vertex 0.538 -0.223 2.663 vertex 0.391 -0.162 2.822 endloop endfacet
facet normal 0.700 -0.139 0.700 outer loop vertex 0.391 -0.162 2.822 vertex 0.538 -0.223 2.663 vertex 0.582 0.000 2.663 endloop endfacet
facet normal 0.700 -0.139 0.700 outer loop vertex 0.391 -0.162 2.822 vertex 0.582 0.000 2.663 vertex 0.423 0.000 2.822 endloop endfacet
facet normal 0.877 0.175 0.447 outer loop vertex 0.582 0.000 2.663 vertex 0.685 0.000 2.462 vertex 0.633 0.262 2.462 endloop endfacet
facet normal 0.877 0.175 0.447 outer loop vertex 0.582 0.000 2.663 vertex 0.633 0.262 2.462 vertex 0.538 0.223 2.663 endloop endfacet
facet normal 0.744 0.497 0.447 outer loop vertex 0.538 0.223 2.663 vertex 0.633 0.262 2.462 vertex 0.484 0.484 2.462 endloop endfacet
facet normal 0.744 0.497 0.447 outer loop vertex 0.538 0.223 2.663 vertex 0.484 0.484 2.462 vertex 0.412 0.412 2.663 endloop endfacet
facet normal 0.497 0.744 0.447 outer loop vertex 0.412 0.412 2.663 vertex 0.484 0.484 2.462 vertex 0.262 0.633 2.462 endloop endfacet
facet normal 0.497 0.744 0.447 outer loop vertex 0.412 0.412 2.663 vertex 0.262 0.633 2.462 vertex 0.223 0.538 2.663 endloop endfacet
facet normal 0.175 0.877 0.447 outer loop vertex 0.223 0.538 2.663 vertex 0.262 0.633 2.462 vertex 0.000 0.685 2.462 endloop endfacet
facet normal 0.175 0.877 0.447 outer loop vertex 0.223 0.538 2.663 vertex 0.000 0.685 2.462 vertex 0.000 0.582 2.663 endloop endfacet
facet normal -0.175 0.877 0.447 outer loop vertex 0.000 0.582 2.663 vertex 0.000 0.685 2.462 vertex -0.262 0.633 2.462 endloop endfacet
facet normal -0.175 0.877 0.447 outer loop vertex 0.000 0.582 2.663 vertex -0.262 0.633 2.462 vertex -0.223 0.538 2.663 endloop endfacet
facet normal -0.497 0.744 0.447 outer loop vertex -0.223 0.538 2.663 vertex -0.262 0.633 2.462 vertex -0.484 0.484 2.462 endloop endfacet
facet normal -0.497 0.744 0.447 outer loop vertex -0.223 0.538 2.663 vertex -0.484 0.484 2.462 vertex -0.412 0.412 2.663 endloop endfacet
facet normal -0.744 0.497 0.447 outer loop vertex -0.412 0.412 2.663 vertex -0.484 0.484 2.462 vertex -0.633 0.262 2.462 endloop endfacet
facet normal -0.744 0.497 0.447 outer loop vertex -0.412 0.412 2.663 vertex -0.633 0.262 2.462 vertex -0.538 0.223 2.663 endloop endfacet
facet normal -0.877 0.175 0.447 outer loop vertex -0.538 0.223 2.663 vertex -0.633 0.262 2.462 vertex -0.685 0.000 2.462 endloop endfacet
facet normal -0.877 0.175 0.447 outer loop vertex -0.538 0.223 2.663 vertex -0.685 0.000 2.462 vertex -0.582 0.000 2.663 endloop endfacet
facet normal -0.877 -0.175 0.447 outer loop vertex -0.582 0.000 2.663 vertex -0.685 0.000 2.462 vertex -0.633 -0.262 2.462 endloop endfacet
facet normal -0.877 -0.175 0.447 outer loop vertex -0.582 0.000 2.663 vertex -0.633 -0.262 2.462 vertex -0.538 -0.223 2.663 endloop endfacet
facet normal -0.744 -0.497 0.447 outer loop vertex -0.538 -0.223 2.663 vertex -0.633 -0.262 2.462 vertex -0.484 -0.484 2.462 endloop endfacet
facet normal -0.744 -0.497 0.447 outer loop vertex -0.538 -0.223 2.663 vertex -0.484 -0.484 2.462 vertex -0.412 -0.412 2.663 endloop endfacet
facet normal -0.497 -0.744 0.447 outer loop vertex -0.412 -0.412 2.663 vertex -0.484 -0.484 2.462 vertex -0.262 -0.633 2.462 endloop endfacet
facet normal -0.497 -0.744 0.447 outer loop vertex -0.412 -0.412 2.663 vertex -0.262 -0.633 2.462 vertex -0.223 -0.538 2.663 endloop endfacet
facet normal -0.175 -0.877 0.447 outer loop vertex -0.223 -0.538 2.663 vertex -0.262 -0.633 2.462 vertex -0.000 -0.685 2.462 endloop endfacet
facet normal -0.175 -0.877 0.447 outer loop vertex -0.223 -0.538 2.663 vertex -0.000 -0.685 2.462 vertex -0.000 -0.582 2.663 endloop endfacet
facet normal 0.175 -0.877 0.447 outer loop vertex -0.000 -0.582 2.663 vertex -0.000 -0.685 2.462 vertex 0.262 -0.633 2.462 endloop endfacet
facet normal 0.175 -0.877 0.447 outer loop vertex -0.000 -0.582 2.663 vertex 0.262 -0.633 2.462 vertex 0.223 -0.538 2.663 endloop endfacet
facet normal 0.497 -0.744 0.447 outer loop vertex 0.223 -0.538 2.663 vertex 0.262 -0.633 2.462 vertex 0.484 -0.484 2.462 endloop endfacet
facet normal 0.497 -0.744 0.447 outer loop vertex 0.223 -0.538 2.663 vertex 0.484 -0.484 2.462 vertex 0.412 -0.412 2.663 endloop endfacet
facet normal 0.744 -0.497 0.447 outer loop vertex 0.412 -0.412 2.663 vertex 0.484 -0.484 2.462 vertex 0.633 -0.262 2.462 endloop endfacet
facet normal 0.744 -0.497 0.447 outer loop vertex 0.412 -0.412 2.663 vertex 0.633 -0.262 2.462 vertex 0.538 -0.223 2.663 endloop endfacet
facet normal 0.877 -0.175 0.447 outer loop vertex 0.538 -0.223 2.663 vertex 0.633 -0.262 2.462 vertex 0.685 0.000 2.462 endloop endfacet
facet normal 0.877 -0.175 0.447 outer loop vertex 0.538 -0.223 2.663 vertex 0.685 0.000 2.462 vertex 0.582 0.000 2.663 endloop endfacet
facet normal 0.969 0.193 0.154 outer loop vertex 0.685 0.000 2.462 vertex 0.720 0.000 2.240 vertex 0.665 0.276 2.240 endloop endfacet
facet normal 0.969 0.193 0.154 outer loop vertex 0.685 0.000 2.462 vertex 0.665 0.276 2.240 vertex 0.633 0.262 2.462 endloop endfacet
facet normal 0.822 0.549 0.154 outer loop vertex 0.633 0.262 2.462 vertex 0.665 0.276 2.240 vertex 0.509 0.509 2.240 endloop endfacet
facet normal 0.822 0.549 0.154 outer loop vertex 0.633 0.262 2.462 vertex 0.509 0.509 2.240 vertex 0.484 0.484 2.462 endloop endfacet
facet normal 0.549 0.822 0.154 outer loop vertex 0.484 0.484 2.462 vertex 0.509 0.509 2.240 vertex 0.276 0.665 2.240 endloop endfacet
facet normal 0.549 0.822 0.154 outer loop vertex 0.484 0.484 2.462 vertex 0.276 0.665 2.240 vertex 0.262 0.633 2.462 endloop endfacet
facet normal 0.193 0.969 0.154 outer loop vertex 0.262 0.633 2.462 vertex 0.276 0.665 2.240 vertex 0.000 0.720 2.240 endloop endfacet
facet normal 0.193 0.969 0.154 outer loop vertex 0.262 0.633 2.462 vertex 0.000 0.720 2.240 vertex 0.000 0.685 2.462 endloop endfacet
facet normal -0.193 0.969 0.154 outer loop vertex 0.000 0.685 2.462 vertex 0.000 0.720 2.240 vertex -0.276 0.665 2.240 endloop endfacet
facet normal -0.193 0.969 0.154 outer loop vertex 0.000 0.685 2.462 vertex -0.276 0.665 2.240 vertex -0.262 0.633 2.462 endloop endfacet
facet normal -0.549 0.822 0.154 outer loop vertex -0.262 0.633 2.462 vertex -0.276 0.665 2.240 vertex -0.509 0.509 2.240 endloop endfacet
facet normal -0.549 0.822 0.154 outer loop vertex -0.262 0.633 2.462 vertex -0.509 0.509 2.240 vertex -0.484 0.484 2.462 endloop endfacet
facet normal -0.822 0.549 0.154 outer loop vertex -0.484 0.484 2.462 vertex -0.509 0.509 2.240 vertex -0.665 0.276 2.240 endloop endfacet
facet normal -0.822 0.549 0.154 outer loop vertex -0.484 0.484 2.462 vertex -0.665 0.276 2.240 vertex -0.633 0.262 2.462 endloop endfacet
facet normal -0.969 0.193 0.154 outer loop vertex -0.633 0.262 2.462 vertex -0.665 0.276 2.240 vertex -0.720 0.000 2.240 endloop endfacet
facet normal -0.969 0.193 0.154 outer loop vertex -0.633 0.262 2.462 vertex -0.720 0.000 2.240 vertex -0.685 0.000 2.462 endloop endfacet
facet normal -0.969 -0.193 0.154 outer loop vertex -0.685 0.000 2.462 vertex -0.720 0.000 2.240 vertex -0.665 -0.276 2.240 endloop endfacet
facet normal -0.969 -0.193 0.154 outer loop vertex -0.685 0.000 2.462 vertex -0.665 -0.276 2.240 vertex -0.633 -0.262 2.462 endloop endfacet
facet normal -0.822 -0.549 0.154 outer loop vertex -0.633 -0.262 2.462 vertex -0.665 -0.276 2.240 vertex -0.509 -0.509 2.240 endloop endfacet
facet normal -0.822 -0.549 0.154 outer loop vertex -0.633 -0.262 2.462 vertex -0.509 -0.509 2.240 vertex -0.484 -0.484 2.462 endloop endfacet
facet normal -0.549 -0.822 0.154 outer loop vertex -0.484 -0.484 2.462 vertex -0.509 -0.509 2.240 vertex -0.276 -0.665 2.240 endloop endfacet
facet normal -0.549 -0.822 0.154 outer loop vertex -0.484 -0.484 2.462 vertex -0.276 -0.665 2.240 vertex -0.262 -0.633 2.462 endloop endfacet
facet normal -0.193 -0.969 0.154 outer loop vertex -0.262 -0.633 2.462 vertex -0.276 -0.665 2.240 vertex -0.000 -0.720 2.240 endloop endfacet
facet normal -0.193 -0.969 0.154 outer loop vertex -0.262 -0.633 2.462 vertex -0.000 -0.720 2.240 vertex -0.000 -0.685 2.462 endloop endfacet
facet normal 0.193 -0.969 0.154 outer loop vertex -0.000 -0.685 2.462 vertex -0.000 -0.720 2.240 vertex 0.276 -0.665 2.240 endloop endfacet
facet normal 0.193 -0.969 0.154 outer loop vertex -0.000 -0.685 2.462 vertex 0.276 -0.665 2.240 vertex 0.262 -0.633 2.462 endloop endfacet
facet normal 0.549 -0.822 0.154 outer loop vertex 0.262 -0.633 2.462 vertex 0.276 -0.665 2.240 vertex 0.509 -0.509 2.240 endloop endfacet
facet normal 0.549 -0.822 0.154 outer loop vertex 0.262 -0.633 2.462 vertex 0.509 -0.509 2.240 vertex 0.484 -0.484 2.462 endloop endfacet
facet normal 0.822 -0.549 0.154 outer loop vertex 0.484 -0.484 2.462 vertex 0.509 -0.509 2.240 vertex 0.665 -0.276 2.240 endloop endfacet
facet normal 0.822 -0.549 0.154 outer loop vertex 0.484 -0.484 2.462 vertex 0.665 -0.276 2.240 vertex 0.633 -0.262 2.462 endloop endfacet
facet normal 0.969 -0.193 0.154 outer loop vertex 0.633 -0.262 2.462 vertex 0.665 -0.276 2.240 vertex 0.720 0.000 2.240 endloop endfacet
facet normal 0.969 -0.193 0.154 outer loop vertex 0.633 -0.262 2.462 vertex 0.720 0.000 2.240 vertex 0.685 0.000 2.462 endloop endfacet
facet normal 0.969 0.193 -0.154 outer loop vertex 0.720 0.000 2.240 vertex 0.685 0.000 2.018 vertex 0.633 0.262 2.018 endloop endfacet
facet normal 0.969 0.193 -0.154 outer loop vertex 0.720 0.000 2.240 vertex 0.633 0.262 2.018 vertex 0.665 0.276 2.240 endloop endfacet
facet normal 0.822 0.549 -0.154 outer loop vertex 0.665 0.276 2.240 vertex 0.633 0.262 2.018 vertex 0.484 0.484 2.018 endloop endfacet
facet normal 0.822 0.549 -0.154 outer loop vertex 0.665 0.276 2.240 vertex 0.484 0.484 2.018 vertex 0.509 0.509 2.240 endloop endfacet
facet normal 0.549 0.822 -0.154 outer loop vertex 0.509 0.509 2.240 vertex 0.484 0.484 2.018 vertex 0.262 0.633 2.018 endloop endfacet
facet normal 0.549 0.822 -0.154 outer loop vertex 0.509 0.509 2.240 vertex 0.262 0.633 2.018 vertex 0.276 0.665 2.240 endloop endfacet
facet normal 0.193 0.969 -0.154 outer loop vertex 0.276 0.665 2.240 vertex 0.262 0.633 2.018 vertex 0.000 0.685 2.018 endloop endfacet
facet normal 0.193 0.969 -0.154 outer loop vertex 0.276 0.665 2.240 vertex 0.000 0.685 2.018 vertex 0.000 0.720 2.240 endloop endfacet
facet normal -0.193 0.969 -0.154 outer loop vertex 0.000 0.720 2.240 vertex 0.000 0.685 2.018 vertex -0.262 0.633 2.018 endloop endfacet
facet normal -0.193 0.969 -0.154 outer loop vertex 0.000 0.720 2.240 vertex -0.262 0.633 2.018 vertex -0.276 0.665 2.240 endloop endfacet
facet normal -0.549 0.822 -0.154 outer loop vertex -0.276 0.665 2.240 vertex -0.262 0.633 2.018 vertex -0.484 0.484 2.018 endloop endfacet
facet normal -0.549 0.822 -0.154 outer loop vertex -0.276 0.665 2.240 vertex -0.484 0.484 2.018 vertex -0.509 0.509 2.240 endloop endfacet
facet normal -0.822 0.549 -0.154 outer loop vertex -0.509 0.509 2.240 vertex -0.484 0.484 2.018 vertex -0.633 0.262 2.018 endloop endfacet
facet normal -0.822 0.549 -0.154 outer loop vertex -0.509 0.509 2.240 vertex -0.633 0.262 2.018 vertex -0.665 0.276 2.240 endloop endfacet
facet normal -0.969 0.193 -0.154 outer loop vertex -0.665 0.276 2.240 vertex -0.633 0.262 2.018 vertex -0.685 0.000 2.018 endloop endfacet
facet normal -0.969 0.193 -0.154 outer loop vertex -0.665 0.276 2.240 vertex -0.685 0.000 2.018 vertex -0.720 0.000 2.240 endloop endfacet
facet normal -0.969 -0.193 -0.154 outer loop vertex -0.720 0.000 2.240 vertex -0.685 0.000 2.018 vertex -0.633 -0.262 2.018 endloop endfacet
facet normal -0.969 -0.193 -0.154 outer loop vertex -0.720 0.000 2.240 vertex -0.633 -0.262 2.018 vertex -0.665 -0.276 2.240 endloop endfacet
facet normal -0.822 -0.549 -0.154 outer loop vertex -0.665 -0.276 2.240 vertex -0.633 -0.262 2.018 vertex -0.484 -0.484 2.018 endloop endfacet
facet normal -0.822 -0.549 -0.154 outer loop vertex -0.665 -0.276 2.240 vertex -0.484 -0.484 2.018 vertex -0.509 -0.509 2.240 endloop endfacet
facet normal -0.549 -0.822 -0.154 outer loop vertex -0.509 -0.509 2.240 vertex -0.484 -0.484 2.018 vertex -0.262 -0.633 2.018 endloop endfacet
facet normal -0.549 -0.822 -0.154 outer loop vertex -0.509 -0.509 2.240 vertex -0.262 -0.633 2.018 vertex -0.276 -0.665 2.240 endloop endfacet
facet normal -0.193 -0.969 -0.154 outer loop vertex -0.276 -0.665 2.240 vertex -0.262 -0.633 2.018 vertex -0.000 -0.685 2.018 endloop endfacet
facet normal -0.193 -0.969 -0.154 outer loop vertex -0.276 -0.665 2.240 vertex -0.000 -0.685 2.018 vertex -0.000 -0.720 2.240 endloop endfacet
facet normal 0.193 -0.969 -0.154 outer loop vertex -0.000 -0.720 2.240 vertex -0.000 -0.685 2.018 vertex 0.262 -0.633 2.018 endloop endfacet
facet normal 0.193 -0.969 -0.154 outer loop vertex -0.000 -0.720 2.240 vertex 0.262 -0.633 2.018 vertex 0.276 -0.665 2.240 endloop endfacet
facet normal 0.549 -0.822 -0.154 outer loop vertex 0.276 -0.665 2.240 vertex 0.262 -0.633 2.018 vertex 0.484 -0.484 2.018 endloop endfacet
facet normal 0.549 -0.822 -0.154 outer loop vertex 0.276 -0.665 2.240 vertex 0.484 -0.484 2.018 vertex 0.509 -0.509 2.240 endloop endfacet
facet normal 0.822 -0.549 -0.154 outer loop vertex 0.509 -0.509 2.240 vertex 0.484 -0.484 2.018 vertex 0.633 -0.262 2.018 endloop endfacet
facet normal 0.822 -0.549 -0.154 outer loop vertex 0.509 -0.509 2.240 vertex 0.633 -0.262 2.018 vertex 0.665 -0.276 2.240 endloop endfacet
facet normal 0.969 -0.193 -0.154 outer loop vertex 0.665 -0.276 2.240 vertex 0.633 -0.262 2.018 vertex 0.685 0.000 2.018 endloop endfacet
facet normal 0.969 -0.193 -0.154 outer loop vertex 0.665 -0.276 2.240 vertex 0.685 0.000 2.018 vertex 0.720 0.000 2.240 endloop endfacet
facet normal 0.877 0.175 -0.447 outer loop vertex 0.685 0.000 2.018 vertex 0.582 0.000 1.817 vertex 0.538 0.223 1.817 endloop endfacet
facet normal 0.877 0.175 -0.447 outer loop vertex 0.685 0.000 2.018 vertex 0.538 0.223 1.817 vertex 0.633 0.262 2.018 endloop endfacet
facet normal 0.744 0.497 -0.447 outer loop vertex 0.633 0.262 2.018 vertex 0.538 0.223 1.817 vertex 0.412 0.412 1.817 endloop endfacet
facet normal 0.744 0.497 -0.447 outer loop vertex 0.633 0.262 2.018 vertex 0.412 0.412 1.817 vertex 0.484 0.484 2.018 endloop endfacet
facet normal 0.497 0.744 -0.447 outer loop vertex 0.484 0.484 2.018 vertex 0.412 0.412 1.817 vertex 0.223 0.538 1.817 endloop endfacet
facet normal 0.497 0.744 -0.447 outer loop vertex 0.484 0.484 2.018 vertex 0.223 0.538 1.817 vertex 0.262 0.633 2.018 endloop endfacet
facet normal 0.175 0.877 -0.447 outer loop vertex 0.262 0.633 2.018 vertex 0.223 0.538 1.817 vertex 0.000 0.582 1.817 endloop endfacet
facet normal 0.175 0.877 -0.447 outer loop vertex 0.262 0.633 2.018 vertex 0.000 0.582 1.817 vertex 0.000 0.685 2.018 endloop endfacet
facet normal -0.175 0.877 -0.447 outer loop vertex 0.000 0.685 2.018 vertex 0.000 0.582 1.817 vertex -0.223 0.538 1.817 endloop endfacet
facet normal -0.175 0.877 -0.447 outer loop vertex 0.000 0.685 2.018 vertex -0.223 0.538 1.817 vertex -0.262 0.633 2.018 endloop endfacet
facet normal -0.497 0.744 -0.447 outer loop vertex -0.262 0.633 2.018 vertex -0.223 0.538 1.817 vertex -0.412 0.412 1.817 endloop endfacet
facet normal -0.497 0.744 -0.447 outer loop vertex -0.262 0.633 2.018 vertex -0.412 0.412 1.817 vertex -0.484 0.484 2.018 endloop endfacet
facet normal -0.744 0.497 -0.447 outer loop vertex -0.484 0.484 2.018 vertex -0.412 0.412 1.817 vertex -0.538 0.223 1.817 endloop endfacet
facet normal -0.744 0.497 -0.447 outer loop vertex -0.484 0.484 2.018 vertex -0.538 0.223 1.817 vertex -0.633 0.262 2.018 endloop endfacet
facet normal -0.877 0.175 -0.447 outer loop vertex -0.633 0.262 2.018 vertex -0.538 0.223 1.817 vertex -0.582 0.000 1.817 endloop endfacet
facet normal -0.877 0.175 -0.447 outer loop vertex -0.633 0.262 2.018 vertex -0.582 0.000 1.817 vertex -0.685 0.000 2.018 endloop endfacet
facet normal -0.877 -0.175 -0.447 outer loop vertex -0.685 0.000 2.018 vertex -0.582 0.000 1.817 vertex -0.538 -0.223 1.817 endloop endfacet
facet normal -0.877 -0.175 -0.447 outer loop vertex -0.685 0.000 2.018 vertex -0.538 -0.223 1.817 vertex -0.633 -0.262 2.018 endloop endfacet
facet normal -0.744 -0.497 -0.447 outer loop vertex -0.633 -0.262 2.018 vertex -0.538 -0.223 1.817 vertex -0.412 -0.412 1.817 endloop endfacet
facet normal -0.744 -0.497 -0.447 outer loop vertex -0.633 -0.262 2.018 vertex -0.412 -0.412 1.817 vertex -0.484 -0.484 2.018 endloop endfacet
facet normal -0.497 -0.744 -0.447 outer loop vertex -0.484 -0.484 2.018 vertex -0.412 -0.412 1.817 vertex -0.223 -0.538 1.817 endloop endfacet
facet normal -0.497 -0.744 -0.447 outer loop vertex -0.484 -0.484 2.018 vertex -0.223 -0.538 1.817 vertex -0.262 -0.633 2.018 endloop endfacet
facet normal -0.175 -0.877 -0.447 outer loop vertex -0.262 -0.633 2.018 vertex -0.223 -0.538 1.817 vertex -0.000 -0.582 1.817 endloop endfacet
facet normal -0.175 -0.877 -0.447 outer loop vertex -0.262 -0.633 2.018 vertex -0.000 -0.582 1.817 vertex -0.000 -0.685 2.018 endloop endfacet
facet normal 0.175 -0.877 -0.447 outer loop vertex -0.000 -0.685 2.018 vertex -0.000 -0.582 1.817 vertex 0.223 -0.538 1.817 endloop endfacet
facet normal 0.175 -0.877 -0.447 outer loop vertex -0.000 -0.685 2.018 vertex 0.223 -0.538 1.817 vertex 0.262 -0.633 2.018 endloop endfacet
facet normal 0.497 -0.744 -0.447 outer loop vertex 0.262 -0.633 2.018 vertex 0.223 -0.538 1.817 vertex 0.412 -0.412 1.817 endloop endfacet
facet normal 0.497 -0.744 -0.447 outer loop vertex 0.262 -0.633 2.018 vertex 0.412 -0.412 1.817 vertex 0.484 -0.484 2.018 endloop endfacet
facet normal 0.744 -0.497 -0.447 outer loop vertex 0.484 -0.484 2.018 vertex 0.412 -0.412 1.817 vertex 0.538 -0.223 1.817 endloop endfacet
facet normal 0.744 -0.497 -0.447 outer loop vertex 0.484 -0.484 2.018 vertex 0.538 -0.223 1.817 vertex 0.633 -0.262 2.018 endloop endfacet
facet normal 0.877 -0.175 -0.447 outer loop vertex 0.633 -0.262 2.018 vertex 0.538 -0.223 1.817 vertex 0.582 0.000 1.817 endloop endfacet
facet normal 0.877 -0.175 -0.447 outer loop vertex 0.633 -0.262 2.018 vertex 0.582 0.000 1.817 vertex 0.685 0.000 2.018 endloop endfacet
facet normal 0.700 0.139 -0.700 outer loop vertex 0.582 0.000 1.817 vertex 0.423 0.000 1.658 vertex 0.391 0.162 1.658 endloop endfacet
facet normal 0.700 0.139 -0.700 outer loop vertex 0.582 0.000 1.817 vertex 0.391 0.162 1.658 vertex 0.538 0.223 1.817 endloop endfacet
facet normal 0.594 0.397 -0.700 outer loop vertex 0.538 0.223 1.817 vertex 0.391 0.162 1.658 vertex 0.299 0.299 1.658 endloop endfacet
facet normal 0.594 0.397 -0.700 outer loop vertex 0.538 0.223 1.817 vertex 0.299 0.299 1.658 vertex 0.412 0.412 1.817 endloop endfacet
facet normal 0.397 0.594 -0.700 outer loop vertex 0.412 0.412 1.817 vertex 0.299 0.299 1.658 vertex 0.162 0.391 1.658 endloop endfacet
facet normal 0.397 0.594 -0.700 outer loop vertex 0.412 0.412 1.817 vertex 0.162 0.391 1.658 vertex 0.223 0.538 1.817 endloop endfacet
facet normal 0.139 0.700 -0.700 outer loop vertex 0.223 0.538 1.817 vertex 0.162 0.391 1.658 vertex 0.000 0.423 1.658 endloop endfacet
facet normal 0.139 0.700 -0.700 outer loop vertex 0.223 0.538 1.817 vertex 0.000 0.423 1.658 vertex 0.000 0.582 1.817 endloop endfacet
facet normal -0.139 0.700 -0.700 outer loop vertex 0.000 0.582 1.817 vertex 0.000 0.423 1.658 vertex -0.162 0.391 1.658 endloop endfacet
facet normal -0.139 0.700 -0.700 outer loop vertex 0.000 0.582 1.817 vertex -0.162 0.391 1.658 vertex -0.223 0.538 1.817 endloop endfacet
facet normal -0.397 0.594 -0.700 outer loop vertex -0.223 0.538 1.817 vertex -0.162 0.391 1.658 vertex -0.299 0.299 1.658 endloop endfacet
facet normal -0.397 0.594 -0.700 outer loop vertex -0.223 0.538 1.817 vertex -0.299 0.299 1.658 vertex -0.412 0.412 1.817 endloop endfacet
facet normal -0.594 0.397 -0.700 outer loop vertex -0.412 0.412 1.817 vertex -0.299 0.299 1.658 vertex -0.391 0.162 1.658 endloop endfacet
facet normal -0.594 0.397 -0.700 outer loop vertex -0.412 0.412 1.817 vertex -0.391 0.162 1.658 vertex -0.538 0.223 1.817 endloop endfacet
facet normal -0.700 0.139 -0.700 outer loop vertex -0.538 0.223 1.817 vertex -0.391 0.162 1.658 vertex -0.423 0.000 1.658 endloop endfacet
facet normal -0.700 0.139 -0.700 outer loop vertex -0.538 0.223 1.817 vertex -0.423 0.000 1.658 vertex -0.582 0.000 1.817 endloop endfacet
facet normal -0.700 -0.139 -0.700 outer loop vertex -0.582 0.000 1.817 vertex -0.423 0.000 1.658 vertex -0.391 -0.162 1.658 endloop endfacet
facet normal -0.700 -0.139 -0.700 outer loop vertex -0.582 0.000 1.817 vertex -0.391 -0.162 1.658 vertex -0.538 -0.223 1.817 endloop endfacet
facet normal -0.594 -0.397 -0.700 outer loop vertex -0.538 -0.223 1.817 vertex -0.391 -0.162 1.658 vertex -0.299 -0.299 1.658 endloop endfacet
facet normal -0.594 -0.397 -0.700 outer loop vertex -0.538 -0.223 1.817 vertex -0.299 -0.299 1.658 vertex -0.412 -0.412 1.817 endloop endfacet
facet normal -0.397 -0.594 -0.700 outer loop vertex -0.412 -0.412 1.817 vertex -0.299 -0.299 1.658 vertex -0.162 -0.391 1.658 endloop endfacet
facet normal -0.397 -0.594 -0.700 outer loop vertex -0.412 -0.412 1.817 vertex -0.162 -0.391 1.658 vertex -0.223 -0.538 1.817 endloop endfacet
facet normal -0.139 -0.700 -0.700 outer loop vertex -0.223 -0.538 1.817 vertex -0.162 -0.391 1.658 vertex -0.000 -0.423 1.658 endloop endfacet
facet normal -0.139 -0.700 -0.700 outer loop vertex -0.223 -0.538 1.817 vertex -0.000 -0.423 1.658 vertex -0.000 -0.582 1.817 endloop endfacet
facet normal 0.139 -0.700 -0.700 outer loop vertex -0.000 -0.582 1.817 vertex -0.000 -0.423 1.658 vertex 0.162 -0.391 1.658 endloop endfacet
facet normal 0.139 -0.700 -0.700 outer loop vertex -0.000 -0.582 1.817 vertex 0.162 -0.391 1.658 vertex 0.223 -0.538 1.817 endloop endfacet
facet normal 0.397 -0.594 -0.700 outer loop vertex 0.223 -0.538 1.817 vertex 0.162 -0.391 1.658 vertex 0.299 -0.299 1.658 endloop endfacet
facet normal 0.397 -0.594 -0.700 outer loop vertex 0.223 -0.538 1.817 vertex 0.299 -0.299 1.658 vertex 0.412 -0.412 1.817 endloop endfacet
facet normal 0.594 -0.397 -0.700 outer loop vertex 0.412 -0.412 1.817 vertex 0.299 -0.299 1.658 vertex 0.391 -0.162 1.658 endloop endfacet
facet normal 0.594 -0.397 -0.700 outer loop vertex 0.412 -0.412 1.817 vertex 0.391 -0.162 1.658 vertex 0.538 -0.223 1.817 endloop endfacet
facet normal 0.700 -0.139 -0.700 outer loop vertex 0.538 -0.223 1.817 vertex 0.391 -0.162 1.658 vertex 0.423 0.000 1.658 endloop endfacet
facet normal 0.700 -0.139 -0.700 outer loop vertex 0.538 -0.223 1.817 vertex 0.423 0.000 1.658 vertex 0.582 0.000 1.817 endloop endfacet
facet normal 0.452 0.090 -0.887 outer loop vertex 0.423 0.000 1.658 vertex 0.222 0.000 1.555 vertex 0.206 0.085 1.555 endloop endfacet
facet normal 0.452 0.090 -0.887 outer loop vertex 0.423 0.000 1.658 vertex 0.206 0.085 1.555 vertex 0.391 0.162 1.658 endloop endfacet
facet normal 0.383 0.256 -0.887 outer loop vertex 0.391 0.162 1.658 vertex 0.206 0.085 1.555 vertex 0.157 0.157 1.555 endloop endfacet
facet normal 0.383 0.256 -0.887 outer loop vertex 0.391 0.162 1.658 vertex 0.157 0.157 1.555 vertex 0.299 0.299 1.658 endloop endfacet
facet normal 0.256 0.383 -0.887 outer loop vertex 0.299 0.299 1.658 vertex 0.157 0.157 1.555 vertex 0.085 0.206 1.555 endloop endfacet
facet normal 0.256 0.383 -0.887 outer loop vertex 0.299 0.299 1.658 vertex 0.085 0.206 1.555 vertex 0.162 0.391 1.658 endloop endfacet
facet normal 0.090 0.452 -0.887 outer loop vertex 0.162 0.391 1.658 vertex 0.085 0.206 1.555 vertex 0.000 0.222 1.555 endloop endfacet
facet normal 0.090 0.452 -0.887 outer loop vertex 0.162 0.391 1.658 vertex 0.000 0.222 1.555 vertex 0.000 0.423 1.658 endloop endfacet
facet normal -0.090 0.452 -0.887 outer loop vertex 0.000 0.423 1.658 vertex 0.000 0.222 1.555 vertex -0.085 0.206 1.555 endloop endfacet
facet normal -0.090 0.452 -0.887 outer loop vertex 0.000 0.423 1.658 vertex -0.085 0.206 1.555 vertex -0.162 0.391 1.658 endloop endfacet
facet normal -0.256 0.383 -0.887 outer loop vertex -0.162 0.391 1.658 vertex -0.085 0.206 1.555 vertex -0.157 0.157 1.555 endloop endfacet
facet normal -0.256 0.383 -0.887 outer loop vertex -0.162 0.391 1.658 vertex -0.157 0.157 1.555 vertex -0.299 0.299 1.658 endloop endfacet
facet normal -0.383 0.256 -0.887 outer loop vertex -0.299 0.299 1.658 vertex -0.157 0.157 1.555 vertex -0.206 0.085 1.555 endloop endfacet
facet normal -0.383 0.256 -0.887 outer loop vertex -0.299 0.299 1.658 vertex -0.206 0.085 1.555 vertex -0.391 0.162 1.658 endloop endfacet
facet normal -0.452 0.090 -0.887 outer loop vertex -0.391 0.162 1.658 vertex -0.206 0.085 1.555 vertex -0.222 0.000 1.555 endloop endfacet
facet normal -0.452 0.090 -0.887 outer loop vertex -0.391 0.162 1.658 vertex -0.222 0.000 1.555 vertex -0.423 0.000 1.658 endloop endfacet
facet normal -0.452 -0.090 -0.887 outer loop vertex -0.423 0.000 1.658 vertex -0.222 0.000 1.555 vertex -0.206 -0.085 1.555 endloop endfacet
facet normal -0.452 -0.090 -0.887 outer loop vertex -0.423 0.000 1.658 vertex -0.206 -0.085 1.555 vertex -0.391 -0.162 1.658 endloop endfacet
facet normal -0.383 -0.256 -0.887 outer loop vertex -0.391 -0.162 1.658 vertex -0.206 -0.085 1.555 vertex -0.157 -0.157 1.555 endloop endfacet
facet normal -0.383 -0.256 -0.887 outer loop vertex -0.391 -0.162 1.658 vertex -0.157 -0.157 1.555 vertex -0.299 -0.299 1.658 endloop endfacet
facet normal -0.256 -0.383 -0.887 outer loop vertex -0.299 -0.299 1.658 vertex -0.157 -0.157 1.555 vertex -0.085 -0.206 1.555 endloop endfacet
facet normal -0.256 -0.383 -0.887 outer loop vertex -0.299 -0.299 1.658 vertex -0.085 -0.206 1.555 vertex -0.162 -0.391 1.658 endloop endfacet
facet normal -0.090 -0.452 -0.887 outer loop vertex -0.162 -0.391 1.658 vertex -0.085 -0.206 1.555 vertex -0.000 -0.222 1.555 endloop endfacet
facet normal -0.090 -0.452 -0.887 outer loop vertex -0.162 -0.391 1.658 vertex -0.000 -0.222 1.555 vertex -0.000 -0.423 1.658 endloop endfacet
facet normal 0.090 -0.452 -0.887 outer loop vertex -0.000 -0.423 1.658 vertex -0.000 -0.222 1.555 vertex 0.085 -0.206 1.555 endloop endfacet
facet normal 0.090 -0.452 -0.887 outer loop vertex -0.000 -0.423 1.658 vertex 0.085 -0.206 1.555 vertex 0.162 -0.391 1.658 endloop endfacet
facet normal 0.256 -0.383 -0.887 outer loop vertex 0.162 -0.391 1.658 vertex 0.085 -0.206 1.555 vertex 0.157 -0.157 1.555 endloop endfacet
facet normal 0.256 -0.383 -0.887 outer loop vertex 0.162 -0.391 1.658 vertex 0.157 -0.157 1.555 vertex 0.299 -0.299 1.658 endloop endfacet
facet normal 0.383 -0.256 -0.887 outer loop vertex 0.299 -0.299 1.658 vertex 0.157 -0.157 1.555 vertex 0.206 -0.085 1.555 endloop endfacet
facet normal 0.383 -0.256 -0.887 outer loop vertex 0.299 -0.299 1.658 vertex 0.206 -0.085 1.555 vertex 0.391 -0.162 1.658 endloop endfacet
facet normal 0.452 -0.090 -0.887 outer loop vertex 0.391 -0.162 1.658 vertex 0.206 -0.085 1.555 vertex 0.222 0.000 1.555 endloop endfacet
facet normal 0.452 -0.090 -0.887 outer loop vertex 0.391 -0.162 1.658 vertex 0.222 0.000 1.555 vertex 0.423 0.000 1.658 endloop endfacet
facet normal 0.156 0.031 -0.987 outer loop vertex 0.222 0.000 1.555 vertex 0.000 0.000 1.520 vertex 0.206 0.085 1.555 endloop endfacet
facet normal 0.133 0.089 -0.987 outer loop vertex 0.206 0.085 1.555 vertex 0.000 0.000 1.520 vertex 0.157 0.157 1.555 endloop endfacet
facet normal 0.089 0.133 -0.987 outer loop vertex 0.157 0.157 1.555 vertex 0.000 0.000 1.520 vertex 0.085 0.206 1.555 endloop endfacet
facet normal 0.031 0.156 -0.987 outer loop vertex 0.085 0.206 1.555 vertex 0.000 0.000 1.520 vertex 0.000 0.222 1.555 endloop endfacet
facet normal -0.031 0.156 -0.987 outer loop vertex 0.000 0.222 1.555 vertex 0.000 0.000 1.520 vertex -0.085 0.206 1.555 endloop endfacet
facet normal -0.089 0.133 -0.987 outer loop vertex -0.085 0.206 1.555 vertex -0.000 0.000 1.520 vertex -0.157 0.157 1.555 endloop endfacet
facet normal -0.133 0.089 -0.987 outer loop vertex -0.157 0.157 1.555 vertex -0.000 0.000 1.520 vertex -0.206 0.085 1.555 endloop endfacet
facet normal -0.156 0.031 -0.987 outer loop vertex -0.206 0.085 1.555 vertex -0.000 0.000 1.520 vertex -0.222 0.000 1.555 endloop endfacet
facet normal -0.156 -0.031 -0.987 outer loop vertex -0.222 0.000 1.555 vertex -0.000 0.000 1.520 vertex -0.206 -0.085 1.555 endloop endfacet
facet normal -0.133 -0.089 -0.987 outer loop vertex -0.206 -0.085 1.555 vertex -0.000 -0.000 1.520 vertex -0.157 -0.157 1.555 endloop endfacet
facet normal -0.089 -0.133 -0.987 outer loop vertex -0.157 -0.157 1.555 vertex -0.000 -0.000 1.520 vertex -0.085 -0.206 1.555 endloop endfacet
facet normal -0.031 -0.156 -0.987 outer loop vertex -0.085 -0.206 1.555 vertex -0.000 -0.000 1.520 vertex -0.000 -0.222 1.555 endloop endfacet
facet normal 0.031 -0.156 -0.987 outer loop vertex -0.000 -0.222 1.555 vertex -0.000 -0.000 1.520 vertex 0.085 -0.206 1.555 endloop endfacet
facet normal 0.089 -0.133 -0.987 outer loop vertex 0.085 -0.206 1.555 vertex 0.000 -0.000 1.520 vertex 0.157 -0.157 1.555 endloop endfacet
facet normal 0.133 -0.089 -0.987 outer loop vertex 0.157 -0.157 1.555 vertex 0.000 -0.000 1.520 vertex 0.206 -0.085 1.555 endloop endfacet
facet normal 0.156 -0.031 -0.987 outer loop vertex 0.206 -0.085 1.555 vertex 0.000 -0.000 1.520 vertex 0.222 0.000 1.555 endloop endfacet
facet normal 0.575 0.282 0.768 outer loop vertex 1.030 0.000 2.137 vertex 0.883 0.509 2.060 vertex 0.829 0.483 2.110 endloop endfacet
facet normal 0.575 0.282 0.768 outer loop vertex 1.030 0.000 2.137 vertex 0.829 0.483 2.110 vertex 0.967 0.007 2.182 endloop endfacet
facet normal -0.957 -0.255 0.142 outer loop vertex 0.967 0.007 2.182 vertex 0.829 0.483 2.110 vertex 0.821 0.469 2.034 endloop endfacet
facet normal -0.957 -0.255 0.142 outer loop vertex 0.967 0.007 2.182 vertex 0.821 0.469 2.034 vertex 0.959 -0.007 2.106 endloop endfacet
facet normal 0.407 -0.021 -0.913 outer loop vertex 0.959 -0.007 2.106 vertex 0.821 0.469 2.034 vertex 0.883 0.509 2.060 endloop endfacet
facet normal 0.407 -0.021 -0.913 outer loop vertex 0.959 -0.007 2.106 vertex 0.883 0.509 2.060 vertex 1.030 0.000 2.137 endloop endfacet
facet normal 0.439 0.508 0.741 outer loop vertex 0.883 0.509 2.060 vertex 0.499 0.882 2.031 vertex 0.470 0.832 2.083 endloop endfacet
facet normal 0.439 0.508 0.741 outer loop vertex 0.883 0.509 2.060 vertex 0.470 0.832 2.083 vertex 0.829 0.483 2.110 endloop endfacet
facet normal -0.691 -0.696 0.194 outer loop vertex 0.829 0.483 2.110 vertex 0.470 0.832 2.083 vertex 0.463 0.818 2.007 endloop endfacet
facet normal -0.691 -0.696 0.194 outer loop vertex 0.829 0.483 2.110 vertex 0.463 0.818 2.007 vertex 0.821 0.469 2.034 endloop endfacet
facet normal 0.271 0.206 -0.940 outer loop vertex 0.821 0.469 2.034 vertex 0.463 0.818 2.007 vertex 0.499 0.882 2.031 endloop endfacet
facet normal 0.271 0.206 -0.940 outer loop vertex 0.821 0.469 2.034 vertex 0.499 0.882 2.031 vertex 0.883 0.509 2.060 endloop endfacet
facet normal 0.208 0.639 0.741 outer loop vertex 0.499 0.882 2.031 vertex -0.018 1.019 2.058 vertex -0.013 0.959 2.108 endloop endfacet
facet normal 0.208 0.639 0.741 outer loop vertex 0.499 0.882 2.031 vertex -0.013 0.959 2.108 vertex 0.470 0.832 2.083 endloop endfacet
facet normal -0.241 -0.951 0.195 outer loop vertex 0.470 0.832 2.083 vertex -0.013 0.959 2.108 vertex -0.021 0.945 2.032 endloop endfacet
facet normal -0.241 -0.951 0.195 outer loop vertex 0.470 0.832 2.083 vertex -0.021 0.945 2.032 vertex 0.463 0.818 2.007 endloop endfacet
facet normal 0.039 0.336 -0.941 outer loop vertex 0.463 0.818 2.007 vertex -0.021 0.945 2.032 vertex -0.018 1.019 2.058 endloop endfacet
facet normal 0.039 0.336 -0.941 outer loop vertex 0.463 0.818 2.007 vertex -0.018 1.019 2.058 vertex 0.499 0.882 2.031 endloop endfacet
facet normal -0.057 0.639 0.767 outer loop vertex -0.018 1.019 2.058 vertex -0.531 0.882 2.134 vertex -0.492 0.832 2.179 endloop endfacet
facet normal -0.057 0.639 0.767 outer loop vertex -0.018 1.019 2.058 vertex -0.492 0.832 2.179 vertex -0.013 0.959 2.108 endloop endfacet
facet normal 0.274 -0.951 0.144 outer loop vertex -0.013 0.959 2.108 vertex -0.492 0.832 2.179 vertex -0.500 0.818 2.103 endloop endfacet
facet normal 0.274 -0.951 0.144 outer loop vertex -0.013 0.959 2.108 vertex -0.500 0.818 2.103 vertex -0.021 0.945 2.032 endloop endfacet
facet normal -0.225 0.336 -0.914 outer loop vertex -0.021 0.945 2.032 vertex -0.500 0.818 2.103 vertex -0.531 0.882 2.134 endloop endfacet
facet normal -0.225 0.336 -0.914 outer loop vertex -0.021 0.945 2.032 vertex -0.531 0.882 2.134 vertex -0.018 1.019 2.058 endloop endfacet
facet normal -0.283 0.508 0.813 outer loop vertex -0.531 0.882 2.134 vertex -0.901 0.509 2.238 vertex -0.838 0.483 2.277 endloop endfacet
facet normal -0.283 0.508 0.813 outer loop vertex -0.531 0.882 2.134 vertex -0.838 0.483 2.277 vertex -0.492 0.832 2.179 endloop endfacet
facet normal 0.716 -0.696 0.054 outer loop vertex -0.492 0.832 2.179 vertex -0.838 0.483 2.277 vertex -0.846 0.469 2.200 endloop endfacet
facet normal 0.716 -0.696 0.054 outer loop vertex -0.492 0.832 2.179 vertex -0.846 0.469 2.200 vertex -0.500 0.818 2.103 endloop endfacet
facet normal -0.451 0.206 -0.868 outer loop vertex -0.500 0.818 2.103 vertex -0.846 0.469 2.200 vertex -0.901 0.509 2.238 endloop endfacet
facet normal -0.451 0.206 -0.868 outer loop vertex -0.500 0.818 2.103 vertex -0.901 0.509 2.238 vertex -0.531 0.882 2.134 endloop endfacet
facet normal -0.411 0.282 0.867 outer loop vertex -0.901 0.509 2.238 vertex -1.030 0.000 2.343 vertex -0.959 0.007 2.374 endloop endfacet
facet normal -0.411 0.282 0.867 outer loop vertex -0.901 0.509 2.238 vertex -0.959 0.007 2.374 vertex -0.838 0.483 2.277 endloop endfacet
facet normal 0.966 -0.255 -0.051 outer loop vertex -0.838 0.483 2.277 vertex -0.959 0.007 2.374 vertex -0.967 -0.007 2.298 endloop endfacet
facet normal 0.966 -0.255 -0.051 outer loop vertex -0.838 0.483 2.277 vertex -0.967 -0.007 2.298 vertex -0.846 0.469 2.200 endloop endfacet
facet normal -0.580 -0.021 -0.815 outer loop vertex -0.846 0.469 2.200 vertex -0.967 -0.007 2.298 vertex -1.030 0.000 2.343 endloop endfacet
facet normal -0.580 -0.021 -0.815 outer loop vertex -0.846 0.469 2.200 vertex -1.030 0.000 2.343 vertex -0.901 0.509 2.238 endloop endfacet
facet normal -0.407 0.021 0.913 outer loop vertex -1.030 0.000 2.343 vertex -0.883 -0.509 2.420 vertex -0.821 -0.469 2.446 endloop endfacet
facet normal -0.407 0.021 0.913 outer loop vertex -1.030 0.000 2.343 vertex -0.821 -0.469 2.446 vertex -0.959 0.007 2.374 endloop endfacet
facet normal 0.957 0.255 -0.142 outer loop vertex -0.959 0.007 2.374 vertex -0.821 -0.469 2.446 vertex -0.829 -0.483 2.370 endloop endfacet
facet normal 0.957 0.255 -0.142 outer loop vertex -0.959 0.007 2.374 vertex -0.829 -0.483 2.370 vertex -0.967 -0.007 2.298 endloop endfacet
facet normal -0.575 -0.282 -0.768 outer loop vertex -0.967 -0.007 2.298 vertex -0.829 -0.483 2.370 vertex -0.883 -0.509 2.420 endloop endfacet
facet normal -0.575 -0.282 -0.768 outer loop vertex -0.967 -0.007 2.298 vertex -0.883 -0.509 2.420 vertex -1.030 0.000 2.343 endloop endfacet
facet normal -0.271 -0.206 0.940 outer loop vertex -0.883 -0.509 2.420 vertex -0.499 -0.882 2.449 vertex -0.463 -0.818 2.473 endloop endfacet
facet normal -0.271 -0.206 0.940 outer loop vertex -0.883 -0.509 2.420 vertex -0.463 -0.818 2.473 vertex -0.821 -0.469 2.446 endloop endfacet
facet normal 0.691 0.696 -0.194 outer loop vertex -0.821 -0.469 2.446 vertex -0.463 -0.818 2.473 vertex -0.470 -0.832 2.397 endloop endfacet
facet normal 0.691 0.696 -0.194 outer loop vertex -0.821 -0.469 2.446 vertex -0.470 -0.832 2.397 vertex -0.829 -0.483 2.370 endloop endfacet
facet normal -0.439 -0.508 -0.741 outer loop vertex -0.829 -0.483 2.370 vertex -0.470 -0.832 2.397 vertex -0.499 -0.882 2.449 endloop endfacet
facet normal -0.439 -0.508 -0.741 outer loop vertex -0.829 -0.483 2.370 vertex -0.499 -0.882 2.449 vertex -0.883 -0.509 2.420 endloop endfacet
facet normal -0.039 -0.336 0.941 outer loop vertex -0.499 -0.882 2.449 vertex 0.018 -1.019 2.422 vertex 0.021 -0.945 2.448 endloop endfacet
facet normal -0.039 -0.336 0.941 outer loop vertex -0.499 -0.882 2.449 vertex 0.021 -0.945 2.448 vertex -0.463 -0.818 2.473 endloop endfacet
facet normal 0.241 0.951 -0.195 outer loop vertex -0.463 -0.818 2.473 vertex 0.021 -0.945 2.448 vertex 0.013 -0.959 2.372 endloop endfacet
facet normal 0.241 0.951 -0.195 outer loop vertex -0.463 -0.818 2.473 vertex 0.013 -0.959 2.372 vertex -0.470 -0.832 2.397 endloop endfacet
facet normal -0.208 -0.639 -0.741 outer loop vertex -0.470 -0.832 2.397 vertex 0.013 -0.959 2.372 vertex 0.018 -1.019 2.422 endloop endfacet
facet normal -0.208 -0.639 -0.741 outer loop vertex -0.470 -0.832 2.397 vertex 0.018 -1.019 2.422 vertex -0.499 -0.882 2.449 endloop endfacet
facet normal 0.225 -0.336 0.914 outer loop vertex 0.018 -1.019 2.422 vertex 0.531 -0.882 2.346 vertex 0.500 -0.818 2.377 endloop endfacet
facet normal 0.225 -0.336 0.914 outer loop vertex 0.018 -1.019 2.422 vertex 0.500 -0.818 2.377 vertex 0.021 -0.945 2.448 endloop endfacet
facet normal -0.274 0.951 -0.144 outer loop vertex 0.021 -0.945 2.448 vertex 0.500 -0.818 2.377 vertex 0.492 -0.832 2.301 endloop endfacet
facet normal -0.274 0.951 -0.144 outer loop vertex 0.021 -0.945 2.448 vertex 0.492 -0.832 2.301 vertex 0.013 -0.959 2.372 endloop endfacet
facet normal 0.057 -0.639 -0.767 outer loop vertex 0.013 -0.959 2.372 vertex 0.492 -0.832 2.301 vertex 0.531 -0.882 2.346 endloop endfacet
facet normal 0.057 -0.639 -0.767 outer loop vertex 0.013 -0.959 2.372 vertex 0.531 -0.882 2.346 vertex 0.018 -1.019 2.422 endloop endfacet
facet normal 0.451 -0.206 0.868 outer loop vertex 0.531 -0.882 2.346 vertex 0.901 -0.509 2.242 vertex 0.846 -0.469 2.280 endloop endfacet
facet normal 0.451 -0.206 0.868 outer loop vertex 0.531 -0.882 2.346 vertex 0.846 -0.469 2.280 vertex 0.500 -0.818 2.377 endloop endfacet
facet normal -0.716 0.696 -0.054 outer loop vertex 0.500 -0.818 2.377 vertex 0.846 -0.469 2.280 vertex 0.838 -0.483 2.203 endloop endfacet
facet normal -0.716 0.696 -0.054 outer loop vertex 0.500 -0.818 2.377 vertex 0.838 -0.483 2.203 vertex 0.492 -0.832 2.301 endloop endfacet
facet normal 0.283 -0.508 -0.813 outer loop vertex 0.492 -0.832 2.301 vertex 0.838 -0.483 2.203 vertex 0.901 -0.509 2.242 endloop endfacet
facet normal 0.283 -0.508 -0.813 outer loop vertex 0.492 -0.832 2.301 vertex 0.901 -0.509 2.242 vertex 0.531 -0.882 2.346 endloop endfacet
facet normal 0.580 0.021 0.815 outer loop vertex 0.901 -0.509 2.242 vertex 1.030 0.000 2.137 vertex 0.967 0.007 2.182 endloop endfacet
facet normal 0.580 0.021 0.815 outer loop vertex 0.901 -0.509 2.242 vertex 0.967 0.007 2.182 vertex 0.846 -0.469 2.280 endloop endfacet
facet normal -0.966 0.255 0.051 outer loop vertex 0.846 -0.469 2.280 vertex 0.967 0.007 2.182 vertex 0.959 -0.007 2.106 endloop endfacet
facet normal -0.966 0.255 0.051 outer loop vertex 0.846 -0.469 2.280 vertex 0.959 -0.007 2.106 vertex 0.838 -0.483 2.203 endloop endfacet
facet normal 0.411 -0.282 -0.867 outer loop vertex 0.838 -0.483 2.203 vertex 0.959 -0.007 2.106 vertex 1.030 0.000 2.137 endloop endfacet
facet normal 0.411 -0.282 -0.867 outer loop vertex 0.838 -0.483 2.203 vertex 1.030 0.000 2.137 vertex 0.901 -0.509 2.242 endloop endfacet
facet normal 0.720 0.586 0.372 outer loop vertex -0.123 1.028 2.240 vertex -0.253 0.872 2.736 vertex -0.200 0.820 2.715 endloop endfacet
facet normal 0.720 0.586 0.372 outer loop vertex -0.123 1.028 2.240 vertex -0.200 0.820 2.715 vertex -0.078 0.965 2.251 endloop endfacet
facet normal 0.188 -0.950 -0.248 outer loop vertex -0.078 0.965 2.251 vertex -0.200 0.820 2.715 vertex -0.274 0.811 2.692 endloop endfacet
facet normal 0.188 -0.950 -0.248 outer loop vertex -0.078 0.965 2.251 vertex -0.274 0.811 2.692 vertex -0.152 0.956 2.229 endloop endfacet
facet normal -0.913 0.390 -0.118 outer loop vertex -0.152 0.956 2.229 vertex -0.274 0.811 2.692 vertex -0.253 0.872 2.736 endloop endfacet
facet normal -0.913 0.390 -0.118 outer loop vertex -0.152 0.956 2.229 vertex -0.253 0.872 2.736 vertex -0.123 1.028 2.240 endloop endfacet
facet normal 0.671 0.446 0.593 outer loop vertex -0.253 0.872 2.736 vertex -0.316 0.483 3.099 vertex -0.258 0.456 3.054 endloop endfacet
facet normal 0.671 0.446 0.593 outer loop vertex -0.253 0.872 2.736 vertex -0.258 0.456 3.054 vertex -0.200 0.820 2.715 endloop endfacet
facet normal 0.285 -0.678 -0.678 outer loop vertex -0.200 0.820 2.715 vertex -0.258 0.456 3.054 vertex -0.332 0.447 3.032 endloop endfacet
facet normal 0.285 -0.678 -0.678 outer loop vertex -0.200 0.820 2.715 vertex -0.332 0.447 3.032 vertex -0.274 0.811 2.692 endloop endfacet
facet normal -0.963 0.250 0.103 outer loop vertex -0.274 0.811 2.692 vertex -0.332 0.447 3.032 vertex -0.316 0.483 3.099 endloop endfacet
facet normal -0.963 0.250 0.103 outer loop vertex -0.274 0.811 2.692 vertex -0.316 0.483 3.099 vertex -0.253 0.872 2.736 endloop endfacet
facet normal 0.660 0.213 0.720 outer loop vertex -0.316 0.483 3.099 vertex -0.293 -0.035 3.232 vertex -0.237 -0.028 3.178 endloop endfacet
facet normal 0.660 0.213 0.720 outer loop vertex -0.316 0.483 3.099 vertex -0.237 -0.028 3.178 vertex -0.258 0.456 3.054 endloop endfacet
facet normal 0.305 -0.224 -0.926 outer loop vertex -0.258 0.456 3.054 vertex -0.237 -0.028 3.178 vertex -0.311 -0.037 3.156 endloop endfacet
facet normal 0.305 -0.224 -0.926 outer loop vertex -0.258 0.456 3.054 vertex -0.311 -0.037 3.156 vertex -0.332 0.447 3.032 endloop endfacet
facet normal -0.973 0.017 0.230 outer loop vertex -0.332 0.447 3.032 vertex -0.311 -0.037 3.156 vertex -0.293 -0.035 3.232 endloop endfacet
facet normal -0.973 0.017 0.230 outer loop vertex -0.332 0.447 3.032 vertex -0.293 -0.035 3.232 vertex -0.316 0.483 3.099 endloop endfacet
facet normal 0.692 -0.051 0.720 outer loop vertex -0.293 -0.035 3.232 vertex -0.192 -0.544 3.099 vertex -0.143 -0.504 3.054 endloop endfacet
facet normal 0.692 -0.051 0.720 outer loop vertex -0.293 -0.035 3.232 vertex -0.143 -0.504 3.054 vertex -0.237 -0.028 3.178 endloop endfacet
facet normal 0.243 0.290 -0.926 outer loop vertex -0.237 -0.028 3.178 vertex -0.143 -0.504 3.054 vertex -0.217 -0.513 3.032 endloop endfacet
facet normal 0.243 0.290 -0.926 outer loop vertex -0.237 -0.028 3.178 vertex -0.217 -0.513 3.032 vertex -0.311 -0.037 3.156 endloop endfacet
facet normal -0.941 -0.247 0.230 outer loop vertex -0.311 -0.037 3.156 vertex -0.217 -0.513 3.032 vertex -0.192 -0.544 3.099 endloop endfacet
facet normal -0.941 -0.247 0.230 outer loop vertex -0.311 -0.037 3.156 vertex -0.192 -0.544 3.099 vertex -0.293 -0.035 3.232 endloop endfacet
facet normal 0.757 -0.275 0.593 outer loop vertex -0.192 -0.544 3.099 vertex -0.040 -0.908 2.736 vertex -0.000 -0.844 2.715 endloop endfacet
facet normal 0.757 -0.275 0.593 outer loop vertex -0.192 -0.544 3.099 vertex -0.000 -0.844 2.715 vertex -0.143 -0.504 3.054 endloop endfacet
facet normal 0.116 0.726 -0.678 outer loop vertex -0.143 -0.504 3.054 vertex -0.000 -0.844 2.715 vertex -0.074 -0.853 2.692 endloop endfacet
facet normal 0.116 0.726 -0.678 outer loop vertex -0.143 -0.504 3.054 vertex -0.074 -0.853 2.692 vertex -0.217 -0.513 3.032 endloop endfacet
facet normal -0.876 -0.471 0.103 outer loop vertex -0.217 -0.513 3.032 vertex -0.074 -0.853 2.692 vertex -0.040 -0.908 2.736 endloop endfacet
facet normal -0.876 -0.471 0.103 outer loop vertex -0.217 -0.513 3.032 vertex -0.040 -0.908 2.736 vertex -0.192 -0.544 3.099 endloop endfacet
facet normal 0.838 -0.399 0.372 outer loop vertex -0.040 -0.908 2.736 vertex 0.123 -1.028 2.240 vertex 0.152 -0.956 2.251 endloop endfacet
facet normal 0.838 -0.399 0.372 outer loop vertex -0.040 -0.908 2.736 vertex 0.152 -0.956 2.251 vertex -0.000 -0.844 2.715 endloop endfacet
facet normal -0.042 0.968 -0.248 outer loop vertex -0.000 -0.844 2.715 vertex 0.152 -0.956 2.251 vertex 0.078 -0.965 2.229 endloop endfacet
facet normal -0.042 0.968 -0.248 outer loop vertex -0.000 -0.844 2.715 vertex 0.078 -0.965 2.229 vertex -0.074 -0.853 2.692 endloop endfacet
facet normal -0.795 -0.595 -0.118 outer loop vertex -0.074 -0.853 2.692 vertex 0.078 -0.965 2.229 vertex 0.123 -1.028 2.240 endloop endfacet
facet normal -0.795 -0.595 -0.118 outer loop vertex -0.074 -0.853 2.692 vertex 0.123 -1.028 2.240 vertex -0.040 -0.908 2.736 endloop endfacet
facet normal 0.913 -0.390 0.118 outer loop vertex 0.123 -1.028 2.240 vertex 0.253 -0.872 1.744 vertex 0.274 -0.811 1.788 endloop endfacet
facet normal 0.913 -0.390 0.118 outer loop vertex 0.123 -1.028 2.240 vertex 0.274 -0.811 1.788 vertex 0.152 -0.956 2.251 endloop endfacet
facet normal -0.188 0.950 0.248 outer loop vertex 0.152 -0.956 2.251 vertex 0.274 -0.811 1.788 vertex 0.200 -0.820 1.765 endloop endfacet
facet normal -0.188 0.950 0.248 outer loop vertex 0.152 -0.956 2.251 vertex 0.200 -0.820 1.765 vertex 0.078 -0.965 2.229 endloop endfacet
facet normal -0.720 -0.586 -0.372 outer loop vertex 0.078 -0.965 2.229 vertex 0.200 -0.820 1.765 vertex 0.253 -0.872 1.744 endloop endfacet
facet normal -0.720 -0.586 -0.372 outer loop vertex 0.078 -0.965 2.229 vertex 0.253 -0.872 1.744 vertex 0.123 -1.028 2.240 endloop endfacet
facet normal 0.963 -0.250 -0.103 outer loop vertex 0.253 -0.872 1.744 vertex 0.316 -0.483 1.381 vertex 0.332 -0.447 1.448 endloop endfacet
facet normal 0.963 -0.250 -0.103 outer loop vertex 0.253 -0.872 1.744 vertex 0.332 -0.447 1.448 vertex 0.274 -0.811 1.788 endloop endfacet
facet normal -0.285 0.678 0.678 outer loop vertex 0.274 -0.811 1.788 vertex 0.332 -0.447 1.448 vertex 0.258 -0.456 1.426 endloop endfacet
facet normal -0.285 0.678 0.678 outer loop vertex 0.274 -0.811 1.788 vertex 0.258 -0.456 1.426 vertex 0.200 -0.820 1.765 endloop endfacet
facet normal -0.671 -0.446 -0.593 outer loop vertex 0.200 -0.820 1.765 vertex 0.258 -0.456 1.426 vertex 0.316 -0.483 1.381 endloop endfacet
facet normal -0.671 -0.446 -0.593 outer loop vertex 0.200 -0.820 1.765 vertex 0.316 -0.483 1.381 vertex 0.253 -0.872 1.744 endloop endfacet
facet normal 0.973 -0.017 -0.230 outer loop vertex 0.316 -0.483 1.381 vertex 0.293 0.035 1.248 vertex 0.311 0.037 1.324 endloop endfacet
facet normal 0.973 -0.017 -0.230 outer loop vertex 0.316 -0.483 1.381 vertex 0.311 0.037 1.324 vertex 0.332 -0.447 1.448 endloop endfacet
facet normal -0.305 0.224 0.926 outer loop vertex 0.332 -0.447 1.448 vertex 0.311 0.037 1.324 vertex 0.237 0.028 1.302 endloop endfacet
facet normal -0.305 0.224 0.926 outer loop vertex 0.332 -0.447 1.448 vertex 0.237 0.028 1.302 vertex 0.258 -0.456 1.426 endloop endfacet
facet normal -0.660 -0.213 -0.720 outer loop vertex 0.258 -0.456 1.426 vertex 0.237 0.028 1.302 vertex 0.293 0.035 1.248 endloop endfacet
facet normal -0.660 -0.213 -0.720 outer loop vertex 0.258 -0.456 1.426 vertex 0.293 0.035 1.248 vertex 0.316 -0.483 1.381 endloop endfacet
facet normal 0.941 0.247 -0.230 outer loop vertex 0.293 0.035 1.248 vertex 0.192 0.544 1.381 vertex 0.217 0.513 1.448 endloop endfacet
facet normal 0.941 0.247 -0.230 outer loop vertex 0.293 0.035 1.248 vertex 0.217 0.513 1.448 vertex 0.311 0.037 1.324 endloop endfacet
facet normal -0.243 -0.290 0.926 outer loop vertex 0.311 0.037 1.324 vertex 0.217 0.513 1.448 vertex 0.143 0.504 1.426 endloop endfacet
facet normal -0.243 -0.290 0.926 outer loop vertex 0.311 0.037 1.324 vertex 0.143 0.504 1.426 vertex 0.237 0.028 1.302 endloop endfacet
facet normal -0.692 0.051 -0.720 outer loop vertex 0.237 0.028 1.302 vertex 0.143 0.504 1.426 vertex 0.192 0.544 1.381 endloop endfacet
facet normal -0.692 0.051 -0.720 outer loop vertex 0.237 0.028 1.302 vertex 0.192 0.544 1.381 vertex 0.293 0.035 1.248 endloop endfacet
facet normal 0.876 0.471 -0.103 outer loop vertex 0.192 0.544 1.381 vertex 0.040 0.908 1.744 vertex 0.074 0.853 1.788 endloop endfacet
facet normal 0.876 0.471 -0.103 outer loop vertex 0.192 0.544 1.381 vertex 0.074 0.853 1.788 vertex 0.217 0.513 1.448 endloop endfacet
facet normal -0.116 -0.726 0.678 outer loop vertex 0.217 0.513 1.448 vertex 0.074 0.853 1.788 vertex 0.000 0.844 1.765 endloop endfacet
facet normal -0.116 -0.726 0.678 outer loop vertex 0.217 0.513 1.448 vertex 0.000 0.844 1.765 vertex 0.143 0.504 1.426 endloop endfacet
facet normal -0.757 0.275 -0.593 outer loop vertex 0.143 0.504 1.426 vertex 0.000 0.844 1.765 vertex 0.040 0.908 1.744 endloop endfacet
facet normal -0.757 0.275 -0.593 outer loop vertex 0.143 0.504 1.426 vertex 0.040 0.908 1.744 vertex 0.192 0.544 1.381 endloop endfacet
facet normal 0.795 0.595 0.118 outer loop vertex 0.040 0.908 1.744 vertex -0.123 1.028 2.240 vertex -0.078 0.965 2.251 endloop endfacet
facet normal 0.795 0.595 0.118 outer loop vertex 0.040 0.908 1.744 vertex -0.078 0.965 2.251 vertex 0.074 0.853 1.788 endloop endfacet
facet normal 0.042 -0.968 0.248 outer loop vertex 0.074 0.853 1.788 vertex -0.078 0.965 2.251 vertex -0.152 0.956 2.229 endloop endfacet
facet normal 0.042 -0.968 0.248 outer loop vertex 0.074 0.853 1.788 vertex -0.152 0.956 2.229 vertex 0.000 0.844 1.765 endloop endfacet
facet normal -0.838 0.399 -0.372 outer loop vertex 0.000 0.844 1.765 vertex -0.152 0.956 2.229 vertex -0.123 1.028 2.240 endloop endfacet
facet normal -0.838 0.399 -0.372 outer loop vertex 0.000 0.844 1.765 vertex -0.123 1.028 2.240 vertex 0.040 0.908 1.744 endloop endfacet
facet normal -0.733 0.616 0.290 outer loop vertex -0.980 -0.333 2.240 vertex -0.818 -0.380 2.748 vertex -0.777 -0.319 2.723 endloop endfacet
facet normal -0.733 0.616 0.290 outer loop vertex -0.980 -0.333 2.240 vertex -0.777 -0.319 2.723 vertex -0.928 -0.275 2.247 endloop endfacet
facet normal 0.899 0.357 -0.254 outer loop vertex -0.928 -0.275 2.247 vertex -0.777 -0.319 2.723 vertex -0.752 -0.391 2.708 endloop endfacet
facet normal 0.899 0.357 -0.254 outer loop vertex -0.928 -0.275 2.247 vertex -0.752 -0.391 2.708 vertex -0.904 -0.348 2.233 endloop endfacet
facet normal -0.190 -0.981 -0.029 outer loop vertex -0.904 -0.348 2.233 vertex -0.752 -0.391 2.708 vertex -0.818 -0.380 2.748 endloop endfacet
facet normal -0.190 -0.981 -0.029 outer loop vertex -0.904 -0.348 2.233 vertex -0.818 -0.380 2.748 vertex -0.980 -0.333 2.240 endloop endfacet
facet normal -0.593 0.618 0.516 outer loop vertex -0.818 -0.380 2.748 vertex -0.436 -0.324 3.121 vertex -0.420 -0.267 3.071 endloop endfacet
facet normal -0.593 0.618 0.516 outer loop vertex -0.818 -0.380 2.748 vertex -0.420 -0.267 3.071 vertex -0.777 -0.319 2.723 endloop endfacet
facet normal 0.627 0.352 -0.695 outer loop vertex -0.777 -0.319 2.723 vertex -0.420 -0.267 3.071 vertex -0.395 -0.340 3.056 endloop endfacet
facet normal 0.627 0.352 -0.695 outer loop vertex -0.777 -0.319 2.723 vertex -0.395 -0.340 3.056 vertex -0.752 -0.391 2.708 endloop endfacet
facet normal -0.050 -0.979 0.197 outer loop vertex -0.752 -0.391 2.708 vertex -0.395 -0.340 3.056 vertex -0.436 -0.324 3.121 endloop endfacet
facet normal -0.050 -0.979 0.197 outer loop vertex -0.752 -0.391 2.708 vertex -0.436 -0.324 3.121 vertex -0.818 -0.380 2.748 endloop endfacet
facet normal -0.368 0.668 0.647 outer loop vertex -0.436 -0.324 3.121 vertex 0.062 -0.182 3.257 vertex 0.046 -0.134 3.198 endloop endfacet
facet normal -0.368 0.668 0.647 outer loop vertex -0.436 -0.324 3.121 vertex 0.046 -0.134 3.198 vertex -0.420 -0.267 3.071 endloop endfacet
facet normal 0.187 0.253 -0.949 outer loop vertex -0.420 -0.267 3.071 vertex 0.046 -0.134 3.198 vertex 0.070 -0.207 3.183 endloop endfacet
facet normal 0.187 0.253 -0.949 outer loop vertex -0.420 -0.267 3.071 vertex 0.070 -0.207 3.183 vertex -0.395 -0.340 3.056 endloop endfacet
facet normal 0.175 -0.929 0.327 outer loop vertex -0.395 -0.340 3.056 vertex 0.070 -0.207 3.183 vertex 0.062 -0.182 3.257 endloop endfacet
facet normal 0.175 -0.929 0.327 outer loop vertex -0.395 -0.340 3.056 vertex 0.062 -0.182 3.257 vertex -0.436 -0.324 3.121 endloop endfacet
facet normal -0.116 0.754 0.647 outer loop vertex 0.062 -0.182 3.257 vertex 0.544 0.009 3.121 vertex 0.496 0.044 3.071 endloop endfacet
facet normal -0.116 0.754 0.647 outer loop vertex 0.062 -0.182 3.257 vertex 0.496 0.044 3.071 vertex 0.046 -0.134 3.198 endloop endfacet
facet normal -0.303 0.087 -0.949 outer loop vertex 0.046 -0.134 3.198 vertex 0.496 0.044 3.071 vertex 0.521 -0.028 3.056 endloop endfacet
facet normal -0.303 0.087 -0.949 outer loop vertex 0.046 -0.134 3.198 vertex 0.521 -0.028 3.056 vertex 0.070 -0.207 3.183 endloop endfacet
facet normal 0.427 -0.843 0.327 outer loop vertex 0.070 -0.207 3.183 vertex 0.521 -0.028 3.056 vertex 0.544 0.009 3.121 endloop endfacet
facet normal 0.427 -0.843 0.327 outer loop vertex 0.070 -0.207 3.183 vertex 0.544 0.009 3.121 vertex 0.062 -0.182 3.257 endloop endfacet
facet normal 0.094 0.851 0.516 outer loop vertex 0.544 0.009 3.121 vertex 0.880 0.197 2.748 vertex 0.810 0.221 2.723 endloop endfacet
facet normal 0.094 0.851 0.516 outer loop vertex 0.544 0.009 3.121 vertex 0.810 0.221 2.723 vertex 0.496 0.044 3.071 endloop endfacet
facet normal -0.712 -0.103 -0.695 outer loop vertex 0.496 0.044 3.071 vertex 0.810 0.221 2.723 vertex 0.835 0.148 2.708 endloop endfacet
facet normal -0.712 -0.103 -0.695 outer loop vertex 0.496 0.044 3.071 vertex 0.835 0.148 2.708 vertex 0.521 -0.028 3.056 endloop endfacet
facet normal 0.637 -0.746 0.197 outer loop vertex 0.521 -0.028 3.056 vertex 0.835 0.148 2.708 vertex 0.880 0.197 2.748 endloop endfacet
facet normal 0.637 -0.746 0.197 outer loop vertex 0.521 -0.028 3.056 vertex 0.880 0.197 2.748 vertex 0.544 0.009 3.121 endloop endfacet
facet normal 0.206 0.935 0.290 outer loop vertex 0.880 0.197 2.748 vertex 0.980 0.333 2.240 vertex 0.904 0.348 2.247 endloop endfacet
facet normal 0.206 0.935 0.290 outer loop vertex 0.880 0.197 2.748 vertex 0.904 0.348 2.247 vertex 0.810 0.221 2.723 endloop endfacet
facet normal -0.930 -0.265 -0.254 outer loop vertex 0.810 0.221 2.723 vertex 0.904 0.348 2.247 vertex 0.928 0.275 2.233 endloop endfacet
facet normal -0.930 -0.265 -0.254 outer loop vertex 0.810 0.221 2.723 vertex 0.928 0.275 2.233 vertex 0.835 0.148 2.708 endloop endfacet
facet normal 0.749 -0.662 -0.029 outer loop vertex 0.835 0.148 2.708 vertex 0.928 0.275 2.233 vertex 0.980 0.333 2.240 endloop endfacet
facet normal 0.749 -0.662 -0.029 outer loop vertex 0.835 0.148 2.708 vertex 0.980 0.333 2.240 vertex 0.880 0.197 2.748 endloop endfacet
facet normal 0.190 0.981 0.029 outer loop vertex 0.980 0.333 2.240 vertex 0.818 0.380 1.732 vertex 0.752 0.391 1.772 endloop endfacet
facet normal 0.190 0.981 0.029 outer loop vertex 0.980 0.333 2.240 vertex 0.752 0.391 1.772 vertex 0.904 0.348 2.247 endloop endfacet
facet normal -0.899 -0.357 0.254 outer loop vertex 0.904 0.348 2.247 vertex 0.752 0.391 1.772 vertex 0.777 0.319 1.757 endloop endfacet
facet normal -0.899 -0.357 0.254 outer loop vertex 0.904 0.348 2.247 vertex 0.777 0.319 1.757 vertex 0.928 0.275 2.233 endloop endfacet
facet normal 0.733 -0.616 -0.290 outer loop vertex 0.928 0.275 2.233 vertex 0.777 0.319 1.757 vertex 0.818 0.380 1.732 endloop endfacet
facet normal 0.733 -0.616 -0.290 outer loop vertex 0.928 0.275 2.233 vertex 0.818 0.380 1.732 vertex 0.980 0.333 2.240 endloop endfacet
facet normal 0.050 0.979 -0.197 outer loop vertex 0.818 0.380 1.732 vertex 0.436 0.324 1.359 vertex 0.395 0.340 1.424 endloop endfacet
facet normal 0.050 0.979 -0.197 outer loop vertex 0.818 0.380 1.732 vertex 0.395 0.340 1.424 vertex 0.752 0.391 1.772 endloop endfacet
facet normal -0.627 -0.352 0.695 outer loop vertex 0.752 0.391 1.772 vertex 0.395 0.340 1.424 vertex 0.420 0.267 1.409 endloop endfacet
facet normal -0.627 -0.352 0.695 outer loop vertex 0.752 0.391 1.772 vertex 0.420 0.267 1.409 vertex 0.777 0.319 1.757 endloop endfacet
facet normal 0.593 -0.618 -0.516 outer loop vertex 0.777 0.319 1.757 vertex 0.420 0.267 1.409 vertex 0.436 0.324 1.359 endloop endfacet
facet normal 0.593 -0.618 -0.516 outer loop vertex 0.777 0.319 1.757 vertex 0.436 0.324 1.359 vertex 0.818 0.380 1.732 endloop endfacet
facet normal -0.175 0.929 -0.327 outer loop vertex 0.436 0.324 1.359 vertex -0.062 0.182 1.223 vertex -0.070 0.207 1.297 endloop endfacet
facet normal -0.175 0.929 -0.327 outer loop vertex 0.436 0.324 1.359 vertex -0.070 0.207 1.297 vertex 0.395 0.340 1.424 endloop endfacet
facet normal -0.187 -0.253 0.949 outer loop vertex 0.395 0.340 1.424 vertex -0.070 0.207 1.297 vertex -0.046 0.134 1.282 endloop endfacet
facet normal -0.187 -0.253 0.949 outer loop vertex 0.395 0.340 1.424 vertex -0.046 0.134 1.282 vertex 0.420 0.267 1.409 endloop endfacet
facet normal 0.368 -0.668 -0.647 outer loop vertex 0.420 0.267 1.409 vertex -0.046 0.134 1.282 vertex -0.062 0.182 1.223 endloop endfacet
facet normal 0.368 -0.668 -0.647 outer loop vertex 0.420 0.267 1.409 vertex -0.062 0.182 1.223 vertex 0.436 0.324 1.359 endloop endfacet
facet normal -0.427 0.843 -0.327 outer loop vertex -0.062 0.182 1.223 vertex -0.544 -0.009 1.359 vertex -0.521 0.028 1.424 endloop endfacet
facet normal -0.427 0.843 -0.327 outer loop vertex -0.062 0.182 1.223 vertex -0.521 0.028 1.424 vertex -0.070 0.207 1.297 endloop endfacet
facet normal 0.303 -0.087 0.949 outer loop vertex -0.070 0.207 1.297 vertex -0.521 0.028 1.424 vertex -0.496 -0.044 1.409 endloop endfacet
facet normal 0.303 -0.087 0.949 outer loop vertex -0.070 0.207 1.297 vertex -0.496 -0.044 1.409 vertex -0.046 0.134 1.282 endloop endfacet
facet normal 0.116 -0.754 -0.647 outer loop vertex -0.046 0.134 1.282 vertex -0.496 -0.044 1.409 vertex -0.544 -0.009 1.359 endloop endfacet
facet normal 0.116 -0.754 -0.647 outer loop vertex -0.046 0.134 1.282 vertex -0.544 -0.009 1.359 vertex -0.062 0.182 1.223 endloop endfacet
facet normal -0.637 0.746 -0.197 outer loop vertex -0.544 -0.009 1.359 vertex -0.880 -0.197 1.732 vertex -0.835 -0.148 1.772 endloop endfacet
facet normal -0.637 0.746 -0.197 outer loop vertex -0.544 -0.009 1.359 vertex -0.835 -0.148 1.772 vertex -0.521 0.028 1.424 endloop endfacet
facet normal 0.712 0.103 0.695 outer loop vertex -0.521 0.028 1.424 vertex -0.835 -0.148 1.772 vertex -0.810 -0.221 1.757 endloop endfacet
facet normal 0.712 0.103 0.695 outer loop vertex -0.521 0.028 1.424 vertex -0.810 -0.221 1.757 vertex -0.496 -0.044 1.409 endloop endfacet
facet normal -0.094 -0.851 -0.516 outer loop vertex -0.496 -0.044 1.409 vertex -0.810 -0.221 1.757 vertex -0.880 -0.197 1.732 endloop endfacet
facet normal -0.094 -0.851 -0.516 outer loop vertex -0.496 -0.044 1.409 vertex -0.880 -0.197 1.732 vertex -0.544 -0.009 1.359 endloop endfacet
facet normal -0.749 0.662 0.029 outer loop vertex -0.880 -0.197 1.732 vertex -0.980 -0.333 2.240 vertex -0.928 -0.275 2.247 endloop endfacet
facet normal -0.749 0.662 0.029 outer loop vertex -0.880 -0.197 1.732 vertex -0.928 -0.275 2.247 vertex -0.835 -0.148 1.772 endloop endfacet
facet normal 0.930 0.265 0.254 outer loop vertex -0.835 -0.148 1.772 vertex -0.928 -0.275 2.247 vertex -0.904 -0.348 2.233 endloop endfacet
facet normal 0.930 0.265 0.254 outer loop vertex -0.835 -0.148 1.772 vertex -0.904 -0.348 2.233 vertex -0.810 -0.221 1.757 endloop endfacet
facet normal -0.206 -0.935 -0.290 outer loop vertex -0.810 -0.221 1.757 vertex -0.904 -0.348 2.233 vertex -0.980 -0.333 2.240 endloop endfacet
facet normal -0.206 -0.935 -0.290 outer loop vertex -0.810 -0.221 1.757 vertex -0.980 -0.333 2.240 vertex -0.880 -0.197 1.732 endloop endfacet
facet normal 0.307 0.127 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.876 0.572 2.162 vertex 0.854 0.626 2.162 endloop endfacet
facet normal 0.127 0.307 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.854 0.626 2.162 vertex 0.800 0.648 2.162 endloop endfacet
facet normal -0.127 0.307 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.800 0.648 2.162 vertex 0.746 0.626 2.162 endloop endfacet
facet normal -0.307 0.127 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.746 0.626 2.162 vertex 0.723 0.572 2.162 endloop endfacet
facet normal -0.307 -0.127 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.723 0.572 2.162 vertex 0.746 0.518 2.162 endloop endfacet
facet normal -0.127 -0.307 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.746 0.518 2.162 vertex 0.800 0.496 2.162 endloop endfacet
facet normal 0.127 -0.307 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.800 0.496 2.162 vertex 0.854 0.518 2.162 endloop endfacet
facet normal 0.307 -0.127 0.943 outer loop vertex 0.800 0.572 2.187 vertex 0.854 0.518 2.162 vertex 0.876 0.572 2.162 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex 0.876 0.572 2.162 vertex 0.923 0.572 2.097 vertex 0.887 0.659 2.097 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex 0.876 0.572 2.162 vertex 0.887 0.659 2.097 vertex 0.854 0.626 2.162 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex 0.854 0.626 2.162 vertex 0.887 0.659 2.097 vertex 0.800 0.696 2.097 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex 0.854 0.626 2.162 vertex 0.800 0.696 2.097 vertex 0.800 0.648 2.162 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex 0.800 0.648 2.162 vertex 0.800 0.696 2.097 vertex 0.712 0.659 2.097 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex 0.800 0.648 2.162 vertex 0.712 0.659 2.097 vertex 0.746 0.626 2.162 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex 0.746 0.626 2.162 vertex 0.712 0.659 2.097 vertex 0.676 0.572 2.097 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex 0.746 0.626 2.162 vertex 0.676 0.572 2.097 vertex 0.723 0.572 2.162 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex 0.723 0.572 2.162 vertex 0.676 0.572 2.097 vertex 0.712 0.485 2.097 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex 0.723 0.572 2.162 vertex 0.712 0.485 2.097 vertex 0.746 0.518 2.162 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex 0.746 0.518 2.162 vertex 0.712 0.485 2.097 vertex 0.800 0.448 2.097 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex 0.746 0.518 2.162 vertex 0.800 0.448 2.097 vertex 0.800 0.496 2.162 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex 0.800 0.496 2.162 vertex 0.800 0.448 2.097 vertex 0.887 0.485 2.097 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex 0.800 0.496 2.162 vertex 0.887 0.485 2.097 vertex 0.854 0.518 2.162 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex 0.854 0.518 2.162 vertex 0.887 0.485 2.097 vertex 0.923 0.572 2.097 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex 0.854 0.518 2.162 vertex 0.923 0.572 2.097 vertex 0.876 0.572 2.162 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex 0.923 0.572 2.097 vertex 0.923 0.572 2.017 vertex 0.887 0.659 2.017 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex 0.923 0.572 2.097 vertex 0.887 0.659 2.017 vertex 0.887 0.659 2.097 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex 0.887 0.659 2.097 vertex 0.887 0.659 2.017 vertex 0.800 0.696 2.017 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex 0.887 0.659 2.097 vertex 0.800 0.696 2.017 vertex 0.800 0.696 2.097 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex 0.800 0.696 2.097 vertex 0.800 0.696 2.017 vertex 0.712 0.659 2.017 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex 0.800 0.696 2.097 vertex 0.712 0.659 2.017 vertex 0.712 0.659 2.097 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex 0.712 0.659 2.097 vertex 0.712 0.659 2.017 vertex 0.676 0.572 2.017 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex 0.712 0.659 2.097 vertex 0.676 0.572 2.017 vertex 0.676 0.572 2.097 endloop endfacet
facet normal -0.924 -0.383 -0.000 outer loop vertex 0.676 0.572 2.097 vertex 0.676 0.572 2.017 vertex 0.712 0.485 2.017 endloop endfacet
facet normal -0.924 -0.383 0.000 outer loop vertex 0.676 0.572 2.097 vertex 0.712 0.485 2.017 vertex 0.712 0.485 2.097 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex 0.712 0.485 2.097 vertex 0.712 0.485 2.017 vertex 0.800 0.448 2.017 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex 0.712 0.485 2.097 vertex 0.800 0.448 2.017 vertex 0.800 0.448 2.097 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex 0.800 0.448 2.097 vertex 0.800 0.448 2.017 vertex 0.887 0.485 2.017 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex 0.800 0.448 2.097 vertex 0.887 0.485 2.017 vertex 0.887 0.485 2.097 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex 0.887 0.485 2.097 vertex 0.887 0.485 2.017 vertex 0.923 0.572 2.017 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex 0.887 0.485 2.097 vertex 0.923 0.572 2.017 vertex 0.923 0.572 2.097 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex 0.923 0.572 2.017 vertex 0.876 0.572 1.952 vertex 0.854 0.626 1.952 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex 0.923 0.572 2.017 vertex 0.854 0.626 1.952 vertex 0.887 0.659 2.017 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex 0.887 0.659 2.017 vertex 0.854 0.626 1.952 vertex 0.800 0.648 1.952 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex 0.887 0.659 2.017 vertex 0.800 0.648 1.952 vertex 0.800 0.696 2.017 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex 0.800 0.696 2.017 vertex 0.800 0.648 1.952 vertex 0.746 0.626 1.952 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex 0.800 0.696 2.017 vertex 0.746 0.626 1.952 vertex 0.712 0.659 2.017 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex 0.712 0.659 2.017 vertex 0.746 0.626 1.952 vertex 0.723 0.572 1.952 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex 0.712 0.659 2.017 vertex 0.723 0.572 1.952 vertex 0.676 0.572 2.017 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex 0.676 0.572 2.017 vertex 0.723 0.572 1.952 vertex 0.746 0.518 1.952 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex 0.676 0.572 2.017 vertex 0.746 0.518 1.952 vertex 0.712 0.485 2.017 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex 0.712 0.485 2.017 vertex 0.746 0.518 1.952 vertex 0.800 0.496 1.952 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex 0.712 0.485 2.017 vertex 0.800 0.496 1.952 vertex 0.800 0.448 2.017 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex 0.800 0.448 2.017 vertex 0.800 0.496 1.952 vertex 0.854 0.518 1.952 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex 0.800 0.448 2.017 vertex 0.854 0.518 1.952 vertex 0.887 0.485 2.017 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex 0.887 0.485 2.017 vertex 0.854 0.518 1.952 vertex 0.876 0.572 1.952 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex 0.887 0.485 2.017 vertex 0.876 0.572 1.952 vertex 0.923 0.572 2.017 endloop endfacet
facet normal 0.307 0.127 -0.943 outer loop vertex 0.876 0.572 1.952 vertex 0.800 0.572 1.927 vertex 0.854 0.626 1.952 endloop endfacet
facet normal 0.127 0.307 -0.943 outer loop vertex 0.854 0.626 1.952 vertex 0.800 0.572 1.927 vertex 0.800 0.648 1.952 endloop endfacet
facet normal -0.127 0.307 -0.943 outer loop vertex 0.800 0.648 1.952 vertex 0.800 0.572 1.927 vertex 0.746 0.626 1.952 endloop endfacet
facet normal -0.307 0.127 -0.943 outer loop vertex 0.746 0.626 1.952 vertex 0.800 0.572 1.927 vertex 0.723 0.572 1.952 endloop endfacet
facet normal -0.307 -0.127 -0.943 outer loop vertex 0.723 0.572 1.952 vertex 0.800 0.572 1.927 vertex 0.746 0.518 1.952 endloop endfacet
facet normal -0.127 -0.307 -0.943 outer loop vertex 0.746 0.518 1.952 vertex 0.800 0.572 1.927 vertex 0.800 0.496 1.952 endloop endfacet
facet normal 0.127 -0.307 -0.943 outer loop vertex 0.800 0.496 1.952 vertex 0.800 0.572 1.927 vertex 0.854 0.518 1.952 endloop endfacet
facet normal 0.307 -0.127 -0.943 outer loop vertex 0.854 0.518 1.952 vertex 0.800 0.572 1.927 vertex 0.876 0.572 1.952 endloop endfacet
facet normal 0.307 0.127 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.027 -0.786 2.936 vertex -0.045 -0.743 2.936 endloop endfacet
facet normal 0.127 0.307 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.045 -0.743 2.936 vertex -0.089 -0.725 2.936 endloop endfacet
facet normal -0.127 0.307 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.089 -0.725 2.936 vertex -0.133 -0.743 2.936 endloop endfacet
facet normal -0.307 0.127 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.133 -0.743 2.936 vertex -0.151 -0.786 2.936 endloop endfacet
facet normal -0.307 -0.127 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.151 -0.786 2.936 vertex -0.133 -0.830 2.936 endloop endfacet
facet normal -0.127 -0.307 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.133 -0.830 2.936 vertex -0.089 -0.848 2.936 endloop endfacet
facet normal 0.127 -0.307 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.089 -0.848 2.936 vertex -0.045 -0.830 2.936 endloop endfacet
facet normal 0.307 -0.127 0.943 outer loop vertex -0.089 -0.786 2.956 vertex -0.045 -0.830 2.936 vertex -0.027 -0.786 2.936 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex -0.027 -0.786 2.936 vertex 0.011 -0.786 2.884 vertex -0.018 -0.716 2.884 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex -0.027 -0.786 2.936 vertex -0.018 -0.716 2.884 vertex -0.045 -0.743 2.936 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex -0.045 -0.743 2.936 vertex -0.018 -0.716 2.884 vertex -0.089 -0.687 2.884 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex -0.045 -0.743 2.936 vertex -0.089 -0.687 2.884 vertex -0.089 -0.725 2.936 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex -0.089 -0.725 2.936 vertex -0.089 -0.687 2.884 vertex -0.160 -0.716 2.884 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex -0.089 -0.725 2.936 vertex -0.160 -0.716 2.884 vertex -0.133 -0.743 2.936 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex -0.133 -0.743 2.936 vertex -0.160 -0.716 2.884 vertex -0.189 -0.786 2.884 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex -0.133 -0.743 2.936 vertex -0.189 -0.786 2.884 vertex -0.151 -0.786 2.936 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex -0.151 -0.786 2.936 vertex -0.189 -0.786 2.884 vertex -0.160 -0.857 2.884 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex -0.151 -0.786 2.936 vertex -0.160 -0.857 2.884 vertex -0.133 -0.830 2.936 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex -0.133 -0.830 2.936 vertex -0.160 -0.857 2.884 vertex -0.089 -0.886 2.884 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex -0.133 -0.830 2.936 vertex -0.089 -0.886 2.884 vertex -0.089 -0.848 2.936 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex -0.089 -0.848 2.936 vertex -0.089 -0.886 2.884 vertex -0.018 -0.857 2.884 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex -0.089 -0.848 2.936 vertex -0.018 -0.857 2.884 vertex -0.045 -0.830 2.936 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex -0.045 -0.830 2.936 vertex -0.018 -0.857 2.884 vertex 0.011 -0.786 2.884 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex -0.045 -0.830 2.936 vertex 0.011 -0.786 2.884 vertex -0.027 -0.786 2.936 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex 0.011 -0.786 2.884 vertex 0.011 -0.786 2.819 vertex -0.018 -0.716 2.819 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex 0.011 -0.786 2.884 vertex -0.018 -0.716 2.819 vertex -0.018 -0.716 2.884 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex -0.018 -0.716 2.884 vertex -0.018 -0.716 2.819 vertex -0.089 -0.687 2.819 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex -0.018 -0.716 2.884 vertex -0.089 -0.687 2.819 vertex -0.089 -0.687 2.884 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex -0.089 -0.687 2.884 vertex -0.089 -0.687 2.819 vertex -0.160 -0.716 2.819 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex -0.089 -0.687 2.884 vertex -0.160 -0.716 2.819 vertex -0.160 -0.716 2.884 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex -0.160 -0.716 2.884 vertex -0.160 -0.716 2.819 vertex -0.189 -0.786 2.819 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex -0.160 -0.716 2.884 vertex -0.189 -0.786 2.819 vertex -0.189 -0.786 2.884 endloop endfacet
facet normal -0.924 -0.383 -0.000 outer loop vertex -0.189 -0.786 2.884 vertex -0.189 -0.786 2.819 vertex -0.160 -0.857 2.819 endloop endfacet
facet normal -0.924 -0.383 0.000 outer loop vertex -0.189 -0.786 2.884 vertex -0.160 -0.857 2.819 vertex -0.160 -0.857 2.884 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex -0.160 -0.857 2.884 vertex -0.160 -0.857 2.819 vertex -0.089 -0.886 2.819 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex -0.160 -0.857 2.884 vertex -0.089 -0.886 2.819 vertex -0.089 -0.886 2.884 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex -0.089 -0.886 2.884 vertex -0.089 -0.886 2.819 vertex -0.018 -0.857 2.819 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex -0.089 -0.886 2.884 vertex -0.018 -0.857 2.819 vertex -0.018 -0.857 2.884 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex -0.018 -0.857 2.884 vertex -0.018 -0.857 2.819 vertex 0.011 -0.786 2.819 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex -0.018 -0.857 2.884 vertex 0.011 -0.786 2.819 vertex 0.011 -0.786 2.884 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex 0.011 -0.786 2.819 vertex -0.027 -0.786 2.766 vertex -0.045 -0.743 2.766 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex 0.011 -0.786 2.819 vertex -0.045 -0.743 2.766 vertex -0.018 -0.716 2.819 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex -0.018 -0.716 2.819 vertex -0.045 -0.743 2.766 vertex -0.089 -0.725 2.766 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex -0.018 -0.716 2.819 vertex -0.089 -0.725 2.766 vertex -0.089 -0.687 2.819 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex -0.089 -0.687 2.819 vertex -0.089 -0.725 2.766 vertex -0.133 -0.743 2.766 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex -0.089 -0.687 2.819 vertex -0.133 -0.743 2.766 vertex -0.160 -0.716 2.819 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex -0.160 -0.716 2.819 vertex -0.133 -0.743 2.766 vertex -0.151 -0.786 2.766 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex -0.160 -0.716 2.819 vertex -0.151 -0.786 2.766 vertex -0.189 -0.786 2.819 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex -0.189 -0.786 2.819 vertex -0.151 -0.786 2.766 vertex -0.133 -0.830 2.766 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex -0.189 -0.786 2.819 vertex -0.133 -0.830 2.766 vertex -0.160 -0.857 2.819 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex -0.160 -0.857 2.819 vertex -0.133 -0.830 2.766 vertex -0.089 -0.848 2.766 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex -0.160 -0.857 2.819 vertex -0.089 -0.848 2.766 vertex -0.089 -0.886 2.819 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex -0.089 -0.886 2.819 vertex -0.089 -0.848 2.766 vertex -0.045 -0.830 2.766 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex -0.089 -0.886 2.819 vertex -0.045 -0.830 2.766 vertex -0.018 -0.857 2.819 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex -0.018 -0.857 2.819 vertex -0.045 -0.830 2.766 vertex -0.027 -0.786 2.766 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex -0.018 -0.857 2.819 vertex -0.027 -0.786 2.766 vertex 0.011 -0.786 2.819 endloop endfacet
facet normal 0.307 0.127 -0.943 outer loop vertex -0.027 -0.786 2.766 vertex -0.089 -0.786 2.746 vertex -0.045 -0.743 2.766 endloop endfacet
facet normal 0.127 0.307 -0.943 outer loop vertex -0.045 -0.743 2.766 vertex -0.089 -0.786 2.746 vertex -0.089 -0.725 2.766 endloop endfacet
facet normal -0.127 0.307 -0.943 outer loop vertex -0.089 -0.725 2.766 vertex -0.089 -0.786 2.746 vertex -0.133 -0.743 2.766 endloop endfacet
facet normal -0.307 0.127 -0.943 outer loop vertex -0.133 -0.743 2.766 vertex -0.089 -0.786 2.746 vertex -0.151 -0.786 2.766 endloop endfacet
facet normal -0.307 -0.127 -0.943 outer loop vertex -0.151 -0.786 2.766 vertex -0.089 -0.786 2.746 vertex -0.133 -0.830 2.766 endloop endfacet
facet normal -0.127 -0.307 -0.943 outer loop vertex -0.133 -0.830 2.766 vertex -0.089 -0.786 2.746 vertex -0.089 -0.848 2.766 endloop endfacet
facet normal 0.127 -0.307 -0.943 outer loop vertex -0.089 -0.848 2.766 vertex -0.089 -0.786 2.746 vertex -0.045 -0.830 2.766 endloop endfacet
facet normal 0.307 -0.127 -0.943 outer loop vertex -0.045 -0.830 2.766 vertex -0.089 -0.786 2.746 vertex -0.027 -0.786 2.766 endloop endfacet
facet normal 0.307 0.127 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.119 0.130 1.364 vertex -0.139 0.180 1.364 endloop endfacet
facet normal 0.127 0.307 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.139 0.180 1.364 vertex -0.189 0.201 1.364 endloop endfacet
facet normal -0.127 0.307 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.189 0.201 1.364 vertex -0.239 0.180 1.364 endloop endfacet
facet normal -0.307 0.127 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.239 0.180 1.364 vertex -0.260 0.130 1.364 endloop endfacet
facet normal -0.307 -0.127 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.260 0.130 1.364 vertex -0.239 0.080 1.364 endloop endfacet
facet normal -0.127 -0.307 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.239 0.080 1.364 vertex -0.189 0.060 1.364 endloop endfacet
facet normal 0.127 -0.307 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.189 0.060 1.364 vertex -0.139 0.080 1.364 endloop endfacet
facet normal 0.307 -0.127 0.943 outer loop vertex -0.189 0.130 1.387 vertex -0.139 0.080 1.364 vertex -0.119 0.130 1.364 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex -0.119 0.130 1.364 vertex -0.075 0.130 1.304 vertex -0.108 0.211 1.304 endloop endfacet
facet normal 0.767 0.318 0.557 outer loop vertex -0.119 0.130 1.364 vertex -0.108 0.211 1.304 vertex -0.139 0.180 1.364 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex -0.139 0.180 1.364 vertex -0.108 0.211 1.304 vertex -0.189 0.244 1.304 endloop endfacet
facet normal 0.318 0.767 0.557 outer loop vertex -0.139 0.180 1.364 vertex -0.189 0.244 1.304 vertex -0.189 0.201 1.364 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex -0.189 0.201 1.364 vertex -0.189 0.244 1.304 vertex -0.270 0.211 1.304 endloop endfacet
facet normal -0.318 0.767 0.557 outer loop vertex -0.189 0.201 1.364 vertex -0.270 0.211 1.304 vertex -0.239 0.180 1.364 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex -0.239 0.180 1.364 vertex -0.270 0.211 1.304 vertex -0.303 0.130 1.304 endloop endfacet
facet normal -0.767 0.318 0.557 outer loop vertex -0.239 0.180 1.364 vertex -0.303 0.130 1.304 vertex -0.260 0.130 1.364 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex -0.260 0.130 1.364 vertex -0.303 0.130 1.304 vertex -0.270 0.050 1.304 endloop endfacet
facet normal -0.767 -0.318 0.557 outer loop vertex -0.260 0.130 1.364 vertex -0.270 0.050 1.304 vertex -0.239 0.080 1.364 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex -0.239 0.080 1.364 vertex -0.270 0.050 1.304 vertex -0.189 0.016 1.304 endloop endfacet
facet normal -0.318 -0.767 0.557 outer loop vertex -0.239 0.080 1.364 vertex -0.189 0.016 1.304 vertex -0.189 0.060 1.364 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex -0.189 0.060 1.364 vertex -0.189 0.016 1.304 vertex -0.108 0.050 1.304 endloop endfacet
facet normal 0.318 -0.767 0.557 outer loop vertex -0.189 0.060 1.364 vertex -0.108 0.050 1.304 vertex -0.139 0.080 1.364 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex -0.139 0.080 1.364 vertex -0.108 0.050 1.304 vertex -0.075 0.130 1.304 endloop endfacet
facet normal 0.767 -0.318 0.557 outer loop vertex -0.139 0.080 1.364 vertex -0.075 0.130 1.304 vertex -0.119 0.130 1.364 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex -0.075 0.130 1.304 vertex -0.075 0.130 1.230 vertex -0.108 0.211 1.230 endloop endfacet
facet normal 0.924 0.383 0.000 outer loop vertex -0.075 0.130 1.304 vertex -0.108 0.211 1.230 vertex -0.108 0.211 1.304 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex -0.108 0.211 1.304 vertex -0.108 0.211 1.230 vertex -0.189 0.244 1.230 endloop endfacet
facet normal 0.383 0.924 0.000 outer loop vertex -0.108 0.211 1.304 vertex -0.189 0.244 1.230 vertex -0.189 0.244 1.304 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex -0.189 0.244 1.304 vertex -0.189 0.244 1.230 vertex -0.270 0.211 1.230 endloop endfacet
facet normal -0.383 0.924 0.000 outer loop vertex -0.189 0.244 1.304 vertex -0.270 0.211 1.230 vertex -0.270 0.211 1.304 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex -0.270 0.211 1.304 vertex -0.270 0.211 1.230 vertex -0.303 0.130 1.230 endloop endfacet
facet normal -0.924 0.383 0.000 outer loop vertex -0.270 0.211 1.304 vertex -0.303 0.130 1.230 vertex -0.303 0.130 1.304 endloop endfacet
facet normal -0.924 -0.383 0.000 outer loop vertex -0.303 0.130 1.304 vertex -0.303 0.130 1.230 vertex -0.270 0.050 1.230 endloop endfacet
facet normal -0.924 -0.383 0.000 outer loop vertex -0.303 0.130 1.304 vertex -0.270 0.050 1.230 vertex -0.270 0.050 1.304 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex -0.270 0.050 1.304 vertex -0.270 0.050 1.230 vertex -0.189 0.016 1.230 endloop endfacet
facet normal -0.383 -0.924 0.000 outer loop vertex -0.270 0.050 1.304 vertex -0.189 0.016 1.230 vertex -0.189 0.016 1.304 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex -0.189 0.016 1.304 vertex -0.189 0.016 1.230 vertex -0.108 0.050 1.230 endloop endfacet
facet normal 0.383 -0.924 0.000 outer loop vertex -0.189 0.016 1.304 vertex -0.108 0.050 1.230 vertex -0.108 0.050 1.304 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex -0.108 0.050 1.304 vertex -0.108 0.050 1.230 vertex -0.075 0.130 1.230 endloop endfacet
facet normal 0.924 -0.383 0.000 outer loop vertex -0.108 0.050 1.304 vertex -0.075 0.130 1.230 vertex -0.075 0.130 1.304 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex -0.075 0.130 1.230 vertex -0.119 0.130 1.170 vertex -0.139 0.180 1.170 endloop endfacet
facet normal 0.767 0.318 -0.557 outer loop vertex -0.075 0.130 1.230 vertex -0.139 0.180 1.170 vertex -0.108 0.211 1.230 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex -0.108 0.211 1.230 vertex -0.139 0.180 1.170 vertex -0.189 0.201 1.170 endloop endfacet
facet normal 0.318 0.767 -0.557 outer loop vertex -0.108 0.211 1.230 vertex -0.189 0.201 1.170 vertex -0.189 0.244 1.230 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex -0.189 0.244 1.230 vertex -0.189 0.201 1.170 vertex -0.239 0.180 1.170 endloop endfacet
facet normal -0.318 0.767 -0.557 outer loop vertex -0.189 0.244 1.230 vertex -0.239 0.180 1.170 vertex -0.270 0.211 1.230 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex -0.270 0.211 1.230 vertex -0.239 0.180 1.170 vertex -0.260 0.130 1.170 endloop endfacet
facet normal -0.767 0.318 -0.557 outer loop vertex -0.270 0.211 1.230 vertex -0.260 0.130 1.170 vertex -0.303 0.130 1.230 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex -0.303 0.130 1.230 vertex -0.260 0.130 1.170 vertex -0.239 0.080 1.170 endloop endfacet
facet normal -0.767 -0.318 -0.557 outer loop vertex -0.303 0.130 1.230 vertex -0.239 0.080 1.170 vertex -0.270 0.050 1.230 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex -0.270 0.050 1.230 vertex -0.239 0.080 1.170 vertex -0.189 0.060 1.170 endloop endfacet
facet normal -0.318 -0.767 -0.557 outer loop vertex -0.270 0.050 1.230 vertex -0.189 0.060 1.170 vertex -0.189 0.016 1.230 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex -0.189 0.016 1.230 vertex -0.189 0.060 1.170 vertex -0.139 0.080 1.170 endloop endfacet
facet normal 0.318 -0.767 -0.557 outer loop vertex -0.189 0.016 1.230 vertex -0.139 0.080 1.170 vertex -0.108 0.050 1.230 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex -0.108 0.050 1.230 vertex -0.139 0.080 1.170 vertex -0.119 0.130 1.170 endloop endfacet
facet normal 0.767 -0.318 -0.557 outer loop vertex -0.108 0.050 1.230 vertex -0.119 0.130 1.170 vertex -0.075 0.130 1.230 endloop endfacet
facet normal 0.307 0.127 -0.943 outer loop vertex -0.119 0.130 1.170 vertex -0.189 0.130 1.147 vertex -0.139 0.180 1.170 endloop endfacet
facet normal 0.127 0.307 -0.943 outer loop vertex -0.139 0.180 1.170 vertex -0.189 0.130 1.147 vertex -0.189 0.201 1.170 endloop endfacet
facet normal -0.127 0.307 -0.943 outer loop vertex -0.189 0.201 1.170 vertex -0.189 0.130 1.147 vertex -0.239 0.180 1.170 endloop endfacet
facet normal -0.307 0.127 -0.943 outer loop vertex -0.239 0.180 1.170 vertex -0.189 0.130 1.147 vertex -0.260 0.130 1.170 endloop endfacet
facet normal -0.307 -0.127 -0.943 outer loop vertex -0.260 0.130 1.170 vertex -0.189 0.130 1.147 vertex -0.239 0.080 1.170 endloop endfacet
facet normal -0.127 -0.307 -0.943 outer loop vertex -0.239 0.080 1.170 vertex -0.189 0.130 1.147 vertex -0.189 0.060 1.170 endloop endfacet
facet normal 0.127 -0.307 -0.943 outer loop vertex -0.189 0.060 1.170 vertex -0.189 0.130 1.147 vertex -0.139 0.080 1.170 endloop endfacet
facet normal 0.307 -0.127 -0.943 outer loop vertex -0.139 0.080 1.170 vertex -0.189 0.130 1.147 vertex -0.119 0.130 1.170 endloop endfacet
endsolid myworkaibrain_orbitarium
```

<p align="center"><sub>
Ещё один экспонат отдельно: <a href=".github/assets/exhibits/open-source-atlas.stl"><b>полный STL Атласа открытого кода</b> · 35 375 треугольников</a> &nbsp;·&nbsp;
<a href=".github/assets/exhibits/open-source-atlas-lite.stl">облегчённый Атлас · 7 335 треугольников</a>
</sub></p>

<div align="center">
<sub>
Хотите покрутить полноразмерные модели из самих презентаций в нативном 3D-просмотрщике GitHub?&nbsp; Откройте любой слепок:<br/>
<a href=".github/assets/exhibits/ship.stl"><b>⛵ Парусник Кантильона</b> (14 042 Δ)</a> &nbsp;·&nbsp;
<a href=".github/assets/exhibits/lighthouse.stl"><b>🗼 Маяк «Трёх чудес»</b> (10 216 Δ)</a> &nbsp;·&nbsp;
<a href=".github/assets/exhibits/locomotive.stl"><b>🚂 Паровоз Шумпетера</b> (27 656 Δ)</a> &nbsp;·&nbsp;
<a href=".github/assets/exhibits/open-source-atlas.stl"><b>🌐 Атлас открытого кода</b> (35 375 Δ)</a>
</sub>
</div>

---

## Главный инженерный секрет · один скелет вместо десятка объектов

В браузерных `three.js`-сценах волны, паруса и чайку легко анимировать отдельными узлами (`translation` / `rotation` / `scale` на нодах glTF). **PowerPoint при импорте `.glb` полностью игнорирует объектные TRS-ключи** — он воспроизводит только **первую скелетную анимацию (`skins[0]`)**.

Ниже — два точных векторных оттиска, снятых напрямую с буферов реальной модели [`presentations/cantillon/models/glb/ship.glb`](presentations/cantillon/models/glb/ship.glb): слева внешняя гравюра из **14 042 треугольников**, справа — рентген **23 костей единой арматуры**, к которым через `JOINTS_0` / `WEIGHTS_0` привязаны корпус, 7 парусов, вымпел из 3 звеньев, 8 бегущих волн и крылья чайки.

<p align="center">
  <img src=".github/assets/plate-mesh.svg" width="49%" alt="Лист I — гравюра поверхности парусника Кантильона (14 042 грани)">
  <img src=".github/assets/plate-bones.svg" width="49%" alt="Лист II — рентген единого скелета из 23 костей в ship.glb">
</p>

> [!IMPORTANT]
> **Четыре правила, без которых 3D в PowerPoint ломается:**
> 1. **Единый `Armature`** на всю сцену: дым, искры, волны, маятники и шестерни скинятся к костям одного скелета (`export_skins=True`, `export_nla_strips=False`, `export_anim_single_armature=True`, без Draco-сжатия).
> 2. **Никакой прозрачности `BLEND` на `.glb`**: полупрозрачные шейдеры дают жёсткие артефакты сортировки глубины в Direct3D-движке Office — только `OPAQUE`, геометрия и эмиссия.
> 3. **Точный `fallback`-постер Cycles**: каждый `model3d` обязан ссылаться и на `model.glb`, и на `poster.png` того же ракурса — благодаря этому колода безупречно открывается в LibreOffice, Google Slides, Keynote и LMS.
> 4. **Никаких пустых `extLst` и кириллицы в `docPr/@name`**: пустой `<p:extLst/>` вызывает диалог *«PowerPoint обнаружил проблему с содержимым»*, а имена для спаривания Morph пишутся латиницей с префиксом `!!` (`!!ship`, `!!coin`).

---

## Примеры экспорта и Примеры презентаций · пять спектаклей

В репозитории пять завершённых работ разного масштаба — от исторических музейных кунсткамер XVIII–XX веков и концентрированного шоурила из трёх сложных сцен до живой вулканической диорамы и инженерного MLOps-доклада.

- Папка **[`exports/`](exports/)** (*«Примеры экспорта»*) хранит готовые к показу `.pptx`, контакт-листы и полные речи докладчика.
- Папка **[`presentations/`](presentations/)** (*«Примеры презентаций»*) хранит весь порождающий код: генераторы геометрии `make_models.py`, сборщики слайдов `build.js`, рендеры и исходные `.glb`.

| Спектакль | Слайдов · Моделей | Примеры экспорта (`.pptx` + речь) | Примеры презентаций (код) | Ключевые 3D-экспонаты и приёмы |
| :--- | :---: | :--- | :--- | :--- |
| **Ричард Кантильон** | `10` · `14 .glb` | [`.pptx` (9.8 МБ)](exports/cantillon-3d-presentation.pptx) · [скрипт](exports/cantillon-presentation-script.md) | [`presentations/cantillon/`](presentations/cantillon/) | Парусник на 8 костях волн (`23` кости), арфа с 13 струнами, мыльный пузырь Миссисипи, весы, свеча с мотыльком, луидор `!!coin` |
| **Йозеф Шумпетер** | `15` · `14 .glb` | [`.pptx` (14 МБ)](exports/schumpeter-3d-presentation.pptx) · [скрипт](exports/schumpeter-presentation-script.md) | [`presentations/schumpeter/`](presentations/schumpeter/) | Паровоз инноваций (`27 656 Δ`), маятник Ньютона, глобус, песочные часы, шахматный король, шестерня прогресса `!!gear` |
| **Три чуда** | `3` · `4 .glb` | [`.pptx` (3.5 МБ)](exports/wow-3d-wonders.pptx) · [скрипт](exports/wow-wonders-script.md) | [`presentations/wow/`](presentations/wow/) | Концентрат скелетной магии: маяк с двойным лучом (`14` костей), ярмарочная карусель (`5` костей), торнадо с молнией (`15` костей) |
| **Остров огня** | `1` · `3 .glb` | [`.pptx` (2.0 МБ)](exports/fun-fire-island.pptx) · [скрипт](exports/fun-fire-island-script.md) | [`presentations/fun/`](presentations/fun/) | Пять живых размещений на одном слайде (`64` кости суммарно): вулкан с орбитальным драконом (`40` костей), кипящая лава и парные факелы |
| **MLOps: как довести прогноз до реальной работы** | `17` · `18 .glb` | [`.pptx` (9.8 МБ)](exports/mlops-3d-presentation.pptx) · [автономный HTML](exports/mlops-interactive-presentation.html) · [речь](exports/mlops-presentation-script.md) · [источники](exports/mlops-presentation-sources.md) · [превью](exports/mlops-preview.jpg) | [`presentations/mlops/`](presentations/mlops/) | Сквозная история кофейного спроса, проверка кандидата и безопасный выпуск; учебный числовой пример, десять атрибутированных корпоративных кейсов, 18 тематических 3D-моделей и план старта для одной модели |

> **Отдельно от пяти презентаций:** [необязательный Sculta CAD-пилот](presentations/sculta/) — статический редуктор с [четырёхракурсным превью](presentations/sculta/assets/gear-train-quad.png), размерным SVG и воспроизводимой проверкой геометрии. Blender остаётся основным для PowerPoint-анимации.

<br/>

### Живое движение в кадре · *Остров огня* (`64` кости на одном слайде)

> *При системной настройке `prefers-reduced-motion: reduce` GIF-анимации ниже автоматически уступают место статичным стоп-кадрам.*

<div align="center">

<img src="presentations/fun/preview/slide-01.png" width="92%" alt="Слайд Остров огня — пять живых 3D-моделей на одном слайде">

<br/><br/>

<table>
  <tr>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/volcano-still.png">
        <img src="presentations/fun/preview/volcano.gif" width="220" alt="Вулкан — 40 костей">
      </picture>
      <br/><sub><b>volcano.glb</b> · 40 костей · вулкан и дракон</sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/lavapool-still.png">
        <img src="presentations/fun/preview/lavapool.gif" width="220" alt="Лавовое озеро — 20 костей">
      </picture>
      <br/><sub><b>lavapool.glb</b> · 20 костей · пузыри магмы</sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/torch-still.png">
        <img src="presentations/fun/preview/torch.gif" width="220" alt="Факел — 7 костей">
      </picture>
      <br/><sub><b>torch.glb</b> · 7 костей · языки пламени</sub>
    </td>
  </tr>
</table>

</div>

<details>
<summary><b>🖼 Развернуть контакт-листы всех слайдов (Кантильон · Шумпетер · Три чуда)</b></summary>
<br/>

#### 1. Ричард Кантильон — 10 слайдов ([скачать `.pptx`](exports/cantillon-3d-presentation.pptx))
<img src="exports/cantillon-preview.jpg" width="100%" alt="Контакт-лист 10 слайдов презентации Ричард Кантильон">

#### 2. Йозеф Шумпетер — 15 слайдов ([скачать `.pptx`](exports/schumpeter-3d-presentation.pptx))
<img src="exports/schumpeter-preview.jpg" width="100%" alt="Контакт-лист 15 слайдов презентации Йозеф Шумпетер">

#### 3. Три чуда — 3 слайда ([скачать `.pptx`](exports/wow-3d-wonders.pptx))
<img src="exports/wow-preview.jpg" width="100%" alt="Контакт-лист 3 слайдов презентации Три чуда">

</details>

---

## Хореография `3D Morph` и точная математика камеры OpenXML

Чтобы 3D-модель не вспыхивала на месте, а **влетала из-за кулис с одновременным разворотом в три четверти**, на каждом слайде живут невидимые зрителю дублёры с тем же именем `!!name` за пределами холста $10'' \times 5.625''$:

<div align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/morph-reel-still.svg">
  <img src=".github/assets/morph-reel.svg" width="100%" alt="Кинолента хореографии 3D Morph между соседними слайдами">
</picture>
</div>

При инъекции `am3d:model3d` в `ppt/slides/slideN.xml` дистанция камеры $\text{CAMZ}$, углы в шестидесятитысячных долях градуса и масштаб модели вычисляются строго аналитически из ограничивающей сферы радиуса $r$ при поле зрения $\text{FOV} = 45^\circ$:

```math
\text{CAMZ} = \frac{r}{\sin(22.5^\circ)} \cdot 36\,000\,000, \qquad \theta_{\text{OpenXML}} = \bigl(\theta^\circ \bmod 360^\circ\bigr) \cdot 60\,000, \qquad 1'' = 914\,400\;\text{EMU}
```

Если на каждом следующем слайде уменьшать крен медальона `!!coin` на $\Delta r_z = -146^\circ$ и сдвигать его вдоль верхней рамки от $x_0$ к $x_1$, то путь центра за $N$ слайдов и угол качения образуют согласованную кинематическую пару:

```math
x_k = x_0 + \frac{k}{N - 1}(x_1 - x_0), \qquad r_{z,k} = (-146^\circ \cdot k) \bmod 360^\circ \quad \Longrightarrow \quad \text{чистое качение без скольжения.}
```

---

## Анатомический отпечаток репозитория

Каждый круг на карте ниже — реальный отслеживаемый файл в Git (размер нелинейно пропорционален байтам; при открытии самого SVG во вкладке браузера наведение курсора на любой круг показывает точный путь и вес файла).

<div align="center">
<picture>
  <source media="(max-width: 600px)" srcset=".github/assets/repo-fingerprint-compact.svg">
  <img src=".github/assets/repo-fingerprint.svg" width="100%" alt="Отпечаток репозитория MyWorkAiBrain: 1 круг = 1 файл">
</picture>
</div>

```text
MyWorkAiBrain/
├── AGENTS.md                        # Операционный плейбук для ИИ-агентов (правила, конвейер, запреты)
├── train-ai/                        # Полный курс из 7 глав + рабочие сниппеты в train-ai/examples/
├── exports/                         # «Примеры экспорта» — готовые .pptx, контакт-листы и скрипты речи
├── presentations/                   # «Примеры презентаций» — исходный код пяти проектов, Sculta-пилот и общий движок
│   ├── cantillon/                   #   10 слайдов · Ричард Кантильон (14 .glb + эталон rig.py)
│   ├── schumpeter/                  #   15 слайдов · Йозеф Шумпетер (ядро lib.js + pptx3d.js + render.py)
│   ├── wow/                         #    3 слайда  · Три чуда: маяк, карусель, торнадо
│   ├── fun/                         #    1 слайд   · Остров огня: вулкан, дракон, лава, факелы
│   └── tools/                       #   Утилиты: setup-env.sh, validate-pptx.py, contact-sheet.py, build-readme-assets.py
└── .github/assets/                  # Векторные гравюры, кристалл, печати, кинолента Morph и .stl-слепки
```

---

## Учебник в семи главах · [`train-ai/`](train-ai/)

Если к репозиторию подключается новый ИИ-агент (Claude Code, Cursor, Codex, Windsurf, Arena) — дайте ему прочитать [`AGENTS.md`](AGENTS.md), а затем профильные главы учебника:

| Глава | Файл | Что внутри |
| :---: | :--- | :--- |
| **00** | [`train-ai/README.md`](train-ai/README.md) | Карта курса, архитектура конвейера и сквозной чек-лист готовности колоды |
| **01** | [`01-okruzhenie.md`](train-ai/01-okruzhenie.md) | Подъём окружения в песочнице без `apt` и GPU (`bpy`, Chromium, шрифты, X11-заглушки) |
| **02** | [`02-modeli-blender.md`](train-ai/02-modeli-blender.md) | Процедурное моделирование в Blender Python, примитивы, материалы `OPAQUE` и свет |
| **03** | [`03-animaciya.md`](train-ai/03-animaciya.md) | Единый скелет `Rig`, кривые времени, бесшовные циклы и проверка анимаций в GIF |
| **04** | [`04-3d-v-pptx.md`](train-ai/04-3d-v-pptx.md) | Схема `am3d:model3d`, автозапуск `a3danim:embedAnim`, расчёт `CAMZ` и переход `Morph` |
| **05** | [`05-sborka-prezentacii.md`](train-ai/05-sborka-prezentacii.md) | Декларативная вёрстка в `Slide`, типографика 16:9, фоны `stage.py` и заметки спикера |
| **06** | [`06-proverka-i-oshibki.md`](train-ai/06-proverka-i-oshibki.md) | Валидация пакета `.pptx`, визуальный аудит контакт-листов и каталог частых поломок |
| **07** | [`07-html-fallback.md`](train-ai/07-html-fallback.md) | Автономный HTML-плеер с живыми GLB-моделями для старого PowerPoint или показа без установленного PowerPoint |

---

## Быстрый старт и проверка сборок

Поднять окружение с нуля, пересобрать любую презентацию, снять контакт-лист и прогнать структурный валидатор можно в четыре команды:

```bash
# 1. Развернуть окружение (headless bpy + Node-зависимости движка)
bash presentations/tools/setup-env.sh

# 2. Собрать .pptx и отрендерить PNG-превью слайдов в headless Chromium
(cd presentations/cantillon && node build.js --preview)

# 3. Собрать контакт-лист и проверить .pptx структурным валидатором
python3 presentations/tools/contact-sheet.py presentations/cantillon/preview exports/cantillon-preview.jpg
for f in cantillon-3d-presentation wow-3d-wonders fun-fire-island; do
  python3 presentations/tools/validate-pptx.py "exports/${f}.pptx"
done
python3 presentations/tools/validate-pptx.py exports/schumpeter-3d-presentation.pptx --allow-static
```

<details>
<summary><b>⚙️ Пересборка 3D-моделей из Blender Python и обновление графики витрины</b></summary>
<br/>

Все `.glb` и Cycles-постеры уже закоммичены в `presentations/*/models/`, поэтому для обычной сборки `.pptx` пересчитывать 3D-рендеры не нужно. Если вы меняете геометрию или кости в `models/make_models.py`:

```bash
python3 presentations/cantillon/models/make_models.py
node presentations/cantillon/build.js --preview
```

Остальную графику этого `README.md` (кристалл-астролябию, гравюру и рентген костей `ship.glb`, другие `.stl`-слепки, музейные печати, киноленту Morph, отпечаток репозитория и карточку [`.github/assets/social-preview.png`](.github/assets/social-preview.png) для *Settings → Social preview*) можно пересобрать одной командой. Тот же процедурный генератор создаёт компактный inline-Орбитариум по `--inline` (ASCII STL в `/tmp/inline-orbitarium.stl`), а без параметров — полный бинарный STL Атласа (≈1.7 MiB); с `--compact` — облегчённую версию Атласа (≈358 KiB).

```bash
(cd presentations/mlops && npm ci)                                  # Three.js + Chromium для PNG-превью
python3 presentations/tools/generate-open-source-atlas.py --inline # inline-Орбитариум, ASCII STL в /tmp
python3 presentations/tools/generate-open-source-atlas.py          # полноразмерный Атлас, 35k треугольников
python3 presentations/tools/generate-open-source-atlas.py --compact # лёгкая версия Атласа, 358 KiB
node presentations/tools/render-open-source-atlas-preview.mjs      # отдельный статичный PNG-рендер Атласа
python3 presentations/tools/build-readme-assets.py                 # остальные иллюстрации и экспонаты README
```

</details>

<br/>

<div align="center">
  <img src=".github/assets/signature.svg" width="100%" alt="Слайд — не плоский лист, а сцена с глубиной, светом и единым скелетом.">
</div>
