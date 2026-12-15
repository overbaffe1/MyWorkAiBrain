# MLOps: модель живёт в цикле

Премиальная 14-слайдовая презентация о промышленном жизненном цикле ML-моделей в Big Data-системах, с отдельным блоком про управляемых AI-агентов и сопоставлением трёх математических историй (Навье—Стокс, гипотеза Римана, Эйлер) с аккуратно разделёнными статусами проверки. Визуальный язык: «тёмная лаборатория управления полётами» — глубокий индиго, электрический циан, лаймовый сигнал качества, тёплый коралл для риска; крупная типографика, точные инженерные схемы и процедурные анимированные 3D-экспонаты с намеренно разными силуэтами.

Каждый слайд содержит модельную сцену; в наборе 12 процедурных экспонатов:

| GLB | Образ |
|---|---|
| `lifecycle` | Оррery полного цикла модели |
| `datalake` | Вертикальный стратифицированный резервуар, ingest-трубы и движущиеся event-shards |
| `pipeline` | Станции обработки и движущиеся data-пакеты |
| `gpu` | Обучающий compute-модуль |
| `registry` | Вертикальный архивный шкаф версий, lineage-метки и подсвеченный champion |
| `serving` | Три inference-пода и request-сигналы |
| `canary` | Параллельные каналы candidate/stable |
| `monitor` | Телеметрия, метрики и сигнальный индикатор |
| `retrain` | Линейная конвейерная линия: trigger → train → quality gate → candidate |
| `architecture` | Трёхъярусная платформа: data → compute/orchestration → serving replicas |
| `agents` | Агентный рой вокруг контрольной башни, policy-gate и audit trail |
| `finale` | Петля данных, модели и обратной связи |

Модели создаются из исходного Python-кода в Blender; в каждую модель запекается бесшовная skeletal-анимация, а PNG-постеры/фолбэки встроены в PPTX.

## Сборка

```bash
bash ../tools/setup-env.sh
LD_LIBRARY_PATH=/tmp/bstub python3 models/make_models.py
python3 stage.py
node build.js --preview
python3 ../../presentations/tools/contact-sheet.py preview ../../exports/mlops-preview.jpg --cols 3
python3 ../../presentations/tools/validate-pptx.py ../../exports/mlops-3d-presentation.pptx --expect-slides 14
```

`FAST=1 node build.js --preview` — быстрый черновик. Основной пакет в `exports/`: `.pptx`, текст доклада, проверенные источники, контакт-лист и GIF-раскадровка экспонатов.

Нативные 3D-анимации и Morph предназначены для PowerPoint 365 / PowerPoint 2021+. В остальных редакторах показывается PNG-фолбэк.
