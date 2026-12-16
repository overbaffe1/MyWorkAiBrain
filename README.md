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

## Потрогать 3D прямо здесь · интерактивный экспонат

GitHub отображает STL в блоке кода с меткой `stl` как **вращаемую 3D-модель прямо в README**. Зажмите модель и вращайте её мышью; колесо приближает, режим `Wireframe` показывает сетку. Это компактная версия **Атласа открытого кода**: титан держит небосвод-глобус GitHub с орбитой, материком и знаком Octocat. Inline-сетка — **1 233 треугольника, около 153 KiB**; ниже доступны полная и облегчённая модели отдельными STL-файлами.

```stl
solid myworkaibrain_atlas_inline
facet normal 0.69 0.19 -0.69 outer loop vertex 1.00 0.00 0.00 vertex 0.87 0.50 0.00 vertex 0.97 0.56 0.12 endloop endfacet
facet normal 0.69 0.19 -0.69 outer loop vertex 1.00 0.00 0.00 vertex 0.97 0.56 0.12 vertex 1.12 0.00 0.12 endloop endfacet
facet normal 0.51 0.51 -0.69 outer loop vertex 0.87 0.50 0.00 vertex 0.50 0.87 0.00 vertex 0.56 0.97 0.12 endloop endfacet
facet normal 0.51 0.51 -0.69 outer loop vertex 0.87 0.50 0.00 vertex 0.56 0.97 0.12 vertex 0.97 0.56 0.12 endloop endfacet
facet normal 0.19 0.69 -0.69 outer loop vertex 0.50 0.87 0.00 vertex 0.00 1.00 0.00 vertex 0.00 1.12 0.12 endloop endfacet
facet normal 0.19 0.69 -0.69 outer loop vertex 0.50 0.87 0.00 vertex 0.00 1.12 0.12 vertex 0.56 0.97 0.12 endloop endfacet
facet normal -0.19 0.69 -0.69 outer loop vertex 0.00 1.00 0.00 vertex -0.50 0.87 0.00 vertex -0.56 0.97 0.12 endloop endfacet
facet normal -0.19 0.69 -0.69 outer loop vertex 0.00 1.00 0.00 vertex -0.56 0.97 0.12 vertex 0.00 1.12 0.12 endloop endfacet
facet normal -0.51 0.51 -0.69 outer loop vertex -0.50 0.87 0.00 vertex -0.87 0.50 0.00 vertex -0.97 0.56 0.12 endloop endfacet
facet normal -0.51 0.51 -0.69 outer loop vertex -0.50 0.87 0.00 vertex -0.97 0.56 0.12 vertex -0.56 0.97 0.12 endloop endfacet
facet normal -0.69 0.19 -0.69 outer loop vertex -0.87 0.50 0.00 vertex -1.00 0.00 0.00 vertex -1.12 0.00 0.12 endloop endfacet
facet normal -0.69 0.19 -0.69 outer loop vertex -0.87 0.50 0.00 vertex -1.12 0.00 0.12 vertex -0.97 0.56 0.12 endloop endfacet
facet normal -0.69 -0.19 -0.69 outer loop vertex -1.00 0.00 0.00 vertex -0.87 -0.50 0.00 vertex -0.97 -0.56 0.12 endloop endfacet
facet normal -0.69 -0.19 -0.69 outer loop vertex -1.00 0.00 0.00 vertex -0.97 -0.56 0.12 vertex -1.12 0.00 0.12 endloop endfacet
facet normal -0.51 -0.51 -0.69 outer loop vertex -0.87 -0.50 0.00 vertex -0.50 -0.87 0.00 vertex -0.56 -0.97 0.12 endloop endfacet
facet normal -0.51 -0.51 -0.69 outer loop vertex -0.87 -0.50 0.00 vertex -0.56 -0.97 0.12 vertex -0.97 -0.56 0.12 endloop endfacet
facet normal -0.19 -0.69 -0.69 outer loop vertex -0.50 -0.87 0.00 vertex -0.00 -1.00 0.00 vertex -0.00 -1.12 0.12 endloop endfacet
facet normal -0.19 -0.69 -0.69 outer loop vertex -0.50 -0.87 0.00 vertex -0.00 -1.12 0.12 vertex -0.56 -0.97 0.12 endloop endfacet
facet normal 0.19 -0.69 -0.69 outer loop vertex -0.00 -1.00 0.00 vertex 0.50 -0.87 0.00 vertex 0.56 -0.97 0.12 endloop endfacet
facet normal 0.19 -0.69 -0.69 outer loop vertex -0.00 -1.00 0.00 vertex 0.56 -0.97 0.12 vertex -0.00 -1.12 0.12 endloop endfacet
facet normal 0.51 -0.51 -0.69 outer loop vertex 0.50 -0.87 0.00 vertex 0.87 -0.50 0.00 vertex 0.97 -0.56 0.12 endloop endfacet
facet normal 0.51 -0.51 -0.69 outer loop vertex 0.50 -0.87 0.00 vertex 0.97 -0.56 0.12 vertex 0.56 -0.97 0.12 endloop endfacet
facet normal 0.69 -0.19 -0.69 outer loop vertex 0.87 -0.50 0.00 vertex 1.00 0.00 0.00 vertex 1.12 0.00 0.12 endloop endfacet
facet normal 0.69 -0.19 -0.69 outer loop vertex 0.87 -0.50 0.00 vertex 1.12 0.00 0.12 vertex 0.97 -0.56 0.12 endloop endfacet
facet normal 0.50 0.13 0.86 outer loop vertex 1.12 0.00 0.12 vertex 0.97 0.56 0.12 vertex 0.64 0.37 0.34 endloop endfacet
facet normal 0.50 0.13 0.86 outer loop vertex 1.12 0.00 0.12 vertex 0.64 0.37 0.34 vertex 0.74 0.00 0.34 endloop endfacet
facet normal 0.36 0.36 0.86 outer loop vertex 0.97 0.56 0.12 vertex 0.56 0.97 0.12 vertex 0.37 0.64 0.34 endloop endfacet
facet normal 0.36 0.36 0.86 outer loop vertex 0.97 0.56 0.12 vertex 0.37 0.64 0.34 vertex 0.64 0.37 0.34 endloop endfacet
facet normal 0.13 0.50 0.86 outer loop vertex 0.56 0.97 0.12 vertex 0.00 1.12 0.12 vertex 0.00 0.74 0.34 endloop endfacet
facet normal 0.13 0.50 0.86 outer loop vertex 0.56 0.97 0.12 vertex 0.00 0.74 0.34 vertex 0.37 0.64 0.34 endloop endfacet
facet normal -0.13 0.50 0.86 outer loop vertex 0.00 1.12 0.12 vertex -0.56 0.97 0.12 vertex -0.37 0.64 0.34 endloop endfacet
facet normal -0.13 0.50 0.86 outer loop vertex 0.00 1.12 0.12 vertex -0.37 0.64 0.34 vertex 0.00 0.74 0.34 endloop endfacet
facet normal -0.36 0.36 0.86 outer loop vertex -0.56 0.97 0.12 vertex -0.97 0.56 0.12 vertex -0.64 0.37 0.34 endloop endfacet
facet normal -0.36 0.36 0.86 outer loop vertex -0.56 0.97 0.12 vertex -0.64 0.37 0.34 vertex -0.37 0.64 0.34 endloop endfacet
facet normal -0.50 0.13 0.86 outer loop vertex -0.97 0.56 0.12 vertex -1.12 0.00 0.12 vertex -0.74 0.00 0.34 endloop endfacet
facet normal -0.50 0.13 0.86 outer loop vertex -0.97 0.56 0.12 vertex -0.74 0.00 0.34 vertex -0.64 0.37 0.34 endloop endfacet
facet normal -0.50 -0.13 0.86 outer loop vertex -1.12 0.00 0.12 vertex -0.97 -0.56 0.12 vertex -0.64 -0.37 0.34 endloop endfacet
facet normal -0.50 -0.13 0.86 outer loop vertex -1.12 0.00 0.12 vertex -0.64 -0.37 0.34 vertex -0.74 0.00 0.34 endloop endfacet
facet normal -0.36 -0.36 0.86 outer loop vertex -0.97 -0.56 0.12 vertex -0.56 -0.97 0.12 vertex -0.37 -0.64 0.34 endloop endfacet
facet normal -0.36 -0.36 0.86 outer loop vertex -0.97 -0.56 0.12 vertex -0.37 -0.64 0.34 vertex -0.64 -0.37 0.34 endloop endfacet
facet normal -0.13 -0.50 0.86 outer loop vertex -0.56 -0.97 0.12 vertex -0.00 -1.12 0.12 vertex -0.00 -0.74 0.34 endloop endfacet
facet normal -0.13 -0.50 0.86 outer loop vertex -0.56 -0.97 0.12 vertex -0.00 -0.74 0.34 vertex -0.37 -0.64 0.34 endloop endfacet
facet normal 0.13 -0.50 0.86 outer loop vertex -0.00 -1.12 0.12 vertex 0.56 -0.97 0.12 vertex 0.37 -0.64 0.34 endloop endfacet
facet normal 0.13 -0.50 0.86 outer loop vertex -0.00 -1.12 0.12 vertex 0.37 -0.64 0.34 vertex -0.00 -0.74 0.34 endloop endfacet
facet normal 0.36 -0.36 0.86 outer loop vertex 0.56 -0.97 0.12 vertex 0.97 -0.56 0.12 vertex 0.64 -0.37 0.34 endloop endfacet
facet normal 0.36 -0.36 0.86 outer loop vertex 0.56 -0.97 0.12 vertex 0.64 -0.37 0.34 vertex 0.37 -0.64 0.34 endloop endfacet
facet normal 0.50 -0.13 0.86 outer loop vertex 0.97 -0.56 0.12 vertex 1.12 0.00 0.12 vertex 0.74 0.00 0.34 endloop endfacet
facet normal 0.50 -0.13 0.86 outer loop vertex 0.97 -0.56 0.12 vertex 0.74 0.00 0.34 vertex 0.64 -0.37 0.34 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 0.87 0.50 0.00 vertex 1.00 0.00 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 0.50 0.87 0.00 vertex 0.87 0.50 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 0.00 1.00 0.00 vertex 0.50 0.87 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -0.50 0.87 0.00 vertex 0.00 1.00 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -0.87 0.50 0.00 vertex -0.50 0.87 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -1.00 0.00 0.00 vertex -0.87 0.50 0.00 endloop endfacet
facet normal -0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -0.87 -0.50 0.00 vertex -1.00 0.00 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -0.50 -0.87 0.00 vertex -0.87 -0.50 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex -0.00 -1.00 0.00 vertex -0.50 -0.87 0.00 endloop endfacet
facet normal 0.00 -0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 0.50 -0.87 0.00 vertex -0.00 -1.00 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 0.87 -0.50 0.00 vertex 0.50 -0.87 0.00 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 0.00 vertex 1.00 0.00 0.00 vertex 0.87 -0.50 0.00 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.74 0.00 0.34 vertex 0.64 0.37 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.64 0.37 0.34 vertex 0.37 0.64 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.37 0.64 0.34 vertex 0.00 0.74 0.34 endloop endfacet
facet normal 0.00 -0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.00 0.74 0.34 vertex -0.37 0.64 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.37 0.64 0.34 vertex -0.64 0.37 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.64 0.37 0.34 vertex -0.74 0.00 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.74 0.00 0.34 vertex -0.64 -0.37 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.64 -0.37 0.34 vertex -0.37 -0.64 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.37 -0.64 0.34 vertex -0.00 -0.74 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex -0.00 -0.74 0.34 vertex 0.37 -0.64 0.34 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.37 -0.64 0.34 vertex 0.64 -0.37 0.34 endloop endfacet
facet normal -0.00 0.00 1.00 outer loop vertex 0.00 0.00 0.34 vertex 0.64 -0.37 0.34 vertex 0.74 0.00 0.34 endloop endfacet
facet normal 0.50 0.13 0.86 outer loop vertex 0.98 0.00 0.24 vertex 0.84 0.49 0.24 vertex 0.77 0.45 0.29 endloop endfacet
facet normal 0.50 0.13 0.86 outer loop vertex 0.98 0.00 0.24 vertex 0.77 0.45 0.29 vertex 0.89 0.00 0.29 endloop endfacet
facet normal -0.97 -0.26 0.00 outer loop vertex 0.89 0.00 0.29 vertex 0.77 0.45 0.29 vertex 0.77 0.45 0.19 endloop endfacet
facet normal -0.97 -0.26 -0.00 outer loop vertex 0.89 0.00 0.29 vertex 0.77 0.45 0.19 vertex 0.89 0.00 0.19 endloop endfacet
facet normal 0.50 0.13 -0.86 outer loop vertex 0.89 0.00 0.19 vertex 0.77 0.45 0.19 vertex 0.84 0.49 0.24 endloop endfacet
facet normal 0.50 0.13 -0.86 outer loop vertex 0.89 0.00 0.19 vertex 0.84 0.49 0.24 vertex 0.98 0.00 0.24 endloop endfacet
facet normal 0.36 0.36 0.86 outer loop vertex 0.84 0.49 0.24 vertex 0.49 0.84 0.24 vertex 0.45 0.77 0.29 endloop endfacet
facet normal 0.36 0.36 0.86 outer loop vertex 0.84 0.49 0.24 vertex 0.45 0.77 0.29 vertex 0.77 0.45 0.29 endloop endfacet
facet normal -0.71 -0.71 0.00 outer loop vertex 0.77 0.45 0.29 vertex 0.45 0.77 0.29 vertex 0.45 0.77 0.19 endloop endfacet
facet normal -0.71 -0.71 -0.00 outer loop vertex 0.77 0.45 0.29 vertex 0.45 0.77 0.19 vertex 0.77 0.45 0.19 endloop endfacet
facet normal 0.36 0.36 -0.86 outer loop vertex 0.77 0.45 0.19 vertex 0.45 0.77 0.19 vertex 0.49 0.84 0.24 endloop endfacet
facet normal 0.36 0.36 -0.86 outer loop vertex 0.77 0.45 0.19 vertex 0.49 0.84 0.24 vertex 0.84 0.49 0.24 endloop endfacet
facet normal 0.13 0.50 0.86 outer loop vertex 0.49 0.84 0.24 vertex 0.00 0.98 0.24 vertex 0.00 0.89 0.29 endloop endfacet
facet normal 0.13 0.50 0.86 outer loop vertex 0.49 0.84 0.24 vertex 0.00 0.89 0.29 vertex 0.45 0.77 0.29 endloop endfacet
facet normal -0.26 -0.97 0.00 outer loop vertex 0.45 0.77 0.29 vertex 0.00 0.89 0.29 vertex 0.00 0.89 0.19 endloop endfacet
facet normal -0.26 -0.97 -0.00 outer loop vertex 0.45 0.77 0.29 vertex 0.00 0.89 0.19 vertex 0.45 0.77 0.19 endloop endfacet
facet normal 0.13 0.50 -0.86 outer loop vertex 0.45 0.77 0.19 vertex 0.00 0.89 0.19 vertex 0.00 0.98 0.24 endloop endfacet
facet normal 0.13 0.50 -0.86 outer loop vertex 0.45 0.77 0.19 vertex 0.00 0.98 0.24 vertex 0.49 0.84 0.24 endloop endfacet
facet normal -0.13 0.50 0.86 outer loop vertex 0.00 0.98 0.24 vertex -0.49 0.84 0.24 vertex -0.45 0.77 0.29 endloop endfacet
facet normal -0.13 0.50 0.86 outer loop vertex 0.00 0.98 0.24 vertex -0.45 0.77 0.29 vertex 0.00 0.89 0.29 endloop endfacet
facet normal 0.26 -0.97 0.00 outer loop vertex 0.00 0.89 0.29 vertex -0.45 0.77 0.29 vertex -0.45 0.77 0.19 endloop endfacet
facet normal 0.26 -0.97 0.00 outer loop vertex 0.00 0.89 0.29 vertex -0.45 0.77 0.19 vertex 0.00 0.89 0.19 endloop endfacet
facet normal -0.13 0.50 -0.86 outer loop vertex 0.00 0.89 0.19 vertex -0.45 0.77 0.19 vertex -0.49 0.84 0.24 endloop endfacet
facet normal -0.13 0.50 -0.86 outer loop vertex 0.00 0.89 0.19 vertex -0.49 0.84 0.24 vertex 0.00 0.98 0.24 endloop endfacet
facet normal -0.36 0.36 0.86 outer loop vertex -0.49 0.84 0.24 vertex -0.84 0.49 0.24 vertex -0.77 0.45 0.29 endloop endfacet
facet normal -0.36 0.36 0.86 outer loop vertex -0.49 0.84 0.24 vertex -0.77 0.45 0.29 vertex -0.45 0.77 0.29 endloop endfacet
facet normal 0.71 -0.71 0.00 outer loop vertex -0.45 0.77 0.29 vertex -0.77 0.45 0.29 vertex -0.77 0.45 0.19 endloop endfacet
facet normal 0.71 -0.71 0.00 outer loop vertex -0.45 0.77 0.29 vertex -0.77 0.45 0.19 vertex -0.45 0.77 0.19 endloop endfacet
facet normal -0.36 0.36 -0.86 outer loop vertex -0.45 0.77 0.19 vertex -0.77 0.45 0.19 vertex -0.84 0.49 0.24 endloop endfacet
facet normal -0.36 0.36 -0.86 outer loop vertex -0.45 0.77 0.19 vertex -0.84 0.49 0.24 vertex -0.49 0.84 0.24 endloop endfacet
facet normal -0.50 0.13 0.86 outer loop vertex -0.84 0.49 0.24 vertex -0.98 0.00 0.24 vertex -0.89 0.00 0.29 endloop endfacet
facet normal -0.50 0.13 0.86 outer loop vertex -0.84 0.49 0.24 vertex -0.89 0.00 0.29 vertex -0.77 0.45 0.29 endloop endfacet
facet normal 0.97 -0.26 0.00 outer loop vertex -0.77 0.45 0.29 vertex -0.89 0.00 0.29 vertex -0.89 0.00 0.19 endloop endfacet
facet normal 0.97 -0.26 0.00 outer loop vertex -0.77 0.45 0.29 vertex -0.89 0.00 0.19 vertex -0.77 0.45 0.19 endloop endfacet
facet normal -0.50 0.13 -0.86 outer loop vertex -0.77 0.45 0.19 vertex -0.89 0.00 0.19 vertex -0.98 0.00 0.24 endloop endfacet
facet normal -0.50 0.13 -0.86 outer loop vertex -0.77 0.45 0.19 vertex -0.98 0.00 0.24 vertex -0.84 0.49 0.24 endloop endfacet
facet normal -0.50 -0.13 0.86 outer loop vertex -0.98 0.00 0.24 vertex -0.84 -0.49 0.24 vertex -0.77 -0.45 0.29 endloop endfacet
facet normal -0.50 -0.13 0.86 outer loop vertex -0.98 0.00 0.24 vertex -0.77 -0.45 0.29 vertex -0.89 0.00 0.29 endloop endfacet
facet normal 0.97 0.26 0.00 outer loop vertex -0.89 0.00 0.29 vertex -0.77 -0.45 0.29 vertex -0.77 -0.45 0.19 endloop endfacet
facet normal 0.97 0.26 0.00 outer loop vertex -0.89 0.00 0.29 vertex -0.77 -0.45 0.19 vertex -0.89 0.00 0.19 endloop endfacet
facet normal -0.50 -0.13 -0.86 outer loop vertex -0.89 0.00 0.19 vertex -0.77 -0.45 0.19 vertex -0.84 -0.49 0.24 endloop endfacet
facet normal -0.50 -0.13 -0.86 outer loop vertex -0.89 0.00 0.19 vertex -0.84 -0.49 0.24 vertex -0.98 0.00 0.24 endloop endfacet
facet normal -0.36 -0.36 0.86 outer loop vertex -0.84 -0.49 0.24 vertex -0.49 -0.84 0.24 vertex -0.45 -0.77 0.29 endloop endfacet
facet normal -0.36 -0.36 0.86 outer loop vertex -0.84 -0.49 0.24 vertex -0.45 -0.77 0.29 vertex -0.77 -0.45 0.29 endloop endfacet
facet normal 0.71 0.71 0.00 outer loop vertex -0.77 -0.45 0.29 vertex -0.45 -0.77 0.29 vertex -0.45 -0.77 0.19 endloop endfacet
facet normal 0.71 0.71 0.00 outer loop vertex -0.77 -0.45 0.29 vertex -0.45 -0.77 0.19 vertex -0.77 -0.45 0.19 endloop endfacet
facet normal -0.36 -0.36 -0.86 outer loop vertex -0.77 -0.45 0.19 vertex -0.45 -0.77 0.19 vertex -0.49 -0.84 0.24 endloop endfacet
facet normal -0.36 -0.36 -0.86 outer loop vertex -0.77 -0.45 0.19 vertex -0.49 -0.84 0.24 vertex -0.84 -0.49 0.24 endloop endfacet
facet normal -0.13 -0.50 0.86 outer loop vertex -0.49 -0.84 0.24 vertex -0.00 -0.98 0.24 vertex -0.00 -0.89 0.29 endloop endfacet
facet normal -0.13 -0.50 0.86 outer loop vertex -0.49 -0.84 0.24 vertex -0.00 -0.89 0.29 vertex -0.45 -0.77 0.29 endloop endfacet
facet normal 0.26 0.97 0.00 outer loop vertex -0.45 -0.77 0.29 vertex -0.00 -0.89 0.29 vertex -0.00 -0.89 0.19 endloop endfacet
facet normal 0.26 0.97 0.00 outer loop vertex -0.45 -0.77 0.29 vertex -0.00 -0.89 0.19 vertex -0.45 -0.77 0.19 endloop endfacet
facet normal -0.13 -0.50 -0.86 outer loop vertex -0.45 -0.77 0.19 vertex -0.00 -0.89 0.19 vertex -0.00 -0.98 0.24 endloop endfacet
facet normal -0.13 -0.50 -0.86 outer loop vertex -0.45 -0.77 0.19 vertex -0.00 -0.98 0.24 vertex -0.49 -0.84 0.24 endloop endfacet
facet normal 0.13 -0.50 0.86 outer loop vertex -0.00 -0.98 0.24 vertex 0.49 -0.84 0.24 vertex 0.45 -0.77 0.29 endloop endfacet
facet normal 0.13 -0.50 0.86 outer loop vertex -0.00 -0.98 0.24 vertex 0.45 -0.77 0.29 vertex -0.00 -0.89 0.29 endloop endfacet
facet normal -0.26 0.97 0.00 outer loop vertex -0.00 -0.89 0.29 vertex 0.45 -0.77 0.29 vertex 0.45 -0.77 0.19 endloop endfacet
facet normal -0.26 0.97 0.00 outer loop vertex -0.00 -0.89 0.29 vertex 0.45 -0.77 0.19 vertex -0.00 -0.89 0.19 endloop endfacet
facet normal 0.13 -0.50 -0.86 outer loop vertex -0.00 -0.89 0.19 vertex 0.45 -0.77 0.19 vertex 0.49 -0.84 0.24 endloop endfacet
facet normal 0.13 -0.50 -0.86 outer loop vertex -0.00 -0.89 0.19 vertex 0.49 -0.84 0.24 vertex -0.00 -0.98 0.24 endloop endfacet
facet normal 0.36 -0.36 0.86 outer loop vertex 0.49 -0.84 0.24 vertex 0.84 -0.49 0.24 vertex 0.77 -0.45 0.29 endloop endfacet
facet normal 0.36 -0.36 0.86 outer loop vertex 0.49 -0.84 0.24 vertex 0.77 -0.45 0.29 vertex 0.45 -0.77 0.29 endloop endfacet
facet normal -0.71 0.71 0.00 outer loop vertex 0.45 -0.77 0.29 vertex 0.77 -0.45 0.29 vertex 0.77 -0.45 0.19 endloop endfacet
facet normal -0.71 0.71 0.00 outer loop vertex 0.45 -0.77 0.29 vertex 0.77 -0.45 0.19 vertex 0.45 -0.77 0.19 endloop endfacet
facet normal 0.36 -0.36 -0.86 outer loop vertex 0.45 -0.77 0.19 vertex 0.77 -0.45 0.19 vertex 0.84 -0.49 0.24 endloop endfacet
facet normal 0.36 -0.36 -0.86 outer loop vertex 0.45 -0.77 0.19 vertex 0.84 -0.49 0.24 vertex 0.49 -0.84 0.24 endloop endfacet
facet normal 0.50 -0.13 0.86 outer loop vertex 0.84 -0.49 0.24 vertex 0.98 0.00 0.24 vertex 0.89 0.00 0.29 endloop endfacet
facet normal 0.50 -0.13 0.86 outer loop vertex 0.84 -0.49 0.24 vertex 0.89 0.00 0.29 vertex 0.77 -0.45 0.29 endloop endfacet
facet normal -0.97 0.26 0.00 outer loop vertex 0.77 -0.45 0.29 vertex 0.89 0.00 0.29 vertex 0.89 0.00 0.19 endloop endfacet
facet normal -0.97 0.26 0.00 outer loop vertex 0.77 -0.45 0.29 vertex 0.89 0.00 0.19 vertex 0.77 -0.45 0.19 endloop endfacet
facet normal 0.50 -0.13 -0.86 outer loop vertex 0.77 -0.45 0.19 vertex 0.89 0.00 0.19 vertex 0.98 0.00 0.24 endloop endfacet
facet normal 0.50 -0.13 -0.86 outer loop vertex 0.77 -0.45 0.19 vertex 0.98 0.00 0.24 vertex 0.84 -0.49 0.24 endloop endfacet
facet normal 0.23 0.10 0.97 outer loop vertex -0.48 -0.12 0.68 vertex -0.28 -0.12 0.63 vertex -0.38 0.12 0.63 endloop endfacet
facet normal 0.00 0.19 0.98 outer loop vertex -0.48 -0.12 0.68 vertex -0.38 0.12 0.63 vertex -0.58 0.12 0.63 endloop endfacet
facet normal -0.23 0.10 0.97 outer loop vertex -0.48 -0.12 0.68 vertex -0.58 0.12 0.63 vertex -0.68 -0.12 0.63 endloop endfacet
facet normal -0.23 -0.10 0.97 outer loop vertex -0.48 -0.12 0.68 vertex -0.68 -0.12 0.63 vertex -0.58 -0.36 0.63 endloop endfacet
facet normal 0.00 -0.19 0.98 outer loop vertex -0.48 -0.12 0.68 vertex -0.58 -0.36 0.63 vertex -0.38 -0.36 0.63 endloop endfacet
facet normal 0.23 -0.10 0.97 outer loop vertex -0.48 -0.12 0.68 vertex -0.38 -0.36 0.63 vertex -0.28 -0.12 0.63 endloop endfacet
facet normal 0.77 0.32 0.56 outer loop vertex -0.28 -0.12 0.63 vertex -0.20 -0.12 0.52 vertex -0.34 0.22 0.52 endloop endfacet
facet normal 0.77 0.32 0.56 outer loop vertex -0.28 -0.12 0.63 vertex -0.34 0.22 0.52 vertex -0.38 0.12 0.63 endloop endfacet
facet normal 0.00 0.75 0.66 outer loop vertex -0.38 0.12 0.63 vertex -0.34 0.22 0.52 vertex -0.62 0.22 0.52 endloop endfacet
facet normal 0.00 0.75 0.66 outer loop vertex -0.38 0.12 0.63 vertex -0.62 0.22 0.52 vertex -0.58 0.12 0.63 endloop endfacet
facet normal -0.77 0.32 0.56 outer loop vertex -0.58 0.12 0.63 vertex -0.62 0.22 0.52 vertex -0.76 -0.12 0.52 endloop endfacet
facet normal -0.77 0.32 0.56 outer loop vertex -0.58 0.12 0.63 vertex -0.76 -0.12 0.52 vertex -0.68 -0.12 0.63 endloop endfacet
facet normal -0.77 -0.32 0.56 outer loop vertex -0.68 -0.12 0.63 vertex -0.76 -0.12 0.52 vertex -0.62 -0.46 0.52 endloop endfacet
facet normal -0.77 -0.32 0.56 outer loop vertex -0.68 -0.12 0.63 vertex -0.62 -0.46 0.52 vertex -0.58 -0.36 0.63 endloop endfacet
facet normal -0.00 -0.75 0.66 outer loop vertex -0.58 -0.36 0.63 vertex -0.62 -0.46 0.52 vertex -0.34 -0.46 0.52 endloop endfacet
facet normal 0.00 -0.75 0.66 outer loop vertex -0.58 -0.36 0.63 vertex -0.34 -0.46 0.52 vertex -0.38 -0.36 0.63 endloop endfacet
facet normal 0.77 -0.32 0.56 outer loop vertex -0.38 -0.36 0.63 vertex -0.34 -0.46 0.52 vertex -0.20 -0.12 0.52 endloop endfacet
facet normal 0.77 -0.32 0.56 outer loop vertex -0.38 -0.36 0.63 vertex -0.20 -0.12 0.52 vertex -0.28 -0.12 0.63 endloop endfacet
facet normal 0.77 0.32 -0.56 outer loop vertex -0.20 -0.12 0.52 vertex -0.28 -0.12 0.41 vertex -0.38 0.12 0.41 endloop endfacet
facet normal 0.77 0.32 -0.56 outer loop vertex -0.20 -0.12 0.52 vertex -0.38 0.12 0.41 vertex -0.34 0.22 0.52 endloop endfacet
facet normal 0.00 0.75 -0.66 outer loop vertex -0.34 0.22 0.52 vertex -0.38 0.12 0.41 vertex -0.58 0.12 0.41 endloop endfacet
facet normal 0.00 0.75 -0.66 outer loop vertex -0.34 0.22 0.52 vertex -0.58 0.12 0.41 vertex -0.62 0.22 0.52 endloop endfacet
facet normal -0.77 0.32 -0.56 outer loop vertex -0.62 0.22 0.52 vertex -0.58 0.12 0.41 vertex -0.68 -0.12 0.41 endloop endfacet
facet normal -0.77 0.32 -0.56 outer loop vertex -0.62 0.22 0.52 vertex -0.68 -0.12 0.41 vertex -0.76 -0.12 0.52 endloop endfacet
facet normal -0.77 -0.32 -0.56 outer loop vertex -0.76 -0.12 0.52 vertex -0.68 -0.12 0.41 vertex -0.58 -0.36 0.41 endloop endfacet
facet normal -0.77 -0.32 -0.56 outer loop vertex -0.76 -0.12 0.52 vertex -0.58 -0.36 0.41 vertex -0.62 -0.46 0.52 endloop endfacet
facet normal -0.00 -0.75 -0.66 outer loop vertex -0.62 -0.46 0.52 vertex -0.58 -0.36 0.41 vertex -0.38 -0.36 0.41 endloop endfacet
facet normal -0.00 -0.75 -0.66 outer loop vertex -0.62 -0.46 0.52 vertex -0.38 -0.36 0.41 vertex -0.34 -0.46 0.52 endloop endfacet
facet normal 0.77 -0.32 -0.56 outer loop vertex -0.34 -0.46 0.52 vertex -0.38 -0.36 0.41 vertex -0.28 -0.12 0.41 endloop endfacet
facet normal 0.77 -0.32 -0.56 outer loop vertex -0.34 -0.46 0.52 vertex -0.28 -0.12 0.41 vertex -0.20 -0.12 0.52 endloop endfacet
facet normal 0.23 0.10 -0.97 outer loop vertex -0.28 -0.12 0.41 vertex -0.48 -0.12 0.36 vertex -0.38 0.12 0.41 endloop endfacet
facet normal 0.00 0.19 -0.98 outer loop vertex -0.38 0.12 0.41 vertex -0.48 -0.12 0.36 vertex -0.58 0.12 0.41 endloop endfacet
facet normal -0.23 0.10 -0.97 outer loop vertex -0.58 0.12 0.41 vertex -0.48 -0.12 0.36 vertex -0.68 -0.12 0.41 endloop endfacet
facet normal -0.23 -0.10 -0.97 outer loop vertex -0.68 -0.12 0.41 vertex -0.48 -0.12 0.36 vertex -0.58 -0.36 0.41 endloop endfacet
facet normal -0.00 -0.19 -0.98 outer loop vertex -0.58 -0.36 0.41 vertex -0.48 -0.12 0.36 vertex -0.38 -0.36 0.41 endloop endfacet
facet normal 0.23 -0.10 -0.97 outer loop vertex -0.38 -0.36 0.41 vertex -0.48 -0.12 0.36 vertex -0.28 -0.12 0.41 endloop endfacet
facet normal 0.81 0.59 -0.07 outer loop vertex -0.24 0.00 0.58 vertex -0.41 0.23 0.60 vertex -0.25 0.29 2.71 endloop endfacet
facet normal 0.81 0.59 -0.07 outer loop vertex -0.24 0.00 0.58 vertex -0.25 0.29 2.71 vertex -0.05 0.00 2.70 endloop endfacet
facet normal -0.06 0.00 -1.00 outer loop vertex -0.48 0.00 0.60 vertex -0.41 0.23 0.60 vertex -0.24 0.00 0.58 endloop endfacet
facet normal 0.06 0.00 1.00 outer loop vertex -0.35 0.00 2.72 vertex -0.05 0.00 2.70 vertex -0.25 0.29 2.71 endloop endfacet
facet normal -0.31 0.95 -0.00 outer loop vertex -0.41 0.23 0.60 vertex -0.67 0.14 0.61 vertex -0.59 0.18 2.74 endloop endfacet
facet normal -0.31 0.95 -0.00 outer loop vertex -0.41 0.23 0.60 vertex -0.59 0.18 2.74 vertex -0.25 0.29 2.71 endloop endfacet
facet normal -0.06 0.00 -1.00 outer loop vertex -0.48 0.00 0.60 vertex -0.67 0.14 0.61 vertex -0.41 0.23 0.60 endloop endfacet
facet normal 0.06 0.00 1.00 outer loop vertex -0.35 0.00 2.72 vertex -0.25 0.29 2.71 vertex -0.59 0.18 2.74 endloop endfacet
facet normal -1.00 0.00 0.04 outer loop vertex -0.67 0.14 0.61 vertex -0.67 -0.14 0.61 vertex -0.59 -0.18 2.74 endloop endfacet
facet normal -1.00 0.00 0.04 outer loop vertex -0.67 0.14 0.61 vertex -0.59 -0.18 2.74 vertex -0.59 0.18 2.74 endloop endfacet
facet normal -0.06 0.00 -1.00 outer loop vertex -0.48 0.00 0.60 vertex -0.67 -0.14 0.61 vertex -0.67 0.14 0.61 endloop endfacet
facet normal 0.06 0.00 1.00 outer loop vertex -0.35 0.00 2.72 vertex -0.59 0.18 2.74 vertex -0.59 -0.18 2.74 endloop endfacet
facet normal -0.31 -0.95 -0.00 outer loop vertex -0.67 -0.14 0.61 vertex -0.41 -0.23 0.60 vertex -0.25 -0.29 2.71 endloop endfacet
facet normal -0.31 -0.95 -0.00 outer loop vertex -0.67 -0.14 0.61 vertex -0.25 -0.29 2.71 vertex -0.59 -0.18 2.74 endloop endfacet
facet normal -0.06 -0.00 -1.00 outer loop vertex -0.48 0.00 0.60 vertex -0.41 -0.23 0.60 vertex -0.67 -0.14 0.61 endloop endfacet
facet normal 0.06 -0.00 1.00 outer loop vertex -0.35 0.00 2.72 vertex -0.59 -0.18 2.74 vertex -0.25 -0.29 2.71 endloop endfacet
facet normal 0.81 -0.59 -0.07 outer loop vertex -0.41 -0.23 0.60 vertex -0.24 0.00 0.58 vertex -0.05 0.00 2.70 endloop endfacet
facet normal 0.81 -0.59 -0.07 outer loop vertex -0.41 -0.23 0.60 vertex -0.05 0.00 2.70 vertex -0.25 -0.29 2.71 endloop endfacet
facet normal -0.06 -0.00 -1.00 outer loop vertex -0.48 0.00 0.60 vertex -0.24 0.00 0.58 vertex -0.41 -0.23 0.60 endloop endfacet
facet normal 0.06 -0.00 1.00 outer loop vertex -0.35 0.00 2.72 vertex -0.25 -0.29 2.71 vertex -0.05 0.00 2.70 endloop endfacet
facet normal 0.23 0.10 0.97 outer loop vertex 0.48 -0.12 0.68 vertex 0.68 -0.12 0.63 vertex 0.58 0.12 0.63 endloop endfacet
facet normal 0.00 0.19 0.98 outer loop vertex 0.48 -0.12 0.68 vertex 0.58 0.12 0.63 vertex 0.38 0.12 0.63 endloop endfacet
facet normal -0.23 0.10 0.97 outer loop vertex 0.48 -0.12 0.68 vertex 0.38 0.12 0.63 vertex 0.28 -0.12 0.63 endloop endfacet
facet normal -0.23 -0.10 0.97 outer loop vertex 0.48 -0.12 0.68 vertex 0.28 -0.12 0.63 vertex 0.38 -0.36 0.63 endloop endfacet
facet normal 0.00 -0.19 0.98 outer loop vertex 0.48 -0.12 0.68 vertex 0.38 -0.36 0.63 vertex 0.58 -0.36 0.63 endloop endfacet
facet normal 0.23 -0.10 0.97 outer loop vertex 0.48 -0.12 0.68 vertex 0.58 -0.36 0.63 vertex 0.68 -0.12 0.63 endloop endfacet
facet normal 0.77 0.32 0.56 outer loop vertex 0.68 -0.12 0.63 vertex 0.76 -0.12 0.52 vertex 0.62 0.22 0.52 endloop endfacet
facet normal 0.77 0.32 0.56 outer loop vertex 0.68 -0.12 0.63 vertex 0.62 0.22 0.52 vertex 0.58 0.12 0.63 endloop endfacet
facet normal 0.00 0.75 0.66 outer loop vertex 0.58 0.12 0.63 vertex 0.62 0.22 0.52 vertex 0.34 0.22 0.52 endloop endfacet
facet normal 0.00 0.75 0.66 outer loop vertex 0.58 0.12 0.63 vertex 0.34 0.22 0.52 vertex 0.38 0.12 0.63 endloop endfacet
facet normal -0.77 0.32 0.56 outer loop vertex 0.38 0.12 0.63 vertex 0.34 0.22 0.52 vertex 0.20 -0.12 0.52 endloop endfacet
facet normal -0.77 0.32 0.56 outer loop vertex 0.38 0.12 0.63 vertex 0.20 -0.12 0.52 vertex 0.28 -0.12 0.63 endloop endfacet
facet normal -0.77 -0.32 0.56 outer loop vertex 0.28 -0.12 0.63 vertex 0.20 -0.12 0.52 vertex 0.34 -0.46 0.52 endloop endfacet
facet normal -0.77 -0.32 0.56 outer loop vertex 0.28 -0.12 0.63 vertex 0.34 -0.46 0.52 vertex 0.38 -0.36 0.63 endloop endfacet
facet normal -0.00 -0.75 0.66 outer loop vertex 0.38 -0.36 0.63 vertex 0.34 -0.46 0.52 vertex 0.62 -0.46 0.52 endloop endfacet
facet normal 0.00 -0.75 0.66 outer loop vertex 0.38 -0.36 0.63 vertex 0.62 -0.46 0.52 vertex 0.58 -0.36 0.63 endloop endfacet
facet normal 0.77 -0.32 0.56 outer loop vertex 0.58 -0.36 0.63 vertex 0.62 -0.46 0.52 vertex 0.76 -0.12 0.52 endloop endfacet
facet normal 0.77 -0.32 0.56 outer loop vertex 0.58 -0.36 0.63 vertex 0.76 -0.12 0.52 vertex 0.68 -0.12 0.63 endloop endfacet
facet normal 0.77 0.32 -0.56 outer loop vertex 0.76 -0.12 0.52 vertex 0.68 -0.12 0.41 vertex 0.58 0.12 0.41 endloop endfacet
facet normal 0.77 0.32 -0.56 outer loop vertex 0.76 -0.12 0.52 vertex 0.58 0.12 0.41 vertex 0.62 0.22 0.52 endloop endfacet
facet normal 0.00 0.75 -0.66 outer loop vertex 0.62 0.22 0.52 vertex 0.58 0.12 0.41 vertex 0.38 0.12 0.41 endloop endfacet
facet normal 0.00 0.75 -0.66 outer loop vertex 0.62 0.22 0.52 vertex 0.38 0.12 0.41 vertex 0.34 0.22 0.52 endloop endfacet
facet normal -0.77 0.32 -0.56 outer loop vertex 0.34 0.22 0.52 vertex 0.38 0.12 0.41 vertex 0.28 -0.12 0.41 endloop endfacet
facet normal -0.77 0.32 -0.56 outer loop vertex 0.34 0.22 0.52 vertex 0.28 -0.12 0.41 vertex 0.20 -0.12 0.52 endloop endfacet
facet normal -0.77 -0.32 -0.56 outer loop vertex 0.20 -0.12 0.52 vertex 0.28 -0.12 0.41 vertex 0.38 -0.36 0.41 endloop endfacet
facet normal -0.77 -0.32 -0.56 outer loop vertex 0.20 -0.12 0.52 vertex 0.38 -0.36 0.41 vertex 0.34 -0.46 0.52 endloop endfacet
facet normal -0.00 -0.75 -0.66 outer loop vertex 0.34 -0.46 0.52 vertex 0.38 -0.36 0.41 vertex 0.58 -0.36 0.41 endloop endfacet
facet normal -0.00 -0.75 -0.66 outer loop vertex 0.34 -0.46 0.52 vertex 0.58 -0.36 0.41 vertex 0.62 -0.46 0.52 endloop endfacet
facet normal 0.77 -0.32 -0.56 outer loop vertex 0.62 -0.46 0.52 vertex 0.58 -0.36 0.41 vertex 0.68 -0.12 0.41 endloop endfacet
facet normal 0.77 -0.32 -0.56 outer loop vertex 0.62 -0.46 0.52 vertex 0.68 -0.12 0.41 vertex 0.76 -0.12 0.52 endloop endfacet
facet normal 0.23 0.10 -0.97 outer loop vertex 0.68 -0.12 0.41 vertex 0.48 -0.12 0.36 vertex 0.58 0.12 0.41 endloop endfacet
facet normal 0.00 0.19 -0.98 outer loop vertex 0.58 0.12 0.41 vertex 0.48 -0.12 0.36 vertex 0.38 0.12 0.41 endloop endfacet
facet normal -0.23 0.10 -0.97 outer loop vertex 0.38 0.12 0.41 vertex 0.48 -0.12 0.36 vertex 0.28 -0.12 0.41 endloop endfacet
facet normal -0.23 -0.10 -0.97 outer loop vertex 0.28 -0.12 0.41 vertex 0.48 -0.12 0.36 vertex 0.38 -0.36 0.41 endloop endfacet
facet normal -0.00 -0.19 -0.98 outer loop vertex 0.38 -0.36 0.41 vertex 0.48 -0.12 0.36 vertex 0.58 -0.36 0.41 endloop endfacet
facet normal 0.23 -0.10 -0.97 outer loop vertex 0.58 -0.36 0.41 vertex 0.48 -0.12 0.36 vertex 0.68 -0.12 0.41 endloop endfacet
facet normal 0.81 0.59 0.03 outer loop vertex 0.72 0.00 0.62 vertex 0.55 0.23 0.60 vertex 0.44 0.29 2.73 endloop endfacet
facet normal 0.81 0.59 0.03 outer loop vertex 0.72 0.00 0.62 vertex 0.44 0.29 2.73 vertex 0.64 0.00 2.74 endloop endfacet
facet normal 0.06 -0.00 -1.00 outer loop vertex 0.48 0.00 0.60 vertex 0.55 0.23 0.60 vertex 0.72 0.00 0.62 endloop endfacet
facet normal -0.06 -0.00 1.00 outer loop vertex 0.35 0.00 2.72 vertex 0.64 0.00 2.74 vertex 0.44 0.29 2.73 endloop endfacet
facet normal -0.31 0.95 -0.04 outer loop vertex 0.55 0.23 0.60 vertex 0.29 0.14 0.59 vertex 0.10 0.18 2.70 endloop endfacet
facet normal -0.31 0.95 -0.04 outer loop vertex 0.55 0.23 0.60 vertex 0.10 0.18 2.70 vertex 0.44 0.29 2.73 endloop endfacet
facet normal 0.06 -0.00 -1.00 outer loop vertex 0.48 0.00 0.60 vertex 0.29 0.14 0.59 vertex 0.55 0.23 0.60 endloop endfacet
facet normal -0.06 -0.00 1.00 outer loop vertex 0.35 0.00 2.72 vertex 0.44 0.29 2.73 vertex 0.10 0.18 2.70 endloop endfacet
facet normal -1.00 0.00 -0.09 outer loop vertex 0.29 0.14 0.59 vertex 0.29 -0.14 0.59 vertex 0.10 -0.18 2.70 endloop endfacet
facet normal -1.00 0.00 -0.09 outer loop vertex 0.29 0.14 0.59 vertex 0.10 -0.18 2.70 vertex 0.10 0.18 2.70 endloop endfacet
facet normal 0.06 -0.00 -1.00 outer loop vertex 0.48 0.00 0.60 vertex 0.29 -0.14 0.59 vertex 0.29 0.14 0.59 endloop endfacet
facet normal -0.06 0.00 1.00 outer loop vertex 0.35 0.00 2.72 vertex 0.10 0.18 2.70 vertex 0.10 -0.18 2.70 endloop endfacet
facet normal -0.31 -0.95 -0.04 outer loop vertex 0.29 -0.14 0.59 vertex 0.55 -0.23 0.60 vertex 0.44 -0.29 2.73 endloop endfacet
facet normal -0.31 -0.95 -0.04 outer loop vertex 0.29 -0.14 0.59 vertex 0.44 -0.29 2.73 vertex 0.10 -0.18 2.70 endloop endfacet
facet normal 0.06 0.00 -1.00 outer loop vertex 0.48 0.00 0.60 vertex 0.55 -0.23 0.60 vertex 0.29 -0.14 0.59 endloop endfacet
facet normal -0.06 0.00 1.00 outer loop vertex 0.35 0.00 2.72 vertex 0.10 -0.18 2.70 vertex 0.44 -0.29 2.73 endloop endfacet
facet normal 0.81 -0.59 0.03 outer loop vertex 0.55 -0.23 0.60 vertex 0.72 0.00 0.62 vertex 0.64 0.00 2.74 endloop endfacet
facet normal 0.81 -0.59 0.03 outer loop vertex 0.55 -0.23 0.60 vertex 0.64 0.00 2.74 vertex 0.44 -0.29 2.73 endloop endfacet
facet normal 0.06 0.00 -1.00 outer loop vertex 0.48 0.00 0.60 vertex 0.72 0.00 0.62 vertex 0.55 -0.23 0.60 endloop endfacet
facet normal -0.06 0.00 1.00 outer loop vertex 0.35 0.00 2.72 vertex 0.44 -0.29 2.73 vertex 0.64 0.00 2.74 endloop endfacet
facet normal 0.30 0.24 0.92 outer loop vertex 0.00 0.00 3.24 vertex 0.30 0.00 3.14 vertex 0.15 0.19 3.14 endloop endfacet
facet normal 0.00 0.46 0.89 outer loop vertex 0.00 0.00 3.24 vertex 0.15 0.19 3.14 vertex -0.15 0.19 3.14 endloop endfacet
facet normal -0.30 0.24 0.92 outer loop vertex 0.00 0.00 3.24 vertex -0.15 0.19 3.14 vertex -0.30 0.00 3.14 endloop endfacet
facet normal -0.30 -0.24 0.92 outer loop vertex 0.00 0.00 3.24 vertex -0.30 0.00 3.14 vertex -0.15 -0.19 3.14 endloop endfacet
facet normal -0.00 -0.46 0.89 outer loop vertex 0.00 0.00 3.24 vertex -0.15 -0.19 3.14 vertex 0.15 -0.19 3.14 endloop endfacet
facet normal 0.30 -0.24 0.92 outer loop vertex 0.00 0.00 3.24 vertex 0.15 -0.19 3.14 vertex 0.30 0.00 3.14 endloop endfacet
facet normal 0.72 0.58 0.38 outer loop vertex 0.30 0.00 3.14 vertex 0.43 0.00 2.90 vertex 0.22 0.27 2.90 endloop endfacet
facet normal 0.72 0.58 0.38 outer loop vertex 0.30 0.00 3.14 vertex 0.22 0.27 2.90 vertex 0.15 0.19 3.14 endloop endfacet
facet normal 0.00 0.95 0.31 outer loop vertex 0.15 0.19 3.14 vertex 0.22 0.27 2.90 vertex -0.21 0.27 2.90 endloop endfacet
facet normal 0.00 0.95 0.31 outer loop vertex 0.15 0.19 3.14 vertex -0.21 0.27 2.90 vertex -0.15 0.19 3.14 endloop endfacet
facet normal -0.72 0.58 0.38 outer loop vertex -0.15 0.19 3.14 vertex -0.21 0.27 2.90 vertex -0.43 0.00 2.90 endloop endfacet
facet normal -0.72 0.58 0.38 outer loop vertex -0.15 0.19 3.14 vertex -0.43 0.00 2.90 vertex -0.30 0.00 3.14 endloop endfacet
facet normal -0.72 -0.58 0.38 outer loop vertex -0.30 0.00 3.14 vertex -0.43 0.00 2.90 vertex -0.22 -0.27 2.90 endloop endfacet
facet normal -0.72 -0.58 0.38 outer loop vertex -0.30 0.00 3.14 vertex -0.22 -0.27 2.90 vertex -0.15 -0.19 3.14 endloop endfacet
facet normal -0.00 -0.95 0.31 outer loop vertex -0.15 -0.19 3.14 vertex -0.22 -0.27 2.90 vertex 0.22 -0.27 2.90 endloop endfacet
facet normal -0.00 -0.95 0.31 outer loop vertex -0.15 -0.19 3.14 vertex 0.22 -0.27 2.90 vertex 0.15 -0.19 3.14 endloop endfacet
facet normal 0.72 -0.58 0.38 outer loop vertex 0.15 -0.19 3.14 vertex 0.22 -0.27 2.90 vertex 0.43 0.00 2.90 endloop endfacet
facet normal 0.72 -0.58 0.38 outer loop vertex 0.15 -0.19 3.14 vertex 0.43 0.00 2.90 vertex 0.30 0.00 3.14 endloop endfacet
facet normal 0.72 0.58 -0.38 outer loop vertex 0.43 0.00 2.90 vertex 0.30 0.00 2.66 vertex 0.15 0.19 2.66 endloop endfacet
facet normal 0.72 0.58 -0.38 outer loop vertex 0.43 0.00 2.90 vertex 0.15 0.19 2.66 vertex 0.22 0.27 2.90 endloop endfacet
facet normal 0.00 0.95 -0.31 outer loop vertex 0.22 0.27 2.90 vertex 0.15 0.19 2.66 vertex -0.15 0.19 2.66 endloop endfacet
facet normal 0.00 0.95 -0.31 outer loop vertex 0.22 0.27 2.90 vertex -0.15 0.19 2.66 vertex -0.21 0.27 2.90 endloop endfacet
facet normal -0.72 0.58 -0.38 outer loop vertex -0.21 0.27 2.90 vertex -0.15 0.19 2.66 vertex -0.30 0.00 2.66 endloop endfacet
facet normal -0.72 0.58 -0.38 outer loop vertex -0.21 0.27 2.90 vertex -0.30 0.00 2.66 vertex -0.43 0.00 2.90 endloop endfacet
facet normal -0.72 -0.58 -0.38 outer loop vertex -0.43 0.00 2.90 vertex -0.30 0.00 2.66 vertex -0.15 -0.19 2.66 endloop endfacet
facet normal -0.72 -0.58 -0.38 outer loop vertex -0.43 0.00 2.90 vertex -0.15 -0.19 2.66 vertex -0.22 -0.27 2.90 endloop endfacet
facet normal -0.00 -0.95 -0.31 outer loop vertex -0.22 -0.27 2.90 vertex -0.15 -0.19 2.66 vertex 0.15 -0.19 2.66 endloop endfacet
facet normal -0.00 -0.95 -0.31 outer loop vertex -0.22 -0.27 2.90 vertex 0.15 -0.19 2.66 vertex 0.22 -0.27 2.90 endloop endfacet
facet normal 0.72 -0.58 -0.38 outer loop vertex 0.22 -0.27 2.90 vertex 0.15 -0.19 2.66 vertex 0.30 0.00 2.66 endloop endfacet
facet normal 0.72 -0.58 -0.38 outer loop vertex 0.22 -0.27 2.90 vertex 0.30 0.00 2.66 vertex 0.43 0.00 2.90 endloop endfacet
facet normal 0.30 0.24 -0.92 outer loop vertex 0.30 0.00 2.66 vertex 0.00 0.00 2.56 vertex 0.15 0.19 2.66 endloop endfacet
facet normal 0.00 0.46 -0.89 outer loop vertex 0.15 0.19 2.66 vertex 0.00 0.00 2.56 vertex -0.15 0.19 2.66 endloop endfacet
facet normal -0.30 0.24 -0.92 outer loop vertex -0.15 0.19 2.66 vertex -0.00 0.00 2.56 vertex -0.30 0.00 2.66 endloop endfacet
facet normal -0.30 -0.24 -0.92 outer loop vertex -0.30 0.00 2.66 vertex -0.00 0.00 2.56 vertex -0.15 -0.19 2.66 endloop endfacet
facet normal -0.00 -0.46 -0.89 outer loop vertex -0.15 -0.19 2.66 vertex -0.00 -0.00 2.56 vertex 0.15 -0.19 2.66 endloop endfacet
facet normal 0.30 -0.24 -0.92 outer loop vertex 0.15 -0.19 2.66 vertex 0.00 -0.00 2.56 vertex 0.30 0.00 2.66 endloop endfacet
facet normal 0.29 0.20 0.93 outer loop vertex 0.00 0.00 4.06 vertex 0.35 0.00 3.95 vertex 0.25 0.15 3.95 endloop endfacet
facet normal 0.11 0.46 0.88 outer loop vertex 0.00 0.00 4.06 vertex 0.25 0.15 3.95 vertex 0.00 0.21 3.95 endloop endfacet
facet normal -0.11 0.46 0.88 outer loop vertex 0.00 0.00 4.06 vertex 0.00 0.21 3.95 vertex -0.25 0.15 3.95 endloop endfacet
facet normal -0.29 0.20 0.93 outer loop vertex 0.00 0.00 4.06 vertex -0.25 0.15 3.95 vertex -0.35 0.00 3.95 endloop endfacet
facet normal -0.29 -0.20 0.93 outer loop vertex 0.00 0.00 4.06 vertex -0.35 0.00 3.95 vertex -0.25 -0.15 3.95 endloop endfacet
facet normal -0.11 -0.46 0.88 outer loop vertex 0.00 0.00 4.06 vertex -0.25 -0.15 3.95 vertex -0.00 -0.21 3.95 endloop endfacet
facet normal 0.11 -0.46 0.88 outer loop vertex 0.00 0.00 4.06 vertex -0.00 -0.21 3.95 vertex 0.25 -0.15 3.95 endloop endfacet
facet normal 0.29 -0.20 0.93 outer loop vertex 0.00 0.00 4.06 vertex 0.25 -0.15 3.95 vertex 0.35 0.00 3.95 endloop endfacet
facet normal 0.70 0.48 0.53 outer loop vertex 0.35 0.00 3.95 vertex 0.57 0.00 3.66 vertex 0.40 0.24 3.66 endloop endfacet
facet normal 0.70 0.48 0.53 outer loop vertex 0.35 0.00 3.95 vertex 0.40 0.24 3.66 vertex 0.25 0.15 3.95 endloop endfacet
facet normal 0.22 0.89 0.40 outer loop vertex 0.25 0.15 3.95 vertex 0.40 0.24 3.66 vertex 0.00 0.34 3.66 endloop endfacet
facet normal 0.22 0.89 0.40 outer loop vertex 0.25 0.15 3.95 vertex 0.00 0.34 3.66 vertex 0.00 0.21 3.95 endloop endfacet
facet normal -0.22 0.89 0.40 outer loop vertex 0.00 0.21 3.95 vertex 0.00 0.34 3.66 vertex -0.40 0.24 3.66 endloop endfacet
facet normal -0.22 0.89 0.40 outer loop vertex 0.00 0.21 3.95 vertex -0.40 0.24 3.66 vertex -0.25 0.15 3.95 endloop endfacet
facet normal -0.70 0.48 0.53 outer loop vertex -0.25 0.15 3.95 vertex -0.40 0.24 3.66 vertex -0.57 0.00 3.66 endloop endfacet
facet normal -0.70 0.48 0.53 outer loop vertex -0.25 0.15 3.95 vertex -0.57 0.00 3.66 vertex -0.35 0.00 3.95 endloop endfacet
facet normal -0.70 -0.48 0.53 outer loop vertex -0.35 0.00 3.95 vertex -0.57 0.00 3.66 vertex -0.40 -0.24 3.66 endloop endfacet
facet normal -0.70 -0.48 0.53 outer loop vertex -0.35 0.00 3.95 vertex -0.40 -0.24 3.66 vertex -0.25 -0.15 3.95 endloop endfacet
facet normal -0.22 -0.89 0.40 outer loop vertex -0.25 -0.15 3.95 vertex -0.40 -0.24 3.66 vertex -0.00 -0.34 3.66 endloop endfacet
facet normal -0.22 -0.89 0.40 outer loop vertex -0.25 -0.15 3.95 vertex -0.00 -0.34 3.66 vertex -0.00 -0.21 3.95 endloop endfacet
facet normal 0.22 -0.89 0.40 outer loop vertex -0.00 -0.21 3.95 vertex -0.00 -0.34 3.66 vertex 0.40 -0.24 3.66 endloop endfacet
facet normal 0.22 -0.89 0.40 outer loop vertex -0.00 -0.21 3.95 vertex 0.40 -0.24 3.66 vertex 0.25 -0.15 3.95 endloop endfacet
facet normal 0.70 -0.48 0.53 outer loop vertex 0.25 -0.15 3.95 vertex 0.40 -0.24 3.66 vertex 0.57 0.00 3.66 endloop endfacet
facet normal 0.70 -0.48 0.53 outer loop vertex 0.25 -0.15 3.95 vertex 0.57 0.00 3.66 vertex 0.35 0.00 3.95 endloop endfacet
facet normal 0.82 0.57 0.00 outer loop vertex 0.57 0.00 3.66 vertex 0.57 0.00 3.30 vertex 0.40 0.24 3.30 endloop endfacet
facet normal 0.82 0.57 0.00 outer loop vertex 0.57 0.00 3.66 vertex 0.40 0.24 3.30 vertex 0.40 0.24 3.66 endloop endfacet
facet normal 0.24 0.97 0.00 outer loop vertex 0.40 0.24 3.66 vertex 0.40 0.24 3.30 vertex 0.00 0.34 3.30 endloop endfacet
facet normal 0.24 0.97 0.00 outer loop vertex 0.40 0.24 3.66 vertex 0.00 0.34 3.30 vertex 0.00 0.34 3.66 endloop endfacet
facet normal -0.24 0.97 0.00 outer loop vertex 0.00 0.34 3.66 vertex 0.00 0.34 3.30 vertex -0.40 0.24 3.30 endloop endfacet
facet normal -0.24 0.97 0.00 outer loop vertex 0.00 0.34 3.66 vertex -0.40 0.24 3.30 vertex -0.40 0.24 3.66 endloop endfacet
facet normal -0.82 0.57 0.00 outer loop vertex -0.40 0.24 3.66 vertex -0.40 0.24 3.30 vertex -0.57 0.00 3.30 endloop endfacet
facet normal -0.82 0.57 0.00 outer loop vertex -0.40 0.24 3.66 vertex -0.57 0.00 3.30 vertex -0.57 0.00 3.66 endloop endfacet
facet normal -0.82 -0.57 0.00 outer loop vertex -0.57 0.00 3.66 vertex -0.57 0.00 3.30 vertex -0.40 -0.24 3.30 endloop endfacet
facet normal -0.82 -0.57 0.00 outer loop vertex -0.57 0.00 3.66 vertex -0.40 -0.24 3.30 vertex -0.40 -0.24 3.66 endloop endfacet
facet normal -0.24 -0.97 0.00 outer loop vertex -0.40 -0.24 3.66 vertex -0.40 -0.24 3.30 vertex -0.00 -0.34 3.30 endloop endfacet
facet normal -0.24 -0.97 0.00 outer loop vertex -0.40 -0.24 3.66 vertex -0.00 -0.34 3.30 vertex -0.00 -0.34 3.66 endloop endfacet
facet normal 0.24 -0.97 0.00 outer loop vertex -0.00 -0.34 3.66 vertex -0.00 -0.34 3.30 vertex 0.40 -0.24 3.30 endloop endfacet
facet normal 0.24 -0.97 0.00 outer loop vertex -0.00 -0.34 3.66 vertex 0.40 -0.24 3.30 vertex 0.40 -0.24 3.66 endloop endfacet
facet normal 0.82 -0.57 0.00 outer loop vertex 0.40 -0.24 3.66 vertex 0.40 -0.24 3.30 vertex 0.57 0.00 3.30 endloop endfacet
facet normal 0.82 -0.57 0.00 outer loop vertex 0.40 -0.24 3.66 vertex 0.57 0.00 3.30 vertex 0.57 0.00 3.66 endloop endfacet
facet normal 0.70 0.48 -0.53 outer loop vertex 0.57 0.00 3.30 vertex 0.35 0.00 3.01 vertex 0.25 0.15 3.01 endloop endfacet
facet normal 0.70 0.48 -0.53 outer loop vertex 0.57 0.00 3.30 vertex 0.25 0.15 3.01 vertex 0.40 0.24 3.30 endloop endfacet
facet normal 0.22 0.89 -0.40 outer loop vertex 0.40 0.24 3.30 vertex 0.25 0.15 3.01 vertex 0.00 0.21 3.01 endloop endfacet
facet normal 0.22 0.89 -0.40 outer loop vertex 0.40 0.24 3.30 vertex 0.00 0.21 3.01 vertex 0.00 0.34 3.30 endloop endfacet
facet normal -0.22 0.89 -0.40 outer loop vertex 0.00 0.34 3.30 vertex 0.00 0.21 3.01 vertex -0.25 0.15 3.01 endloop endfacet
facet normal -0.22 0.89 -0.40 outer loop vertex 0.00 0.34 3.30 vertex -0.25 0.15 3.01 vertex -0.40 0.24 3.30 endloop endfacet
facet normal -0.70 0.48 -0.53 outer loop vertex -0.40 0.24 3.30 vertex -0.25 0.15 3.01 vertex -0.35 0.00 3.01 endloop endfacet
facet normal -0.70 0.48 -0.53 outer loop vertex -0.40 0.24 3.30 vertex -0.35 0.00 3.01 vertex -0.57 0.00 3.30 endloop endfacet
facet normal -0.70 -0.48 -0.53 outer loop vertex -0.57 0.00 3.30 vertex -0.35 0.00 3.01 vertex -0.25 -0.15 3.01 endloop endfacet
facet normal -0.70 -0.48 -0.53 outer loop vertex -0.57 0.00 3.30 vertex -0.25 -0.15 3.01 vertex -0.40 -0.24 3.30 endloop endfacet
facet normal -0.22 -0.89 -0.40 outer loop vertex -0.40 -0.24 3.30 vertex -0.25 -0.15 3.01 vertex -0.00 -0.21 3.01 endloop endfacet
facet normal -0.22 -0.89 -0.40 outer loop vertex -0.40 -0.24 3.30 vertex -0.00 -0.21 3.01 vertex -0.00 -0.34 3.30 endloop endfacet
facet normal 0.22 -0.89 -0.40 outer loop vertex -0.00 -0.34 3.30 vertex -0.00 -0.21 3.01 vertex 0.25 -0.15 3.01 endloop endfacet
facet normal 0.22 -0.89 -0.40 outer loop vertex -0.00 -0.34 3.30 vertex 0.25 -0.15 3.01 vertex 0.40 -0.24 3.30 endloop endfacet
facet normal 0.70 -0.48 -0.53 outer loop vertex 0.40 -0.24 3.30 vertex 0.25 -0.15 3.01 vertex 0.35 0.00 3.01 endloop endfacet
facet normal 0.70 -0.48 -0.53 outer loop vertex 0.40 -0.24 3.30 vertex 0.35 0.00 3.01 vertex 0.57 0.00 3.30 endloop endfacet
facet normal 0.29 0.20 -0.93 outer loop vertex 0.35 0.00 3.01 vertex 0.00 0.00 2.90 vertex 0.25 0.15 3.01 endloop endfacet
facet normal 0.11 0.46 -0.88 outer loop vertex 0.25 0.15 3.01 vertex 0.00 0.00 2.90 vertex 0.00 0.21 3.01 endloop endfacet
facet normal -0.11 0.46 -0.88 outer loop vertex 0.00 0.21 3.01 vertex 0.00 0.00 2.90 vertex -0.25 0.15 3.01 endloop endfacet
facet normal -0.29 0.20 -0.93 outer loop vertex -0.25 0.15 3.01 vertex -0.00 0.00 2.90 vertex -0.35 0.00 3.01 endloop endfacet
facet normal -0.29 -0.20 -0.93 outer loop vertex -0.35 0.00 3.01 vertex -0.00 0.00 2.90 vertex -0.25 -0.15 3.01 endloop endfacet
facet normal -0.11 -0.46 -0.88 outer loop vertex -0.25 -0.15 3.01 vertex -0.00 -0.00 2.90 vertex -0.00 -0.21 3.01 endloop endfacet
facet normal 0.11 -0.46 -0.88 outer loop vertex -0.00 -0.21 3.01 vertex -0.00 -0.00 2.90 vertex 0.25 -0.15 3.01 endloop endfacet
facet normal 0.29 -0.20 -0.93 outer loop vertex 0.25 -0.15 3.01 vertex 0.00 -0.00 2.90 vertex 0.35 0.00 3.01 endloop endfacet
facet normal 0.29 0.41 0.86 outer loop vertex -0.30 -0.29 3.79 vertex -0.09 -0.29 3.72 vertex -0.19 -0.22 3.72 endloop endfacet
facet normal 0.00 0.69 0.72 outer loop vertex -0.30 -0.29 3.79 vertex -0.19 -0.22 3.72 vertex -0.41 -0.22 3.72 endloop endfacet
facet normal -0.29 0.41 0.86 outer loop vertex -0.30 -0.29 3.79 vertex -0.41 -0.22 3.72 vertex -0.51 -0.29 3.72 endloop endfacet
facet normal -0.29 -0.41 0.86 outer loop vertex -0.30 -0.29 3.79 vertex -0.51 -0.29 3.72 vertex -0.41 -0.36 3.72 endloop endfacet
facet normal -0.00 -0.69 0.72 outer loop vertex -0.30 -0.29 3.79 vertex -0.41 -0.36 3.72 vertex -0.19 -0.36 3.72 endloop endfacet
facet normal 0.29 -0.41 0.86 outer loop vertex -0.30 -0.29 3.79 vertex -0.19 -0.36 3.72 vertex -0.09 -0.29 3.72 endloop endfacet
facet normal 0.55 0.79 0.28 outer loop vertex -0.09 -0.29 3.72 vertex 0.00 -0.29 3.55 vertex -0.15 -0.19 3.55 endloop endfacet
facet normal 0.55 0.79 0.28 outer loop vertex -0.09 -0.29 3.72 vertex -0.15 -0.19 3.55 vertex -0.19 -0.22 3.72 endloop endfacet
facet normal 0.00 0.98 0.18 outer loop vertex -0.19 -0.22 3.72 vertex -0.15 -0.19 3.55 vertex -0.45 -0.19 3.55 endloop endfacet
facet normal 0.00 0.98 0.18 outer loop vertex -0.19 -0.22 3.72 vertex -0.45 -0.19 3.55 vertex -0.41 -0.22 3.72 endloop endfacet
facet normal -0.55 0.79 0.28 outer loop vertex -0.41 -0.22 3.72 vertex -0.45 -0.19 3.55 vertex -0.60 -0.29 3.55 endloop endfacet
facet normal -0.55 0.79 0.28 outer loop vertex -0.41 -0.22 3.72 vertex -0.60 -0.29 3.55 vertex -0.51 -0.29 3.72 endloop endfacet
facet normal -0.55 -0.79 0.28 outer loop vertex -0.51 -0.29 3.72 vertex -0.60 -0.29 3.55 vertex -0.45 -0.39 3.55 endloop endfacet
facet normal -0.55 -0.79 0.28 outer loop vertex -0.51 -0.29 3.72 vertex -0.45 -0.39 3.55 vertex -0.41 -0.36 3.72 endloop endfacet
facet normal -0.00 -0.98 0.18 outer loop vertex -0.41 -0.36 3.72 vertex -0.45 -0.39 3.55 vertex -0.15 -0.39 3.55 endloop endfacet
facet normal -0.00 -0.98 0.18 outer loop vertex -0.41 -0.36 3.72 vertex -0.15 -0.39 3.55 vertex -0.19 -0.36 3.72 endloop endfacet
facet normal 0.55 -0.79 0.28 outer loop vertex -0.19 -0.36 3.72 vertex -0.15 -0.39 3.55 vertex 0.00 -0.29 3.55 endloop endfacet
facet normal 0.55 -0.79 0.28 outer loop vertex -0.19 -0.36 3.72 vertex 0.00 -0.29 3.55 vertex -0.09 -0.29 3.72 endloop endfacet
facet normal 0.55 0.79 -0.28 outer loop vertex 0.00 -0.29 3.55 vertex -0.09 -0.29 3.38 vertex -0.19 -0.22 3.38 endloop endfacet
facet normal 0.55 0.79 -0.28 outer loop vertex 0.00 -0.29 3.55 vertex -0.19 -0.22 3.38 vertex -0.15 -0.19 3.55 endloop endfacet
facet normal 0.00 0.98 -0.18 outer loop vertex -0.15 -0.19 3.55 vertex -0.19 -0.22 3.38 vertex -0.41 -0.22 3.38 endloop endfacet
facet normal 0.00 0.98 -0.18 outer loop vertex -0.15 -0.19 3.55 vertex -0.41 -0.22 3.38 vertex -0.45 -0.19 3.55 endloop endfacet
facet normal -0.55 0.79 -0.28 outer loop vertex -0.45 -0.19 3.55 vertex -0.41 -0.22 3.38 vertex -0.51 -0.29 3.38 endloop endfacet
facet normal -0.55 0.79 -0.28 outer loop vertex -0.45 -0.19 3.55 vertex -0.51 -0.29 3.38 vertex -0.60 -0.29 3.55 endloop endfacet
facet normal -0.55 -0.79 -0.28 outer loop vertex -0.60 -0.29 3.55 vertex -0.51 -0.29 3.38 vertex -0.41 -0.36 3.38 endloop endfacet
facet normal -0.55 -0.79 -0.28 outer loop vertex -0.60 -0.29 3.55 vertex -0.41 -0.36 3.38 vertex -0.45 -0.39 3.55 endloop endfacet
facet normal 0.00 -0.98 -0.18 outer loop vertex -0.45 -0.39 3.55 vertex -0.41 -0.36 3.38 vertex -0.19 -0.36 3.38 endloop endfacet
facet normal -0.00 -0.98 -0.18 outer loop vertex -0.45 -0.39 3.55 vertex -0.19 -0.36 3.38 vertex -0.15 -0.39 3.55 endloop endfacet
facet normal 0.55 -0.79 -0.28 outer loop vertex -0.15 -0.39 3.55 vertex -0.19 -0.36 3.38 vertex -0.09 -0.29 3.38 endloop endfacet
facet normal 0.55 -0.79 -0.28 outer loop vertex -0.15 -0.39 3.55 vertex -0.09 -0.29 3.38 vertex 0.00 -0.29 3.55 endloop endfacet
facet normal 0.29 0.41 -0.86 outer loop vertex -0.09 -0.29 3.38 vertex -0.30 -0.29 3.31 vertex -0.19 -0.22 3.38 endloop endfacet
facet normal 0.00 0.69 -0.72 outer loop vertex -0.19 -0.22 3.38 vertex -0.30 -0.29 3.31 vertex -0.41 -0.22 3.38 endloop endfacet
facet normal -0.29 0.41 -0.86 outer loop vertex -0.41 -0.22 3.38 vertex -0.30 -0.29 3.31 vertex -0.51 -0.29 3.38 endloop endfacet
facet normal -0.29 -0.41 -0.86 outer loop vertex -0.51 -0.29 3.38 vertex -0.30 -0.29 3.31 vertex -0.41 -0.36 3.38 endloop endfacet
facet normal 0.00 -0.69 -0.72 outer loop vertex -0.41 -0.36 3.38 vertex -0.30 -0.29 3.31 vertex -0.19 -0.36 3.38 endloop endfacet
facet normal 0.29 -0.41 -0.86 outer loop vertex -0.19 -0.36 3.38 vertex -0.30 -0.29 3.31 vertex -0.09 -0.29 3.38 endloop endfacet
facet normal 0.29 0.41 0.86 outer loop vertex 0.30 -0.29 3.79 vertex 0.51 -0.29 3.72 vertex 0.41 -0.22 3.72 endloop endfacet
facet normal 0.00 0.69 0.72 outer loop vertex 0.30 -0.29 3.79 vertex 0.41 -0.22 3.72 vertex 0.19 -0.22 3.72 endloop endfacet
facet normal -0.29 0.41 0.86 outer loop vertex 0.30 -0.29 3.79 vertex 0.19 -0.22 3.72 vertex 0.09 -0.29 3.72 endloop endfacet
facet normal -0.29 -0.41 0.86 outer loop vertex 0.30 -0.29 3.79 vertex 0.09 -0.29 3.72 vertex 0.19 -0.36 3.72 endloop endfacet
facet normal -0.00 -0.69 0.72 outer loop vertex 0.30 -0.29 3.79 vertex 0.19 -0.36 3.72 vertex 0.41 -0.36 3.72 endloop endfacet
facet normal 0.29 -0.41 0.86 outer loop vertex 0.30 -0.29 3.79 vertex 0.41 -0.36 3.72 vertex 0.51 -0.29 3.72 endloop endfacet
facet normal 0.55 0.79 0.28 outer loop vertex 0.51 -0.29 3.72 vertex 0.60 -0.29 3.55 vertex 0.45 -0.19 3.55 endloop endfacet
facet normal 0.55 0.79 0.28 outer loop vertex 0.51 -0.29 3.72 vertex 0.45 -0.19 3.55 vertex 0.41 -0.22 3.72 endloop endfacet
facet normal 0.00 0.98 0.18 outer loop vertex 0.41 -0.22 3.72 vertex 0.45 -0.19 3.55 vertex 0.15 -0.19 3.55 endloop endfacet
facet normal 0.00 0.98 0.18 outer loop vertex 0.41 -0.22 3.72 vertex 0.15 -0.19 3.55 vertex 0.19 -0.22 3.72 endloop endfacet
facet normal -0.55 0.79 0.28 outer loop vertex 0.19 -0.22 3.72 vertex 0.15 -0.19 3.55 vertex 0.00 -0.29 3.55 endloop endfacet
facet normal -0.55 0.79 0.28 outer loop vertex 0.19 -0.22 3.72 vertex 0.00 -0.29 3.55 vertex 0.09 -0.29 3.72 endloop endfacet
facet normal -0.55 -0.79 0.28 outer loop vertex 0.09 -0.29 3.72 vertex 0.00 -0.29 3.55 vertex 0.15 -0.39 3.55 endloop endfacet
facet normal -0.55 -0.79 0.28 outer loop vertex 0.09 -0.29 3.72 vertex 0.15 -0.39 3.55 vertex 0.19 -0.36 3.72 endloop endfacet
facet normal -0.00 -0.98 0.18 outer loop vertex 0.19 -0.36 3.72 vertex 0.15 -0.39 3.55 vertex 0.45 -0.39 3.55 endloop endfacet
facet normal -0.00 -0.98 0.18 outer loop vertex 0.19 -0.36 3.72 vertex 0.45 -0.39 3.55 vertex 0.41 -0.36 3.72 endloop endfacet
facet normal 0.55 -0.79 0.28 outer loop vertex 0.41 -0.36 3.72 vertex 0.45 -0.39 3.55 vertex 0.60 -0.29 3.55 endloop endfacet
facet normal 0.55 -0.79 0.28 outer loop vertex 0.41 -0.36 3.72 vertex 0.60 -0.29 3.55 vertex 0.51 -0.29 3.72 endloop endfacet
facet normal 0.55 0.79 -0.28 outer loop vertex 0.60 -0.29 3.55 vertex 0.51 -0.29 3.38 vertex 0.41 -0.22 3.38 endloop endfacet
facet normal 0.55 0.79 -0.28 outer loop vertex 0.60 -0.29 3.55 vertex 0.41 -0.22 3.38 vertex 0.45 -0.19 3.55 endloop endfacet
facet normal 0.00 0.98 -0.18 outer loop vertex 0.45 -0.19 3.55 vertex 0.41 -0.22 3.38 vertex 0.19 -0.22 3.38 endloop endfacet
facet normal 0.00 0.98 -0.18 outer loop vertex 0.45 -0.19 3.55 vertex 0.19 -0.22 3.38 vertex 0.15 -0.19 3.55 endloop endfacet
facet normal -0.55 0.79 -0.28 outer loop vertex 0.15 -0.19 3.55 vertex 0.19 -0.22 3.38 vertex 0.09 -0.29 3.38 endloop endfacet
facet normal -0.55 0.79 -0.28 outer loop vertex 0.15 -0.19 3.55 vertex 0.09 -0.29 3.38 vertex 0.00 -0.29 3.55 endloop endfacet
facet normal -0.55 -0.79 -0.28 outer loop vertex 0.00 -0.29 3.55 vertex 0.09 -0.29 3.38 vertex 0.19 -0.36 3.38 endloop endfacet
facet normal -0.55 -0.79 -0.28 outer loop vertex 0.00 -0.29 3.55 vertex 0.19 -0.36 3.38 vertex 0.15 -0.39 3.55 endloop endfacet
facet normal 0.00 -0.98 -0.18 outer loop vertex 0.15 -0.39 3.55 vertex 0.19 -0.36 3.38 vertex 0.41 -0.36 3.38 endloop endfacet
facet normal -0.00 -0.98 -0.18 outer loop vertex 0.15 -0.39 3.55 vertex 0.41 -0.36 3.38 vertex 0.45 -0.39 3.55 endloop endfacet
facet normal 0.55 -0.79 -0.28 outer loop vertex 0.45 -0.39 3.55 vertex 0.41 -0.36 3.38 vertex 0.51 -0.29 3.38 endloop endfacet
facet normal 0.55 -0.79 -0.28 outer loop vertex 0.45 -0.39 3.55 vertex 0.51 -0.29 3.38 vertex 0.60 -0.29 3.55 endloop endfacet
facet normal 0.29 0.41 -0.86 outer loop vertex 0.51 -0.29 3.38 vertex 0.30 -0.29 3.31 vertex 0.41 -0.22 3.38 endloop endfacet
facet normal 0.00 0.69 -0.72 outer loop vertex 0.41 -0.22 3.38 vertex 0.30 -0.29 3.31 vertex 0.19 -0.22 3.38 endloop endfacet
facet normal -0.29 0.41 -0.86 outer loop vertex 0.19 -0.22 3.38 vertex 0.30 -0.29 3.31 vertex 0.09 -0.29 3.38 endloop endfacet
facet normal -0.29 -0.41 -0.86 outer loop vertex 0.09 -0.29 3.38 vertex 0.30 -0.29 3.31 vertex 0.19 -0.36 3.38 endloop endfacet
facet normal 0.00 -0.69 -0.72 outer loop vertex 0.19 -0.36 3.38 vertex 0.30 -0.29 3.31 vertex 0.41 -0.36 3.38 endloop endfacet
facet normal 0.29 -0.41 -0.86 outer loop vertex 0.41 -0.36 3.38 vertex 0.30 -0.29 3.31 vertex 0.51 -0.29 3.38 endloop endfacet
facet normal 0.74 0.59 0.34 outer loop vertex -0.43 0.00 3.92 vertex -0.54 0.15 3.89 vertex -0.80 0.09 4.57 endloop endfacet
facet normal 0.74 0.59 0.34 outer loop vertex -0.43 0.00 3.92 vertex -0.80 0.09 4.57 vertex -0.71 -0.04 4.60 endloop endfacet
facet normal 0.35 0.05 -0.93 outer loop vertex -0.58 0.00 3.86 vertex -0.54 0.15 3.89 vertex -0.43 0.00 3.92 endloop endfacet
facet normal -0.35 -0.05 0.93 outer loop vertex -0.84 -0.04 4.55 vertex -0.71 -0.04 4.60 vertex -0.80 0.09 4.57 endloop endfacet
facet normal -0.31 0.95 -0.04 outer loop vertex -0.54 0.15 3.89 vertex -0.70 0.09 3.82 vertex -0.95 0.04 4.51 endloop endfacet
facet normal -0.31 0.95 -0.04 outer loop vertex -0.54 0.15 3.89 vertex -0.95 0.04 4.51 vertex -0.80 0.09 4.57 endloop endfacet
facet normal 0.35 0.05 -0.93 outer loop vertex -0.58 0.00 3.86 vertex -0.70 0.09 3.82 vertex -0.54 0.15 3.89 endloop endfacet
facet normal -0.35 -0.05 0.93 outer loop vertex -0.84 -0.04 4.55 vertex -0.80 0.09 4.57 vertex -0.95 0.04 4.51 endloop endfacet
facet normal -0.94 -0.00 -0.33 outer loop vertex -0.70 0.09 3.82 vertex -0.70 -0.09 3.81 vertex -0.94 -0.12 4.51 endloop endfacet
facet normal -0.94 -0.00 -0.33 outer loop vertex -0.70 0.09 3.82 vertex -0.94 -0.12 4.51 vertex -0.95 0.04 4.51 endloop endfacet
facet normal 0.35 0.05 -0.93 outer loop vertex -0.58 0.00 3.86 vertex -0.70 -0.09 3.81 vertex -0.70 0.09 3.82 endloop endfacet
facet normal -0.35 -0.05 0.93 outer loop vertex -0.84 -0.04 4.55 vertex -0.95 0.04 4.51 vertex -0.94 -0.12 4.51 endloop endfacet
facet normal -0.28 -0.95 -0.14 outer loop vertex -0.70 -0.09 3.81 vertex -0.53 -0.15 3.87 vertex -0.80 -0.17 4.56 endloop endfacet
facet normal -0.28 -0.95 -0.14 outer loop vertex -0.70 -0.09 3.81 vertex -0.80 -0.17 4.56 vertex -0.94 -0.12 4.51 endloop endfacet
facet normal 0.35 0.05 -0.93 outer loop vertex -0.58 0.00 3.86 vertex -0.53 -0.15 3.87 vertex -0.70 -0.09 3.81 endloop endfacet
facet normal -0.35 -0.05 0.93 outer loop vertex -0.84 -0.04 4.55 vertex -0.94 -0.12 4.51 vertex -0.80 -0.17 4.56 endloop endfacet
facet normal 0.76 -0.59 0.28 outer loop vertex -0.53 -0.15 3.87 vertex -0.43 0.00 3.92 vertex -0.71 -0.04 4.60 endloop endfacet
facet normal 0.76 -0.59 0.28 outer loop vertex -0.53 -0.15 3.87 vertex -0.71 -0.04 4.60 vertex -0.80 -0.17 4.56 endloop endfacet
facet normal 0.35 0.05 -0.93 outer loop vertex -0.58 0.00 3.86 vertex -0.43 0.00 3.92 vertex -0.53 -0.15 3.87 endloop endfacet
facet normal -0.35 -0.05 0.93 outer loop vertex -0.84 -0.04 4.55 vertex -0.80 -0.17 4.56 vertex -0.71 -0.04 4.60 endloop endfacet
facet normal 0.83 0.56 0.02 outer loop vertex -0.70 -0.04 4.52 vertex -0.79 0.09 4.58 vertex -0.63 -0.18 5.39 endloop endfacet
facet normal 0.83 0.56 0.02 outer loop vertex -0.70 -0.04 4.52 vertex -0.63 -0.18 5.39 vertex -0.56 -0.28 5.35 endloop endfacet
facet normal -0.20 0.28 -0.94 outer loop vertex -0.84 -0.04 4.55 vertex -0.79 0.09 4.58 vertex -0.70 -0.04 4.52 endloop endfacet
facet normal 0.20 -0.28 0.94 outer loop vertex -0.67 -0.28 5.37 vertex -0.56 -0.28 5.35 vertex -0.63 -0.18 5.39 endloop endfacet
facet normal -0.24 0.91 0.35 outer loop vertex -0.79 0.09 4.58 vertex -0.95 0.04 4.60 vertex -0.75 -0.22 5.41 endloop endfacet
facet normal -0.24 0.91 0.35 outer loop vertex -0.79 0.09 4.58 vertex -0.75 -0.22 5.41 vertex -0.63 -0.18 5.39 endloop endfacet
facet normal -0.20 0.28 -0.94 outer loop vertex -0.84 -0.04 4.55 vertex -0.95 0.04 4.60 vertex -0.79 0.09 4.58 endloop endfacet
facet normal 0.20 -0.28 0.94 outer loop vertex -0.67 -0.28 5.37 vertex -0.63 -0.18 5.39 vertex -0.75 -0.22 5.41 endloop endfacet
facet normal -0.97 -0.01 0.23 outer loop vertex -0.95 0.04 4.60 vertex -0.96 -0.12 4.55 vertex -0.76 -0.34 5.37 endloop endfacet
facet normal -0.97 -0.01 0.23 outer loop vertex -0.95 0.04 4.60 vertex -0.76 -0.34 5.37 vertex -0.75 -0.22 5.41 endloop endfacet
facet normal -0.20 0.28 -0.94 outer loop vertex -0.84 -0.04 4.55 vertex -0.96 -0.12 4.55 vertex -0.95 0.04 4.60 endloop endfacet
facet normal 0.20 -0.28 0.94 outer loop vertex -0.67 -0.28 5.37 vertex -0.75 -0.22 5.41 vertex -0.76 -0.34 5.37 endloop endfacet
facet normal -0.35 -0.92 -0.17 outer loop vertex -0.96 -0.12 4.55 vertex -0.81 -0.17 4.51 vertex -0.64 -0.38 5.33 endloop endfacet
facet normal -0.35 -0.92 -0.17 outer loop vertex -0.96 -0.12 4.55 vertex -0.64 -0.38 5.33 vertex -0.76 -0.34 5.37 endloop endfacet
facet normal -0.20 0.28 -0.94 outer loop vertex -0.84 -0.04 4.55 vertex -0.81 -0.17 4.51 vertex -0.96 -0.12 4.55 endloop endfacet
facet normal 0.20 -0.28 0.94 outer loop vertex -0.67 -0.28 5.37 vertex -0.76 -0.34 5.37 vertex -0.64 -0.38 5.33 endloop endfacet
facet normal 0.76 -0.57 -0.30 outer loop vertex -0.81 -0.17 4.51 vertex -0.70 -0.04 4.52 vertex -0.56 -0.28 5.35 endloop endfacet
facet normal 0.76 -0.57 -0.30 outer loop vertex -0.81 -0.17 4.51 vertex -0.56 -0.28 5.35 vertex -0.64 -0.38 5.33 endloop endfacet
facet normal -0.20 0.28 -0.94 outer loop vertex -0.84 -0.04 4.55 vertex -0.70 -0.04 4.52 vertex -0.81 -0.17 4.51 endloop endfacet
facet normal 0.20 -0.28 0.94 outer loop vertex -0.67 -0.28 5.37 vertex -0.64 -0.38 5.33 vertex -0.56 -0.28 5.35 endloop endfacet
facet normal 0.39 0.26 0.88 outer loop vertex -0.66 -0.40 5.55 vertex -0.56 -0.40 5.51 vertex -0.61 -0.33 5.51 endloop endfacet
facet normal 0.00 0.51 0.86 outer loop vertex -0.66 -0.40 5.55 vertex -0.61 -0.33 5.51 vertex -0.71 -0.33 5.51 endloop endfacet
facet normal -0.39 0.26 0.88 outer loop vertex -0.66 -0.40 5.55 vertex -0.71 -0.33 5.51 vertex -0.76 -0.40 5.51 endloop endfacet
facet normal -0.39 -0.26 0.88 outer loop vertex -0.66 -0.40 5.55 vertex -0.76 -0.40 5.51 vertex -0.71 -0.47 5.51 endloop endfacet
facet normal 0.00 -0.51 0.86 outer loop vertex -0.66 -0.40 5.55 vertex -0.71 -0.47 5.51 vertex -0.61 -0.47 5.51 endloop endfacet
facet normal 0.39 -0.26 0.88 outer loop vertex -0.66 -0.40 5.55 vertex -0.61 -0.47 5.51 vertex -0.56 -0.40 5.51 endloop endfacet
facet normal 0.79 0.53 0.31 outer loop vertex -0.56 -0.40 5.51 vertex -0.52 -0.40 5.40 vertex -0.59 -0.30 5.40 endloop endfacet
facet normal 0.79 0.53 0.31 outer loop vertex -0.56 -0.40 5.51 vertex -0.59 -0.30 5.40 vertex -0.61 -0.33 5.51 endloop endfacet
facet normal 0.00 0.96 0.28 outer loop vertex -0.61 -0.33 5.51 vertex -0.59 -0.30 5.40 vertex -0.73 -0.30 5.40 endloop endfacet
facet normal 0.00 0.96 0.28 outer loop vertex -0.61 -0.33 5.51 vertex -0.73 -0.30 5.40 vertex -0.71 -0.33 5.51 endloop endfacet
facet normal -0.79 0.53 0.31 outer loop vertex -0.71 -0.33 5.51 vertex -0.73 -0.30 5.40 vertex -0.80 -0.40 5.40 endloop endfacet
facet normal -0.79 0.53 0.31 outer loop vertex -0.71 -0.33 5.51 vertex -0.80 -0.40 5.40 vertex -0.76 -0.40 5.51 endloop endfacet
facet normal -0.79 -0.53 0.31 outer loop vertex -0.76 -0.40 5.51 vertex -0.80 -0.40 5.40 vertex -0.73 -0.50 5.40 endloop endfacet
facet normal -0.79 -0.53 0.31 outer loop vertex -0.76 -0.40 5.51 vertex -0.73 -0.50 5.40 vertex -0.71 -0.47 5.51 endloop endfacet
facet normal 0.00 -0.96 0.28 outer loop vertex -0.71 -0.47 5.51 vertex -0.73 -0.50 5.40 vertex -0.59 -0.50 5.40 endloop endfacet
facet normal 0.00 -0.96 0.28 outer loop vertex -0.71 -0.47 5.51 vertex -0.59 -0.50 5.40 vertex -0.61 -0.47 5.51 endloop endfacet
facet normal 0.79 -0.53 0.31 outer loop vertex -0.61 -0.47 5.51 vertex -0.59 -0.50 5.40 vertex -0.52 -0.40 5.40 endloop endfacet
facet normal 0.79 -0.53 0.31 outer loop vertex -0.61 -0.47 5.51 vertex -0.52 -0.40 5.40 vertex -0.56 -0.40 5.51 endloop endfacet
facet normal 0.79 0.53 -0.31 outer loop vertex -0.52 -0.40 5.40 vertex -0.56 -0.40 5.29 vertex -0.61 -0.33 5.29 endloop endfacet
facet normal 0.79 0.53 -0.31 outer loop vertex -0.52 -0.40 5.40 vertex -0.61 -0.33 5.29 vertex -0.59 -0.30 5.40 endloop endfacet
facet normal 0.00 0.96 -0.28 outer loop vertex -0.59 -0.30 5.40 vertex -0.61 -0.33 5.29 vertex -0.71 -0.33 5.29 endloop endfacet
facet normal 0.00 0.96 -0.28 outer loop vertex -0.59 -0.30 5.40 vertex -0.71 -0.33 5.29 vertex -0.73 -0.30 5.40 endloop endfacet
facet normal -0.79 0.53 -0.31 outer loop vertex -0.73 -0.30 5.40 vertex -0.71 -0.33 5.29 vertex -0.76 -0.40 5.29 endloop endfacet
facet normal -0.79 0.53 -0.31 outer loop vertex -0.73 -0.30 5.40 vertex -0.76 -0.40 5.29 vertex -0.80 -0.40 5.40 endloop endfacet
facet normal -0.79 -0.53 -0.31 outer loop vertex -0.80 -0.40 5.40 vertex -0.76 -0.40 5.29 vertex -0.71 -0.47 5.29 endloop endfacet
facet normal -0.79 -0.53 -0.31 outer loop vertex -0.80 -0.40 5.40 vertex -0.71 -0.47 5.29 vertex -0.73 -0.50 5.40 endloop endfacet
facet normal -0.00 -0.96 -0.28 outer loop vertex -0.73 -0.50 5.40 vertex -0.71 -0.47 5.29 vertex -0.61 -0.47 5.29 endloop endfacet
facet normal 0.00 -0.96 -0.28 outer loop vertex -0.73 -0.50 5.40 vertex -0.61 -0.47 5.29 vertex -0.59 -0.50 5.40 endloop endfacet
facet normal 0.79 -0.53 -0.31 outer loop vertex -0.59 -0.50 5.40 vertex -0.61 -0.47 5.29 vertex -0.56 -0.40 5.29 endloop endfacet
facet normal 0.79 -0.53 -0.31 outer loop vertex -0.59 -0.50 5.40 vertex -0.56 -0.40 5.29 vertex -0.52 -0.40 5.40 endloop endfacet
facet normal 0.39 0.26 -0.88 outer loop vertex -0.56 -0.40 5.29 vertex -0.66 -0.40 5.25 vertex -0.61 -0.33 5.29 endloop endfacet
facet normal 0.00 0.51 -0.86 outer loop vertex -0.61 -0.33 5.29 vertex -0.66 -0.40 5.25 vertex -0.71 -0.33 5.29 endloop endfacet
facet normal -0.39 0.26 -0.88 outer loop vertex -0.71 -0.33 5.29 vertex -0.66 -0.40 5.25 vertex -0.76 -0.40 5.29 endloop endfacet
facet normal -0.39 -0.26 -0.88 outer loop vertex -0.76 -0.40 5.29 vertex -0.66 -0.40 5.25 vertex -0.71 -0.47 5.29 endloop endfacet
facet normal -0.00 -0.51 -0.86 outer loop vertex -0.71 -0.47 5.29 vertex -0.66 -0.40 5.25 vertex -0.61 -0.47 5.29 endloop endfacet
facet normal 0.39 -0.26 -0.88 outer loop vertex -0.61 -0.47 5.29 vertex -0.66 -0.40 5.25 vertex -0.56 -0.40 5.29 endloop endfacet
facet normal 0.78 0.59 -0.23 outer loop vertex 0.73 0.00 3.80 vertex 0.63 0.15 3.85 vertex 0.88 0.09 4.54 endloop endfacet
facet normal 0.78 0.59 -0.23 outer loop vertex 0.73 0.00 3.80 vertex 0.88 0.09 4.54 vertex 0.97 -0.04 4.50 endloop endfacet
facet normal -0.35 0.05 -0.93 outer loop vertex 0.58 0.00 3.86 vertex 0.63 0.15 3.85 vertex 0.73 0.00 3.80 endloop endfacet
facet normal 0.35 -0.05 0.93 outer loop vertex 0.84 -0.04 4.55 vertex 0.97 -0.04 4.50 vertex 0.88 0.09 4.54 endloop endfacet
facet normal -0.26 0.95 0.18 outer loop vertex 0.63 0.15 3.85 vertex 0.46 0.09 3.91 vertex 0.74 0.04 4.59 endloop endfacet
facet normal -0.26 0.95 0.18 outer loop vertex 0.63 0.15 3.85 vertex 0.74 0.04 4.59 vertex 0.88 0.09 4.54 endloop endfacet
facet normal -0.35 0.05 -0.93 outer loop vertex 0.58 0.00 3.86 vertex 0.46 0.09 3.91 vertex 0.63 0.15 3.85 endloop endfacet
facet normal 0.35 -0.05 0.93 outer loop vertex 0.84 -0.04 4.55 vertex 0.88 0.09 4.54 vertex 0.74 0.04 4.59 endloop endfacet
facet normal -0.93 -0.00 0.37 outer loop vertex 0.46 0.09 3.91 vertex 0.46 -0.09 3.90 vertex 0.73 -0.12 4.59 endloop endfacet
facet normal -0.93 -0.00 0.37 outer loop vertex 0.46 0.09 3.91 vertex 0.73 -0.12 4.59 vertex 0.74 0.04 4.59 endloop endfacet
facet normal -0.35 0.05 -0.93 outer loop vertex 0.58 0.00 3.86 vertex 0.46 -0.09 3.90 vertex 0.46 0.09 3.91 endloop endfacet
facet normal 0.35 -0.05 0.93 outer loop vertex 0.84 -0.04 4.55 vertex 0.74 0.04 4.59 vertex 0.73 -0.12 4.59 endloop endfacet
facet normal -0.30 -0.95 0.08 outer loop vertex 0.46 -0.09 3.90 vertex 0.62 -0.15 3.83 vertex 0.88 -0.17 4.53 endloop endfacet
facet normal -0.30 -0.95 0.08 outer loop vertex 0.46 -0.09 3.90 vertex 0.88 -0.17 4.53 vertex 0.73 -0.12 4.59 endloop endfacet
facet normal -0.35 0.05 -0.93 outer loop vertex 0.58 0.00 3.86 vertex 0.62 -0.15 3.83 vertex 0.46 -0.09 3.90 endloop endfacet
facet normal 0.35 -0.05 0.93 outer loop vertex 0.84 -0.04 4.55 vertex 0.73 -0.12 4.59 vertex 0.88 -0.17 4.53 endloop endfacet
facet normal 0.75 -0.59 -0.29 outer loop vertex 0.62 -0.15 3.83 vertex 0.73 0.00 3.80 vertex 0.97 -0.04 4.50 endloop endfacet
facet normal 0.75 -0.59 -0.29 outer loop vertex 0.62 -0.15 3.83 vertex 0.97 -0.04 4.50 vertex 0.88 -0.17 4.53 endloop endfacet
facet normal -0.35 0.05 -0.93 outer loop vertex 0.58 0.00 3.86 vertex 0.73 0.00 3.80 vertex 0.62 -0.15 3.83 endloop endfacet
facet normal 0.35 -0.05 0.93 outer loop vertex 0.84 -0.04 4.55 vertex 0.88 -0.17 4.53 vertex 0.97 -0.04 4.50 endloop endfacet
facet normal 0.75 0.56 0.35 outer loop vertex 0.98 -0.04 4.58 vertex 0.87 0.09 4.59 vertex 0.70 -0.18 5.41 endloop endfacet
facet normal 0.75 0.56 0.35 outer loop vertex 0.98 -0.04 4.58 vertex 0.70 -0.18 5.41 vertex 0.78 -0.28 5.39 endloop endfacet
facet normal 0.20 0.28 -0.94 outer loop vertex 0.84 -0.04 4.55 vertex 0.87 0.09 4.59 vertex 0.98 -0.04 4.58 endloop endfacet
facet normal -0.20 -0.28 0.94 outer loop vertex 0.67 -0.28 5.37 vertex 0.78 -0.28 5.39 vertex 0.70 -0.18 5.41 endloop endfacet
facet normal -0.36 0.91 0.22 outer loop vertex 0.87 0.09 4.59 vertex 0.72 0.04 4.55 vertex 0.58 -0.22 5.37 endloop endfacet
facet normal -0.36 0.91 0.22 outer loop vertex 0.87 0.09 4.59 vertex 0.58 -0.22 5.37 vertex 0.70 -0.18 5.41 endloop endfacet
facet normal 0.20 0.28 -0.94 outer loop vertex 0.84 -0.04 4.55 vertex 0.72 0.04 4.55 vertex 0.87 0.09 4.59 endloop endfacet
facet normal -0.20 -0.28 0.94 outer loop vertex 0.67 -0.28 5.37 vertex 0.70 -0.18 5.41 vertex 0.58 -0.22 5.37 endloop endfacet
facet normal -0.98 -0.01 -0.18 outer loop vertex 0.72 0.04 4.55 vertex 0.73 -0.12 4.50 vertex 0.59 -0.34 5.33 endloop endfacet
facet normal -0.98 -0.01 -0.18 outer loop vertex 0.72 0.04 4.55 vertex 0.59 -0.34 5.33 vertex 0.58 -0.22 5.37 endloop endfacet
facet normal 0.20 0.28 -0.94 outer loop vertex 0.84 -0.04 4.55 vertex 0.73 -0.12 4.50 vertex 0.72 0.04 4.55 endloop endfacet
facet normal -0.20 -0.28 0.94 outer loop vertex 0.67 -0.28 5.37 vertex 0.58 -0.22 5.37 vertex 0.59 -0.34 5.33 endloop endfacet
facet normal -0.25 -0.92 -0.29 outer loop vertex 0.73 -0.12 4.50 vertex 0.89 -0.17 4.52 vertex 0.71 -0.38 5.35 endloop endfacet
facet normal -0.25 -0.92 -0.29 outer loop vertex 0.73 -0.12 4.50 vertex 0.71 -0.38 5.35 vertex 0.59 -0.34 5.33 endloop endfacet
facet normal 0.20 0.28 -0.94 outer loop vertex 0.84 -0.04 4.55 vertex 0.89 -0.17 4.52 vertex 0.73 -0.12 4.50 endloop endfacet
facet normal -0.20 -0.28 0.94 outer loop vertex 0.67 -0.28 5.37 vertex 0.59 -0.34 5.33 vertex 0.71 -0.38 5.35 endloop endfacet
facet normal 0.82 -0.57 0.03 outer loop vertex 0.89 -0.17 4.52 vertex 0.98 -0.04 4.58 vertex 0.78 -0.28 5.39 endloop endfacet
facet normal 0.82 -0.57 0.03 outer loop vertex 0.89 -0.17 4.52 vertex 0.78 -0.28 5.39 vertex 0.71 -0.38 5.35 endloop endfacet
facet normal 0.20 0.28 -0.94 outer loop vertex 0.84 -0.04 4.55 vertex 0.98 -0.04 4.58 vertex 0.89 -0.17 4.52 endloop endfacet
facet normal -0.20 -0.28 0.94 outer loop vertex 0.67 -0.28 5.37 vertex 0.71 -0.38 5.35 vertex 0.78 -0.28 5.39 endloop endfacet
facet normal 0.39 0.26 0.88 outer loop vertex 0.66 -0.40 5.55 vertex 0.76 -0.40 5.51 vertex 0.71 -0.33 5.51 endloop endfacet
facet normal 0.00 0.51 0.86 outer loop vertex 0.66 -0.40 5.55 vertex 0.71 -0.33 5.51 vertex 0.61 -0.33 5.51 endloop endfacet
facet normal -0.39 0.26 0.88 outer loop vertex 0.66 -0.40 5.55 vertex 0.61 -0.33 5.51 vertex 0.56 -0.40 5.51 endloop endfacet
facet normal -0.39 -0.26 0.88 outer loop vertex 0.66 -0.40 5.55 vertex 0.56 -0.40 5.51 vertex 0.61 -0.47 5.51 endloop endfacet
facet normal 0.00 -0.51 0.86 outer loop vertex 0.66 -0.40 5.55 vertex 0.61 -0.47 5.51 vertex 0.71 -0.47 5.51 endloop endfacet
facet normal 0.39 -0.26 0.88 outer loop vertex 0.66 -0.40 5.55 vertex 0.71 -0.47 5.51 vertex 0.76 -0.40 5.51 endloop endfacet
facet normal 0.79 0.53 0.31 outer loop vertex 0.76 -0.40 5.51 vertex 0.80 -0.40 5.40 vertex 0.73 -0.30 5.40 endloop endfacet
facet normal 0.79 0.53 0.31 outer loop vertex 0.76 -0.40 5.51 vertex 0.73 -0.30 5.40 vertex 0.71 -0.33 5.51 endloop endfacet
facet normal 0.00 0.96 0.28 outer loop vertex 0.71 -0.33 5.51 vertex 0.73 -0.30 5.40 vertex 0.59 -0.30 5.40 endloop endfacet
facet normal 0.00 0.96 0.28 outer loop vertex 0.71 -0.33 5.51 vertex 0.59 -0.30 5.40 vertex 0.61 -0.33 5.51 endloop endfacet
facet normal -0.79 0.53 0.31 outer loop vertex 0.61 -0.33 5.51 vertex 0.59 -0.30 5.40 vertex 0.52 -0.40 5.40 endloop endfacet
facet normal -0.79 0.53 0.31 outer loop vertex 0.61 -0.33 5.51 vertex 0.52 -0.40 5.40 vertex 0.56 -0.40 5.51 endloop endfacet
facet normal -0.79 -0.53 0.31 outer loop vertex 0.56 -0.40 5.51 vertex 0.52 -0.40 5.40 vertex 0.59 -0.50 5.40 endloop endfacet
facet normal -0.79 -0.53 0.31 outer loop vertex 0.56 -0.40 5.51 vertex 0.59 -0.50 5.40 vertex 0.61 -0.47 5.51 endloop endfacet
facet normal 0.00 -0.96 0.28 outer loop vertex 0.61 -0.47 5.51 vertex 0.59 -0.50 5.40 vertex 0.73 -0.50 5.40 endloop endfacet
facet normal 0.00 -0.96 0.28 outer loop vertex 0.61 -0.47 5.51 vertex 0.73 -0.50 5.40 vertex 0.71 -0.47 5.51 endloop endfacet
facet normal 0.79 -0.53 0.31 outer loop vertex 0.71 -0.47 5.51 vertex 0.73 -0.50 5.40 vertex 0.80 -0.40 5.40 endloop endfacet
facet normal 0.79 -0.53 0.31 outer loop vertex 0.71 -0.47 5.51 vertex 0.80 -0.40 5.40 vertex 0.76 -0.40 5.51 endloop endfacet
facet normal 0.79 0.53 -0.31 outer loop vertex 0.80 -0.40 5.40 vertex 0.76 -0.40 5.29 vertex 0.71 -0.33 5.29 endloop endfacet
facet normal 0.79 0.53 -0.31 outer loop vertex 0.80 -0.40 5.40 vertex 0.71 -0.33 5.29 vertex 0.73 -0.30 5.40 endloop endfacet
facet normal 0.00 0.96 -0.28 outer loop vertex 0.73 -0.30 5.40 vertex 0.71 -0.33 5.29 vertex 0.61 -0.33 5.29 endloop endfacet
facet normal 0.00 0.96 -0.28 outer loop vertex 0.73 -0.30 5.40 vertex 0.61 -0.33 5.29 vertex 0.59 -0.30 5.40 endloop endfacet
facet normal -0.79 0.53 -0.31 outer loop vertex 0.59 -0.30 5.40 vertex 0.61 -0.33 5.29 vertex 0.56 -0.40 5.29 endloop endfacet
facet normal -0.79 0.53 -0.31 outer loop vertex 0.59 -0.30 5.40 vertex 0.56 -0.40 5.29 vertex 0.52 -0.40 5.40 endloop endfacet
facet normal -0.79 -0.53 -0.31 outer loop vertex 0.52 -0.40 5.40 vertex 0.56 -0.40 5.29 vertex 0.61 -0.47 5.29 endloop endfacet
facet normal -0.79 -0.53 -0.31 outer loop vertex 0.52 -0.40 5.40 vertex 0.61 -0.47 5.29 vertex 0.59 -0.50 5.40 endloop endfacet
facet normal -0.00 -0.96 -0.28 outer loop vertex 0.59 -0.50 5.40 vertex 0.61 -0.47 5.29 vertex 0.71 -0.47 5.29 endloop endfacet
facet normal 0.00 -0.96 -0.28 outer loop vertex 0.59 -0.50 5.40 vertex 0.71 -0.47 5.29 vertex 0.73 -0.50 5.40 endloop endfacet
facet normal 0.79 -0.53 -0.31 outer loop vertex 0.73 -0.50 5.40 vertex 0.71 -0.47 5.29 vertex 0.76 -0.40 5.29 endloop endfacet
facet normal 0.79 -0.53 -0.31 outer loop vertex 0.73 -0.50 5.40 vertex 0.76 -0.40 5.29 vertex 0.80 -0.40 5.40 endloop endfacet
facet normal 0.39 0.26 -0.88 outer loop vertex 0.76 -0.40 5.29 vertex 0.66 -0.40 5.25 vertex 0.71 -0.33 5.29 endloop endfacet
facet normal 0.00 0.51 -0.86 outer loop vertex 0.71 -0.33 5.29 vertex 0.66 -0.40 5.25 vertex 0.61 -0.33 5.29 endloop endfacet
facet normal -0.39 0.26 -0.88 outer loop vertex 0.61 -0.33 5.29 vertex 0.66 -0.40 5.25 vertex 0.56 -0.40 5.29 endloop endfacet
facet normal -0.39 -0.26 -0.88 outer loop vertex 0.56 -0.40 5.29 vertex 0.66 -0.40 5.25 vertex 0.61 -0.47 5.29 endloop endfacet
facet normal -0.00 -0.51 -0.86 outer loop vertex 0.61 -0.47 5.29 vertex 0.66 -0.40 5.25 vertex 0.71 -0.47 5.29 endloop endfacet
facet normal 0.39 -0.26 -0.88 outer loop vertex 0.71 -0.47 5.29 vertex 0.66 -0.40 5.25 vertex 0.76 -0.40 5.29 endloop endfacet
facet normal 0.81 0.59 0.03 outer loop vertex 0.13 0.00 3.98 vertex 0.04 0.12 3.98 vertex 0.04 0.11 4.25 endloop endfacet
facet normal 0.81 0.59 0.03 outer loop vertex 0.13 0.00 3.98 vertex 0.04 0.11 4.25 vertex 0.12 0.00 4.25 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 3.98 vertex 0.04 0.12 3.98 vertex 0.13 0.00 3.98 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 4.25 vertex 0.12 0.00 4.25 vertex 0.04 0.11 4.25 endloop endfacet
facet normal -0.31 0.95 0.03 outer loop vertex 0.04 0.12 3.98 vertex -0.11 0.08 3.98 vertex -0.10 0.07 4.25 endloop endfacet
facet normal -0.31 0.95 0.03 outer loop vertex 0.04 0.12 3.98 vertex -0.10 0.07 4.25 vertex 0.04 0.11 4.25 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 3.98 vertex -0.11 0.08 3.98 vertex 0.04 0.12 3.98 endloop endfacet
facet normal 0.00 -0.00 1.00 outer loop vertex 0.00 0.00 4.25 vertex 0.04 0.11 4.25 vertex -0.10 0.07 4.25 endloop endfacet
facet normal -1.00 0.00 0.03 outer loop vertex -0.11 0.08 3.98 vertex -0.11 -0.08 3.98 vertex -0.10 -0.07 4.25 endloop endfacet
facet normal -1.00 0.00 0.03 outer loop vertex -0.11 0.08 3.98 vertex -0.10 -0.07 4.25 vertex -0.10 0.07 4.25 endloop endfacet
facet normal -0.00 0.00 -1.00 outer loop vertex 0.00 0.00 3.98 vertex -0.11 -0.08 3.98 vertex -0.11 0.08 3.98 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 4.25 vertex -0.10 0.07 4.25 vertex -0.10 -0.07 4.25 endloop endfacet
facet normal -0.31 -0.95 0.03 outer loop vertex -0.11 -0.08 3.98 vertex 0.04 -0.12 3.98 vertex 0.04 -0.11 4.25 endloop endfacet
facet normal -0.31 -0.95 0.03 outer loop vertex -0.11 -0.08 3.98 vertex 0.04 -0.11 4.25 vertex -0.10 -0.07 4.25 endloop endfacet
facet normal 0.00 -0.00 -1.00 outer loop vertex 0.00 0.00 3.98 vertex 0.04 -0.12 3.98 vertex -0.11 -0.08 3.98 endloop endfacet
facet normal 0.00 0.00 1.00 outer loop vertex 0.00 0.00 4.25 vertex -0.10 -0.07 4.25 vertex 0.04 -0.11 4.25 endloop endfacet
facet normal 0.81 -0.59 0.03 outer loop vertex 0.04 -0.12 3.98 vertex 0.13 0.00 3.98 vertex 0.12 0.00 4.25 endloop endfacet
facet normal 0.81 -0.59 0.03 outer loop vertex 0.04 -0.12 3.98 vertex 0.12 0.00 4.25 vertex 0.04 -0.11 4.25 endloop endfacet
facet normal 0.00 0.00 -1.00 outer loop vertex 0.00 0.00 3.98 vertex 0.13 0.00 3.98 vertex 0.04 -0.12 3.98 endloop endfacet
facet normal -0.00 0.00 1.00 outer loop vertex 0.00 0.00 4.25 vertex 0.04 -0.11 4.25 vertex 0.12 0.00 4.25 endloop endfacet
facet normal 0.35 0.17 0.92 outer loop vertex 0.00 0.00 4.82 vertex 0.16 0.00 4.76 vertex 0.11 0.10 4.76 endloop endfacet
facet normal 0.14 0.39 0.91 outer loop vertex 0.00 0.00 4.82 vertex 0.11 0.10 4.76 vertex 0.00 0.14 4.76 endloop endfacet
facet normal -0.14 0.39 0.91 outer loop vertex 0.00 0.00 4.82 vertex 0.00 0.14 4.76 vertex -0.11 0.10 4.76 endloop endfacet
facet normal -0.35 0.17 0.92 outer loop vertex 0.00 0.00 4.82 vertex -0.11 0.10 4.76 vertex -0.16 0.00 4.76 endloop endfacet
facet normal -0.35 -0.17 0.92 outer loop vertex 0.00 0.00 4.82 vertex -0.16 0.00 4.76 vertex -0.11 -0.10 4.76 endloop endfacet
facet normal -0.14 -0.39 0.91 outer loop vertex 0.00 0.00 4.82 vertex -0.11 -0.10 4.76 vertex -0.00 -0.14 4.76 endloop endfacet
facet normal 0.14 -0.39 0.91 outer loop vertex 0.00 0.00 4.82 vertex -0.00 -0.14 4.76 vertex 0.11 -0.10 4.76 endloop endfacet
facet normal 0.35 -0.17 0.92 outer loop vertex 0.00 0.00 4.82 vertex 0.11 -0.10 4.76 vertex 0.16 0.00 4.76 endloop endfacet
facet normal 0.79 0.37 0.49 outer loop vertex 0.16 0.00 4.76 vertex 0.26 0.00 4.60 vertex 0.18 0.16 4.60 endloop endfacet
facet normal 0.79 0.37 0.49 outer loop vertex 0.16 0.00 4.76 vertex 0.18 0.16 4.60 vertex 0.11 0.10 4.76 endloop endfacet
facet normal 0.31 0.84 0.46 outer loop vertex 0.11 0.10 4.76 vertex 0.18 0.16 4.60 vertex 0.00 0.23 4.60 endloop endfacet
facet normal 0.31 0.84 0.46 outer loop vertex 0.11 0.10 4.76 vertex 0.00 0.23 4.60 vertex 0.00 0.14 4.76 endloop endfacet
facet normal -0.31 0.84 0.46 outer loop vertex 0.00 0.14 4.76 vertex 0.00 0.23 4.60 vertex -0.18 0.16 4.60 endloop endfacet
facet normal -0.31 0.84 0.46 outer loop vertex 0.00 0.14 4.76 vertex -0.18 0.16 4.60 vertex -0.11 0.10 4.76 endloop endfacet
facet normal -0.79 0.37 0.49 outer loop vertex -0.11 0.10 4.76 vertex -0.18 0.16 4.60 vertex -0.26 0.00 4.60 endloop endfacet
facet normal -0.79 0.37 0.49 outer loop vertex -0.11 0.10 4.76 vertex -0.26 0.00 4.60 vertex -0.16 0.00 4.76 endloop endfacet
facet normal -0.79 -0.37 0.49 outer loop vertex -0.16 0.00 4.76 vertex -0.26 0.00 4.60 vertex -0.18 -0.16 4.60 endloop endfacet
facet normal -0.79 -0.37 0.49 outer loop vertex -0.16 0.00 4.76 vertex -0.18 -0.16 4.60 vertex -0.11 -0.10 4.76 endloop endfacet
facet normal -0.31 -0.84 0.46 outer loop vertex -0.11 -0.10 4.76 vertex -0.18 -0.16 4.60 vertex -0.00 -0.23 4.60 endloop endfacet
facet normal -0.31 -0.84 0.46 outer loop vertex -0.11 -0.10 4.76 vertex -0.00 -0.23 4.60 vertex -0.00 -0.14 4.76 endloop endfacet
facet normal 0.31 -0.84 0.46 outer loop vertex -0.00 -0.14 4.76 vertex -0.00 -0.23 4.60 vertex 0.18 -0.16 4.60 endloop endfacet
facet normal 0.31 -0.84 0.46 outer loop vertex -0.00 -0.14 4.76 vertex 0.18 -0.16 4.60 vertex 0.11 -0.10 4.76 endloop endfacet
facet normal 0.79 -0.37 0.49 outer loop vertex 0.11 -0.10 4.76 vertex 0.18 -0.16 4.60 vertex 0.26 0.00 4.60 endloop endfacet
facet normal 0.79 -0.37 0.49 outer loop vertex 0.11 -0.10 4.76 vertex 0.26 0.00 4.60 vertex 0.16 0.00 4.76 endloop endfacet
facet normal 0.91 0.42 0.00 outer loop vertex 0.26 0.00 4.60 vertex 0.26 0.00 4.40 vertex 0.18 0.16 4.40 endloop endfacet
facet normal 0.91 0.42 0.00 outer loop vertex 0.26 0.00 4.60 vertex 0.18 0.16 4.40 vertex 0.18 0.16 4.60 endloop endfacet
facet normal 0.35 0.94 0.00 outer loop vertex 0.18 0.16 4.60 vertex 0.18 0.16 4.40 vertex 0.00 0.23 4.40 endloop endfacet
facet normal 0.35 0.94 0.00 outer loop vertex 0.18 0.16 4.60 vertex 0.00 0.23 4.40 vertex 0.00 0.23 4.60 endloop endfacet
facet normal -0.35 0.94 0.00 outer loop vertex 0.00 0.23 4.60 vertex 0.00 0.23 4.40 vertex -0.18 0.16 4.40 endloop endfacet
facet normal -0.35 0.94 0.00 outer loop vertex 0.00 0.23 4.60 vertex -0.18 0.16 4.40 vertex -0.18 0.16 4.60 endloop endfacet
facet normal -0.91 0.42 0.00 outer loop vertex -0.18 0.16 4.60 vertex -0.18 0.16 4.40 vertex -0.26 0.00 4.40 endloop endfacet
facet normal -0.91 0.42 0.00 outer loop vertex -0.18 0.16 4.60 vertex -0.26 0.00 4.40 vertex -0.26 0.00 4.60 endloop endfacet
facet normal -0.91 -0.42 -0.00 outer loop vertex -0.26 0.00 4.60 vertex -0.26 0.00 4.40 vertex -0.18 -0.16 4.40 endloop endfacet
facet normal -0.91 -0.42 0.00 outer loop vertex -0.26 0.00 4.60 vertex -0.18 -0.16 4.40 vertex -0.18 -0.16 4.60 endloop endfacet
facet normal -0.35 -0.94 0.00 outer loop vertex -0.18 -0.16 4.60 vertex -0.18 -0.16 4.40 vertex -0.00 -0.23 4.40 endloop endfacet
facet normal -0.35 -0.94 0.00 outer loop vertex -0.18 -0.16 4.60 vertex -0.00 -0.23 4.40 vertex -0.00 -0.23 4.60 endloop endfacet
facet normal 0.35 -0.94 0.00 outer loop vertex -0.00 -0.23 4.60 vertex -0.00 -0.23 4.40 vertex 0.18 -0.16 4.40 endloop endfacet
facet normal 0.35 -0.94 0.00 outer loop vertex -0.00 -0.23 4.60 vertex 0.18 -0.16 4.40 vertex 0.18 -0.16 4.60 endloop endfacet
facet normal 0.91 -0.42 0.00 outer loop vertex 0.18 -0.16 4.60 vertex 0.18 -0.16 4.40 vertex 0.26 0.00 4.40 endloop endfacet
facet normal 0.91 -0.42 0.00 outer loop vertex 0.18 -0.16 4.60 vertex 0.26 0.00 4.40 vertex 0.26 0.00 4.60 endloop endfacet
facet normal 0.79 0.37 -0.49 outer loop vertex 0.26 0.00 4.40 vertex 0.16 0.00 4.24 vertex 0.11 0.10 4.24 endloop endfacet
facet normal 0.79 0.37 -0.49 outer loop vertex 0.26 0.00 4.40 vertex 0.11 0.10 4.24 vertex 0.18 0.16 4.40 endloop endfacet
facet normal 0.31 0.84 -0.46 outer loop vertex 0.18 0.16 4.40 vertex 0.11 0.10 4.24 vertex 0.00 0.14 4.24 endloop endfacet
facet normal 0.31 0.84 -0.46 outer loop vertex 0.18 0.16 4.40 vertex 0.00 0.14 4.24 vertex 0.00 0.23 4.40 endloop endfacet
facet normal -0.31 0.84 -0.46 outer loop vertex 0.00 0.23 4.40 vertex 0.00 0.14 4.24 vertex -0.11 0.10 4.24 endloop endfacet
facet normal -0.31 0.84 -0.46 outer loop vertex 0.00 0.23 4.40 vertex -0.11 0.10 4.24 vertex -0.18 0.16 4.40 endloop endfacet
facet normal -0.79 0.37 -0.49 outer loop vertex -0.18 0.16 4.40 vertex -0.11 0.10 4.24 vertex -0.16 0.00 4.24 endloop endfacet
facet normal -0.79 0.37 -0.49 outer loop vertex -0.18 0.16 4.40 vertex -0.16 0.00 4.24 vertex -0.26 0.00 4.40 endloop endfacet
facet normal -0.79 -0.37 -0.49 outer loop vertex -0.26 0.00 4.40 vertex -0.16 0.00 4.24 vertex -0.11 -0.10 4.24 endloop endfacet
facet normal -0.79 -0.37 -0.49 outer loop vertex -0.26 0.00 4.40 vertex -0.11 -0.10 4.24 vertex -0.18 -0.16 4.40 endloop endfacet
facet normal -0.31 -0.84 -0.46 outer loop vertex -0.18 -0.16 4.40 vertex -0.11 -0.10 4.24 vertex -0.00 -0.14 4.24 endloop endfacet
facet normal -0.31 -0.84 -0.46 outer loop vertex -0.18 -0.16 4.40 vertex -0.00 -0.14 4.24 vertex -0.00 -0.23 4.40 endloop endfacet
facet normal 0.31 -0.84 -0.46 outer loop vertex -0.00 -0.23 4.40 vertex -0.00 -0.14 4.24 vertex 0.11 -0.10 4.24 endloop endfacet
facet normal 0.31 -0.84 -0.46 outer loop vertex -0.00 -0.23 4.40 vertex 0.11 -0.10 4.24 vertex 0.18 -0.16 4.40 endloop endfacet
facet normal 0.79 -0.37 -0.49 outer loop vertex 0.18 -0.16 4.40 vertex 0.11 -0.10 4.24 vertex 0.16 0.00 4.24 endloop endfacet
facet normal 0.79 -0.37 -0.49 outer loop vertex 0.18 -0.16 4.40 vertex 0.16 0.00 4.24 vertex 0.26 0.00 4.40 endloop endfacet
facet normal 0.35 0.17 -0.92 outer loop vertex 0.16 0.00 4.24 vertex 0.00 0.00 4.18 vertex 0.11 0.10 4.24 endloop endfacet
facet normal 0.14 0.39 -0.91 outer loop vertex 0.11 0.10 4.24 vertex 0.00 0.00 4.18 vertex 0.00 0.14 4.24 endloop endfacet
facet normal -0.14 0.39 -0.91 outer loop vertex 0.00 0.14 4.24 vertex 0.00 0.00 4.18 vertex -0.11 0.10 4.24 endloop endfacet
facet normal -0.35 0.17 -0.92 outer loop vertex -0.11 0.10 4.24 vertex -0.00 0.00 4.18 vertex -0.16 0.00 4.24 endloop endfacet
facet normal -0.35 -0.17 -0.92 outer loop vertex -0.16 0.00 4.24 vertex -0.00 0.00 4.18 vertex -0.11 -0.10 4.24 endloop endfacet
facet normal -0.14 -0.39 -0.91 outer loop vertex -0.11 -0.10 4.24 vertex -0.00 -0.00 4.18 vertex -0.00 -0.14 4.24 endloop endfacet
facet normal 0.14 -0.39 -0.91 outer loop vertex -0.00 -0.14 4.24 vertex -0.00 -0.00 4.18 vertex 0.11 -0.10 4.24 endloop endfacet
facet normal 0.35 -0.17 -0.92 outer loop vertex 0.11 -0.10 4.24 vertex 0.00 -0.00 4.18 vertex 0.16 0.00 4.24 endloop endfacet
facet normal 0.23 0.16 0.96 outer loop vertex 0.00 0.05 4.85 vertex 0.20 0.05 4.80 vertex 0.10 0.19 4.80 endloop endfacet
facet normal 0.00 0.32 0.95 outer loop vertex 0.00 0.05 4.85 vertex 0.10 0.19 4.80 vertex -0.10 0.19 4.80 endloop endfacet
facet normal -0.23 0.16 0.96 outer loop vertex 0.00 0.05 4.85 vertex -0.10 0.19 4.80 vertex -0.20 0.05 4.80 endloop endfacet
facet normal -0.23 -0.16 0.96 outer loop vertex 0.00 0.05 4.85 vertex -0.20 0.05 4.80 vertex -0.10 -0.09 4.80 endloop endfacet
facet normal -0.00 -0.32 0.95 outer loop vertex 0.00 0.05 4.85 vertex -0.10 -0.09 4.80 vertex 0.10 -0.09 4.80 endloop endfacet
facet normal 0.23 -0.16 0.96 outer loop vertex 0.00 0.05 4.85 vertex 0.10 -0.09 4.80 vertex 0.20 0.05 4.80 endloop endfacet
facet normal 0.70 0.49 0.51 outer loop vertex 0.20 0.05 4.80 vertex 0.28 0.05 4.69 vertex 0.14 0.25 4.69 endloop endfacet
facet normal 0.70 0.49 0.51 outer loop vertex 0.20 0.05 4.80 vertex 0.14 0.25 4.69 vertex 0.10 0.19 4.80 endloop endfacet
facet normal 0.00 0.89 0.46 outer loop vertex 0.10 0.19 4.80 vertex 0.14 0.25 4.69 vertex -0.14 0.25 4.69 endloop endfacet
facet normal 0.00 0.89 0.46 outer loop vertex 0.10 0.19 4.80 vertex -0.14 0.25 4.69 vertex -0.10 0.19 4.80 endloop endfacet
facet normal -0.70 0.49 0.51 outer loop vertex -0.10 0.19 4.80 vertex -0.14 0.25 4.69 vertex -0.28 0.05 4.69 endloop endfacet
facet normal -0.70 0.49 0.51 outer loop vertex -0.10 0.19 4.80 vertex -0.28 0.05 4.69 vertex -0.20 0.05 4.80 endloop endfacet
facet normal -0.70 -0.49 0.51 outer loop vertex -0.20 0.05 4.80 vertex -0.28 0.05 4.69 vertex -0.14 -0.15 4.69 endloop endfacet
facet normal -0.70 -0.49 0.51 outer loop vertex -0.20 0.05 4.80 vertex -0.14 -0.15 4.69 vertex -0.10 -0.09 4.80 endloop endfacet
facet normal 0.00 -0.89 0.46 outer loop vertex -0.10 -0.09 4.80 vertex -0.14 -0.15 4.69 vertex 0.14 -0.15 4.69 endloop endfacet
facet normal -0.00 -0.89 0.46 outer loop vertex -0.10 -0.09 4.80 vertex 0.14 -0.15 4.69 vertex 0.10 -0.09 4.80 endloop endfacet
facet normal 0.70 -0.49 0.51 outer loop vertex 0.10 -0.09 4.80 vertex 0.14 -0.15 4.69 vertex 0.28 0.05 4.69 endloop endfacet
facet normal 0.70 -0.49 0.51 outer loop vertex 0.10 -0.09 4.80 vertex 0.28 0.05 4.69 vertex 0.20 0.05 4.80 endloop endfacet
facet normal 0.70 0.49 -0.51 outer loop vertex 0.28 0.05 4.69 vertex 0.20 0.05 4.58 vertex 0.10 0.19 4.58 endloop endfacet
facet normal 0.70 0.49 -0.51 outer loop vertex 0.28 0.05 4.69 vertex 0.10 0.19 4.58 vertex 0.14 0.25 4.69 endloop endfacet
facet normal 0.00 0.89 -0.46 outer loop vertex 0.14 0.25 4.69 vertex 0.10 0.19 4.58 vertex -0.10 0.19 4.58 endloop endfacet
facet normal 0.00 0.89 -0.46 outer loop vertex 0.14 0.25 4.69 vertex -0.10 0.19 4.58 vertex -0.14 0.25 4.69 endloop endfacet
facet normal -0.70 0.49 -0.51 outer loop vertex -0.14 0.25 4.69 vertex -0.10 0.19 4.58 vertex -0.20 0.05 4.58 endloop endfacet
facet normal -0.70 0.49 -0.51 outer loop vertex -0.14 0.25 4.69 vertex -0.20 0.05 4.58 vertex -0.28 0.05 4.69 endloop endfacet
facet normal -0.70 -0.49 -0.51 outer loop vertex -0.28 0.05 4.69 vertex -0.20 0.05 4.58 vertex -0.10 -0.09 4.58 endloop endfacet
facet normal -0.70 -0.49 -0.51 outer loop vertex -0.28 0.05 4.69 vertex -0.10 -0.09 4.58 vertex -0.14 -0.15 4.69 endloop endfacet
facet normal -0.00 -0.89 -0.46 outer loop vertex -0.14 -0.15 4.69 vertex -0.10 -0.09 4.58 vertex 0.10 -0.09 4.58 endloop endfacet
facet normal 0.00 -0.89 -0.46 outer loop vertex -0.14 -0.15 4.69 vertex 0.10 -0.09 4.58 vertex 0.14 -0.15 4.69 endloop endfacet
facet normal 0.70 -0.49 -0.51 outer loop vertex 0.14 -0.15 4.69 vertex 0.10 -0.09 4.58 vertex 0.20 0.05 4.58 endloop endfacet
facet normal 0.70 -0.49 -0.51 outer loop vertex 0.14 -0.15 4.69 vertex 0.20 0.05 4.58 vertex 0.28 0.05 4.69 endloop endfacet
facet normal 0.23 0.16 -0.96 outer loop vertex 0.20 0.05 4.58 vertex 0.00 0.05 4.53 vertex 0.10 0.19 4.58 endloop endfacet
facet normal 0.00 0.32 -0.95 outer loop vertex 0.10 0.19 4.58 vertex 0.00 0.05 4.53 vertex -0.10 0.19 4.58 endloop endfacet
facet normal -0.23 0.16 -0.96 outer loop vertex -0.10 0.19 4.58 vertex -0.00 0.05 4.53 vertex -0.20 0.05 4.58 endloop endfacet
facet normal -0.23 -0.16 -0.96 outer loop vertex -0.20 0.05 4.58 vertex -0.00 0.05 4.53 vertex -0.10 -0.09 4.58 endloop endfacet
facet normal -0.00 -0.32 -0.95 outer loop vertex -0.10 -0.09 4.58 vertex -0.00 0.05 4.53 vertex 0.10 -0.09 4.58 endloop endfacet
facet normal 0.23 -0.16 -0.96 outer loop vertex 0.10 -0.09 4.58 vertex 0.00 0.05 4.53 vertex 0.20 0.05 4.58 endloop endfacet
facet normal 0.34 0.37 0.87 outer loop vertex 0.00 -0.20 4.43 vertex 0.12 -0.20 4.38 vertex 0.06 -0.14 4.38 endloop endfacet
facet normal 0.00 0.65 0.76 outer loop vertex 0.00 -0.20 4.43 vertex 0.06 -0.14 4.38 vertex -0.06 -0.14 4.38 endloop endfacet
facet normal -0.34 0.37 0.87 outer loop vertex 0.00 -0.20 4.43 vertex -0.06 -0.14 4.38 vertex -0.12 -0.20 4.38 endloop endfacet
facet normal -0.34 -0.37 0.87 outer loop vertex 0.00 -0.20 4.43 vertex -0.12 -0.20 4.38 vertex -0.06 -0.26 4.38 endloop endfacet
facet normal 0.00 -0.65 0.76 outer loop vertex 0.00 -0.20 4.43 vertex -0.06 -0.26 4.38 vertex 0.06 -0.26 4.38 endloop endfacet
facet normal 0.34 -0.37 0.87 outer loop vertex 0.00 -0.20 4.43 vertex 0.06 -0.26 4.38 vertex 0.12 -0.20 4.38 endloop endfacet
facet normal 0.65 0.71 0.29 outer loop vertex 0.12 -0.20 4.38 vertex 0.17 -0.20 4.27 vertex 0.09 -0.12 4.27 endloop endfacet
facet normal 0.65 0.71 0.29 outer loop vertex 0.12 -0.20 4.38 vertex 0.09 -0.12 4.27 vertex 0.06 -0.14 4.38 endloop endfacet
facet normal 0.00 0.98 0.20 outer loop vertex 0.06 -0.14 4.38 vertex 0.09 -0.12 4.27 vertex -0.08 -0.12 4.27 endloop endfacet
facet normal 0.00 0.98 0.20 outer loop vertex 0.06 -0.14 4.38 vertex -0.08 -0.12 4.27 vertex -0.06 -0.14 4.38 endloop endfacet
facet normal -0.65 0.71 0.29 outer loop vertex -0.06 -0.14 4.38 vertex -0.08 -0.12 4.27 vertex -0.17 -0.20 4.27 endloop endfacet
facet normal -0.65 0.71 0.29 outer loop vertex -0.06 -0.14 4.38 vertex -0.17 -0.20 4.27 vertex -0.12 -0.20 4.38 endloop endfacet
facet normal -0.65 -0.71 0.29 outer loop vertex -0.12 -0.20 4.38 vertex -0.17 -0.20 4.27 vertex -0.09 -0.28 4.27 endloop endfacet
facet normal -0.65 -0.71 0.29 outer loop vertex -0.12 -0.20 4.38 vertex -0.09 -0.28 4.27 vertex -0.06 -0.26 4.38 endloop endfacet
facet normal 0.00 -0.98 0.20 outer loop vertex -0.06 -0.26 4.38 vertex -0.09 -0.28 4.27 vertex 0.09 -0.28 4.27 endloop endfacet
facet normal 0.00 -0.98 0.20 outer loop vertex -0.06 -0.26 4.38 vertex 0.09 -0.28 4.27 vertex 0.06 -0.26 4.38 endloop endfacet
facet normal 0.65 -0.71 0.29 outer loop vertex 0.06 -0.26 4.38 vertex 0.09 -0.28 4.27 vertex 0.17 -0.20 4.27 endloop endfacet
facet normal 0.65 -0.71 0.29 outer loop vertex 0.06 -0.26 4.38 vertex 0.17 -0.20 4.27 vertex 0.12 -0.20 4.38 endloop endfacet
facet normal 0.65 0.71 -0.29 outer loop vertex 0.17 -0.20 4.27 vertex 0.12 -0.20 4.16 vertex 0.06 -0.14 4.16 endloop endfacet
facet normal 0.65 0.71 -0.29 outer loop vertex 0.17 -0.20 4.27 vertex 0.06 -0.14 4.16 vertex 0.09 -0.12 4.27 endloop endfacet
facet normal 0.00 0.98 -0.20 outer loop vertex 0.09 -0.12 4.27 vertex 0.06 -0.14 4.16 vertex -0.06 -0.14 4.16 endloop endfacet
facet normal 0.00 0.98 -0.20 outer loop vertex 0.09 -0.12 4.27 vertex -0.06 -0.14 4.16 vertex -0.08 -0.12 4.27 endloop endfacet
facet normal -0.65 0.71 -0.29 outer loop vertex -0.08 -0.12 4.27 vertex -0.06 -0.14 4.16 vertex -0.12 -0.20 4.16 endloop endfacet
facet normal -0.65 0.71 -0.29 outer loop vertex -0.08 -0.12 4.27 vertex -0.12 -0.20 4.16 vertex -0.17 -0.20 4.27 endloop endfacet
facet normal -0.65 -0.71 -0.29 outer loop vertex -0.17 -0.20 4.27 vertex -0.12 -0.20 4.16 vertex -0.06 -0.26 4.16 endloop endfacet
facet normal -0.65 -0.71 -0.29 outer loop vertex -0.17 -0.20 4.27 vertex -0.06 -0.26 4.16 vertex -0.09 -0.28 4.27 endloop endfacet
facet normal 0.00 -0.98 -0.20 outer loop vertex -0.09 -0.28 4.27 vertex -0.06 -0.26 4.16 vertex 0.06 -0.26 4.16 endloop endfacet
facet normal 0.00 -0.98 -0.20 outer loop vertex -0.09 -0.28 4.27 vertex 0.06 -0.26 4.16 vertex 0.09 -0.28 4.27 endloop endfacet
facet normal 0.65 -0.71 -0.29 outer loop vertex 0.09 -0.28 4.27 vertex 0.06 -0.26 4.16 vertex 0.12 -0.20 4.16 endloop endfacet
facet normal 0.65 -0.71 -0.29 outer loop vertex 0.09 -0.28 4.27 vertex 0.12 -0.20 4.16 vertex 0.17 -0.20 4.27 endloop endfacet
facet normal 0.34 0.37 -0.87 outer loop vertex 0.12 -0.20 4.16 vertex 0.00 -0.20 4.11 vertex 0.06 -0.14 4.16 endloop endfacet
facet normal 0.00 0.65 -0.76 outer loop vertex 0.06 -0.14 4.16 vertex 0.00 -0.20 4.11 vertex -0.06 -0.14 4.16 endloop endfacet
facet normal -0.34 0.37 -0.87 outer loop vertex -0.06 -0.14 4.16 vertex -0.00 -0.20 4.11 vertex -0.12 -0.20 4.16 endloop endfacet
facet normal -0.34 -0.37 -0.87 outer loop vertex -0.12 -0.20 4.16 vertex -0.00 -0.20 4.11 vertex -0.06 -0.26 4.16 endloop endfacet
facet normal 0.00 -0.65 -0.76 outer loop vertex -0.06 -0.26 4.16 vertex -0.00 -0.20 4.11 vertex 0.06 -0.26 4.16 endloop endfacet
facet normal 0.34 -0.37 -0.87 outer loop vertex 0.06 -0.26 4.16 vertex 0.00 -0.20 4.11 vertex 0.12 -0.20 4.16 endloop endfacet
facet normal 0.26 0.08 0.96 outer loop vertex 0.00 0.00 7.61 vertex 0.63 0.00 7.44 vertex 0.51 0.37 7.44 endloop endfacet
facet normal 0.16 0.22 0.96 outer loop vertex 0.00 0.00 7.61 vertex 0.51 0.37 7.44 vertex 0.19 0.60 7.44 endloop endfacet
facet normal 0.00 0.27 0.96 outer loop vertex 0.00 0.00 7.61 vertex 0.19 0.60 7.44 vertex -0.19 0.60 7.44 endloop endfacet
facet normal -0.16 0.22 0.96 outer loop vertex 0.00 0.00 7.61 vertex -0.19 0.60 7.44 vertex -0.51 0.37 7.44 endloop endfacet
facet normal -0.26 0.08 0.96 outer loop vertex 0.00 0.00 7.61 vertex -0.51 0.37 7.44 vertex -0.63 0.00 7.44 endloop endfacet
facet normal -0.26 -0.08 0.96 outer loop vertex 0.00 0.00 7.61 vertex -0.63 0.00 7.44 vertex -0.51 -0.37 7.44 endloop endfacet
facet normal -0.16 -0.22 0.96 outer loop vertex 0.00 0.00 7.61 vertex -0.51 -0.37 7.44 vertex -0.19 -0.60 7.44 endloop endfacet
facet normal 0.00 -0.27 0.96 outer loop vertex 0.00 0.00 7.61 vertex -0.19 -0.60 7.44 vertex 0.19 -0.60 7.44 endloop endfacet
facet normal 0.16 -0.22 0.96 outer loop vertex 0.00 0.00 7.61 vertex 0.19 -0.60 7.44 vertex 0.51 -0.37 7.44 endloop endfacet
facet normal 0.26 -0.08 0.96 outer loop vertex 0.00 0.00 7.61 vertex 0.51 -0.37 7.44 vertex 0.63 0.00 7.44 endloop endfacet
facet normal 0.69 0.22 0.69 outer loop vertex 0.63 0.00 7.44 vertex 1.09 0.00 6.98 vertex 0.88 0.64 6.98 endloop endfacet
facet normal 0.69 0.22 0.69 outer loop vertex 0.63 0.00 7.44 vertex 0.88 0.64 6.98 vertex 0.51 0.37 7.44 endloop endfacet
facet normal 0.43 0.59 0.69 outer loop vertex 0.51 0.37 7.44 vertex 0.88 0.64 6.98 vertex 0.34 1.04 6.98 endloop endfacet
facet normal 0.43 0.59 0.69 outer loop vertex 0.51 0.37 7.44 vertex 0.34 1.04 6.98 vertex 0.19 0.60 7.44 endloop endfacet
facet normal 0.00 0.72 0.69 outer loop vertex 0.19 0.60 7.44 vertex 0.34 1.04 6.98 vertex -0.34 1.04 6.98 endloop endfacet
facet normal 0.00 0.72 0.69 outer loop vertex 0.19 0.60 7.44 vertex -0.34 1.04 6.98 vertex -0.19 0.60 7.44 endloop endfacet
facet normal -0.43 0.59 0.69 outer loop vertex -0.19 0.60 7.44 vertex -0.34 1.04 6.98 vertex -0.88 0.64 6.98 endloop endfacet
facet normal -0.43 0.59 0.69 outer loop vertex -0.19 0.60 7.44 vertex -0.88 0.64 6.98 vertex -0.51 0.37 7.44 endloop endfacet
facet normal -0.69 0.22 0.69 outer loop vertex -0.51 0.37 7.44 vertex -0.88 0.64 6.98 vertex -1.09 0.00 6.98 endloop endfacet
facet normal -0.69 0.22 0.69 outer loop vertex -0.51 0.37 7.44 vertex -1.09 0.00 6.98 vertex -0.63 0.00 7.44 endloop endfacet
facet normal -0.69 -0.22 0.69 outer loop vertex -0.63 0.00 7.44 vertex -1.09 0.00 6.98 vertex -0.88 -0.64 6.98 endloop endfacet
facet normal -0.69 -0.22 0.69 outer loop vertex -0.63 0.00 7.44 vertex -0.88 -0.64 6.98 vertex -0.51 -0.37 7.44 endloop endfacet
facet normal -0.43 -0.59 0.69 outer loop vertex -0.51 -0.37 7.44 vertex -0.88 -0.64 6.98 vertex -0.34 -1.04 6.98 endloop endfacet
facet normal -0.43 -0.59 0.69 outer loop vertex -0.51 -0.37 7.44 vertex -0.34 -1.04 6.98 vertex -0.19 -0.60 7.44 endloop endfacet
facet normal -0.00 -0.72 0.69 outer loop vertex -0.19 -0.60 7.44 vertex -0.34 -1.04 6.98 vertex 0.34 -1.04 6.98 endloop endfacet
facet normal 0.00 -0.72 0.69 outer loop vertex -0.19 -0.60 7.44 vertex 0.34 -1.04 6.98 vertex 0.19 -0.60 7.44 endloop endfacet
facet normal 0.43 -0.59 0.69 outer loop vertex 0.19 -0.60 7.44 vertex 0.34 -1.04 6.98 vertex 0.88 -0.64 6.98 endloop endfacet
facet normal 0.43 -0.59 0.69 outer loop vertex 0.19 -0.60 7.44 vertex 0.88 -0.64 6.98 vertex 0.51 -0.37 7.44 endloop endfacet
facet normal 0.69 -0.22 0.69 outer loop vertex 0.51 -0.37 7.44 vertex 0.88 -0.64 6.98 vertex 1.09 0.00 6.98 endloop endfacet
facet normal 0.69 -0.22 0.69 outer loop vertex 0.51 -0.37 7.44 vertex 1.09 0.00 6.98 vertex 0.63 0.00 7.44 endloop endfacet
facet normal 0.92 0.30 0.25 outer loop vertex 1.09 0.00 6.98 vertex 1.26 0.00 6.35 vertex 1.02 0.74 6.35 endloop endfacet
facet normal 0.92 0.30 0.25 outer loop vertex 1.09 0.00 6.98 vertex 1.02 0.74 6.35 vertex 0.88 0.64 6.98 endloop endfacet
facet normal 0.57 0.78 0.25 outer loop vertex 0.88 0.64 6.98 vertex 1.02 0.74 6.35 vertex 0.39 1.20 6.35 endloop endfacet
facet normal 0.57 0.78 0.25 outer loop vertex 0.88 0.64 6.98 vertex 0.39 1.20 6.35 vertex 0.34 1.04 6.98 endloop endfacet
facet normal 0.00 0.97 0.25 outer loop vertex 0.34 1.04 6.98 vertex 0.39 1.20 6.35 vertex -0.39 1.20 6.35 endloop endfacet
facet normal 0.00 0.97 0.25 outer loop vertex 0.34 1.04 6.98 vertex -0.39 1.20 6.35 vertex -0.34 1.04 6.98 endloop endfacet
facet normal -0.57 0.78 0.25 outer loop vertex -0.34 1.04 6.98 vertex -0.39 1.20 6.35 vertex -1.02 0.74 6.35 endloop endfacet
facet normal -0.57 0.78 0.25 outer loop vertex -0.34 1.04 6.98 vertex -1.02 0.74 6.35 vertex -0.88 0.64 6.98 endloop endfacet
facet normal -0.92 0.30 0.25 outer loop vertex -0.88 0.64 6.98 vertex -1.02 0.74 6.35 vertex -1.26 0.00 6.35 endloop endfacet
facet normal -0.92 0.30 0.25 outer loop vertex -0.88 0.64 6.98 vertex -1.26 0.00 6.35 vertex -1.09 0.00 6.98 endloop endfacet
facet normal -0.92 -0.30 0.25 outer loop vertex -1.09 0.00 6.98 vertex -1.26 0.00 6.35 vertex -1.02 -0.74 6.35 endloop endfacet
facet normal -0.92 -0.30 0.25 outer loop vertex -1.09 0.00 6.98 vertex -1.02 -0.74 6.35 vertex -0.88 -0.64 6.98 endloop endfacet
facet normal -0.57 -0.78 0.25 outer loop vertex -0.88 -0.64 6.98 vertex -1.02 -0.74 6.35 vertex -0.39 -1.20 6.35 endloop endfacet
facet normal -0.57 -0.78 0.25 outer loop vertex -0.88 -0.64 6.98 vertex -0.39 -1.20 6.35 vertex -0.34 -1.04 6.98 endloop endfacet
facet normal 0.00 -0.97 0.25 outer loop vertex -0.34 -1.04 6.98 vertex -0.39 -1.20 6.35 vertex 0.39 -1.20 6.35 endloop endfacet
facet normal -0.00 -0.97 0.25 outer loop vertex -0.34 -1.04 6.98 vertex 0.39 -1.20 6.35 vertex 0.34 -1.04 6.98 endloop endfacet
facet normal 0.57 -0.78 0.25 outer loop vertex 0.34 -1.04 6.98 vertex 0.39 -1.20 6.35 vertex 1.02 -0.74 6.35 endloop endfacet
facet normal 0.57 -0.78 0.25 outer loop vertex 0.34 -1.04 6.98 vertex 1.02 -0.74 6.35 vertex 0.88 -0.64 6.98 endloop endfacet
facet normal 0.92 -0.30 0.25 outer loop vertex 0.88 -0.64 6.98 vertex 1.02 -0.74 6.35 vertex 1.26 0.00 6.35 endloop endfacet
facet normal 0.92 -0.30 0.25 outer loop vertex 0.88 -0.64 6.98 vertex 1.26 0.00 6.35 vertex 1.09 0.00 6.98 endloop endfacet
facet normal 0.92 0.30 -0.25 outer loop vertex 1.26 0.00 6.35 vertex 1.09 0.00 5.72 vertex 0.88 0.64 5.72 endloop endfacet
facet normal 0.92 0.30 -0.25 outer loop vertex 1.26 0.00 6.35 vertex 0.88 0.64 5.72 vertex 1.02 0.74 6.35 endloop endfacet
facet normal 0.57 0.78 -0.25 outer loop vertex 1.02 0.74 6.35 vertex 0.88 0.64 5.72 vertex 0.34 1.04 5.72 endloop endfacet
facet normal 0.57 0.78 -0.25 outer loop vertex 1.02 0.74 6.35 vertex 0.34 1.04 5.72 vertex 0.39 1.20 6.35 endloop endfacet
facet normal 0.00 0.97 -0.25 outer loop vertex 0.39 1.20 6.35 vertex 0.34 1.04 5.72 vertex -0.34 1.04 5.72 endloop endfacet
facet normal 0.00 0.97 -0.25 outer loop vertex 0.39 1.20 6.35 vertex -0.34 1.04 5.72 vertex -0.39 1.20 6.35 endloop endfacet
facet normal -0.57 0.78 -0.25 outer loop vertex -0.39 1.20 6.35 vertex -0.34 1.04 5.72 vertex -0.88 0.64 5.72 endloop endfacet
facet normal -0.57 0.78 -0.25 outer loop vertex -0.39 1.20 6.35 vertex -0.88 0.64 5.72 vertex -1.02 0.74 6.35 endloop endfacet
facet normal -0.92 0.30 -0.25 outer loop vertex -1.02 0.74 6.35 vertex -0.88 0.64 5.72 vertex -1.09 0.00 5.72 endloop endfacet
facet normal -0.92 0.30 -0.25 outer loop vertex -1.02 0.74 6.35 vertex -1.09 0.00 5.72 vertex -1.26 0.00 6.35 endloop endfacet
facet normal -0.92 -0.30 -0.25 outer loop vertex -1.26 0.00 6.35 vertex -1.09 0.00 5.72 vertex -0.88 -0.64 5.72 endloop endfacet
facet normal -0.92 -0.30 -0.25 outer loop vertex -1.26 0.00 6.35 vertex -0.88 -0.64 5.72 vertex -1.02 -0.74 6.35 endloop endfacet
facet normal -0.57 -0.78 -0.25 outer loop vertex -1.02 -0.74 6.35 vertex -0.88 -0.64 5.72 vertex -0.34 -1.04 5.72 endloop endfacet
facet normal -0.57 -0.78 -0.25 outer loop vertex -1.02 -0.74 6.35 vertex -0.34 -1.04 5.72 vertex -0.39 -1.20 6.35 endloop endfacet
facet normal -0.00 -0.97 -0.25 outer loop vertex -0.39 -1.20 6.35 vertex -0.34 -1.04 5.72 vertex 0.34 -1.04 5.72 endloop endfacet
facet normal 0.00 -0.97 -0.25 outer loop vertex -0.39 -1.20 6.35 vertex 0.34 -1.04 5.72 vertex 0.39 -1.20 6.35 endloop endfacet
facet normal 0.57 -0.78 -0.25 outer loop vertex 0.39 -1.20 6.35 vertex 0.34 -1.04 5.72 vertex 0.88 -0.64 5.72 endloop endfacet
facet normal 0.57 -0.78 -0.25 outer loop vertex 0.39 -1.20 6.35 vertex 0.88 -0.64 5.72 vertex 1.02 -0.74 6.35 endloop endfacet
facet normal 0.92 -0.30 -0.25 outer loop vertex 1.02 -0.74 6.35 vertex 0.88 -0.64 5.72 vertex 1.09 0.00 5.72 endloop endfacet
facet normal 0.92 -0.30 -0.25 outer loop vertex 1.02 -0.74 6.35 vertex 1.09 0.00 5.72 vertex 1.26 0.00 6.35 endloop endfacet
facet normal 0.69 0.22 -0.69 outer loop vertex 1.09 0.00 5.72 vertex 0.63 0.00 5.26 vertex 0.51 0.37 5.26 endloop endfacet
facet normal 0.69 0.22 -0.69 outer loop vertex 1.09 0.00 5.72 vertex 0.51 0.37 5.26 vertex 0.88 0.64 5.72 endloop endfacet
facet normal 0.43 0.59 -0.69 outer loop vertex 0.88 0.64 5.72 vertex 0.51 0.37 5.26 vertex 0.19 0.60 5.26 endloop endfacet
facet normal 0.43 0.59 -0.69 outer loop vertex 0.88 0.64 5.72 vertex 0.19 0.60 5.26 vertex 0.34 1.04 5.72 endloop endfacet
facet normal 0.00 0.72 -0.69 outer loop vertex 0.34 1.04 5.72 vertex 0.19 0.60 5.26 vertex -0.19 0.60 5.26 endloop endfacet
facet normal 0.00 0.72 -0.69 outer loop vertex 0.34 1.04 5.72 vertex -0.19 0.60 5.26 vertex -0.34 1.04 5.72 endloop endfacet
facet normal -0.43 0.59 -0.69 outer loop vertex -0.34 1.04 5.72 vertex -0.19 0.60 5.26 vertex -0.51 0.37 5.26 endloop endfacet
facet normal -0.43 0.59 -0.69 outer loop vertex -0.34 1.04 5.72 vertex -0.51 0.37 5.26 vertex -0.88 0.64 5.72 endloop endfacet
facet normal -0.69 0.22 -0.69 outer loop vertex -0.88 0.64 5.72 vertex -0.51 0.37 5.26 vertex -0.63 0.00 5.26 endloop endfacet
facet normal -0.69 0.22 -0.69 outer loop vertex -0.88 0.64 5.72 vertex -0.63 0.00 5.26 vertex -1.09 0.00 5.72 endloop endfacet
facet normal -0.69 -0.22 -0.69 outer loop vertex -1.09 0.00 5.72 vertex -0.63 0.00 5.26 vertex -0.51 -0.37 5.26 endloop endfacet
facet normal -0.69 -0.22 -0.69 outer loop vertex -1.09 0.00 5.72 vertex -0.51 -0.37 5.26 vertex -0.88 -0.64 5.72 endloop endfacet
facet normal -0.43 -0.59 -0.69 outer loop vertex -0.88 -0.64 5.72 vertex -0.51 -0.37 5.26 vertex -0.19 -0.60 5.26 endloop endfacet
facet normal -0.43 -0.59 -0.69 outer loop vertex -0.88 -0.64 5.72 vertex -0.19 -0.60 5.26 vertex -0.34 -1.04 5.72 endloop endfacet
facet normal 0.00 -0.72 -0.69 outer loop vertex -0.34 -1.04 5.72 vertex -0.19 -0.60 5.26 vertex 0.19 -0.60 5.26 endloop endfacet
facet normal -0.00 -0.72 -0.69 outer loop vertex -0.34 -1.04 5.72 vertex 0.19 -0.60 5.26 vertex 0.34 -1.04 5.72 endloop endfacet
facet normal 0.43 -0.59 -0.69 outer loop vertex 0.34 -1.04 5.72 vertex 0.19 -0.60 5.26 vertex 0.51 -0.37 5.26 endloop endfacet
facet normal 0.43 -0.59 -0.69 outer loop vertex 0.34 -1.04 5.72 vertex 0.51 -0.37 5.26 vertex 0.88 -0.64 5.72 endloop endfacet
facet normal 0.69 -0.22 -0.69 outer loop vertex 0.88 -0.64 5.72 vertex 0.51 -0.37 5.26 vertex 0.63 0.00 5.26 endloop endfacet
facet normal 0.69 -0.22 -0.69 outer loop vertex 0.88 -0.64 5.72 vertex 0.63 0.00 5.26 vertex 1.09 0.00 5.72 endloop endfacet
facet normal 0.26 0.08 -0.96 outer loop vertex 0.63 0.00 5.26 vertex 0.00 0.00 5.09 vertex 0.51 0.37 5.26 endloop endfacet
facet normal 0.16 0.22 -0.96 outer loop vertex 0.51 0.37 5.26 vertex 0.00 0.00 5.09 vertex 0.19 0.60 5.26 endloop endfacet
facet normal 0.00 0.27 -0.96 outer loop vertex 0.19 0.60 5.26 vertex 0.00 0.00 5.09 vertex -0.19 0.60 5.26 endloop endfacet
facet normal -0.16 0.22 -0.96 outer loop vertex -0.19 0.60 5.26 vertex -0.00 0.00 5.09 vertex -0.51 0.37 5.26 endloop endfacet
facet normal -0.26 0.08 -0.96 outer loop vertex -0.51 0.37 5.26 vertex -0.00 0.00 5.09 vertex -0.63 0.00 5.26 endloop endfacet
facet normal -0.26 -0.08 -0.96 outer loop vertex -0.63 0.00 5.26 vertex -0.00 0.00 5.09 vertex -0.51 -0.37 5.26 endloop endfacet
facet normal -0.16 -0.22 -0.96 outer loop vertex -0.51 -0.37 5.26 vertex -0.00 -0.00 5.09 vertex -0.19 -0.60 5.26 endloop endfacet
facet normal 0.00 -0.27 -0.96 outer loop vertex -0.19 -0.60 5.26 vertex -0.00 -0.00 5.09 vertex 0.19 -0.60 5.26 endloop endfacet
facet normal 0.16 -0.22 -0.96 outer loop vertex 0.19 -0.60 5.26 vertex 0.00 -0.00 5.09 vertex 0.51 -0.37 5.26 endloop endfacet
facet normal 0.26 -0.08 -0.96 outer loop vertex 0.51 -0.37 5.26 vertex 0.00 -0.00 5.09 vertex 0.63 0.00 5.26 endloop endfacet
facet normal 0.19 -0.46 0.87 outer loop vertex 0.01 1.26 6.35 vertex -0.00 1.29 6.37 vertex -0.91 0.91 6.37 endloop endfacet
facet normal 0.20 -0.49 0.85 outer loop vertex 0.01 1.26 6.35 vertex -0.91 0.91 6.37 vertex -0.89 0.89 6.35 endloop endfacet
facet normal -0.38 0.92 0.00 outer loop vertex -0.00 1.29 6.37 vertex -0.00 1.29 6.33 vertex -0.91 0.91 6.33 endloop endfacet
facet normal -0.38 0.92 0.00 outer loop vertex -0.00 1.29 6.37 vertex -0.91 0.91 6.33 vertex -0.91 0.91 6.37 endloop endfacet
facet normal 0.19 -0.46 -0.87 outer loop vertex -0.00 1.29 6.33 vertex 0.01 1.26 6.35 vertex -0.89 0.89 6.35 endloop endfacet
facet normal 0.20 -0.49 -0.85 outer loop vertex -0.00 1.29 6.33 vertex -0.89 0.89 6.35 vertex -0.91 0.91 6.33 endloop endfacet
facet normal 0.49 -0.20 0.85 outer loop vertex -0.89 0.89 6.35 vertex -0.91 0.91 6.37 vertex -1.29 -0.00 6.37 endloop endfacet
facet normal 0.49 -0.20 0.85 outer loop vertex -0.89 0.89 6.35 vertex -1.29 -0.00 6.37 vertex -1.26 -0.00 6.35 endloop endfacet
facet normal -0.92 0.38 0.00 outer loop vertex -0.91 0.91 6.37 vertex -0.91 0.91 6.33 vertex -1.29 -0.00 6.33 endloop endfacet
facet normal -0.92 0.38 0.00 outer loop vertex -0.91 0.91 6.37 vertex -1.29 -0.00 6.33 vertex -1.29 -0.00 6.37 endloop endfacet
facet normal 0.49 -0.20 -0.85 outer loop vertex -0.91 0.91 6.33 vertex -0.89 0.89 6.35 vertex -1.26 -0.00 6.35 endloop endfacet
facet normal 0.49 -0.20 -0.85 outer loop vertex -0.91 0.91 6.33 vertex -1.26 -0.00 6.35 vertex -1.29 -0.00 6.33 endloop endfacet
facet normal 0.49 0.20 0.85 outer loop vertex -1.26 -0.00 6.35 vertex -1.29 -0.00 6.37 vertex -0.91 -0.91 6.37 endloop endfacet
facet normal 0.49 0.20 0.85 outer loop vertex -1.26 -0.00 6.35 vertex -0.91 -0.91 6.37 vertex -0.89 -0.89 6.35 endloop endfacet
facet normal -0.92 -0.38 0.00 outer loop vertex -1.29 -0.00 6.37 vertex -1.29 -0.00 6.33 vertex -0.91 -0.91 6.33 endloop endfacet
facet normal -0.92 -0.38 0.00 outer loop vertex -1.29 -0.00 6.37 vertex -0.91 -0.91 6.33 vertex -0.91 -0.91 6.37 endloop endfacet
facet normal 0.49 0.20 -0.85 outer loop vertex -1.29 -0.00 6.33 vertex -1.26 -0.00 6.35 vertex -0.89 -0.89 6.35 endloop endfacet
facet normal 0.49 0.20 -0.85 outer loop vertex -1.29 -0.00 6.33 vertex -0.89 -0.89 6.35 vertex -0.91 -0.91 6.33 endloop endfacet
facet normal 0.20 0.49 0.85 outer loop vertex -0.89 -0.89 6.35 vertex -0.91 -0.91 6.37 vertex 0.00 -1.29 6.37 endloop endfacet
facet normal 0.20 0.49 0.85 outer loop vertex -0.89 -0.89 6.35 vertex 0.00 -1.29 6.37 vertex 0.00 -1.26 6.35 endloop endfacet
facet normal -0.38 -0.92 -0.00 outer loop vertex -0.91 -0.91 6.37 vertex -0.91 -0.91 6.33 vertex 0.00 -1.29 6.33 endloop endfacet
facet normal -0.38 -0.92 0.00 outer loop vertex -0.91 -0.91 6.37 vertex 0.00 -1.29 6.33 vertex 0.00 -1.29 6.37 endloop endfacet
facet normal 0.20 0.49 -0.85 outer loop vertex -0.91 -0.91 6.33 vertex -0.89 -0.89 6.35 vertex 0.00 -1.26 6.35 endloop endfacet
facet normal 0.20 0.49 -0.85 outer loop vertex -0.91 -0.91 6.33 vertex 0.00 -1.26 6.35 vertex 0.00 -1.29 6.33 endloop endfacet
facet normal -0.20 0.49 0.85 outer loop vertex 0.00 -1.26 6.35 vertex 0.00 -1.29 6.37 vertex 0.91 -0.91 6.37 endloop endfacet
facet normal -0.20 0.49 0.85 outer loop vertex 0.00 -1.26 6.35 vertex 0.91 -0.91 6.37 vertex 0.89 -0.89 6.35 endloop endfacet
facet normal 0.38 -0.92 0.00 outer loop vertex 0.00 -1.29 6.37 vertex 0.00 -1.29 6.33 vertex 0.91 -0.91 6.33 endloop endfacet
facet normal 0.38 -0.92 0.00 outer loop vertex 0.00 -1.29 6.37 vertex 0.91 -0.91 6.33 vertex 0.91 -0.91 6.37 endloop endfacet
facet normal -0.20 0.49 -0.85 outer loop vertex 0.00 -1.29 6.33 vertex 0.00 -1.26 6.35 vertex 0.89 -0.89 6.35 endloop endfacet
facet normal -0.20 0.49 -0.85 outer loop vertex 0.00 -1.29 6.33 vertex 0.89 -0.89 6.35 vertex 0.91 -0.91 6.33 endloop endfacet
facet normal -0.49 0.20 0.85 outer loop vertex 0.89 -0.89 6.35 vertex 0.91 -0.91 6.37 vertex 1.29 -0.00 6.37 endloop endfacet
facet normal -0.49 0.20 0.85 outer loop vertex 0.89 -0.89 6.35 vertex 1.29 -0.00 6.37 vertex 1.26 -0.00 6.35 endloop endfacet
facet normal 0.92 -0.38 0.00 outer loop vertex 0.91 -0.91 6.37 vertex 0.91 -0.91 6.33 vertex 1.29 -0.00 6.33 endloop endfacet
facet normal 0.92 -0.38 0.00 outer loop vertex 0.91 -0.91 6.37 vertex 1.29 -0.00 6.33 vertex 1.29 -0.00 6.37 endloop endfacet
facet normal -0.49 0.20 -0.85 outer loop vertex 0.91 -0.91 6.33 vertex 0.89 -0.89 6.35 vertex 1.26 -0.00 6.35 endloop endfacet
facet normal -0.49 0.20 -0.85 outer loop vertex 0.91 -0.91 6.33 vertex 1.26 -0.00 6.35 vertex 1.29 -0.00 6.33 endloop endfacet
facet normal -0.49 -0.20 0.85 outer loop vertex 1.26 -0.00 6.35 vertex 1.29 -0.00 6.37 vertex 0.91 0.91 6.37 endloop endfacet
facet normal -0.49 -0.20 0.85 outer loop vertex 1.26 -0.00 6.35 vertex 0.91 0.91 6.37 vertex 0.89 0.89 6.35 endloop endfacet
facet normal 0.92 0.38 0.00 outer loop vertex 1.29 -0.00 6.37 vertex 1.29 -0.00 6.33 vertex 0.91 0.91 6.33 endloop endfacet
facet normal 0.92 0.38 0.00 outer loop vertex 1.29 -0.00 6.37 vertex 0.91 0.91 6.33 vertex 0.91 0.91 6.37 endloop endfacet
facet normal -0.49 -0.20 -0.85 outer loop vertex 1.29 -0.00 6.33 vertex 1.26 -0.00 6.35 vertex 0.89 0.89 6.35 endloop endfacet
facet normal -0.49 -0.20 -0.85 outer loop vertex 1.29 -0.00 6.33 vertex 0.89 0.89 6.35 vertex 0.91 0.91 6.33 endloop endfacet
facet normal -0.20 -0.49 0.85 outer loop vertex 0.89 0.89 6.35 vertex 0.91 0.91 6.37 vertex 0.00 1.29 6.37 endloop endfacet
facet normal -0.19 -0.46 0.87 outer loop vertex 0.89 0.89 6.35 vertex 0.00 1.29 6.37 vertex -0.01 1.26 6.35 endloop endfacet
facet normal 0.38 0.92 0.00 outer loop vertex 0.91 0.91 6.37 vertex 0.91 0.91 6.33 vertex 0.00 1.29 6.33 endloop endfacet
facet normal 0.38 0.92 0.00 outer loop vertex 0.91 0.91 6.37 vertex 0.00 1.29 6.33 vertex 0.00 1.29 6.37 endloop endfacet
facet normal -0.20 -0.49 -0.85 outer loop vertex 0.91 0.91 6.33 vertex 0.89 0.89 6.35 vertex -0.01 1.26 6.35 endloop endfacet
facet normal -0.19 -0.46 -0.87 outer loop vertex 0.91 0.91 6.33 vertex -0.01 1.26 6.35 vertex 0.00 1.29 6.33 endloop endfacet
facet normal 0.92 0.38 -0.00 outer loop vertex -0.00 1.28 6.35 vertex -0.00 1.29 6.37 vertex 0.01 1.26 6.35 endloop endfacet
facet normal -0.92 0.38 -0.00 outer loop vertex 0.00 1.28 6.35 vertex -0.01 1.26 6.35 vertex 0.00 1.29 6.37 endloop endfacet
facet normal 0.92 0.38 -0.00 outer loop vertex -0.00 1.28 6.35 vertex -0.00 1.29 6.33 vertex -0.00 1.29 6.37 endloop endfacet
facet normal -0.92 0.38 -0.00 outer loop vertex 0.00 1.28 6.35 vertex 0.00 1.29 6.37 vertex 0.00 1.29 6.33 endloop endfacet
facet normal 0.92 0.38 0.00 outer loop vertex -0.00 1.28 6.35 vertex 0.01 1.26 6.35 vertex -0.00 1.29 6.33 endloop endfacet
facet normal -0.92 0.38 0.00 outer loop vertex 0.00 1.28 6.35 vertex 0.00 1.29 6.33 vertex -0.01 1.26 6.35 endloop endfacet
facet normal 0.43 -0.50 0.75 outer loop vertex -0.40 -0.02 5.13 vertex -0.39 0.01 5.14 vertex -0.85 0.01 5.41 endloop endfacet
facet normal 0.44 -0.49 0.75 outer loop vertex -0.40 -0.02 5.13 vertex -0.85 0.01 5.41 vertex -0.86 -0.02 5.40 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -0.39 0.01 5.14 vertex -0.40 0.01 5.12 vertex -0.87 0.01 5.39 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -0.39 0.01 5.14 vertex -0.87 0.01 5.39 vertex -0.85 0.01 5.41 endloop endfacet
facet normal -0.43 -0.50 -0.75 outer loop vertex -0.40 0.01 5.12 vertex -0.40 -0.02 5.13 vertex -0.86 -0.02 5.40 endloop endfacet
facet normal -0.44 -0.49 -0.75 outer loop vertex -0.40 0.01 5.12 vertex -0.86 -0.02 5.40 vertex -0.87 0.01 5.39 endloop endfacet
facet normal 0.70 -0.49 0.51 outer loop vertex -0.86 -0.02 5.40 vertex -0.85 0.01 5.41 vertex -1.16 0.01 5.83 endloop endfacet
facet normal 0.70 -0.49 0.51 outer loop vertex -0.86 -0.02 5.40 vertex -1.16 0.01 5.83 vertex -1.17 -0.02 5.83 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -0.85 0.01 5.41 vertex -0.87 0.01 5.39 vertex -1.18 0.01 5.82 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -0.85 0.01 5.41 vertex -1.18 0.01 5.82 vertex -1.16 0.01 5.83 endloop endfacet
facet normal -0.70 -0.49 -0.51 outer loop vertex -0.87 0.01 5.39 vertex -0.86 -0.02 5.40 vertex -1.17 -0.02 5.83 endloop endfacet
facet normal -0.70 -0.49 -0.51 outer loop vertex -0.87 0.01 5.39 vertex -1.17 -0.02 5.83 vertex -1.18 0.01 5.82 endloop endfacet
facet normal 0.85 -0.49 0.18 outer loop vertex -1.17 -0.02 5.83 vertex -1.16 0.01 5.83 vertex -1.27 0.01 6.35 endloop endfacet
facet normal 0.85 -0.49 0.18 outer loop vertex -1.17 -0.02 5.83 vertex -1.27 0.01 6.35 vertex -1.28 -0.02 6.35 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -1.16 0.01 5.83 vertex -1.18 0.01 5.82 vertex -1.29 0.01 6.35 endloop endfacet
facet normal 0.00 1.00 0.00 outer loop vertex -1.16 0.01 5.83 vertex -1.29 0.01 6.35 vertex -1.27 0.01 6.35 endloop endfacet
facet normal -0.85 -0.49 -0.18 outer loop vertex -1.18 0.01 5.82 vertex -1.17 -0.02 5.83 vertex -1.28 -0.02 6.35 endloop endfacet
facet normal -0.85 -0.49 -0.18 outer loop vertex -1.18 0.01 5.82 vertex -1.28 -0.02 6.35 vertex -1.29 0.01 6.35 endloop endfacet
facet normal 0.85 -0.49 -0.18 outer loop vertex -1.28 -0.02 6.35 vertex -1.27 0.01 6.35 vertex -1.16 0.01 6.87 endloop endfacet
facet normal 0.85 -0.49 -0.18 outer loop vertex -1.28 -0.02 6.35 vertex -1.16 0.01 6.87 vertex -1.17 -0.02 6.87 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -1.27 0.01 6.35 vertex -1.29 0.01 6.35 vertex -1.18 0.01 6.88 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -1.27 0.01 6.35 vertex -1.18 0.01 6.88 vertex -1.16 0.01 6.87 endloop endfacet
facet normal -0.85 -0.49 0.18 outer loop vertex -1.29 0.01 6.35 vertex -1.28 -0.02 6.35 vertex -1.17 -0.02 6.87 endloop endfacet
facet normal -0.85 -0.49 0.18 outer loop vertex -1.29 0.01 6.35 vertex -1.17 -0.02 6.87 vertex -1.18 0.01 6.88 endloop endfacet
facet normal 0.70 -0.49 -0.51 outer loop vertex -1.17 -0.02 6.87 vertex -1.16 0.01 6.87 vertex -0.85 0.01 7.29 endloop endfacet
facet normal 0.70 -0.49 -0.51 outer loop vertex -1.17 -0.02 6.87 vertex -0.85 0.01 7.29 vertex -0.86 -0.02 7.30 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -1.16 0.01 6.87 vertex -1.18 0.01 6.88 vertex -0.87 0.01 7.31 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -1.16 0.01 6.87 vertex -0.87 0.01 7.31 vertex -0.85 0.01 7.29 endloop endfacet
facet normal -0.70 -0.49 0.51 outer loop vertex -1.18 0.01 6.88 vertex -1.17 -0.02 6.87 vertex -0.86 -0.02 7.30 endloop endfacet
facet normal -0.70 -0.49 0.51 outer loop vertex -1.18 0.01 6.88 vertex -0.86 -0.02 7.30 vertex -0.87 0.01 7.31 endloop endfacet
facet normal 0.43 -0.49 -0.75 outer loop vertex -0.86 -0.02 7.30 vertex -0.85 0.01 7.29 vertex -0.39 0.01 7.56 endloop endfacet
facet normal 0.43 -0.50 -0.75 outer loop vertex -0.86 -0.02 7.30 vertex -0.39 0.01 7.56 vertex -0.40 -0.02 7.57 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -0.85 0.01 7.29 vertex -0.87 0.01 7.31 vertex -0.40 0.01 7.58 endloop endfacet
facet normal 0.00 1.00 -0.00 outer loop vertex -0.85 0.01 7.29 vertex -0.40 0.01 7.58 vertex -0.39 0.01 7.56 endloop endfacet
facet normal -0.44 -0.49 0.75 outer loop vertex -0.87 0.01 7.31 vertex -0.86 -0.02 7.30 vertex -0.40 -0.02 7.57 endloop endfacet
facet normal -0.43 -0.50 0.75 outer loop vertex -0.87 0.01 7.31 vertex -0.40 -0.02 7.57 vertex -0.40 0.01 7.58 endloop endfacet
facet normal 0.87 0.00 -0.50 outer loop vertex -0.40 -0.00 5.13 vertex -0.39 0.01 5.14 vertex -0.40 -0.02 5.13 endloop endfacet
facet normal 0.87 0.00 0.50 outer loop vertex -0.40 -0.00 7.57 vertex -0.40 -0.02 7.57 vertex -0.39 0.01 7.56 endloop endfacet
facet normal 0.87 0.00 -0.50 outer loop vertex -0.40 -0.00 5.13 vertex -0.40 0.01 5.12 vertex -0.39 0.01 5.14 endloop endfacet
facet normal 0.87 0.00 0.50 outer loop vertex -0.40 -0.00 7.57 vertex -0.39 0.01 7.56 vertex -0.40 0.01 7.58 endloop endfacet
facet normal 0.87 0.00 -0.50 outer loop vertex -0.40 -0.00 5.13 vertex -0.40 -0.02 5.13 vertex -0.40 0.01 5.12 endloop endfacet
facet normal 0.87 0.00 0.50 outer loop vertex -0.40 -0.00 7.57 vertex -0.40 0.01 7.58 vertex -0.40 -0.02 7.57 endloop endfacet
facet normal -0.43 0.50 0.75 outer loop vertex 0.40 0.02 5.13 vertex 0.39 -0.01 5.14 vertex 0.85 -0.01 5.41 endloop endfacet
facet normal -0.44 0.49 0.75 outer loop vertex 0.40 0.02 5.13 vertex 0.85 -0.01 5.41 vertex 0.86 0.02 5.40 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 0.39 -0.01 5.14 vertex 0.40 -0.01 5.12 vertex 0.87 -0.01 5.39 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 0.39 -0.01 5.14 vertex 0.87 -0.01 5.39 vertex 0.85 -0.01 5.41 endloop endfacet
facet normal 0.43 0.50 -0.75 outer loop vertex 0.40 -0.01 5.12 vertex 0.40 0.02 5.13 vertex 0.86 0.02 5.40 endloop endfacet
facet normal 0.44 0.49 -0.75 outer loop vertex 0.40 -0.01 5.12 vertex 0.86 0.02 5.40 vertex 0.87 -0.01 5.39 endloop endfacet
facet normal -0.70 0.49 0.51 outer loop vertex 0.86 0.02 5.40 vertex 0.85 -0.01 5.41 vertex 1.16 -0.01 5.83 endloop endfacet
facet normal -0.70 0.49 0.51 outer loop vertex 0.86 0.02 5.40 vertex 1.16 -0.01 5.83 vertex 1.17 0.02 5.83 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 0.85 -0.01 5.41 vertex 0.87 -0.01 5.39 vertex 1.18 -0.01 5.82 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 0.85 -0.01 5.41 vertex 1.18 -0.01 5.82 vertex 1.16 -0.01 5.83 endloop endfacet
facet normal 0.70 0.49 -0.51 outer loop vertex 0.87 -0.01 5.39 vertex 0.86 0.02 5.40 vertex 1.17 0.02 5.83 endloop endfacet
facet normal 0.70 0.49 -0.51 outer loop vertex 0.87 -0.01 5.39 vertex 1.17 0.02 5.83 vertex 1.18 -0.01 5.82 endloop endfacet
facet normal -0.85 0.49 0.18 outer loop vertex 1.17 0.02 5.83 vertex 1.16 -0.01 5.83 vertex 1.27 -0.01 6.35 endloop endfacet
facet normal -0.85 0.49 0.18 outer loop vertex 1.17 0.02 5.83 vertex 1.27 -0.01 6.35 vertex 1.28 0.02 6.35 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 1.16 -0.01 5.83 vertex 1.18 -0.01 5.82 vertex 1.29 -0.01 6.35 endloop endfacet
facet normal -0.00 -1.00 0.00 outer loop vertex 1.16 -0.01 5.83 vertex 1.29 -0.01 6.35 vertex 1.27 -0.01 6.35 endloop endfacet
facet normal 0.85 0.49 -0.18 outer loop vertex 1.18 -0.01 5.82 vertex 1.17 0.02 5.83 vertex 1.28 0.02 6.35 endloop endfacet
facet normal 0.85 0.49 -0.18 outer loop vertex 1.18 -0.01 5.82 vertex 1.28 0.02 6.35 vertex 1.29 -0.01 6.35 endloop endfacet
facet normal -0.85 0.49 -0.18 outer loop vertex 1.28 0.02 6.35 vertex 1.27 -0.01 6.35 vertex 1.16 -0.01 6.87 endloop endfacet
facet normal -0.85 0.49 -0.18 outer loop vertex 1.28 0.02 6.35 vertex 1.16 -0.01 6.87 vertex 1.17 0.02 6.87 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 1.27 -0.01 6.35 vertex 1.29 -0.01 6.35 vertex 1.18 -0.01 6.88 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 1.27 -0.01 6.35 vertex 1.18 -0.01 6.88 vertex 1.16 -0.01 6.87 endloop endfacet
facet normal 0.85 0.49 0.18 outer loop vertex 1.29 -0.01 6.35 vertex 1.28 0.02 6.35 vertex 1.17 0.02 6.87 endloop endfacet
facet normal 0.85 0.49 0.18 outer loop vertex 1.29 -0.01 6.35 vertex 1.17 0.02 6.87 vertex 1.18 -0.01 6.88 endloop endfacet
facet normal -0.70 0.49 -0.51 outer loop vertex 1.17 0.02 6.87 vertex 1.16 -0.01 6.87 vertex 0.85 -0.01 7.29 endloop endfacet
facet normal -0.70 0.49 -0.51 outer loop vertex 1.17 0.02 6.87 vertex 0.85 -0.01 7.29 vertex 0.86 0.02 7.30 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 1.16 -0.01 6.87 vertex 1.18 -0.01 6.88 vertex 0.87 -0.01 7.31 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 1.16 -0.01 6.87 vertex 0.87 -0.01 7.31 vertex 0.85 -0.01 7.29 endloop endfacet
facet normal 0.70 0.49 0.51 outer loop vertex 1.18 -0.01 6.88 vertex 1.17 0.02 6.87 vertex 0.86 0.02 7.30 endloop endfacet
facet normal 0.70 0.49 0.51 outer loop vertex 1.18 -0.01 6.88 vertex 0.86 0.02 7.30 vertex 0.87 -0.01 7.31 endloop endfacet
facet normal -0.43 0.49 -0.75 outer loop vertex 0.86 0.02 7.30 vertex 0.85 -0.01 7.29 vertex 0.39 -0.01 7.56 endloop endfacet
facet normal -0.43 0.50 -0.75 outer loop vertex 0.86 0.02 7.30 vertex 0.39 -0.01 7.56 vertex 0.40 0.02 7.57 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 0.85 -0.01 7.29 vertex 0.87 -0.01 7.31 vertex 0.40 -0.01 7.58 endloop endfacet
facet normal -0.00 -1.00 -0.00 outer loop vertex 0.85 -0.01 7.29 vertex 0.40 -0.01 7.58 vertex 0.39 -0.01 7.56 endloop endfacet
facet normal 0.44 0.49 0.75 outer loop vertex 0.87 -0.01 7.31 vertex 0.86 0.02 7.30 vertex 0.40 0.02 7.57 endloop endfacet
facet normal 0.43 0.50 0.75 outer loop vertex 0.87 -0.01 7.31 vertex 0.40 0.02 7.57 vertex 0.40 -0.01 7.58 endloop endfacet
facet normal -0.87 0.00 -0.50 outer loop vertex 0.40 -0.00 5.13 vertex 0.39 -0.01 5.14 vertex 0.40 0.02 5.13 endloop endfacet
facet normal -0.87 0.00 0.50 outer loop vertex 0.40 -0.00 7.57 vertex 0.40 0.02 7.57 vertex 0.39 -0.01 7.56 endloop endfacet
facet normal -0.87 0.00 -0.50 outer loop vertex 0.40 -0.00 5.13 vertex 0.40 -0.01 5.12 vertex 0.39 -0.01 5.14 endloop endfacet
facet normal -0.87 0.00 0.50 outer loop vertex 0.40 -0.00 7.57 vertex 0.39 -0.01 7.56 vertex 0.40 -0.01 7.58 endloop endfacet
facet normal -0.87 0.00 -0.50 outer loop vertex 0.40 -0.00 5.13 vertex 0.40 0.02 5.13 vertex 0.40 -0.01 5.12 endloop endfacet
facet normal -0.87 0.00 0.50 outer loop vertex 0.40 -0.00 7.57 vertex 0.40 -0.01 7.58 vertex 0.40 0.02 7.57 endloop endfacet
facet normal 0.74 0.59 0.33 outer loop vertex -0.17 1.38 6.35 vertex -0.30 1.17 7.02 vertex -0.27 1.14 7.01 endloop endfacet
facet normal 0.74 0.59 0.33 outer loop vertex -0.17 1.38 6.35 vertex -0.27 1.14 7.01 vertex -0.14 1.34 6.36 endloop endfacet
facet normal 0.17 -0.95 -0.25 outer loop vertex -0.14 1.34 6.36 vertex -0.27 1.14 7.01 vertex -0.32 1.14 7.00 endloop endfacet
facet normal 0.17 -0.95 -0.25 outer loop vertex -0.14 1.34 6.36 vertex -0.32 1.14 7.00 vertex -0.18 1.34 6.34 endloop endfacet
facet normal -0.92 0.39 -0.07 outer loop vertex -0.18 1.34 6.34 vertex -0.32 1.14 7.00 vertex -0.30 1.17 7.02 endloop endfacet
facet normal -0.92 0.39 -0.07 outer loop vertex -0.18 1.34 6.34 vertex -0.30 1.17 7.02 vertex -0.17 1.38 6.35 endloop endfacet
facet normal 0.70 0.45 0.55 outer loop vertex -0.30 1.17 7.02 vertex -0.36 0.65 7.52 vertex -0.33 0.64 7.49 endloop endfacet
facet normal 0.70 0.45 0.55 outer loop vertex -0.30 1.17 7.02 vertex -0.33 0.64 7.49 vertex -0.27 1.14 7.01 endloop endfacet
facet normal 0.25 -0.68 -0.69 outer loop vertex -0.27 1.14 7.01 vertex -0.33 0.64 7.49 vertex -0.37 0.63 7.48 endloop endfacet
facet normal 0.25 -0.68 -0.69 outer loop vertex -0.27 1.14 7.01 vertex -0.37 0.63 7.48 vertex -0.32 1.14 7.00 endloop endfacet
facet normal -0.96 0.25 0.15 outer loop vertex -0.32 1.14 7.00 vertex -0.37 0.63 7.48 vertex -0.36 0.65 7.52 endloop endfacet
facet normal -0.96 0.25 0.15 outer loop vertex -0.32 1.14 7.00 vertex -0.36 0.65 7.52 vertex -0.30 1.17 7.02 endloop endfacet
facet normal 0.70 0.22 0.68 outer loop vertex -0.36 0.65 7.52 vertex -0.32 -0.04 7.70 vertex -0.29 -0.03 7.67 endloop endfacet
facet normal 0.70 0.22 0.68 outer loop vertex -0.36 0.65 7.52 vertex -0.29 -0.03 7.67 vertex -0.33 0.64 7.49 endloop endfacet
facet normal 0.25 -0.23 -0.94 outer loop vertex -0.33 0.64 7.49 vertex -0.29 -0.03 7.67 vertex -0.33 -0.04 7.66 endloop endfacet
facet normal 0.25 -0.23 -0.94 outer loop vertex -0.33 0.64 7.49 vertex -0.33 -0.04 7.66 vertex -0.37 0.63 7.48 endloop endfacet
facet normal -0.96 0.02 0.28 outer loop vertex -0.37 0.63 7.48 vertex -0.33 -0.04 7.66 vertex -0.32 -0.04 7.70 endloop endfacet
facet normal -0.96 0.02 0.28 outer loop vertex -0.37 0.63 7.48 vertex -0.32 -0.04 7.70 vertex -0.36 0.65 7.52 endloop endfacet
facet normal 0.73 -0.05 0.68 outer loop vertex -0.32 -0.04 7.70 vertex -0.19 -0.72 7.52 vertex -0.17 -0.70 7.49 endloop endfacet
facet normal 0.73 -0.05 0.68 outer loop vertex -0.32 -0.04 7.70 vertex -0.17 -0.70 7.49 vertex -0.29 -0.03 7.67 endloop endfacet
facet normal 0.19 0.28 -0.94 outer loop vertex -0.29 -0.03 7.67 vertex -0.17 -0.70 7.49 vertex -0.21 -0.70 7.48 endloop endfacet
facet normal 0.19 0.28 -0.94 outer loop vertex -0.29 -0.03 7.67 vertex -0.21 -0.70 7.48 vertex -0.33 -0.04 7.66 endloop endfacet
facet normal -0.93 -0.25 0.28 outer loop vertex -0.33 -0.04 7.66 vertex -0.21 -0.70 7.48 vertex -0.19 -0.72 7.52 endloop endfacet
facet normal -0.93 -0.25 0.28 outer loop vertex -0.33 -0.04 7.66 vertex -0.19 -0.72 7.52 vertex -0.32 -0.04 7.70 endloop endfacet
facet normal 0.79 -0.27 0.55 outer loop vertex -0.19 -0.72 7.52 vertex -0.02 -1.21 7.02 vertex 0.00 -1.17 7.01 endloop endfacet
facet normal 0.79 -0.27 0.55 outer loop vertex -0.19 -0.72 7.52 vertex 0.00 -1.17 7.01 vertex -0.17 -0.70 7.49 endloop endfacet
facet normal 0.08 0.72 -0.69 outer loop vertex -0.17 -0.70 7.49 vertex 0.00 -1.17 7.01 vertex -0.04 -1.18 7.00 endloop endfacet
facet normal 0.08 0.72 -0.69 outer loop vertex -0.17 -0.70 7.49 vertex -0.04 -1.18 7.00 vertex -0.21 -0.70 7.48 endloop endfacet
facet normal -0.87 -0.47 0.15 outer loop vertex -0.21 -0.70 7.48 vertex -0.04 -1.18 7.00 vertex -0.02 -1.21 7.02 endloop endfacet
facet normal -0.87 -0.47 0.15 outer loop vertex -0.21 -0.70 7.48 vertex -0.02 -1.21 7.02 vertex -0.19 -0.72 7.52 endloop endfacet
facet normal 0.86 -0.40 0.33 outer loop vertex -0.02 -1.21 7.02 vertex 0.17 -1.38 6.35 vertex 0.18 -1.34 6.36 endloop endfacet
facet normal 0.86 -0.40 0.33 outer loop vertex -0.02 -1.21 7.02 vertex 0.18 -1.34 6.36 vertex 0.00 -1.17 7.01 endloop endfacet
facet normal -0.06 0.97 -0.25 outer loop vertex 0.00 -1.17 7.01 vertex 0.18 -1.34 6.36 vertex 0.14 -1.34 6.34 endloop endfacet
facet normal -0.06 0.97 -0.25 outer loop vertex 0.00 -1.17 7.01 vertex 0.14 -1.34 6.34 vertex -0.04 -1.18 7.00 endloop endfacet
facet normal -0.80 -0.60 -0.07 outer loop vertex -0.04 -1.18 7.00 vertex 0.14 -1.34 6.34 vertex 0.17 -1.38 6.35 endloop endfacet
facet normal -0.80 -0.60 -0.07 outer loop vertex -0.04 -1.18 7.00 vertex 0.17 -1.38 6.35 vertex -0.02 -1.21 7.02 endloop endfacet
facet normal 0.92 -0.39 0.07 outer loop vertex 0.17 -1.38 6.35 vertex 0.30 -1.17 5.68 vertex 0.32 -1.14 5.70 endloop endfacet
facet normal 0.92 -0.39 0.07 outer loop vertex 0.17 -1.38 6.35 vertex 0.32 -1.14 5.70 vertex 0.18 -1.34 6.36 endloop endfacet
facet normal -0.17 0.95 0.25 outer loop vertex 0.18 -1.34 6.36 vertex 0.32 -1.14 5.70 vertex 0.27 -1.14 5.69 endloop endfacet
facet normal -0.17 0.95 0.25 outer loop vertex 0.18 -1.34 6.36 vertex 0.27 -1.14 5.69 vertex 0.14 -1.34 6.34 endloop endfacet
facet normal -0.74 -0.59 -0.33 outer loop vertex 0.14 -1.34 6.34 vertex 0.27 -1.14 5.69 vertex 0.30 -1.17 5.68 endloop endfacet
facet normal -0.74 -0.59 -0.33 outer loop vertex 0.14 -1.34 6.34 vertex 0.30 -1.17 5.68 vertex 0.17 -1.38 6.35 endloop endfacet
facet normal 0.96 -0.25 -0.15 outer loop vertex 0.30 -1.17 5.68 vertex 0.36 -0.65 5.18 vertex 0.37 -0.63 5.22 endloop endfacet
facet normal 0.96 -0.25 -0.15 outer loop vertex 0.30 -1.17 5.68 vertex 0.37 -0.63 5.22 vertex 0.32 -1.14 5.70 endloop endfacet
facet normal -0.25 0.68 0.69 outer loop vertex 0.32 -1.14 5.70 vertex 0.37 -0.63 5.22 vertex 0.33 -0.64 5.21 endloop endfacet
facet normal -0.25 0.68 0.69 outer loop vertex 0.32 -1.14 5.70 vertex 0.33 -0.64 5.21 vertex 0.27 -1.14 5.69 endloop endfacet
facet normal -0.70 -0.45 -0.55 outer loop vertex 0.27 -1.14 5.69 vertex 0.33 -0.64 5.21 vertex 0.36 -0.65 5.18 endloop endfacet
facet normal -0.70 -0.45 -0.55 outer loop vertex 0.27 -1.14 5.69 vertex 0.36 -0.65 5.18 vertex 0.30 -1.17 5.68 endloop endfacet
facet normal 0.96 -0.02 -0.28 outer loop vertex 0.36 -0.65 5.18 vertex 0.32 0.04 5.00 vertex 0.33 0.04 5.04 endloop endfacet
facet normal 0.96 -0.02 -0.28 outer loop vertex 0.36 -0.65 5.18 vertex 0.33 0.04 5.04 vertex 0.37 -0.63 5.22 endloop endfacet
facet normal -0.25 0.23 0.94 outer loop vertex 0.37 -0.63 5.22 vertex 0.33 0.04 5.04 vertex 0.29 0.03 5.03 endloop endfacet
facet normal -0.25 0.23 0.94 outer loop vertex 0.37 -0.63 5.22 vertex 0.29 0.03 5.03 vertex 0.33 -0.64 5.21 endloop endfacet
facet normal -0.70 -0.22 -0.68 outer loop vertex 0.33 -0.64 5.21 vertex 0.29 0.03 5.03 vertex 0.32 0.04 5.00 endloop endfacet
facet normal -0.70 -0.22 -0.68 outer loop vertex 0.33 -0.64 5.21 vertex 0.32 0.04 5.00 vertex 0.36 -0.65 5.18 endloop endfacet
facet normal 0.93 0.25 -0.28 outer loop vertex 0.32 0.04 5.00 vertex 0.19 0.72 5.18 vertex 0.21 0.70 5.22 endloop endfacet
facet normal 0.93 0.25 -0.28 outer loop vertex 0.32 0.04 5.00 vertex 0.21 0.70 5.22 vertex 0.33 0.04 5.04 endloop endfacet
facet normal -0.19 -0.28 0.94 outer loop vertex 0.33 0.04 5.04 vertex 0.21 0.70 5.22 vertex 0.17 0.70 5.21 endloop endfacet
facet normal -0.19 -0.28 0.94 outer loop vertex 0.33 0.04 5.04 vertex 0.17 0.70 5.21 vertex 0.29 0.03 5.03 endloop endfacet
facet normal -0.73 0.05 -0.68 outer loop vertex 0.29 0.03 5.03 vertex 0.17 0.70 5.21 vertex 0.19 0.72 5.18 endloop endfacet
facet normal -0.73 0.05 -0.68 outer loop vertex 0.29 0.03 5.03 vertex 0.19 0.72 5.18 vertex 0.32 0.04 5.00 endloop endfacet
facet normal 0.87 0.47 -0.15 outer loop vertex 0.19 0.72 5.18 vertex 0.02 1.21 5.68 vertex 0.04 1.18 5.70 endloop endfacet
facet normal 0.87 0.47 -0.15 outer loop vertex 0.19 0.72 5.18 vertex 0.04 1.18 5.70 vertex 0.21 0.70 5.22 endloop endfacet
facet normal -0.08 -0.72 0.69 outer loop vertex 0.21 0.70 5.22 vertex 0.04 1.18 5.70 vertex -0.00 1.17 5.69 endloop endfacet
facet normal -0.08 -0.72 0.69 outer loop vertex 0.21 0.70 5.22 vertex -0.00 1.17 5.69 vertex 0.17 0.70 5.21 endloop endfacet
facet normal -0.79 0.27 -0.55 outer loop vertex 0.17 0.70 5.21 vertex -0.00 1.17 5.69 vertex 0.02 1.21 5.68 endloop endfacet
facet normal -0.79 0.27 -0.55 outer loop vertex 0.17 0.70 5.21 vertex 0.02 1.21 5.68 vertex 0.19 0.72 5.18 endloop endfacet
facet normal 0.80 0.60 0.07 outer loop vertex 0.02 1.21 5.68 vertex -0.17 1.38 6.35 vertex -0.14 1.34 6.36 endloop endfacet
facet normal 0.80 0.60 0.07 outer loop vertex 0.02 1.21 5.68 vertex -0.14 1.34 6.36 vertex 0.04 1.18 5.70 endloop endfacet
facet normal 0.06 -0.97 0.25 outer loop vertex 0.04 1.18 5.70 vertex -0.14 1.34 6.36 vertex -0.18 1.34 6.34 endloop endfacet
facet normal 0.06 -0.97 0.25 outer loop vertex 0.04 1.18 5.70 vertex -0.18 1.34 6.34 vertex -0.00 1.17 5.69 endloop endfacet
facet normal -0.86 0.40 -0.33 outer loop vertex -0.00 1.17 5.69 vertex -0.18 1.34 6.34 vertex -0.17 1.38 6.35 endloop endfacet
facet normal -0.86 0.40 -0.33 outer loop vertex -0.00 1.17 5.69 vertex -0.17 1.38 6.35 vertex 0.02 1.21 5.68 endloop endfacet
facet normal -0.91 -0.41 0.02 outer loop vertex -1.07 -0.74 6.47 vertex -1.18 -0.48 6.62 vertex -1.23 -0.40 6.17 endloop endfacet
facet normal -0.82 -0.51 0.25 outer loop vertex -1.07 -0.74 6.47 vertex -0.94 -0.76 6.84 vertex -1.18 -0.48 6.62 endloop endfacet
facet normal -0.72 -0.66 0.21 outer loop vertex -1.07 -0.74 6.47 vertex -0.80 -1.02 6.53 vertex -0.94 -0.76 6.84 endloop endfacet
facet normal -0.72 -0.70 0.03 outer loop vertex -1.07 -0.74 6.47 vertex -0.96 -0.86 6.17 vertex -0.80 -1.02 6.53 endloop endfacet
facet normal -0.86 -0.50 -0.10 outer loop vertex -1.07 -0.74 6.47 vertex -1.23 -0.40 6.17 vertex -0.96 -0.86 6.17 endloop endfacet
facet normal -0.50 0.86 0.13 outer loop vertex -0.45 -1.33 6.35 vertex -0.39 -1.33 6.57 vertex -0.35 -1.31 6.55 endloop endfacet
facet normal -0.50 0.86 0.13 outer loop vertex -0.45 -1.33 6.35 vertex -0.35 -1.31 6.55 vertex -0.41 -1.31 6.35 endloop endfacet
facet normal 0.97 0.00 -0.26 outer loop vertex -0.41 -1.31 6.35 vertex -0.35 -1.31 6.55 vertex -0.35 -1.35 6.55 endloop endfacet
facet normal 0.97 0.00 -0.26 outer loop vertex -0.41 -1.31 6.35 vertex -0.35 -1.35 6.55 vertex -0.41 -1.35 6.35 endloop endfacet
facet normal -0.50 -0.86 0.13 outer loop vertex -0.41 -1.35 6.35 vertex -0.35 -1.35 6.55 vertex -0.39 -1.33 6.57 endloop endfacet
facet normal -0.50 -0.86 0.13 outer loop vertex -0.41 -1.35 6.35 vertex -0.39 -1.33 6.57 vertex -0.45 -1.33 6.35 endloop endfacet
facet normal -0.36 0.86 0.36 outer loop vertex -0.39 -1.33 6.57 vertex -0.22 -1.33 6.74 vertex -0.20 -1.31 6.70 endloop endfacet
facet normal -0.36 0.86 0.36 outer loop vertex -0.39 -1.33 6.57 vertex -0.20 -1.31 6.70 vertex -0.35 -1.31 6.55 endloop endfacet
facet normal 0.71 0.00 -0.71 outer loop vertex -0.35 -1.31 6.55 vertex -0.20 -1.31 6.70 vertex -0.20 -1.35 6.70 endloop endfacet
facet normal 0.71 0.00 -0.71 outer loop vertex -0.35 -1.31 6.55 vertex -0.20 -1.35 6.70 vertex -0.35 -1.35 6.55 endloop endfacet
facet normal -0.36 -0.86 0.36 outer loop vertex -0.35 -1.35 6.55 vertex -0.20 -1.35 6.70 vertex -0.22 -1.33 6.74 endloop endfacet
facet normal -0.36 -0.86 0.36 outer loop vertex -0.35 -1.35 6.55 vertex -0.22 -1.33 6.74 vertex -0.39 -1.33 6.57 endloop endfacet
facet normal -0.13 0.86 0.50 outer loop vertex -0.22 -1.33 6.74 vertex -0.00 -1.33 6.79 vertex -0.00 -1.31 6.76 endloop endfacet
facet normal -0.13 0.86 0.50 outer loop vertex -0.22 -1.33 6.74 vertex -0.00 -1.31 6.76 vertex -0.20 -1.31 6.70 endloop endfacet
facet normal 0.26 0.00 -0.97 outer loop vertex -0.20 -1.31 6.70 vertex -0.00 -1.31 6.76 vertex -0.00 -1.35 6.76 endloop endfacet
facet normal 0.26 0.00 -0.97 outer loop vertex -0.20 -1.31 6.70 vertex -0.00 -1.35 6.76 vertex -0.20 -1.35 6.70 endloop endfacet
facet normal -0.13 -0.86 0.50 outer loop vertex -0.20 -1.35 6.70 vertex -0.00 -1.35 6.76 vertex -0.00 -1.33 6.79 endloop endfacet
facet normal -0.13 -0.86 0.50 outer loop vertex -0.20 -1.35 6.70 vertex -0.00 -1.33 6.79 vertex -0.22 -1.33 6.74 endloop endfacet
facet normal 0.13 0.86 0.50 outer loop vertex -0.00 -1.33 6.79 vertex 0.22 -1.33 6.74 vertex 0.20 -1.31 6.70 endloop endfacet
facet normal 0.13 0.86 0.50 outer loop vertex -0.00 -1.33 6.79 vertex 0.20 -1.31 6.70 vertex -0.00 -1.31 6.76 endloop endfacet
facet normal -0.26 0.00 -0.97 outer loop vertex -0.00 -1.31 6.76 vertex 0.20 -1.31 6.70 vertex 0.20 -1.35 6.70 endloop endfacet
facet normal -0.26 -0.00 -0.97 outer loop vertex -0.00 -1.31 6.76 vertex 0.20 -1.35 6.70 vertex -0.00 -1.35 6.76 endloop endfacet
facet normal 0.13 -0.86 0.50 outer loop vertex -0.00 -1.35 6.76 vertex 0.20 -1.35 6.70 vertex 0.22 -1.33 6.74 endloop endfacet
facet normal 0.13 -0.86 0.50 outer loop vertex -0.00 -1.35 6.76 vertex 0.22 -1.33 6.74 vertex -0.00 -1.33 6.79 endloop endfacet
facet normal 0.36 0.86 0.36 outer loop vertex 0.22 -1.33 6.74 vertex 0.39 -1.33 6.57 vertex 0.35 -1.31 6.55 endloop endfacet
facet normal 0.36 0.86 0.36 outer loop vertex 0.22 -1.33 6.74 vertex 0.35 -1.31 6.55 vertex 0.20 -1.31 6.70 endloop endfacet
facet normal -0.71 0.00 -0.71 outer loop vertex 0.20 -1.31 6.70 vertex 0.35 -1.31 6.55 vertex 0.35 -1.35 6.55 endloop endfacet
facet normal -0.71 -0.00 -0.71 outer loop vertex 0.20 -1.31 6.70 vertex 0.35 -1.35 6.55 vertex 0.20 -1.35 6.70 endloop endfacet
facet normal 0.36 -0.86 0.36 outer loop vertex 0.20 -1.35 6.70 vertex 0.35 -1.35 6.55 vertex 0.39 -1.33 6.57 endloop endfacet
facet normal 0.36 -0.86 0.36 outer loop vertex 0.20 -1.35 6.70 vertex 0.39 -1.33 6.57 vertex 0.22 -1.33 6.74 endloop endfacet
facet normal 0.50 0.86 0.13 outer loop vertex 0.39 -1.33 6.57 vertex 0.45 -1.33 6.35 vertex 0.41 -1.31 6.35 endloop endfacet
facet normal 0.50 0.86 0.13 outer loop vertex 0.39 -1.33 6.57 vertex 0.41 -1.31 6.35 vertex 0.35 -1.31 6.55 endloop endfacet
facet normal -0.97 0.00 -0.26 outer loop vertex 0.35 -1.31 6.55 vertex 0.41 -1.31 6.35 vertex 0.41 -1.35 6.35 endloop endfacet
facet normal -0.97 -0.00 -0.26 outer loop vertex 0.35 -1.31 6.55 vertex 0.41 -1.35 6.35 vertex 0.35 -1.35 6.55 endloop endfacet
facet normal 0.50 -0.86 0.13 outer loop vertex 0.35 -1.35 6.55 vertex 0.41 -1.35 6.35 vertex 0.45 -1.33 6.35 endloop endfacet
facet normal 0.50 -0.86 0.13 outer loop vertex 0.35 -1.35 6.55 vertex 0.45 -1.33 6.35 vertex 0.39 -1.33 6.57 endloop endfacet
facet normal 0.50 0.86 -0.13 outer loop vertex 0.45 -1.33 6.35 vertex 0.39 -1.33 6.13 vertex 0.35 -1.31 6.15 endloop endfacet
facet normal 0.50 0.86 -0.13 outer loop vertex 0.45 -1.33 6.35 vertex 0.35 -1.31 6.15 vertex 0.41 -1.31 6.35 endloop endfacet
facet normal -0.97 0.00 0.26 outer loop vertex 0.41 -1.31 6.35 vertex 0.35 -1.31 6.15 vertex 0.35 -1.35 6.15 endloop endfacet
facet normal -0.97 0.00 0.26 outer loop vertex 0.41 -1.31 6.35 vertex 0.35 -1.35 6.15 vertex 0.41 -1.35 6.35 endloop endfacet
facet normal 0.50 -0.86 -0.13 outer loop vertex 0.41 -1.35 6.35 vertex 0.35 -1.35 6.15 vertex 0.39 -1.33 6.13 endloop endfacet
facet normal 0.50 -0.86 -0.13 outer loop vertex 0.41 -1.35 6.35 vertex 0.39 -1.33 6.13 vertex 0.45 -1.33 6.35 endloop endfacet
facet normal 0.36 0.86 -0.36 outer loop vertex 0.39 -1.33 6.13 vertex 0.22 -1.33 5.96 vertex 0.20 -1.31 6.00 endloop endfacet
facet normal 0.36 0.86 -0.36 outer loop vertex 0.39 -1.33 6.13 vertex 0.20 -1.31 6.00 vertex 0.35 -1.31 6.15 endloop endfacet
facet normal -0.71 0.00 0.71 outer loop vertex 0.35 -1.31 6.15 vertex 0.20 -1.31 6.00 vertex 0.20 -1.35 6.00 endloop endfacet
facet normal -0.71 0.00 0.71 outer loop vertex 0.35 -1.31 6.15 vertex 0.20 -1.35 6.00 vertex 0.35 -1.35 6.15 endloop endfacet
facet normal 0.36 -0.86 -0.36 outer loop vertex 0.35 -1.35 6.15 vertex 0.20 -1.35 6.00 vertex 0.22 -1.33 5.96 endloop endfacet
facet normal 0.36 -0.86 -0.36 outer loop vertex 0.35 -1.35 6.15 vertex 0.22 -1.33 5.96 vertex 0.39 -1.33 6.13 endloop endfacet
facet normal 0.13 0.86 -0.50 outer loop vertex 0.22 -1.33 5.96 vertex 0.00 -1.33 5.90 vertex 0.00 -1.31 5.94 endloop endfacet
facet normal 0.13 0.86 -0.50 outer loop vertex 0.22 -1.33 5.96 vertex 0.00 -1.31 5.94 vertex 0.20 -1.31 6.00 endloop endfacet
facet normal -0.26 0.00 0.97 outer loop vertex 0.20 -1.31 6.00 vertex 0.00 -1.31 5.94 vertex 0.00 -1.35 5.94 endloop endfacet
facet normal -0.26 0.00 0.97 outer loop vertex 0.20 -1.31 6.00 vertex 0.00 -1.35 5.94 vertex 0.20 -1.35 6.00 endloop endfacet
facet normal 0.13 -0.86 -0.50 outer loop vertex 0.20 -1.35 6.00 vertex 0.00 -1.35 5.94 vertex 0.00 -1.33 5.90 endloop endfacet
facet normal 0.13 -0.86 -0.50 outer loop vertex 0.20 -1.35 6.00 vertex 0.00 -1.33 5.90 vertex 0.22 -1.33 5.96 endloop endfacet
facet normal -0.13 0.86 -0.50 outer loop vertex 0.00 -1.33 5.90 vertex -0.22 -1.33 5.96 vertex -0.20 -1.31 6.00 endloop endfacet
facet normal -0.13 0.86 -0.50 outer loop vertex 0.00 -1.33 5.90 vertex -0.20 -1.31 6.00 vertex 0.00 -1.31 5.94 endloop endfacet
facet normal 0.26 0.00 0.97 outer loop vertex 0.00 -1.31 5.94 vertex -0.20 -1.31 6.00 vertex -0.20 -1.35 6.00 endloop endfacet
facet normal 0.26 0.00 0.97 outer loop vertex 0.00 -1.31 5.94 vertex -0.20 -1.35 6.00 vertex 0.00 -1.35 5.94 endloop endfacet
facet normal -0.13 -0.86 -0.50 outer loop vertex 0.00 -1.35 5.94 vertex -0.20 -1.35 6.00 vertex -0.22 -1.33 5.96 endloop endfacet
facet normal -0.13 -0.86 -0.50 outer loop vertex 0.00 -1.35 5.94 vertex -0.22 -1.33 5.96 vertex 0.00 -1.33 5.90 endloop endfacet
facet normal -0.36 0.86 -0.36 outer loop vertex -0.22 -1.33 5.96 vertex -0.39 -1.33 6.13 vertex -0.35 -1.31 6.15 endloop endfacet
facet normal -0.36 0.86 -0.36 outer loop vertex -0.22 -1.33 5.96 vertex -0.35 -1.31 6.15 vertex -0.20 -1.31 6.00 endloop endfacet
facet normal 0.71 0.00 0.71 outer loop vertex -0.20 -1.31 6.00 vertex -0.35 -1.31 6.15 vertex -0.35 -1.35 6.15 endloop endfacet
facet normal 0.71 0.00 0.71 outer loop vertex -0.20 -1.31 6.00 vertex -0.35 -1.35 6.15 vertex -0.20 -1.35 6.00 endloop endfacet
facet normal -0.36 -0.86 -0.36 outer loop vertex -0.20 -1.35 6.00 vertex -0.35 -1.35 6.15 vertex -0.39 -1.33 6.13 endloop endfacet
facet normal -0.36 -0.86 -0.36 outer loop vertex -0.20 -1.35 6.00 vertex -0.39 -1.33 6.13 vertex -0.22 -1.33 5.96 endloop endfacet
facet normal -0.50 0.86 -0.13 outer loop vertex -0.39 -1.33 6.13 vertex -0.45 -1.33 6.35 vertex -0.41 -1.31 6.35 endloop endfacet
facet normal -0.50 0.86 -0.13 outer loop vertex -0.39 -1.33 6.13 vertex -0.41 -1.31 6.35 vertex -0.35 -1.31 6.15 endloop endfacet
facet normal 0.97 0.00 0.26 outer loop vertex -0.35 -1.31 6.15 vertex -0.41 -1.31 6.35 vertex -0.41 -1.35 6.35 endloop endfacet
facet normal 0.97 0.00 0.26 outer loop vertex -0.35 -1.31 6.15 vertex -0.41 -1.35 6.35 vertex -0.35 -1.35 6.15 endloop endfacet
facet normal -0.50 -0.86 -0.13 outer loop vertex -0.35 -1.35 6.15 vertex -0.41 -1.35 6.35 vertex -0.45 -1.33 6.35 endloop endfacet
facet normal -0.50 -0.86 -0.13 outer loop vertex -0.35 -1.35 6.15 vertex -0.45 -1.33 6.35 vertex -0.39 -1.33 6.13 endloop endfacet
facet normal 0.28 0.59 0.76 outer loop vertex 0.00 -1.40 6.60 vertex 0.14 -1.40 6.55 vertex 0.07 -1.37 6.55 endloop endfacet
facet normal 0.00 0.84 0.54 outer loop vertex 0.00 -1.40 6.60 vertex 0.07 -1.37 6.55 vertex -0.07 -1.37 6.55 endloop endfacet
facet normal -0.28 0.59 0.76 outer loop vertex 0.00 -1.40 6.60 vertex -0.07 -1.37 6.55 vertex -0.14 -1.40 6.55 endloop endfacet
facet normal -0.28 -0.59 0.76 outer loop vertex 0.00 -1.40 6.60 vertex -0.14 -1.40 6.55 vertex -0.07 -1.43 6.55 endloop endfacet
facet normal 0.00 -0.84 0.54 outer loop vertex 0.00 -1.40 6.60 vertex -0.07 -1.43 6.55 vertex 0.07 -1.43 6.55 endloop endfacet
facet normal 0.28 -0.59 0.76 outer loop vertex 0.00 -1.40 6.60 vertex 0.07 -1.43 6.55 vertex 0.14 -1.40 6.55 endloop endfacet
facet normal 0.42 0.89 0.19 outer loop vertex 0.14 -1.40 6.55 vertex 0.20 -1.40 6.42 vertex 0.10 -1.35 6.42 endloop endfacet
facet normal 0.42 0.89 0.19 outer loop vertex 0.14 -1.40 6.55 vertex 0.10 -1.35 6.42 vertex 0.07 -1.37 6.55 endloop endfacet
facet normal 0.00 0.99 0.11 outer loop vertex 0.07 -1.37 6.55 vertex 0.10 -1.35 6.42 vertex -0.10 -1.35 6.42 endloop endfacet
facet normal 0.00 0.99 0.11 outer loop vertex 0.07 -1.37 6.55 vertex -0.10 -1.35 6.42 vertex -0.07 -1.37 6.55 endloop endfacet
facet normal -0.42 0.89 0.19 outer loop vertex -0.07 -1.37 6.55 vertex -0.10 -1.35 6.42 vertex -0.20 -1.40 6.42 endloop endfacet
facet normal -0.42 0.89 0.19 outer loop vertex -0.07 -1.37 6.55 vertex -0.20 -1.40 6.42 vertex -0.14 -1.40 6.55 endloop endfacet
facet normal -0.42 -0.89 0.19 outer loop vertex -0.14 -1.40 6.55 vertex -0.20 -1.40 6.42 vertex -0.10 -1.45 6.42 endloop endfacet
facet normal -0.42 -0.89 0.19 outer loop vertex -0.14 -1.40 6.55 vertex -0.10 -1.45 6.42 vertex -0.07 -1.43 6.55 endloop endfacet
facet normal 0.00 -0.99 0.11 outer loop vertex -0.07 -1.43 6.55 vertex -0.10 -1.45 6.42 vertex 0.10 -1.45 6.42 endloop endfacet
facet normal 0.00 -0.99 0.11 outer loop vertex -0.07 -1.43 6.55 vertex 0.10 -1.45 6.42 vertex 0.07 -1.43 6.55 endloop endfacet
facet normal 0.42 -0.89 0.19 outer loop vertex 0.07 -1.43 6.55 vertex 0.10 -1.45 6.42 vertex 0.20 -1.40 6.42 endloop endfacet
facet normal 0.42 -0.89 0.19 outer loop vertex 0.07 -1.43 6.55 vertex 0.20 -1.40 6.42 vertex 0.14 -1.40 6.55 endloop endfacet
facet normal 0.42 0.89 -0.19 outer loop vertex 0.20 -1.40 6.42 vertex 0.14 -1.40 6.29 vertex 0.07 -1.37 6.29 endloop endfacet
facet normal 0.42 0.89 -0.19 outer loop vertex 0.20 -1.40 6.42 vertex 0.07 -1.37 6.29 vertex 0.10 -1.35 6.42 endloop endfacet
facet normal 0.00 0.99 -0.11 outer loop vertex 0.10 -1.35 6.42 vertex 0.07 -1.37 6.29 vertex -0.07 -1.37 6.29 endloop endfacet
facet normal 0.00 0.99 -0.11 outer loop vertex 0.10 -1.35 6.42 vertex -0.07 -1.37 6.29 vertex -0.10 -1.35 6.42 endloop endfacet
facet normal -0.42 0.89 -0.19 outer loop vertex -0.10 -1.35 6.42 vertex -0.07 -1.37 6.29 vertex -0.14 -1.40 6.29 endloop endfacet
facet normal -0.42 0.89 -0.19 outer loop vertex -0.10 -1.35 6.42 vertex -0.14 -1.40 6.29 vertex -0.20 -1.40 6.42 endloop endfacet
facet normal -0.42 -0.89 -0.19 outer loop vertex -0.20 -1.40 6.42 vertex -0.14 -1.40 6.29 vertex -0.07 -1.43 6.29 endloop endfacet
facet normal -0.42 -0.89 -0.19 outer loop vertex -0.20 -1.40 6.42 vertex -0.07 -1.43 6.29 vertex -0.10 -1.45 6.42 endloop endfacet
facet normal 0.00 -0.99 -0.11 outer loop vertex -0.10 -1.45 6.42 vertex -0.07 -1.43 6.29 vertex 0.07 -1.43 6.29 endloop endfacet
facet normal 0.00 -0.99 -0.11 outer loop vertex -0.10 -1.45 6.42 vertex 0.07 -1.43 6.29 vertex 0.10 -1.45 6.42 endloop endfacet
facet normal 0.42 -0.89 -0.19 outer loop vertex 0.10 -1.45 6.42 vertex 0.07 -1.43 6.29 vertex 0.14 -1.40 6.29 endloop endfacet
facet normal 0.42 -0.89 -0.19 outer loop vertex 0.10 -1.45 6.42 vertex 0.14 -1.40 6.29 vertex 0.20 -1.40 6.42 endloop endfacet
facet normal 0.28 0.59 -0.76 outer loop vertex 0.14 -1.40 6.29 vertex 0.00 -1.40 6.24 vertex 0.07 -1.37 6.29 endloop endfacet
facet normal 0.00 0.84 -0.54 outer loop vertex 0.07 -1.37 6.29 vertex 0.00 -1.40 6.24 vertex -0.07 -1.37 6.29 endloop endfacet
facet normal -0.28 0.59 -0.76 outer loop vertex -0.07 -1.37 6.29 vertex -0.00 -1.40 6.24 vertex -0.14 -1.40 6.29 endloop endfacet
facet normal -0.28 -0.59 -0.76 outer loop vertex -0.14 -1.40 6.29 vertex -0.00 -1.40 6.24 vertex -0.07 -1.43 6.29 endloop endfacet
facet normal 0.00 -0.84 -0.54 outer loop vertex -0.07 -1.43 6.29 vertex -0.00 -1.40 6.24 vertex 0.07 -1.43 6.29 endloop endfacet
facet normal 0.28 -0.59 -0.76 outer loop vertex 0.07 -1.43 6.29 vertex 0.00 -1.40 6.24 vertex 0.14 -1.40 6.29 endloop endfacet
facet normal 0.67 0.58 0.47 outer loop vertex -0.06 -1.39 6.58 vertex -0.11 -1.32 6.56 vertex -0.19 -1.38 6.75 endloop endfacet
facet normal 0.30 -0.05 -0.95 outer loop vertex -0.13 -1.39 6.56 vertex -0.11 -1.32 6.56 vertex -0.06 -1.39 6.58 endloop endfacet
facet normal -0.35 0.93 0.13 outer loop vertex -0.11 -1.32 6.56 vertex -0.18 -1.35 6.54 vertex -0.19 -1.38 6.75 endloop endfacet
facet normal 0.30 -0.05 -0.95 outer loop vertex -0.13 -1.39 6.56 vertex -0.18 -1.35 6.54 vertex -0.11 -1.32 6.56 endloop endfacet
facet normal -1.00 0.01 -0.03 outer loop vertex -0.18 -1.35 6.54 vertex -0.18 -1.43 6.54 vertex -0.19 -1.38 6.75 endloop endfacet
facet normal 0.30 -0.05 -0.95 outer loop vertex -0.13 -1.39 6.56 vertex -0.18 -1.43 6.54 vertex -0.18 -1.35 6.54 endloop endfacet
facet normal -0.38 -0.90 0.21 outer loop vertex -0.18 -1.43 6.54 vertex -0.11 -1.46 6.57 vertex -0.19 -1.38 6.75 endloop endfacet
facet normal 0.30 -0.05 -0.95 outer loop vertex -0.13 -1.39 6.56 vertex -0.11 -1.46 6.57 vertex -0.18 -1.43 6.54 endloop endfacet
facet normal 0.65 -0.55 0.52 outer loop vertex -0.11 -1.46 6.57 vertex -0.06 -1.39 6.58 vertex -0.19 -1.38 6.75 endloop endfacet
facet normal 0.30 -0.05 -0.95 outer loop vertex -0.13 -1.39 6.56 vertex -0.06 -1.39 6.58 vertex -0.11 -1.46 6.57 endloop endfacet
facet normal 0.82 0.58 -0.00 outer loop vertex 0.20 -1.39 6.54 vertex 0.15 -1.32 6.55 vertex 0.19 -1.38 6.75 endloop endfacet
facet normal -0.30 -0.05 -0.95 outer loop vertex 0.13 -1.39 6.56 vertex 0.15 -1.32 6.55 vertex 0.20 -1.39 6.54 endloop endfacet
facet normal -0.22 0.93 0.31 outer loop vertex 0.15 -1.32 6.55 vertex 0.08 -1.35 6.58 vertex 0.19 -1.38 6.75 endloop endfacet
facet normal -0.30 -0.05 -0.95 outer loop vertex 0.13 -1.39 6.56 vertex 0.08 -1.35 6.58 vertex 0.15 -1.32 6.55 endloop endfacet
facet normal -0.84 0.01 0.55 outer loop vertex 0.08 -1.35 6.58 vertex 0.08 -1.43 6.58 vertex 0.19 -1.38 6.75 endloop endfacet
facet normal -0.30 -0.05 -0.95 outer loop vertex 0.13 -1.39 6.56 vertex 0.08 -1.43 6.58 vertex 0.08 -1.35 6.58 endloop endfacet
facet normal -0.19 -0.90 0.39 outer loop vertex 0.08 -1.43 6.58 vertex 0.15 -1.46 6.56 vertex 0.19 -1.38 6.75 endloop endfacet
facet normal -0.30 -0.05 -0.95 outer loop vertex 0.13 -1.39 6.56 vertex 0.15 -1.46 6.56 vertex 0.08 -1.43 6.58 endloop endfacet
facet normal 0.83 -0.55 0.05 outer loop vertex 0.15 -1.46 6.56 vertex 0.20 -1.39 6.54 vertex 0.19 -1.38 6.75 endloop endfacet
facet normal -0.30 -0.05 -0.95 outer loop vertex 0.13 -1.39 6.56 vertex 0.20 -1.39 6.54 vertex 0.15 -1.46 6.56 endloop endfacet
facet normal 0.37 0.61 0.70 outer loop vertex 0.00 -1.40 6.30 vertex 0.10 -1.40 6.25 vertex 0.05 -1.37 6.25 endloop endfacet
facet normal 0.00 0.86 0.50 outer loop vertex 0.00 -1.40 6.30 vertex 0.05 -1.37 6.25 vertex -0.05 -1.37 6.25 endloop endfacet
facet normal -0.37 0.61 0.70 outer loop vertex 0.00 -1.40 6.30 vertex -0.05 -1.37 6.25 vertex -0.10 -1.40 6.25 endloop endfacet
facet normal -0.37 -0.61 0.70 outer loop vertex 0.00 -1.40 6.30 vertex -0.10 -1.40 6.25 vertex -0.05 -1.43 6.25 endloop endfacet
facet normal 0.00 -0.86 0.50 outer loop vertex 0.00 -1.40 6.30 vertex -0.05 -1.43 6.25 vertex 0.05 -1.43 6.25 endloop endfacet
facet normal 0.37 -0.61 0.70 outer loop vertex 0.00 -1.40 6.30 vertex 0.05 -1.43 6.25 vertex 0.10 -1.40 6.25 endloop endfacet
facet normal 0.52 0.84 0.17 outer loop vertex 0.10 -1.40 6.25 vertex 0.14 -1.40 6.12 vertex 0.07 -1.36 6.12 endloop endfacet
facet normal 0.52 0.84 0.17 outer loop vertex 0.10 -1.40 6.25 vertex 0.07 -1.36 6.12 vertex 0.05 -1.37 6.25 endloop endfacet
facet normal 0.00 1.00 0.10 outer loop vertex 0.05 -1.37 6.25 vertex 0.07 -1.36 6.12 vertex -0.07 -1.36 6.12 endloop endfacet
facet normal 0.00 1.00 0.10 outer loop vertex 0.05 -1.37 6.25 vertex -0.07 -1.36 6.12 vertex -0.05 -1.37 6.25 endloop endfacet
facet normal -0.52 0.84 0.17 outer loop vertex -0.05 -1.37 6.25 vertex -0.07 -1.36 6.12 vertex -0.14 -1.40 6.12 endloop endfacet
facet normal -0.52 0.84 0.17 outer loop vertex -0.05 -1.37 6.25 vertex -0.14 -1.40 6.12 vertex -0.10 -1.40 6.25 endloop endfacet
facet normal -0.52 -0.84 0.17 outer loop vertex -0.10 -1.40 6.25 vertex -0.14 -1.40 6.12 vertex -0.07 -1.44 6.12 endloop endfacet
facet normal -0.52 -0.84 0.17 outer loop vertex -0.10 -1.40 6.25 vertex -0.07 -1.44 6.12 vertex -0.05 -1.43 6.25 endloop endfacet
facet normal 0.00 -1.00 0.10 outer loop vertex -0.05 -1.43 6.25 vertex -0.07 -1.44 6.12 vertex 0.07 -1.44 6.12 endloop endfacet
facet normal 0.00 -1.00 0.10 outer loop vertex -0.05 -1.43 6.25 vertex 0.07 -1.44 6.12 vertex 0.05 -1.43 6.25 endloop endfacet
facet normal 0.52 -0.84 0.17 outer loop vertex 0.05 -1.43 6.25 vertex 0.07 -1.44 6.12 vertex 0.14 -1.40 6.12 endloop endfacet
facet normal 0.52 -0.84 0.17 outer loop vertex 0.05 -1.43 6.25 vertex 0.14 -1.40 6.12 vertex 0.10 -1.40 6.25 endloop endfacet
facet normal 0.52 0.84 -0.17 outer loop vertex 0.14 -1.40 6.12 vertex 0.10 -1.40 5.99 vertex 0.05 -1.37 5.99 endloop endfacet
facet normal 0.52 0.84 -0.17 outer loop vertex 0.14 -1.40 6.12 vertex 0.05 -1.37 5.99 vertex 0.07 -1.36 6.12 endloop endfacet
facet normal 0.00 1.00 -0.10 outer loop vertex 0.07 -1.36 6.12 vertex 0.05 -1.37 5.99 vertex -0.05 -1.37 5.99 endloop endfacet
facet normal 0.00 1.00 -0.10 outer loop vertex 0.07 -1.36 6.12 vertex -0.05 -1.37 5.99 vertex -0.07 -1.36 6.12 endloop endfacet
facet normal -0.52 0.84 -0.17 outer loop vertex -0.07 -1.36 6.12 vertex -0.05 -1.37 5.99 vertex -0.10 -1.40 5.99 endloop endfacet
facet normal -0.52 0.84 -0.17 outer loop vertex -0.07 -1.36 6.12 vertex -0.10 -1.40 5.99 vertex -0.14 -1.40 6.12 endloop endfacet
facet normal -0.52 -0.84 -0.17 outer loop vertex -0.14 -1.40 6.12 vertex -0.10 -1.40 5.99 vertex -0.05 -1.43 5.99 endloop endfacet
facet normal -0.52 -0.84 -0.17 outer loop vertex -0.14 -1.40 6.12 vertex -0.05 -1.43 5.99 vertex -0.07 -1.44 6.12 endloop endfacet
facet normal 0.00 -1.00 -0.10 outer loop vertex -0.07 -1.44 6.12 vertex -0.05 -1.43 5.99 vertex 0.05 -1.43 5.99 endloop endfacet
facet normal 0.00 -1.00 -0.10 outer loop vertex -0.07 -1.44 6.12 vertex 0.05 -1.43 5.99 vertex 0.07 -1.44 6.12 endloop endfacet
facet normal 0.52 -0.84 -0.17 outer loop vertex 0.07 -1.44 6.12 vertex 0.05 -1.43 5.99 vertex 0.10 -1.40 5.99 endloop endfacet
facet normal 0.52 -0.84 -0.17 outer loop vertex 0.07 -1.44 6.12 vertex 0.10 -1.40 5.99 vertex 0.14 -1.40 6.12 endloop endfacet
facet normal 0.37 0.61 -0.70 outer loop vertex 0.10 -1.40 5.99 vertex 0.00 -1.40 5.94 vertex 0.05 -1.37 5.99 endloop endfacet
facet normal 0.00 0.86 -0.50 outer loop vertex 0.05 -1.37 5.99 vertex 0.00 -1.40 5.94 vertex -0.05 -1.37 5.99 endloop endfacet
facet normal -0.37 0.61 -0.70 outer loop vertex -0.05 -1.37 5.99 vertex -0.00 -1.40 5.94 vertex -0.10 -1.40 5.99 endloop endfacet
facet normal -0.37 -0.61 -0.70 outer loop vertex -0.10 -1.40 5.99 vertex -0.00 -1.40 5.94 vertex -0.05 -1.43 5.99 endloop endfacet
facet normal 0.00 -0.86 -0.50 outer loop vertex -0.05 -1.43 5.99 vertex -0.00 -1.40 5.94 vertex 0.05 -1.43 5.99 endloop endfacet
facet normal 0.37 -0.61 -0.70 outer loop vertex 0.05 -1.43 5.99 vertex 0.00 -1.40 5.94 vertex 0.10 -1.40 5.99 endloop endfacet
facet normal -0.20 0.49 0.85 outer loop vertex 0.13 -1.38 6.00 vertex 0.13 -1.41 6.02 vertex 0.26 -1.40 6.04 endloop endfacet
facet normal -0.22 0.45 0.87 outer loop vertex 0.13 -1.38 6.00 vertex 0.26 -1.40 6.04 vertex 0.27 -1.37 6.03 endloop endfacet
facet normal 0.07 -1.00 0.00 outer loop vertex 0.13 -1.41 6.02 vertex 0.13 -1.41 5.98 vertex 0.28 -1.40 6.02 endloop endfacet
facet normal 0.07 -1.00 0.00 outer loop vertex 0.13 -1.41 6.02 vertex 0.28 -1.40 6.02 vertex 0.26 -1.40 6.04 endloop endfacet
facet normal 0.14 0.51 -0.85 outer loop vertex 0.13 -1.41 5.98 vertex 0.13 -1.38 6.00 vertex 0.27 -1.37 6.03 endloop endfacet
facet normal 0.17 0.46 -0.87 outer loop vertex 0.13 -1.41 5.98 vertex 0.27 -1.37 6.03 vertex 0.28 -1.40 6.02 endloop endfacet
facet normal -0.93 0.33 0.17 outer loop vertex 0.27 -1.37 6.03 vertex 0.26 -1.40 6.04 vertex 0.28 -1.39 6.16 endloop endfacet
facet normal -0.89 0.42 0.19 outer loop vertex 0.27 -1.37 6.03 vertex 0.28 -1.39 6.16 vertex 0.30 -1.36 6.15 endloop endfacet
facet normal 0.13 -0.99 0.05 outer loop vertex 0.26 -1.40 6.04 vertex 0.28 -1.40 6.02 vertex 0.32 -1.39 6.15 endloop endfacet
facet normal 0.11 -0.99 0.06 outer loop vertex 0.26 -1.40 6.04 vertex 0.32 -1.39 6.15 vertex 0.28 -1.39 6.16 endloop endfacet
facet normal 0.82 0.51 -0.25 outer loop vertex 0.28 -1.40 6.02 vertex 0.27 -1.37 6.03 vertex 0.30 -1.36 6.15 endloop endfacet
facet normal 0.78 0.57 -0.26 outer loop vertex 0.28 -1.40 6.02 vertex 0.30 -1.36 6.15 vertex 0.32 -1.39 6.15 endloop endfacet
facet normal -0.98 -0.07 -0.21 outer loop vertex 0.13 -1.40 6.00 vertex 0.13 -1.41 6.02 vertex 0.13 -1.38 6.00 endloop endfacet
facet normal 0.24 0.08 0.97 outer loop vertex 0.30 -1.38 6.15 vertex 0.30 -1.36 6.15 vertex 0.28 -1.39 6.16 endloop endfacet
facet normal -0.98 -0.07 -0.21 outer loop vertex 0.13 -1.40 6.00 vertex 0.13 -1.41 5.98 vertex 0.13 -1.41 6.02 endloop endfacet
facet normal 0.24 0.08 0.97 outer loop vertex 0.30 -1.38 6.15 vertex 0.28 -1.39 6.16 vertex 0.32 -1.39 6.15 endloop endfacet
facet normal -0.98 -0.07 -0.21 outer loop vertex 0.13 -1.40 6.00 vertex 0.13 -1.38 6.00 vertex 0.13 -1.41 5.98 endloop endfacet
facet normal 0.24 0.08 0.97 outer loop vertex 0.30 -1.38 6.15 vertex 0.32 -1.39 6.15 vertex 0.30 -1.36 6.15 endloop endfacet
endsolid myworkaibrain_atlas_inline
```

<p align="center"><sub>
<a href=".github/assets/exhibits/open-source-atlas.stl"><b>🌐 Полная 3D-модель</b> · 35 375 треугольников</a> &nbsp;·&nbsp;
<a href=".github/assets/exhibits/open-source-atlas-lite.stl">⚡ Лёгкая версия · 7 335 треугольников</a>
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
├── presentations/                   # «Примеры презентаций» — исходный код всех 4 проектов и общий движок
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

Остальную графику этого `README.md` (кристалл-астролябию, гравюру и рентген костей `ship.glb`, другие `.stl`-слепки, музейные печати, киноленту Morph, отпечаток репозитория и карточку [`.github/assets/social-preview.png`](.github/assets/social-preview.png) для *Settings → Social preview*) можно пересобрать одной командой. Скульптура Атласа собирается отдельным генератором: без параметров — полный бинарный STL (≈1.7 MiB), с `--compact` — облегчённый бинарный вариант (≈358 KiB) для медленного соединения.

```bash
(cd presentations/mlops && npm ci)                                  # Three.js + Chromium для PNG-превью
python3 presentations/tools/generate-open-source-atlas.py          # полноразмерный Атлас, 35k треугольников
python3 presentations/tools/generate-open-source-atlas.py --compact # лёгкая версия, 358 KiB
node presentations/tools/render-open-source-atlas-preview.mjs      # кликабельное PNG-превью
python3 presentations/tools/build-readme-assets.py                 # остальные иллюстрации и экспонаты README
```

</details>

<br/>

<div align="center">
  <img src=".github/assets/signature.svg" width="100%" alt="Слайд — не плоский лист, а сцена с глубиной, светом и единым скелетом.">
</div>
