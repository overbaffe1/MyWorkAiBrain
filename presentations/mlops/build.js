// MLOps: model lifecycle in Big Data — native 3D PowerPoint + speaker notes.
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { execSync } = require("child_process");
const SCH = path.join(__dirname, "..", "schumpeter");
const req = require("module").createRequire(path.join(SCH, "package.json"));
const { Slide, toPptx, toHtml } = require(path.join(SCH, "lib"));
const { injectModels, injectTiming, dedupeMedia } = require(path.join(SCH, "pptx3d"));
const A = (f) => path.join(__dirname, "assets", f);
const OUT = path.join(__dirname, "../../exports");
const C = { bg:"080D1C", panel:"101A2D", panel2:"13243A", white:"F3F7F5", muted:"9BAEC0", faint:"60758A", cyan:"43DDE0", teal:"38B7B5", lime:"B9F16A", coral:"FF786B", gold:"D8BB7A", ink:"07111E", blue:"56A7FF" };
const W=13.333,H=7.5,L=.78,R=12.55,CW=R-L,N=14;
const slides=[];
const run=(text,o={})=>({text,options:o});
const br=(text,o={})=>({text,options:{...o,breakLine:true}});
const label=(s,t,x,y,w=6,color=C.cyan)=>s.text(t,{x,y,w,h:.22,size:9,bold:true,color,charSpacing:2.0});
const title=(s,t,o={})=>s.text(t,{x:o.x??L,y:o.y??1.04,w:o.w??7.15,h:o.h??1.05,font:"head",size:o.size??32,color:C.white,lineSpacingMultiple:.95,name:"!!title"});
function chrome(s,i,kicker){
  s.bg=C.bg; s.img(A("stage-bg.jpg"),{x:0,y:0,w:W,h:H,name:"Background"});
  s.line({x1:L,y1:.43,x2:R,y2:.43,color:"FFFFFF",lineT:88,width:.65,name:"!!track"});
  const px=L+CW*(i-1)/(N-1);
  if(i>1)s.rect({x:L,y:.415,w:px-L,h:.03,fill:C.cyan,name:"!!progress"});
  s.rect({x:px-.07,y:.36,w:.14,h:.14,shape:"ellipse",fill:i===N?C.lime:C.cyan,name:"!!progress-dot"});
  s.text("FIELD NOTES     /     MLOPS × BIG DATA",{x:L,y:.57,w:5.5,h:.20,size:8.7,bold:true,color:C.muted,charSpacing:1.8,name:"!!masthead"});
  if(kicker) label(s,kicker,L, .84,7,C.lime);
  s.line({x1:L,y1:7.06,x2:R,y2:7.06,color:"FFFFFF",lineT:90,width:.65,name:"!!footline"});
  s.text("MODEL LIFECYCLE   ·   DATA → DECISION → FEEDBACK",{x:L,y:7.15,w:8,h:.18,size:7.8,color:C.faint,charSpacing:1.25,name:"!!footer"});
  s.text(`${String(i).padStart(2,"0")}  /  ${N}`,{x:R-1,y:7.13,w:1,h:.2,size:8.5,color:C.muted,align:"right",charSpacing:1.2,name:"!!page"});
}
function stage(s,key,{x=8.12,y=1.42,size=4.55,rot=[10,-22,0],caption="",capY=6.1,px=700}={}){
  const cx=x+size/2,cy=y+size/2,g=size*1.42;
  s.img(A("glow.png"),{x:cx-g/2,y:cy-g/2,w:g,h:g,name:"!!glow"});
  s.rect({x:cx-size*.53,y:cy-size*.53,w:size*1.06,h:size*1.06,shape:"ellipse",line:C.cyan,lineT:85,lineW:.65,name:"!!halo"});
  s.rect({x:cx-size*.64,y:cy-size*.64,w:size*1.28,h:size*1.28,shape:"ellipse",line:C.teal,lineT:91,lineW:.55,dash:"dash",name:"!!halo-outer"});
  s.img(A("shadow.png"),{x:cx-size*.42,y:y+size*.83,w:size*.84,h:size*.20,name:"!!shadow"});
  s.model(key,{x,y,s:size,rot,name:`!!m-${key}`,px});
  s.hero={key,x,y,s:size,rot};
  if(caption){ label(s,caption.toUpperCase(),8.2,capY,4.3,C.cyan); }
}
function callout(s,tag,text,{x=L,y=5.94,w=7.1,h=.73,color=C.lime,size=12.2}={}){
  s.rect({x,y,w,h,fill:C.panel,fillT:5,line:color,lineT:52,lineW:.85,radius:.07,name:`callout-${tag}`});
  s.rect({x,y:y+.13,w:.045,h:h-.26,fill:color});
  s.text(tag.toUpperCase(),{x:x+.18,y:y+.10,w:w-.36,h:.17,size:8.2,bold:true,color,charSpacing:1.4});
  s.text(text,{x:x+.18,y:y+.31,w:w-.36,h:h-.35,size,color:C.white,font:"head",italic:true,lineSpacingMultiple:1.02,valign:"middle"});
}
function rows(s,items,{x=L,y=2.37,w=7.1,step=.75,head=13.2,sub=10.8,accent=C.cyan}={}){
  items.forEach(([h,d],i)=>{
    const yy=y+i*step;
    s.rect({x,y:yy+.02,w:.29,h:.29,shape:"ellipse",fill:C.panel2,line:accent,lineT:25,lineW:.85});
    s.text(String(i+1).padStart(2,"0"),{x,y:yy+.065,w:.29,h:.16,size:7.5,bold:true,color:accent,align:"center",valign:"middle"});
    s.text(h,{x:x+.43,y:yy,w:w-.44,h:.26,size:head,bold:true,color:C.white});
    s.text(d,{x:x+.43,y:yy+.30,w:w-.5,h:step-.32,size:sub,color:C.muted,lineSpacingMultiple:1.02});
  });
}
function card(s,x,y,w,h,head,body,color=C.cyan,o={}){
  s.rect({x,y,w,h,fill:o.fill||C.panel,fillT:o.fillT??5,line:color,lineT:o.lineT??72,lineW:.75,radius:.07,name:o.name});
  if(o.kicker)label(s,o.kicker,x+.16,y+.13,w-.3,color);
  s.text(head,{x:x+.17,y:y+(o.kicker?.40:.18),w:w-.34,h:o.headH||.37,size:o.headSize||12.1,bold:true,color:C.white,lineSpacingMultiple:1.0});
  s.text(body,{x:x+.17,y:y+(o.bodyY||.74),w:w-.34,h:h-(o.bodyY||.74)-.13,size:o.bodySize||9.5,color:C.muted,lineSpacingMultiple:1.02});
}
function addHeroText(s,header,sub){
  title(s,header,{w:7.25,size:31});
  if(sub)s.text(sub,{x:L,y:2.00,w:7.2,h:.42,size:12.1,color:C.muted,lineSpacingMultiple:1.04});
}

// 01 — opening: lifecycle is a loop, not a handoff.
{
 const s=new Slide({notes:`Представьте студенческий проект: вы обучили модель предсказывать спрос в университетском кафе. На прошлогодних данных она работает отлично, но начинается сессия, меняется расписание — и прогнозы промахиваются. Алгоритм тот же, а условия уже другие.

В этом докладе разберём MLOps: как организовать работу с моделью после того, как мы написали код и запустили обучение. Проследим путь от данных до выпуска и обратной связи. Например, если кафе внезапно заказало слишком много еды, команда должна понять: изменился поток студентов, сломались данные или ошиблась сама модель?

Связь с MLOps: модель превращается в управляемый цикл данных, проверки, выпуска и наблюдения. Например, прогноз спроса в кафе сверяют с фактическими заказами и пересматривают, если сезон или расписание изменились.`});
 chrome(s,1,"ТЕХНИЧЕСКИЙ ДОКЛАД   /   9 МИНУТ"); stage(s,"lifecycle",{x:7.42,y:.86,size:5.62,rot:[15,-23,-8],caption:"не файл · а работающая система",capY:6.42,px:820});
 s.text("MLOps",{x:L,y:1.55,w:6.4,h:.92,font:"head",size:56,color:C.white,name:"!!title"});
 s.text("Модель живёт\nв цикле",{x:L,y:2.52,w:6.5,h:1.45,font:"head",size:40,color:C.lime,lineSpacingMultiple:.95});
 s.text("Управление жизненным циклом ML-моделей в больших данных",{x:L,y:4.18,w:6.1,h:.7,size:17,color:C.white,font:"head",lineSpacingMultiple:1.05});
 s.text("DATA  →  TRAIN  →  RELEASE  →  OBSERVE  ↺",{x:L,y:5.13,w:6.5,h:.32,size:10,bold:true,color:C.cyan,charSpacing:1.6});
 callout(s,"ТЕЗИС","В production поставляется не артефакт модели, а воспроизводимый процесс её безопасного изменения.",{y:5.76,h:.88,w:6.9,size:12.5}); slides.push(s);
}
// 02 — the operating system around a model.
{
 const s=new Slide({notes:`На слайде модель показана как сервис с памятью. Представьте лабораторную работу: важен не только ответ, но и формула, исходные измерения, приборы и условия эксперимента. С моделью так же: нужны данные, признаки, код и настройки обучения, сама версия модели и способ, которым она обслуживает запросы.

Допустим, прогноз внезапно стал хуже. Если сохранена история, можно проверить, не изменилось ли поле «время заказа» или не обновлялась ли таблица признаков. Без неё остаётся только гадать.

Связь с MLOps: происхождение модели должно быть трассируемым. Например, при падении качества прогноза команда по версии запуска проверяет именно те данные, признаки и код, из которых собран текущий сервис.`});
 chrome(s,2,"01   /   ПЕРЕСТАНЬТЕ ДЕПЛОИТЬ «ФАЙЛ»"); addHeroText(s,"Модель — это сервис\nс памятью о происхождении","Весы качества держатся на связях между слоями, а не на одном score."); stage(s,"datalake",{caption:"данные с временем и происхождением",capY:6.22});
 card(s,L,2.66,2.22,1.22,"DATA","схема · качество\nвремя события",C.cyan,{kicker:"01  /  ВХОД",bodyY:.76,bodySize:9.8});
 card(s,L+2.38,2.66,2.22,1.22,"MODEL","код · признаки\nметрики · веса",C.lime,{kicker:"02  /  АРТЕФАКТ",bodyY:.76,bodySize:9.8});
 card(s,L+4.76,2.66,2.22,1.22,"SERVICE","версия · трафик\nответ · latency",C.coral,{kicker:"03  /  РАБОТА",bodyY:.76,bodySize:9.8});
 s.line({x1:L+2.22,y1:3.27,x2:L+2.37,y2:3.27,color:C.cyan,width:1.4}); s.line({x1:L+4.60,y1:3.27,x2:L+4.75,y2:3.27,color:C.lime,width:1.4});
 callout(s,"ПРОВЕРКА ПРОИСХОЖДЕНИЯ","Для любой версии можно восстановить: чем обучена, чем проверена и где обслуживает запросы.",{y:4.43}); slides.push(s);
}
// 03 — the whole lifecycle loop.
{
 const s=new Slide({notes:`Здесь показан полный рабочий путь. Сначала поступают данные, затем проверяется их качество. После этого запускается обучение, кандидат сравнивается с действующей моделью, и только прошедшая проверку версия отправляется в сервис.

Возьмём кафе из первого примера. Утром мы получаем данные о заказах, проверяем, что количество и время записаны корректно, обучаем кандидата и сравниваем его с прежним прогнозом. Если кандидат ошибается чаще, выпуск останавливается. Если прошёл проверку — его можно развернуть и наблюдать за результатом.

Связь с MLOps: обучение — только один этап контролируемого пайплайна. Например, кандидат прогноза заказов сначала проходит сравнение с действующей версией, а при провале quality gate не попадает в приложение кафе.`});
 chrome(s,3,"02   /   ЖИЗНЕННЫЙ ЦИКЛ — ЗАМКНУТАЯ ПЕТЛЯ"); addHeroText(s,"Контур управления\nважнее разовой тренировки","Один идентификатор run должен связать входы, проверки, выход и реакцию на него."); stage(s,"pipeline",{caption:"оркестрация · артефакты · обратная связь",capY:6.22});
 rows(s,[["Загрузить и зафиксировать данные","snapshot / watermark / схема"],["Проверить признаки и обучить кандидата","pipeline run + параметры + метрики"],["Сравнить, зарегистрировать, выпустить","только после quality gates"],["Собирать телеметрию и вернуть сигнал","сервис → данные → следующий цикл"]],{y:2.62,step:.75,w:7.15,head:12.6,sub:10.2});
 callout(s,"ПРИНЦИП","Каждый выходной шаг — именованный артефакт с версией; каждый переход — наблюдаемое решение.",{y:5.86,h:.78}); slides.push(s);
}
// 04 — big-data challenges and feature correctness.
{
 const s=new Slide({notes:`Большие данные — это ещё и сложная временная история. События могут приходить поздно, повторяться или обрабатываться не по порядку. Из-за этого модель при обучении может увидеть то, чего в момент реального прогноза ещё не существовало.

Пример: хотим предсказать, вернёт ли клиент товар. Если в обучающую таблицу случайно попал уже оформленный возврат, модель как будто заранее знает ответ. На тесте результат выглядит блестяще, а в магазине такой сигнал появится только после покупки. Поэтому важно сохранять время событий и использовать лишь доступные на тот момент данные.

Связь с MLOps: версионирование данных и контроль времени защищают от утечки будущего. Например, при обучении модели возвратов нельзя использовать отметку о возврате, которая появилась уже после покупки.`});
 chrome(s,4,"03   /   BIG DATA: МАСШТАБ НЕ ПРОЩАЕТ НЕЯСНОСТИ"); addHeroText(s,"Поток данных — это\nещё и временная шкала","Без event time и версионирования можно незаметно обучиться на будущем."); stage(s,"datalake",{rot:[12,-28,6],caption:"события → snapshot → обучающая выборка",capY:6.22});
 card(s,L,2.66,2.18,1.37,"СХЕМА","поля · типы\nобязательность",C.cyan,{kicker:"КОНТРАКТ",bodyY:.77,bodySize:10});
 card(s,L+2.34,2.66,2.18,1.37,"ВРЕМЯ","event time ≠\narrival time",C.lime,{kicker:"КОРРЕКТНОСТЬ",bodyY:.77,bodySize:10});
 card(s,L+4.68,2.66,2.18,1.37,"ПРИЗНАКИ","offline и online\nодна семантика",C.coral,{kicker:"СОГЛАСОВАННОСТЬ",bodyY:.77,bodySize:10});
 callout(s,"АНТИ-LEAKAGE","Обучающая строка должна содержать только информацию, доступную на момент события.",{y:4.55}); slides.push(s);
}
// 05 — provenance and reproducibility.
{
 const s=new Slide({notes:`Чтобы повторить эксперимент, запишите его паспорт: версию данных, временной период, код, настройки обучения и результаты. Это похоже на лабораторный журнал: если не записать, каким прибором и при каких условиях получено измерение, повторить результат будет трудно.

Например, два студента запустили один и тот же код прогноза продаж, но использовали разные выгрузки. Одного только кода недостаточно, чтобы понять, почему метрики отличаются. Паспорт запуска связывает результаты с конкретными данными и версией программы. Пример на слайде условный: это набор полезных полей, а не обязательный формат.

Связь с MLOps: паспорт запуска делает эксперимент воспроизводимым. Например, одногруппник может повторить прогноз продаж, если сохранены snapshot данных, commit кода, параметры, среда и метрики, а не только файл весов.`});
 chrome(s,5,"04   /   ВОСПРОИЗВОДИМОСТЬ — ЭТО КОНТРАКТ"); addHeroText(s,"Run должен оставлять\nцифровой след","Путь от датасета до весов — часть модели, а не случайная заметка в wiki."); stage(s,"gpu",{caption:"вычисление с сохранённой конфигурацией",capY:6.22});
 const x=L,y=2.46,w=7.05,h=2.94;
 s.rect({x,y,w,h,fill:"0B1423",line:C.cyan,lineT:65,lineW:.9,radius:.07});
 label(s,"RUN MANIFEST  /  EXAMPLE",x+.2,y+.17,w-.4,C.lime);
 const code=[
  ["run_id",": 2026-12-15T10:42Z / 8f31…"],
  ["data",": snapshot=orders_v184 · watermark=2026-12-14"],
  ["code",": git_sha=9c2a… · feature_repo=v17"],
  ["env",": image=trainer:2.4.1 · seed=41"],
  ["eval",": pr_auc=… · latency_p95=… · slices=…"],
  ["artifact",": registry://risk-model/42"],
 ];
 code.forEach(([k,v],i)=>{
  const yy=y+.58+i*.34;
  s.text(k,{x:x+.24,y:yy,w:1.13,h:.24,font:"body",size:10.5,bold:true,color:C.cyan});
  s.text(v,{x:x+1.42,y:yy,w:w-1.65,h:.24,font:"body",size:10.1,color:C.white});
 });
 s.text("Пример поля для обсуждения — значения метрик намеренно не подставлены.",{x:x+.24,y:y+2.67,w:w-.48,h:.18,size:8.1,color:C.faint,italic:true});
 callout(s,"ВОПРОС К RUN","Можно ли восстановить данные, код и признаки, использованные для этой версии? Если нет — трассируемость сломана.",{y:5.75,h:.83,size:11.4}); slides.push(s);
}
// 06 — candidate evaluation beyond one scalar metric.
{
 const s=new Slide({notes:`Перед выпуском сравнивают кандидата с действующей моделью. Но «средняя точность стала выше» ещё не означает, что новая версия лучше для всех.

Представьте фильтр мошеннических платежей. Если он пропустил один крупный обман — это может быть хуже, чем несколько лишних предупреждений. В другой задаче цена ошибок будет иной. Поэтому заранее выбирают важные показатели и группы пользователей, а затем сравнивают обе модели на одинаковых данных. Порог должен отражать задачу, а не подбираться после того, как мы увидели удобный результат.

Связь с MLOps: критерии приёмки становятся автоматическими quality gates. Например, антифрод-кандидат оценивают не только по общей метрике, но и по пропущенному мошенничеству, ложным блокировкам и задержке до выпуска.`});
 chrome(s,6,"05   /   КАЧЕСТВО — НЕ ОДНО ЧИСЛО"); addHeroText(s,"Кандидат доказывает,\nчто лучше champion","Evaluation учитывает бизнес-ошибки, срезы, стоимость и технические ограничения."); stage(s,"registry",{caption:"candidate → quality gate → champion",capY:6.22});
 const xs=[L,L+2.37,L+4.74], cw=2.18, yy=2.65;
 card(s,xs[0],yy,cw,1.70,"BASELINE","текущий champion\nодин eval-набор\nзафиксированные slices",C.cyan,{kicker:"A  /  PROD",bodyY:.82,bodySize:9.4});
 card(s,xs[1],yy,cw,1.70,"CANDIDATE","та же задача\nте же срезы\nновые артефакты",C.lime,{kicker:"B  /  CHALLENGER",bodyY:.82,bodySize:9.4});
 card(s,xs[2],yy,cw,1.70,"GATE","метрика задачи\nограничения риска\nинтеграционные тесты",C.coral,{kicker:"DECISION",bodyY:.82,bodySize:9.4});
 s.text("≠",{x:L+2.20,y:3.17,w:.16,h:.4,size:18,color:C.cyan,align:"center"}); s.text("→",{x:L+4.54,y:3.17,w:.18,h:.4,size:19,color:C.lime,align:"center"});
 callout(s,"ВАЖНО","Сначала задайте пороги и важные сегменты; затем автоматизируйте именно это решение.",{y:4.82}); slides.push(s);
}
// 07 — registry and immutable lineage.
{
 const s=new Slide({notes:`Реестр моделей — это архив проверенных версий и решений о том, какая из них сейчас работает. Представьте библиотеку: книги не переписывают каждый раз, когда меняется читатель; вместо этого меняют указатель на нужное издание.

Например, версия сорок прошла тесты и стала основной. Позже появилась версия сорок один. Если после выпуска обнаружилась ошибка, команда может вернуть указатель на сороковую, не пытаясь срочно восстановить старые файлы. Важно хранить и сам артефакт, и объяснение, кто и почему назначил его рабочим.

Связь с MLOps: реестр хранит артефакты и историю решений, а deployment управляет указателем на рабочую версию. Например, если v41 ухудшает рекомендации, сервис быстро возвращают на проверенную v40 без переобучения.`});
 chrome(s,7,"06   /   REGISTRY — ПАМЯТЬ О РЕШЕНИЯХ"); addHeroText(s,"Артефакт неизменяем.\nУказатель — управляем.","Версии и lineage остаются, даже когда production переходит на другой вариант."); stage(s,"registry",{rot:[8,-36,0],caption:"версии · lineage · aliases / labels",capY:6.22});
 const lines=[["v039","архив / результат сохранён",C.faint],["v040","candidate · eval пройден",C.cyan],["v041","champion → serving",C.lime]];
 lines.forEach(([v,d,col],i)=>{
  const yy=2.68+i*.72;
  s.rect({x:L,y:yy,w:7.05,h:.57,fill:i===2?C.panel2:C.panel,fillT:6,line:col,lineT:i===2?35:78,lineW:.75,radius:.06});
  s.text(v,{x:L+.18,y:yy+.13,w:.85,h:.22,size:13,bold:true,color:col});
  s.text(d,{x:L+1.27,y:yy+.15,w:4.6,h:.21,size:11.1,color:C.white});
  if(i===2)s.rect({x:L+5.65,y:yy+.12,w:1.12,h:.30,fill:C.lime,fillT:10,radius:.13});
  if(i===2)s.text("LIVE",{x:L+5.65,y:yy+.18,w:1.12,h:.15,size:8,bold:true,color:C.ink,align:"center",charSpacing:1.3});
 });
 callout(s,"ROLLBACK","Переназначить production-указатель на последний проверенный артефакт; не переобучать в момент аварии.",{y:5.30,h:.87,size:11.5}); slides.push(s);
}
// 08 — serving patterns and safe release.
{
 const s=new Slide({notes:`Модели доставляют по-разному. Пакетный режим заранее считает большой список прогнозов — например, ночной прогноз спроса для всех блюд кафе. Онлайн-сервис отвечает сразу на запрос, например рекомендует фильм после нажатия кнопки. Потоковая обработка реагирует на события по мере их поступления.

У этих вариантов разные требования к скорости, ресурсам и свежести данных. Поэтому мало проверить, что модель правильно считает на ноутбуке. Нужно проверить весь путь: дошёл ли запрос, пришли ли признаки и успел ли сервис ответить вовремя.

Связь с MLOps: у каждого способа serving свой SLA и мониторинг. Например, меню кафе можно пересчитать пакетно ночью, а персональную рекомендацию блюда нужно отдать онлайн за время ответа приложения.`});
 chrome(s,8,"07   /   SERVING — ТРИ СПОСОБА ДОСТАВКИ"); addHeroText(s,"Serving выбирают\nпо SLA продукта","Batch, online и streaming — разные контракты задержки и эксплуатации."); stage(s,"serving",{caption:"endpoint · batch job · stream consumer",capY:6.22});
 const patterns=[["BATCH","пакетная оценка","расписание · parquet · backfill",C.cyan],["ONLINE","ответ на запрос","latency budget · autoscaling · timeout",C.lime],["STREAM","оценка события","lag · event time · повторная доставка",C.coral]];
 patterns.forEach(([tag,h,d,col],i)=>{
  const y=2.56+i*.89;
  s.rect({x:L,y,w:7.05,h:.72,fill:C.panel,fillT:5,line:col,lineT:78,lineW:.75,radius:.06});
  label(s,tag,L+.16,y+.12,1.12,col);
  s.text(h,{x:L+1.35,y:y+.12,w:1.68,h:.23,size:11.4,bold:true,color:C.white});
  s.text(d,{x:L+3.16,y:y+.14,w:3.67,h:.24,size:9.2,color:C.muted});
 });
 callout(s,"ПРЕЖДЕ ЧЕМ РАСКАТЫВАТЬ","Зафиксируйте версию, health checks, трафик-политику и рабочий путь отката.",{y:5.49,h:.76}); slides.push(s);
}
// 09 — canary / shadow release.
{
 const s=new Slide({notes:`Перед тем как отправить новую модель всем пользователям, можно проверить её постепенно. Сначала кандидат получает копии запросов, но его ответы никому не показываются. Затем ему осторожно передают часть настоящего трафика.

Например, новый алгоритм рекомендаций сначала работает «в тени» рядом со старым. Мы сравниваем ответы и задержки, не меняя то, что видит пользователь. Если условия проверки выполнены, долю трафика расширяют; если растут ошибки — возвращаются к стабильной версии. Размер тестовой группы зависит от продукта и риска, поэтому на слайде нет универсального процента.

Связь с MLOps: shadow и canary — контролируемые стадии выпуска. Например, новую модель рекомендаций сначала сравнивают с champion на копиях запросов, а затем дают ей ограниченный трафик с заранее заданным автоматическим откатом.`});
 chrome(s,9,"08   /   РЕЛИЗУЙТЕ ПОСТЕПЕННО"); addHeroText(s,"Canary — тест в реальной\nсреде с ограниченным риском","Сначала наблюдаем, затем расширяем долю — либо быстро возвращаем маршрут."); stage(s,"canary",{caption:"traffic split · наблюдение · promote / abort",capY:6.22});
 card(s,L,2.66,2.22,1.40,"CHAMPION","основной поток\nтекущая версия\nизвестный rollback",C.cyan,{kicker:"STABLE",bodyY:.80,bodySize:9.5});
 card(s,L+2.39,2.66,2.22,1.40,"SHADOW","копия запросов\nбез влияния на ответ\nсравнение результатов",C.lime,{kicker:"СНАЧАЛА",bodyY:.80,bodySize:9.5});
 card(s,L+4.78,2.66,2.22,1.40,"CANARY","ограниченный трафик\nпроверить guardrails\nувеличить или отменить",C.coral,{kicker:"ПОТОМ",bodyY:.80,bodySize:9.5});
 s.line({x1:L+2.22,y1:3.35,x2:L+2.37,y2:3.35,color:C.cyan,width:1.3}); s.line({x1:L+4.61,y1:3.35,x2:L+4.76,y2:3.35,color:C.lime,width:1.3});
 callout(s,"ПРАВИЛО","Критерии остановки задаются до релиза — не после того, как график стал красным.",{y:4.73}); slides.push(s);
}
// 10 — observability: application up != model healthy.
{
 const s=new Slide({notes:`Зелёный индикатор API не гарантирует, что модель всё ещё полезна. Представьте приложение: оно отвечает быстро, но из-за нового меню ресторана рекомендует студентам блюда, которых больше нет.

Поэтому проверяют четыре стороны: работает ли сам сервис, не испортились ли входные данные, как ведут себя прогнозы и помогает ли система бизнесу. Изменение данных — это повод разобраться, но не доказательство, что качество уже упало. Иногда изменилось распределение запросов, а ответы всё ещё хорошие. Полезно также назначить человека, который отвечает за тревоги, и решить, как измерять результат, когда правильные метки появляются с задержкой.

Связь с MLOps: мониторинг связывает инфраструктурные, модельные и бизнес-сигналы. Например, сервис кафе может отвечать без ошибок, но тревога о росте отсутствующих блюд обнаружит, что рекомендации уже устарели.`});
 chrome(s,10,"09   /   МОНИТОРИНГ: API UP ≠ MODEL OK"); addHeroText(s,"Модель может ошибаться\nбез единого 5xx","Смотрите на систему в четырёх плоскостях; сигнал к переобучению — не приговор."); stage(s,"monitor",{caption:"service · data · model · business",capY:6.22});
 const mm=[ ["SERVICE","p95 · ошибки · ресурс",C.cyan],["DATA","схема · freshness · drift",C.lime],["MODEL","прогнозы · метрики · slices",C.coral],["BUSINESS","потери · конверсия · риск",C.gold] ];
 mm.forEach(([h,d,col],i)=>{
  const x=L+(i%2)*3.60,y=2.63+Math.floor(i/2)*1.12;
  card(s,x,y,3.38,.89,h,d,col,{bodyY:.52,headSize:10.4,bodySize:9.0,headH:.2});
 });
 callout(s,"РАЗЛИЧАЙТЕ","Data drift — сдвинулись входы. Concept drift — изменилась связь входов с целевым результатом.",{y:5.10,h:.86,size:11.2}); slides.push(s);
}
// 11 — retrain triggers with guardrails.
{
 const s=new Slide({notes:`Если заметили ухудшение, не нажимайте сразу кнопку «обучить заново». Сначала выясните причину: сломалась загрузка, изменились пользователи, мало новых примеров или наступил обычный сезонный пик.

Представьте, что перед экзаменами студенты стали чаще покупать кофе. Это может быть нормальное сезонное изменение, а не ошибка модели. Если всё же нужен новый запуск, проверьте свежесть и качество данных, ограничьте частоту дорогих вычислений и сравните кандидата с действующей версией. Если кандидат не прошёл проверку, он не заменяет рабочую модель.

Связь с MLOps: триггер может начать переобучение, но кандидат всё равно проходит проверку и human/business gate. Например, сезонный всплеск спроса запускает анализ, а не безусловную замену модели в production.`});
 chrome(s,11,"10   /   RETRAINING — НЕ «ПЕРЕОБУЧАЙ ВСЁ»"); addHeroText(s,"Сигнал запускает\nпроверку, не автозамену","Новый кандидат проходит тот же quality gate, что и первая версия."); stage(s,"retrain",{caption:"trigger → retrain → validate → decide",capY:6.22});
 rows(s,[["Триггер","расписание · новые метки · подтверждённый сдвиг"],["Защита от шума","cooldown · compute budget · минимальный объём данных"],["Повторная проверка","schema · leakage · quality · latency · срезы"],["Решение","promote при прохождении gate; иначе оставить champion"]],{y:2.59,step:.72,w:7.10,head:12.2,sub:9.8,accent:C.lime});
 callout(s,"БЕЗОПАСНЫЙ DEFAULT","Новый run не трогает production, пока evaluation и release checks не дали явный PASS.",{y:5.74,h:.80}); slides.push(s);
}
// 12 — agentic MLOps with defined permissions, bounded tools and a human release gate.
{
 const s=new Slide({notes:`Агент — это помощник, который не только отвечает текстом, но и может пользоваться инструментами. Например, он видит тревогу о сдвиге данных, собирает журналы запусков, предлагает возможную причину и готовит тест в изолированной среде. Человек проверяет результат и решает, запускать ли изменение.

Представьте стажёра: ему можно поручить подготовить анализ, но не стоит сразу отдавать ключи от всей инфраструктуры. Поэтому у агента должны быть ограниченные права, список разрешённых действий, лимиты и журнал операций. Шутка «Anthropic банит всех» тоже требует уточнения: доступ зависит от регионов и правил; на 15 декабря 2026 года Россия отсутствует в опубликованном списке доступности Anthropic. Для продукта это напоминание о запасном маршруте, если провайдер недоступен.

Связь с MLOps: агент безопасно включается как инструментированный участник процесса — с правами, логами и проверяемыми действиями. Например, он собирает run и data-drift отчёты, готовит тестовый запуск в sandbox, а ответственный инженер подтверждает релиз.`});
 chrome(s,12,"11   /   AI-АГЕНТЫ: ДЕЖУРНЫЙ ПОМОЩНИК, НЕ ROOT");
 addHeroText(s,"Агент — новый дежурный.\nНе root.","Он собирает факты и готовит действие; production остаётся под контролем команды.");
 stage(s,"agents",{caption:"разбор · ограниченные инструменты · журнал",capY:6.22});
 const agentRows=[["РАЗБОР","алерт, логи и история запусков — в одном контексте"],["ГИПОТЕЗА","объяснить сдвиг и предложить конкретную проверку"],["ДЕЙСТВИЕ","только sandbox, разрешённые tools и лимиты"],["РЕШЕНИЕ","человек подтверждает; журнал и rollback готовы"]];
 rows(s,agentRows,{y:2.48,step:.68,w:7.05,head:11.8,sub:9.5,accent:C.lime});
 callout(s,"МЕМ ИЗ ЧАТА","«Anthropic банит всех!» — слишком широко. Проверь доступ и регион; для production держи запасной маршрут.",{y:5.57,h:.82,size:11.3}); slides.push(s);
}
// 13 — compact comparison of three AI-assisted research reports, with distinct verification states.
{
 const s=new Slide({notes:`Сначала простыми словами: что такое агент? Представьте группу студентов с одной сложной задачей — каждый пробует свой ход, а потом команда сравнивает результаты. У OpenAI эту работу выполняли не люди, а программы-помощники; компания говорит, что их было около 10 тысяч и они работали параллельно. Это заявление OpenAI, не независимый подсчёт.

При чём тут MLOps? В обычном ML-проекте автоматика запускает шаги: подготовить данные, обучить модель, сохранить результат и проверить его перед выпуском. MLOps помогает понять, что именно запускалось и что получилось. В истории с агентами похожая идея организации: разделить большую задачу, записать действия программ и собрать их результаты. Но это только сходство в организации работы: MLOps не доказывает теорему. Математическую запись отдельно проверяют инструментом Lean, а её смысл оценивают исследователи.

И важно не смешать истории: OpenAI заявила о результате для специального варианта Навье—Стокса с внешней силой; это не значит, что любой поток обязательно становится бесконечным. Clay называет задачу «apparently settled», но на 15 декабря 2026 года она всё ещё Active. Результаты по Эйлеру и гипотезе Римана — отдельные истории.

Итог: агенты помогают разделить большую работу на много маленьких попыток; MLOps здесь полезен как сравнение с учётом и проверкой процесса, а не как часть математического доказательства.`});
 chrome(s,13,"12   /   НЕ ОДИН КЕЙС: AI-АГЕНТЫ В МАТЕМАТИЧЕСКОМ ПОИСКЕ");
 addHeroText(s,"Три задачи.\nТри разных статуса проверки.","Не смешиваем заявление лаборатории, формальную проверку и принятие результата сообществом.");
 stage(s,"agents",{rot:[12,-34,0],caption:"исследовательский swarm · проверяемые артефакты",capY:6.22});
 const items=[
  ["NAVIER–STOKES","≈10 000 agents · ≈88 ч*","Заявлены варианты C/D с гладкой внешней силой. Clay: «apparently settled»; на странице проблемы — Active.",C.cyan],
  ["РИМАН","Claude + Levent Alpöge","Доказательство и формулировка проверены в Lean; Clay: путь к человеческому пониманию продолжается.",C.lime],
  ["EULER","≈100 agents · ≈50 ч*","Отдельный результат об уравнениях невязкой жидкости — связанная задача, но не Millennium-кейс Навье—Стокса.",C.gold],
 ];
 items.forEach(([name,metric,detail,col],i)=>{
  const y=2.48+i*1.08;
  s.rect({x:L,y,w:7.05,h:.91,fill:C.panel,fillT:5,line:col,lineT:75,lineW:.75,radius:.055});
  label(s,name,L+.15,y+.12,1.58,col);
  s.text(metric,{x:L+1.78,y:y+.10,w:5.05,h:.24,size:10.2,bold:true,color:C.white});
  s.text(detail,{x:L+1.78,y:y+.39,w:5.03,h:.39,size:8.7,color:C.muted,lineSpacingMultiple:1.0});
 });
 s.text("* Времена / число агентов — по заявлениям OpenAI, не независимый аудит.",{x:L,y:5.81,w:7.05,h:.20,size:7.9,color:C.faint,italic:true});
 slides.push(s);
}

// 14 — close with system blueprint and practical first step.
{
 const s=new Slide({notes:`Теперь без сложных слов — где компании используют MLOps и что это им даёт. MLOps помогает хранить версии моделей, автоматически проверять изменения, безопасно запускать их и следить за результатом. Цифры ниже — там, где есть, из публикаций самих компаний или их поставщиков.

РОССИЯ — 5 примеров

1. X5 — магазины и логистика. Модели прогнозируют спрос, помогают пополнять запасы и выбирать рекомендации. Общая платформа AI Core стандартизирует тестирование, запуск и наблюдение за моделями. X5 оценивает дополнительный эффект AI за 2025 год примерно в 5 млрд рублей — оценка самой компании. Источник: https://www.x5.ru/en/news/x5-generates-rub-5-bln-in-additional-operating-profit-through-ai-solutions/.

2. Сбер — защита платежей от мошенничества. Модель оценивает транзакцию в реальном времени; система решает, пропустить её, остановить или попросить подтверждение. Инженер Сбера описывает задержку около 100–200 мс. Здесь MLOps помогает держать под контролем версии, признаки и скорость работы. Источник: https://habr.com/ru/companies/sberbank/articles/754934/.

3. Ozon — сопоставление похожих товаров. Модель обрабатывает новые карточки в потоке, а команда следит за нагрузкой и тем, не ухудшается ли качество. Польза MLOps — поддерживать обновление и наблюдение за системой на большом потоке, а не вручную запускать отдельную обработку. Источник: https://ozon.tech/tpost/z3bpzh13i1-van-hachatryan-ml-svadba-mezhdu-milliona.

4. Яндекс — распознавание речи SpeechKit. Команда описывала путь от сбора данных и обучения до работы модели в сервисе; в докладе 2021 года заявлялась нагрузка в десятки тысяч запросов в секунду. MLOps нужен, чтобы надёжно доводить модель из эксперимента до такого сервиса. Источник: https://12n.ru/video/23772-yandex-cloud-mlops-v-datasphere-na-primere-speechkit-video.html.

5. МТС AI — обучение моделей в облаке. Компания сообщила, что перенесла обучение и работу моделей в облачную среду; заявленная экономия вложений в собственную инфраструктуру — более 1 млрд рублей. Это пример того, как платформа MLOps даёт командам общие вычислительные ресурсы вместо самостоятельного содержания всей инфраструктуры. Источник: https://www.akm.ru/eng/news/mts-ai-has-completely-transferred-the-process-of-learning-and-inference-of-ai-models-to-the-cloud/.

ДРУГИЕ СТРАНЫ — 5 примеров

6. Delivery Hero — выявление мошенничества с ваучерами. Автоматические проверки и выпуск моделей позволяют поддерживать разные страны одним процессом. Компания и Google Cloud сообщают о сокращении цикла работы до четырёх часов и снижении мошенничества на 70%; это их собственные данные. Источник: https://cloud.google.com/blog/products/ai-machine-learning/delivery-hero-takes-on-voucher-fraud-with-google-cloud-ai.

7. Uber — прогноз времени прибытия. Модель уточняет ETA с учётом трафика и поездки; платформа Michelangelo помогает регулярно переобучать её и запускать обновления. Польза — поддерживать актуальный прогноз в реальном сервисе, а не оставлять модель одноразовым экспериментом. Источник: https://www.uber.com/blog/deepeta-how-uber-predicts-arrival-times/.

8. Airbnb — рекомендации жилья. Новые действия пользователя обновляют данные модели за секунды, а не за день-два. Airbnb сообщает, что более свежие рекомендации дали небольшой, но измеримый прирост бронирований без отмен. MLOps здесь помогает безопасно обновлять модель и проверять эффект на пользователях. Источник: https://airbnb.tech/ai-ml/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon/.

9. Netflix — персональные рекомендации. Общая система выбирает нужную версию модели и может постепенно направлять на неё трафик, проверяя работу до полного запуска. Netflix описывает масштаб около миллиона запросов в секунду. MLOps даёт команде безопасный способ обновлять рекомендации без отдельных механизмов для каждого продукта. Источник: https://netflixtechblog.com/state-of-routing-in-model-serving-16e22fe18741.

10. Lloyds Banking Group — модели в банке. Общая платформа позволила перенести сотни моделей и расширить число экспериментов; опубликованный кейс сообщает, что проверка дохода для ипотеки сократилась с дней до секунд. Здесь MLOps помогает многим командам работать в одной управляемой среде. Источник: https://cloud.google.com/customers/lloydsbankinggroup.

Короткий вывод: во всех примерах MLOps помогает не только создать модель, но и довести её до реальной работы — обновлять без хаоса, замечать проблемы и понимать, приносит ли она пользу.`});
 chrome(s,14,"13   /   С ЧЕГО НАЧАТЬ В ПОНЕДЕЛЬНИК"); addHeroText(s,"Сначала один контур.\nПотом — платформа.","Не покупайте оркестратор до того, как определили проверяемые входы и выходы."); stage(s,"finale",{rot:[9,-24,0],caption:"одна петля · один владелец · один откат",capY:6.22});
 const checks=[["01","ID + lineage","Связать модель с данными и кодом.",C.cyan],["02","DATA GATE","Остановить плохой вход до обучения.",C.lime],["03","QUALITY GATE","Сравнить кандидата с champion.",C.gold],["04","ROLLBACK","Проверить возврат на практике.",C.coral]];
 checks.forEach(([n,h,d,col],i)=>{
  const x=L+(i%2)*3.62,y=2.48+Math.floor(i/2)*1.18;
  s.text(n,{x,y,w:.46,h:.34,font:"head",size:19,color:col});
  s.text(h,{x:x+.52,y:y+.01,w:2.75,h:.22,size:10.5,bold:true,color:C.white,charSpacing:.8});
  s.text(d,{x:x+.52,y:y+.31,w:2.85,h:.48,size:9.2,color:C.muted,lineSpacingMultiple:1.02});
 });
 callout(s,"ФИНАЛЬНЫЙ ВОПРОС","Какой сигнал заставит команду изменить модель — и как вы докажете, что новая версия безопаснее?",{y:5.23,h:.91,size:12});
 s.text("DATA → MODEL → DECISION → FEEDBACK",{x:L,y:6.43,w:7,h:.20,size:9.2,bold:true,color:C.cyan,charSpacing:1.4});
 s.text("Зрелость: ручной цикл → continuous training → CI/CD ML-пайплайна",{x:L,y:6.73,w:7.0,h:.18,size:8.1,color:C.muted,charSpacing:.35}); slides.push(s);
}

// Persistent off-canvas models allow PowerPoint Morph to move exhibits between scenes.
for(let i=0;i<slides.length;i++){
 const cur=slides[i].hero,nxt=slides[i+1]?.hero,prev=slides[i-1]?.hero;
 // If the same exhibit is on both sides of a slide, keep one ghost only; it morphs from the prior scene.
 if(nxt&&cur.key!==nxt.key&&(!prev||prev.key!==nxt.key)) slides[i].model(nxt.key,{x:W+.8,y:nxt.y+.25,s:nxt.s,rot:[nxt.rot[0],nxt.rot[1]+75,nxt.rot[2]],name:`!!m-${nxt.key}`,ghost:true});
 if(cur&&slides[i+1]&&cur.key!==slides[i+1].hero.key) slides[i+1].model(cur.key,{x:-cur.s-.8,y:cur.y+.25,s:cur.s,rot:[cur.rot[0],cur.rot[1]-75,cur.rot[2]],name:`!!m-${cur.key}`,ghost:true});
}

const MODELS=path.join(__dirname,"models");
function prepareModels(){
 const env={...process.env,GLB_DIR:path.join(MODELS,"glb"),LD_LIBRARY_PATH:[process.env.BLENDER_LIBS||"/tmp/bstub",process.env.LD_LIBRARY_PATH||""].join(":")};
 const keys=[...new Set(slides.flatMap(s=>s.els.filter(e=>e.t==="model").map(e=>e.key)))];
 const missing=keys.filter(k=>!fs.existsSync(path.join(MODELS,"glb",k+".glb")));
 if(missing.length)execSync(`python3 ${path.join(MODELS,"make_models.py")} ${missing.join(" ")}`,{stdio:"inherit",env});
 fs.mkdirSync(path.join(MODELS,"rasters"),{recursive:true});
 const jobs=[];let n=0;
 for(const s of slides)for(const e of s.els){if(e.t!=="model")continue;e.id=`m${++n}`;
  if(e.ghost){e.raster=A("clear.png");continue;}
  const px=process.env.FAST?360:(e.px||680), glb=fs.readFileSync(path.join(MODELS,"glb",e.key+".glb"));
  const hash=crypto.createHash("md5").update(glb).update(JSON.stringify([e.rot,px,3])).digest("hex").slice(0,10);
  e.raster=path.join(MODELS,"rasters",`${e.key}-${hash}.png`);
  if(!fs.existsSync(e.raster)&&!jobs.some(j=>j.out===e.raster))jobs.push({key:e.key,rot:e.rot,px,out:e.raster});
 }
 if(jobs.length){console.log(`Rendering ${jobs.length} MLOps model posters…`);const jf=path.join(MODELS,"rasters","_jobs.json");fs.writeFileSync(jf,JSON.stringify(jobs));execSync(`python3 ${path.join(SCH,"models","render.py")} ${jf}`,{stdio:"inherit",env:{...env,SAMPLES:process.env.FAST?"12":"36"}});fs.unlinkSync(jf);}
 if(!process.env.FAST){
  const used=new Set(slides.flatMap(s=>s.els.filter(e=>e.t==="model").map(e=>path.basename(e.raster))));
  for(const f of fs.readdirSync(path.join(MODELS,"rasters")))if(f.endsWith(".png")&&!used.has(f))fs.unlinkSync(path.join(MODELS,"rasters",f));
 }
}
async function main(){
 fs.mkdirSync(OUT,{recursive:true}); prepareModels();
 const pptxgen=req("pptxgenjs"),JSZip=req("jszip"),pres=new pptxgen();
 pres.layout="LAYOUT_WIDE"; pres.title="MLOps: управление жизненным циклом ML-моделей в больших данных";
 pres.author="MyWorkAiBrain"; pres.subject="Data → train → registry → serving → monitoring → retraining";
 toPptx(pres,slides);const buf=await pres.write({outputType:"nodebuffer"});const zip=await JSZip.loadAsync(buf);
 await injectModels(zip,slides,path.join(MODELS,"glb"));await injectTiming(zip,slides);await dedupeMedia(zip);
 const out=path.join(OUT,"mlops-3d-presentation.pptx");fs.writeFileSync(out,await zip.generateAsync({type:"nodebuffer",compression:"DEFLATE",compressionOptions:{level:8}}));
 console.log("wrote",out,(fs.statSync(out).size/1e6).toFixed(1)+" MB",slides.length,"slides"); writeScript();
 if(process.argv.includes("--preview"))await preview();
}
const HEADS=["Модель живёт в цикле","Модель — сервис с памятью","Контур управления","Big Data и временная шкала","Run оставляет цифровой след","Кандидат против champion","Registry помнит решения","Serving по SLA","Canary с ограниченным риском","API up не значит model OK","Retraining с защитой","AI-агенты под контролем","Три задачи, три статуса проверки","Сначала один контур"];
function writeScript(){let md="# Текст выступления к презентации «MLOps: модель живёт в цикле»\n\n**Формат:** 14 слайдов, ориентир 10–12 минут. Заметки докладчика ниже продублированы в `.pptx`. Все схемы отрисованы кодом, а 3D-экспонаты смоделированы специально для этого проекта.\n";
 slides.forEach((s,i)=>md+=`\n## ${String(i+1).padStart(2,"0")} — ${HEADS[i]}\n\n${s.notes.trim()}\n`);
 fs.writeFileSync(path.join(OUT,"mlops-presentation-script.md"),md);
}
async function preview(){
 const fonts=path.join(SCH,"node_modules/@fontsource"),pages=toHtml(slides,path.join(__dirname,"assets"),fonts),dir=path.join(__dirname,"preview");fs.mkdirSync(dir,{recursive:true});
 const chromiumMod=req("@sparticuz/chromium"),chromium=chromiumMod.default||chromiumMod,puppeteer=req("puppeteer-core");
 if(!fs.existsSync("/tmp/al/lib/libnspr4.so")){const zlib=require("zlib");fs.mkdirSync("/tmp/al",{recursive:true});const f=req.resolve("@sparticuz/chromium").replace(/build\/.*$/,"bin/al2023.tar.br");fs.writeFileSync("/tmp/al/al.tar",zlib.brotliDecompressSync(fs.readFileSync(f)));execSync("tar xf al.tar",{cwd:"/tmp/al"});}
 process.env.LD_LIBRARY_PATH=(process.env.LD_LIBRARY_PATH||"")+":/tmp/al/lib";
 const browser=await puppeteer.launch({args:[...chromium.args,"--allow-file-access-from-files"],executablePath:await chromium.executablePath(),headless:true});
 const page=await browser.newPage();await page.setViewport({width:1920,height:1080});
 const only=process.argv.find(a=>a.startsWith("--only=")),want=only?only.slice(7).split(",").map(Number):null;
 for(let i=0;i<pages.length;i++){if(want&&!want.includes(i+1))continue;const f=path.join(dir,`slide-${String(i+1).padStart(2,"0")}.html`);fs.writeFileSync(f,pages[i]);await page.goto("file://"+f,{waitUntil:"networkidle0"});await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:f.replace(".html",".png")});fs.unlinkSync(f);}
 await browser.close();console.log("previews ->",dir);
}
main().catch(e=>{console.error(e);process.exit(1);});
