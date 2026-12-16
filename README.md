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

GitHub показывает **вращаемую 3D-сцену на странице самого `.stl`-файла**, но STL-код в Markdown-блоке с меткой `stl` остаётся просто текстом — поэтому его нельзя покрутить прямо в README. Здесь вместо тяжёлой вставки — кликабельное превью: нажмите на изображение, чтобы открыть модель во встроенном просмотрщике GitHub, вращать мышью и приближать колёсиком.

Это **Атлас открытого кода**: титан держит небосвод-глобус GitHub с орбитами, материками, сетью репозиториев и рельефным знаком Octocat. Полная сетка — **35 375 треугольников, 1.7 MiB** в бинарном STL; рядом оставил лёгкий вариант — **7 335 треугольников, 358 KiB**.

<p align="center">
  <a href=".github/assets/exhibits/open-source-atlas.stl"><img src=".github/assets/open-source-atlas-preview.png" width="92%" alt="Атлас открытого кода держит небосвод-GitHub. Нажмите, чтобы открыть интерактивную 3D-модель."></a>
</p>

<p align="center"><sub>
<a href=".github/assets/exhibits/open-source-atlas.stl"><b>🌐 Покрутить полную 3D-модель</b> · 35 375 треугольников</a> &nbsp;·&nbsp;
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
