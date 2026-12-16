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
const W=13.333,H=7.5,L=.78,R=12.55,CW=R-L,N=17;
const slides=[];
const run=(text,o={})=>({text,options:o});
const br=(text,o={})=>({text,options:{...o,breakLine:true}});
const label=(s,t,x,y,w=6,color=C.cyan)=>s.text(t,{x,y,w,h:.22,size:9.6,bold:true,color,charSpacing:1.6});
const title=(s,t,o={})=>s.text(t,{x:o.x??L,y:o.y??1.04,w:o.w??7.15,h:o.h??1.05,font:"head",size:o.size??32,color:C.white,lineSpacingMultiple:.95,name:"!!title"});
function chrome(s,i,kicker){
  s.bg=C.bg; s.img(A("stage-bg.jpg"),{x:0,y:0,w:W,h:H,name:"Background"});
  s.line({x1:L,y1:.43,x2:R,y2:.43,color:"FFFFFF",lineT:88,width:.65,name:"!!track"});
  const px=L+CW*(i-1)/(N-1);
  if(i>1)s.rect({x:L,y:.415,w:px-L,h:.03,fill:C.cyan,name:"!!progress"});
  s.rect({x:px-.07,y:.36,w:.14,h:.14,shape:"ellipse",fill:i===N?C.lime:C.cyan,name:"!!progress-dot"});
  s.text("КАК УСТРОЕНА МОДЕЛЬ     /     MLOPS",{x:L,y:.57,w:5.5,h:.20,size:9.2,bold:true,color:C.muted,charSpacing:1.2,name:"!!masthead"});
  if(kicker) label(s,kicker,L, .84,7,C.lime);
  s.line({x1:L,y1:7.06,x2:R,y2:7.06,color:"FFFFFF",lineT:90,width:.65,name:"!!footline"});
  s.text("ПУТЬ МОДЕЛИ   ·   ДАННЫЕ → ПРОГНОЗ → ПРОВЕРКА → ОБРАТНАЯ СВЯЗЬ",{x:L,y:7.15,w:8,h:.18,size:8.4,color:C.faint,charSpacing:.75,name:"!!footer"});
  s.text(`${String(i).padStart(2,"0")}  /  ${N}`,{x:R-1,y:7.13,w:1,h:.2,size:9,color:C.muted,align:"right",charSpacing:1.2,name:"!!page"});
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
  s.text(tag.toUpperCase(),{x:x+.18,y:y+.10,w:w-.36,h:.17,size:9,bold:true,color,charSpacing:1.2});
  s.text(text,{x:x+.18,y:y+.31,w:w-.36,h:h-.35,size,color:C.white,font:"head",italic:true,lineSpacingMultiple:1.02,valign:"middle"});
}
function rows(s,items,{x=L,y=2.37,w=7.1,step=.75,head=13.2,sub=10.8,accent=C.cyan}={}){
  items.forEach(([h,d],i)=>{
    const yy=y+i*step;
    s.rect({x,y:yy+.02,w:.29,h:.29,shape:"ellipse",fill:C.panel2,line:accent,lineT:25,lineW:.85});
    s.text(String(i+1).padStart(2,"0"),{x,y:yy+.065,w:.29,h:.16,size:8.6,bold:true,color:accent,align:"center",valign:"middle"});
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

// 01 — one familiar story makes the lifecycle problem concrete.
{
 const s=new Slide({notes:`У Маши семь минут до пары. Она заходит за капучино, а у стойки уже очередь. План обещал 70 чашек; после большой лекции спросил весь поток — нужно около 100. Числа учебные, но ситуация знакома: план был разумным, а день пошёл иначе.

Как думаете, где искать причину: в данных, самой модели или запасах? Дайте аудитории несколько секунд ответить. Мы проследим за этой историей до конца.

MLOps — Machine Learning Operations: практика запуска и поддержки моделей машинного обучения. Проще говоря, это всё, что помогает превратить прогноз на ноутбуке в полезный сервис и вовремя заметить, когда он перестал помогать.`});
 chrome(s,1,"УЧЕБНЫЙ СЦЕНАРИЙ · СТОЛОВАЯ");
 stage(s,"cafe",{x:7.55,y:1.08,size:4.65,rot:[8,-22,-5],caption:"прогноз → бариста → реальный спрос",capY:6.25,px:820});
 s.text("MLOps: как довести прогноз\nдо реальной работы",{x:L,y:1.18,w:6.65,h:.86,font:"head",size:20.5,bold:true,color:C.cyan,lineSpacingMultiple:.98,name:"!!title-topic"});
 s.text("MLOps — Machine Learning Operations: запуск и поддержка моделей машинного обучения.",{x:L,y:2.05,w:6.7,h:.25,size:9.2,color:C.muted});
 s.text("Маша спешит на пару.\nКофе уже закончился.",{x:L,y:2.36,w:6.7,h:1.12,font:"head",size:30,color:C.white,lineSpacingMultiple:.94,name:"!!story-hook"});
 s.text("У стойки Дима-бариста, очередь и вопрос: почему прогноз промахнулся?",{x:L,y:3.45,w:6.35,h:.55,size:15.1,color:C.lime,font:"head",lineSpacingMultiple:1.0});
 const tags=[["ДАННЫЕ?",C.cyan],["МОДЕЛЬ?",C.gold],["ЗАПАСЫ?",C.coral]];
 tags.forEach(([t,col],i)=>{
  const x=L+i*2.12;
  s.rect({x,y:4.25,w:1.92,h:.54,fill:C.panel,line:col,lineT:42,lineW:.8,radius:.12});
  s.text(t,{x:x+.08,y:4.42,w:1.76,h:.18,size:10.2,bold:true,color:col,align:"center",charSpacing:.8});
 });
 callout(s,"ВОПРОС","Как сделать так, чтобы прогноз помог бариста — не только красиво выглядел в ноутбуке?",{y:5.10,w:6.62,h:1.00,color:C.lime,size:12.7}); slides.push(s);
}
// 02 — good offline predictions can become stale in a changing world.
{
 const s=new Slide({notes:`На графике до четверга прогноз почти совпадает с продажами. В пятницу спрос резко растёт, а модель продолжает ждать обычный день. Планировали 70 чашек, а понадобилось около 100: тридцати гостям не хватило кофе или пришлось выбрать другое.

Это не обязательно значит, что модель «плохая». Возможно, ей не передали расписание лекций; возможно, данные о продажах пришли поздно. Важно заметить разницу и понять её причину. Поэтому модель проверяют не только перед запуском: после запуска тоже нужно сравнивать прогноз с тем, что происходит на самом деле.`});
 chrome(s,2,"ПРОБЛЕМА · МИР МЕНЯЕТСЯ БЫСТРЕЕ КОДА");
 addHeroText(s,"Спрос изменился.\nПрогноз не заметил.","На тесте всё выглядело хорошо — а в новой ситуации модель отстала.");
 s.text("КОФЕ ДО ПЕРВОЙ ПАРЫ · УЧЕБНЫЕ ДАННЫЕ",{x:L,y:2.39,w:6.95,h:.18,size:9.3,bold:true,color:C.gold,charSpacing:.55});
 const x=L,y=2.68,w=6.95,h=2.35;
 s.rect({x,y,w,h,fill:C.panel,fillT:4,line:"FFFFFF",lineT:88,lineW:.6,radius:.07});
 const cx0=x+.58,cy0=y+.26,cw=6.05,ch=1.56;
 for(let i=0;i<4;i++)s.line({x1:cx0,y1:cy0+i*ch/3,x2:cx0+cw,y2:cy0+i*ch/3,color:"FFFFFF",lineT:90,width:.5});
 s.line({x1:cx0,y1:cy0,x2:cx0,y2:cy0+ch,color:C.muted,lineT:20,width:.8});
 const pred=[.75,.69,.60,.57,.54,.51],actual=[.76,.68,.61,.58,.77,.91];
 const px=pred.map((_,i)=>cx0+i*cw/(pred.length-1));
 const py=v=>cy0+(1-v)*ch;
 for(let i=0;i<pred.length-1;i++){
  s.line({x1:px[i],y1:py(pred[i]),x2:px[i+1],y2:py(pred[i+1]),color:C.cyan,width:2.2});
  s.line({x1:px[i],y1:py(actual[i]),x2:px[i+1],y2:py(actual[i+1]),color:i>=3?C.coral:C.gold,width:2.2});
 }
 px.forEach((xx,i)=>{
  s.rect({x:xx-.045,y:py(pred[i])-.045,w:.09,h:.09,shape:"ellipse",fill:C.cyan});
  s.rect({x:xx-.045,y:py(actual[i])-.045,w:.09,h:.09,shape:"ellipse",fill:i>=4?C.coral:C.gold});
 });
 ["Пн","Вт","Ср","Чт","Пт","Сб"].forEach((d,i)=>s.text(d,{x:px[i]-.18,y:cy0+ch+.04,w:.36,h:.16,size:8.8,color:C.muted,align:"center"}));
 s.text("больше спроса",{x:cx0,y:cy0-.18,w:1.35,h:.16,size:9,color:C.faint});
 s.line({x1:x+.25,y1:y+2.25,x2:x+.47,y2:y+2.25,color:C.cyan,width:2});s.text("прогноз",{x:x+.55,y:y+2.17,w:.82,h:.15,size:9.0,color:C.white});
 s.line({x1:x+1.45,y1:y+2.25,x2:x+1.67,y2:y+2.25,color:C.gold,width:2});s.text("факт",{x:x+1.76,y:y+2.17,w:.54,h:.15,size:9.0,color:C.white});
 s.text("Схема для объяснения — данные условные",{x:x+4.35,y:y+2.17,w:2.35,h:.15,size:8.3,color:C.faint,italic:true,align:"right"});
 s.rect({x:L,y:5.14,w:6.95,h:.27,fill:C.panel2,line:C.gold,lineT:60,lineW:.6,radius:.06});
 s.text("УЧЕБНЫЙ ПРИМЕР · план 70 чашек → спрос 100 → не хватило 30",{x:L+.14,y:5.21,w:6.67,h:.13,size:9.1,bold:true,color:C.gold,align:"center"});
 stage(s,"forecast",{x:8.35,y:2.05,size:3.8,rot:[8,-29,-4],caption:"слежение за фактом и прогнозом",capY:6.10,px:740});
 callout(s,"ГЛАВНОЕ","Качество модели нужно проверять и после запуска.",{y:5.58,w:6.95,h:.64,color:C.lime,size:12}); slides.push(s);
}
// 03 — lifecycle in everyday Russian, with each abbreviation spelled out.
{
 const s=new Slide({notes:`У модели есть пять простых шагов: собрать данные, проверить их, обучить версию, сравнить её с рабочей и следить за результатом. MLOps помогает делать эти шаги повторяемо, а не держать всё в чьём-то ноутбуке.

На слайде ещё три термина. CI — Continuous Integration, «непрерывная интеграция»: каждое изменение кода автоматически проверяют. CD — Continuous Delivery / Deployment, «доставка / развёртывание»: проверенное обновление готовят к запуску; запуск может подтвердить человек или пройти автоматически. CT — Continuous Training, «непрерывное обучение»: модель переобучают, когда для этого есть причина или новые данные. «Непрерывное» не значит каждую секунду.

Для одного кафе это может быть журнал запусков и несколько проверок, а не дорогая платформа.`});
 chrome(s,3,"КАРТА · ОТ ДАННЫХ ДО РАБОЧЕГО СЕРВИСА");
 title(s,"Пять шагов: от данных\nдо полезного прогноза",{w:9.8,size:30});
 s.text("Сначала проверяем, потом доверяем модели решение о закупке.",{x:L,y:2.03,w:9.55,h:.28,size:11.5,color:C.muted});
 stage(s,"lifecycle",{x:10.98,y:.59,size:1.30,rot:[10,-22,0],caption:"",px:500});
 const steps=[["01","Собираем","Продажи, расписание пар и меню.",C.cyan],["02","Проверяем","Все ли записи на месте и свежие.",C.teal],["03","Обучаем","Новая версия ищет закономерности.",C.gold],["04","Сравниваем","Лучше ли она той, что уже работает?",C.lime],["05","Наблюдаем","Помогает ли прогноз в реальной смене?",C.coral]];
 steps.forEach(([n,h,d,col],i)=>{const yy=2.42+i*.49;s.rect({x:L,y:yy,w:11.75,h:.43,fill:C.panel,line:col,lineT:68,lineW:.65,radius:.06});s.rect({x:L+.12,y:yy+.075,w:.29,h:.28,shape:"ellipse",fill:col,fillT:8,line:col,lineW:.6});s.text(n,{x:L+.12,y:yy+.155,w:.29,h:.11,size:8.2,bold:true,color:C.white,align:"center"});s.text(h,{x:L+.58,y:yy+.105,w:2.10,h:.19,size:11.2,bold:true,color:C.white});s.text(d,{x:L+2.80,y:yy+.105,w:8.70,h:.19,size:10.4,color:C.muted});});
 const ops=[["CI · Continuous Integration","Непрерывная интеграция","Автоматически проверяем новый код и данные.",C.cyan],["CD · Continuous Delivery / Deployment","Доставка / развёртывание","Готовим обновление; запуск — вручную или автоматически.",C.lime],["CT · Continuous Training","Непрерывное обучение","Переобучаем модель, если появились новые данные.",C.gold]];
 ops.forEach(([term,ru,body,col],i)=>{const xx=L+i*3.96;s.rect({x:xx,y:5.02,w:3.78,h:1.38,fill:C.panel,line:col,lineT:55,lineW:.7,radius:.06});s.text(term,{x:xx+.15,y:5.15,w:3.48,h:.23,size:i===1?8.8:9.4,bold:true,color:col});s.text(ru,{x:xx+.15,y:5.49,w:3.48,h:.22,size:10.4,bold:true,color:C.white});s.text(body,{x:xx+.15,y:5.84,w:3.46,h:.42,size:9.6,color:C.muted,lineSpacingMultiple:1.0});});
 s.text("Автоматизируем повторяющееся; решение о риске остаётся за людьми.",{x:L,y:6.58,w:11.75,h:.18,size:9.3,color:C.faint,italic:true,align:"center"}); slides.push(s);
}
// 04 — point-in-time data and leakage.
{
 const s=new Slide({notes:`В восемь утра Дима решает, сколько молока заказать. Продажи в 9:10 он ещё не знает. Если включить будущие продажи в данные для обучения, модель как будто угадает ответ — но только потому, что ей подсказали.

Это называется утечкой данных. «Признак» — любая подсказка модели: день недели, погода или продажи прошлых дней. Важно, чтобы такая информация действительно была доступна в момент прогноза.

Есть два времени: когда событие случилось и когда запись о нём дошла до системы. Их часто называют event time и arrival time. Например, заказ сделали в 8:05, а интернет-магазин передал его в систему в 8:12. Для честной проверки нужно восстановить, что модель могла знать именно в 8:05.`});
 chrome(s,4,"ДАННЫЕ · НЕ ПОДСКАЗЫВАЙТЕ МОДЕЛИ ОТВЕТ");
 addHeroText(s,"Модель должна знать\nтолько прошлое","Событие уже случилось, но система ещё не знает об этом.");
 const x=L,y=2.58,w=6.95;
 s.line({x1:x+.32,y1:y+1.33,x2:x+6.58,y2:y+1.33,color:C.muted,width:1.4});
 const events=[
  ["08:00","Расписание","Известно заранее",C.cyan],
  ["08:05","План кофе","Прогноз строим сейчас",C.lime],
  ["09:10","Продажи","Итог узнаем позже",C.coral],
 ];
 events.forEach(([time,head,body,col],i)=>{
  const xx=x+.55+i*2.70;
  s.rect({x:xx-.07,y:y+1.24,w:.18,h:.18,shape:"ellipse",fill:col,line:col,lineW:1});
  s.text(time,{x:xx-.35,y:y+.20,w:1.10,h:.23,size:12,bold:true,color:col,align:"center"});
  s.text(head,{x:xx-.55,y:y+.52,w:1.48,h:.25,size:13,bold:true,color:C.white,align:"center"});
  s.text(body,{x:xx-.73,y:y+1.57,w:1.86,h:.58,size:9.5,color:C.muted,align:"center",lineSpacingMultiple:1.02});
 });
 s.rect({x:x+.06,y:y+2.39,w:6.82,h:.43,fill:C.panel,line:C.coral,lineT:50,lineW:.7,radius:.06});
 s.text("Продажи в 09:10 нельзя подмешивать в план, сделанный в 08:05.",{x:x+.22,y:y+2.52,w:6.50,h:.19,size:10.2,bold:true,color:C.white,align:"center"});
 stage(s,"timeline",{x:8.58,y:2.10,size:3.55,rot:[8,-24,0],caption:"временная метка решает всё",capY:6.02,px:700});
 callout(s,"ПОМНИТЕ","Обучение должно видеть ту же информацию, что была доступна в момент реального решения.",{y:5.77,w:6.95,h:.68,color:C.gold,size:10.9}); slides.push(s);
}
// 05 — run manifest, made concrete and readable.
{
 const s=new Slide({notes:`Чтобы повторить удачный результат, мало сохранить файл модели. Нужно записать, какие данные, код, настройки и версии библиотек использовали.

Один запуск обучения называют run. Его паспорт, или run manifest, хранит эту историю. Сама сохранённая модель — артефакт: результат конкретного запуска. Если изменить сразу данные, код и настройки, будет непонятно, что именно улучшило прогноз. Поэтому полезно менять по одному и сравнивать.

В кафе это похоже на рецепт: сорт зерна, помол и граммовка. Если записать рецепт, другой бариста сможет повторить напиток. В машинном обучении такая запись помогает понять, почему новая версия стала точнее — или, наоборот, начала ошибаться.`});
 chrome(s,5,"ВОСПРОИЗВОДИМОСТЬ · ПАСПОРТ ЭКСПЕРИМЕНТА");
 addHeroText(s,"Не «я запускал ноутбук».\nА вот точный рецепт.","Сохраняем всё, что нужно, чтобы понять и повторить результат.");
 stage(s,"runbook",{x:8.63,y:2.05,size:3.45,rot:[10,-28,0],caption:"данные · настройки · версия · результат",capY:6.05,px:720});
 const x=L,y=2.48,w=7.0,row=.47;
 const fields=[["ДАННЫЕ","какой период продаж загрузили?",C.cyan],["КОД","какая версия программы?",C.teal],["НАСТРОЙКИ","что задали обучению?",C.gold],["СРЕДА","какие библиотеки и версии?",C.blue],["ПРОВЕРКА","какие метрики и ограничения?",C.lime],["МОДЕЛЬ","какой файл модели запустили?",C.coral]];
 fields.forEach(([a,b,col],i)=>{
  const yy=y+i*row;
  s.rect({x,y:yy,w,h:.38,fill:C.panel,fillT:5,line:col,lineT:78,lineW:.6,radius:.045});
  s.text(a,{x:x+.14,y:yy+.11,w:1.28,h:.17,size:9.4,bold:true,color:col});
  s.text(b,{x:x+1.48,y:yy+.11,w:w-1.65,h:.18,size:10.1,color:C.white});
 });
 callout(s,"ЗАЧЕМ?","Чтобы не гадать, почему новая версия изменилась.",{y:5.58,w:7.0,h:.68,color:C.lime,size:12.2}); slides.push(s);
}
// 06 — an audience vote and a full-width café decision table.
{
 const s=new Slide({notes:`Выберите: выпустить v4 или оставить v3? Все цифры придуманы для этого примера. Средняя ошибка v4 ниже: 10% вместо 12%. Но в дни мероприятий она выше: 31% вместо 18%. А ответ чуть медленнее: 68 миллисекунд вместо 65.

Посмотрите на вторую строку: именно в длинную очередь новая версия ошибается чаще. А время ответа показано для 95 из 100 запросов — то есть почти все ответы укладываются в это время; самые редкие медленные запросы здесь не описаны.

Я бы пока оставил v3 и разобрал ошибки в дни мероприятий. Среднее — полезная метрика, но она может скрыть важный случай. Что выбрали бы вы? Выслушайте пару ответов и подчеркните: решение зависит от цены ошибки, а не от одной красивой цифры.`});
 chrome(s,6,"ПРОВЕРКА · НЕ ВЫПУСКАЕМ ПО ОДНОЙ ЦИФРЕ");
 title(s,"Среднее лучше.\nА перед парой — хуже?",{w:9.4,size:31});
 s.text("Пятница, лекция заканчивается: выпускаем новую модель или бережём очередь?",{x:L,y:2.04,w:9.70,h:.28,size:11.2,color:C.muted});
 stage(s,"quality",{x:10.72,y:.48,size:1.58,rot:[9,-26,0],caption:"",px:500});
 s.text("УЧЕБНЫЙ ПРИМЕР · значения вымышлены · сначала выберите, что бы сделали вы",{x:L,y:2.48,w:11.70,h:.20,size:9.6,bold:true,color:C.gold,charSpacing:.25});
 const tx=L,ty=2.79,tw=11.75;
 s.rect({x:tx,y:ty,w:tw,h:.46,fill:C.panel2,line:C.cyan,lineT:45,lineW:.65,radius:.05});
 [["ПОКАЗАТЕЛЬ",.16,3.0],["v3 · СЕЙЧАС",3.36,1.38],["v4 · КАНДИДАТ",4.94,1.50],["ЧТО ЭТО ЗНАЧИТ ДЛЯ КАФЕ",6.65,4.88]].forEach(([t,dx,ww],i)=>s.text(t,{x:tx+dx,y:ty+.14,w:ww,h:.16,size:10.0,bold:true,color:C.cyan,charSpacing:.22,align:i===1||i===2?"center":"left"}));
 const compare=[["Средняя ошибка прогноза","12%","10%","Лучше в среднем — хороший сигнал.",C.lime],["Ошибка в дни мероприятий","18%","31%","Хуже именно тогда, когда очередь длиннее.",C.coral],["Время ответа в 95 из 100 запросов","65 мс","68 мс","Немного медленнее; сверить с лимитом сервиса.",C.gold]];
 compare.forEach(([metric,a,b,why,col],i)=>{const yy=ty+.54+i*.61;if(i%2===0)s.rect({x:tx,y:yy-.02,w:tw,h:.56,fill:C.panel,fillT:3,line:"FFFFFF",lineT:100,lineW:0,radius:.035});else s.line({x1:tx+.12,y1:yy+.54,x2:tx+tw-.12,y2:yy+.54,color:"FFFFFF",lineT:88,width:.5});s.text(metric,{x:tx+.18,y:yy+.14,w:3.00,h:.23,size:11.3,bold:true,color:C.white});s.text(a,{x:tx+3.36,y:yy+.12,w:1.38,h:.25,size:13.2,color:C.muted,align:"center"});s.text(b,{x:tx+4.94,y:yy+.12,w:1.50,h:.25,size:13.2,bold:true,color:col,align:"center"});s.text(why,{x:tx+6.65,y:yy+.11,w:4.88,h:.30,size:10.8,color:col});});
 s.rect({x:L,y:5.34,w:11.75,h:.78,fill:C.panel2,line:C.coral,lineT:48,lineW:.75,radius:.06});
 s.text("ВАШ ВЫБОР",{x:L+.18,y:5.49,w:1.45,h:.18,size:9.0,bold:true,color:C.gold,charSpacing:.4});
 s.text("Выпускать v4 прямо сейчас?",{x:L+1.62,y:5.47,w:3.43,h:.25,size:12.2,bold:true,color:C.white});
 s.line({x1:L+5.30,y1:5.47,x2:L+5.30,y2:5.99,color:"FFFFFF",lineT:78,width:.6});
 s.text("РЕШЕНИЕ В ЭТОМ ПРИМЕРЕ",{x:L+5.53,y:5.48,w:2.30,h:.18,size:9.0,bold:true,color:C.coral,charSpacing:.2});
 s.text("Пока нет: сначала разбираем ошибки в пиковые дни.",{x:L+7.85,y:5.46,w:3.66,h:.33,size:10.4,bold:true,color:C.white,lineSpacingMultiple:1.0});
 s.text("КОФЕЙНЫЙ ЭПИЗОД · план 70 чашек → спрос 100 → не хватило 30. Проверяем именно пик, не только среднее.",{x:L,y:6.28,w:11.75,h:.24,size:10.3,bold:true,color:C.gold,align:"center"}); slides.push(s);
}
// 07 — registry as the shelf of verified editions and a safe pointer.
{
 const s=new Slide({notes:`Когда версий становится несколько, нужен реестр моделей — общее место, где записаны файлы, результаты проверок и статус каждой версии. В примере v3 работает, а v4 ещё проверяют.

У рабочей версии можно назначить понятную метку — например, «сейчас используется». Иногда такую метку называют alias, то есть указателем. Если новая модель ошибается, указатель возвращают на проверенную старую. Это откат.

Главное — не затирать старую модель при каждом обновлении. Тогда команда может ответить на два простых вопроса: какая версия работает сейчас и как быстро вернуться к предыдущей? Для одного проекта хватит аккуратного каталога; большой команде может понадобиться отдельный сервис.`});
 chrome(s,7,"ВЕРСИИ · ПАМЯТЬ И ПУТЬ НАЗАД");
 addHeroText(s,"Храним версии.\nПереключаем указатель.","Модель не затирают: можно сравнить кандидатов и вернуть проверенную.");
 stage(s,"registry",{x:8.57,y:1.95,size:3.75,rot:[8,-34,0],caption:"файл модели · проверка · рабочая версия",capY:6.04,px:740});
 const versions=[["v2","архив · не используется",C.faint],["v3","проверена · работает сейчас",C.lime],["v4","кандидат · идёт проверка",C.gold]];
 versions.forEach(([v,t,col],i)=>{
  const yy=2.62+i*.80;
  s.rect({x:L,y:yy,w:7.1,h:.62,fill:i===1?C.panel2:C.panel,line:col,lineT:i===1?30:75,lineW:.75,radius:.06});
  s.text(v,{x:L+.20,y:yy+.16,w:.78,h:.24,size:15,bold:true,color:col});
  s.text(t,{x:L+1.12,y:yy+.19,w:4.70,h:.22,size:11.3,color:C.white});
  if(i===1){s.rect({x:L+5.95,y:yy+.16,w:1.03,h:.29,fill:C.lime,fillT:6,radius:.12});s.text("РАБОТАЕТ",{x:L+5.95,y:yy+.22,w:1.03,h:.12,size:7.0,bold:true,color:C.ink,align:"center",charSpacing:.2});}
 });
 s.text("Если v4 хуже — вернуть рабочую метку на v3.",{x:L,y:5.25,w:7.1,h:.31,size:13,bold:true,color:C.white,font:"head"});
 callout(s,"ОТКАТ","Вернуться к проверенной версии — обычно быстрее и безопаснее, чем срочно переобучать.",{y:5.77,w:7.1,h:.65,color:C.coral,size:10.8}); slides.push(s);
}
// 08 — choose the serving pattern by how quickly the product needs an answer.
{
 const s=new Slide({notes:`Прогноз можно считать тремя способами. Пакетно — один раз в день: например, сколько зерна заказать завтра. Это просто и дёшево, но прогноз не обновится сразу после изменения расписания.

Онлайн — в ответ на запрос: Маша спрашивает приложение о времени ожидания и получает ответ сразу. Потоком — после каждого события: заказали латте, система обновила остаток. Такую обработку называют streaming, или потоковой.

Это три варианта выдачи прогноза, а не шкала «плохо — хорошо». Чем свежее ответ, тем чаще и сложнее работает система. Выбирать стоит по задаче: нужен ли ответ прямо сейчас и оправдывает ли это расходы на поддержку.`});
 chrome(s,8,"ЗАПУСК · КАК МОДЕЛЬ ОТВЕЧАЕТ ПРОДУКТУ");
 addHeroText(s,"Три способа получить\nпрогноз — выбери свой.","Решает потребность продукта: заранее, сразу или по событию.");
 stage(s,"serving",{x:8.70,y:2.02,size:3.55,rot:[8,-25,0],caption:"выбор зависит от нужной скорости",capY:6.02,px:730});
 const items=[
  ["ПАКЕТОМ","План раз в день","Сколько зерна заказать завтра","Проще и дешевле; результат стареет до следующего запуска.",C.cyan],
  ["СРАЗУ","Ответ на запрос","Что показать Маше прямо сейчас?","Свежо для пользователя; важна короткая задержка ответа.",C.lime],
  ["ПОТОКОМ","На каждое событие","Продали латте — обновили остаток","Быстрая реакция; сложнее разбирать задержанные и повторные события.",C.coral],
 ];
 items.forEach(([a,b,d,trade,col],i)=>{
  const yy=2.53+i*.93;
  s.rect({x:L,y:yy,w:7.05,h:.78,fill:C.panel,line:col,lineT:72,lineW:.72,radius:.06});
  s.text(a,{x:L+.15,y:yy+.14,w:1.22,h:.20,size:9.8,bold:true,color:col,charSpacing:.4});
  s.text(b,{x:L+1.48,y:yy+.11,w:2.02,h:.25,size:11.0,bold:true,color:C.white});
  s.text(d,{x:L+3.62,y:yy+.10,w:3.23,h:.22,size:10,bold:true,color:C.white});
  s.text(trade,{x:L+3.62,y:yy+.40,w:3.23,h:.25,size:9,color:C.muted,lineSpacingMultiple:1.0});
 });
 callout(s,"ПРАВИЛО","Способ расчёта выбираем по тому, как быстро человеку нужен прогноз.",{y:5.55,w:7.05,h:.73,color:C.lime,size:11.2}); slides.push(s);
}
// 09 — safe deployment: shadow, limited traffic, then promote.
{
 const s=new Slide({notes:`Новая версия хорошо показала себя на тесте. Но не стоит сразу переключать на неё все кафе. Сначала запускают её в «тени»: старая модель продолжает отвечать людям, а новая получает те же запросы и считает параллельно. Её ответ сравнивают, но пользователю пока не показывают.

Затем можно дать новой версии небольшую долю запросов. Такой осторожный запуск называют canary — «канареечным». Если всё в порядке, долю постепенно увеличивают. Если прогнозы портятся или ответы тормозят, тест останавливают и возвращают старую версию.

До запуска договоритесь, кто следит за результатом, что считается проблемой и как выполнить откат. Универсального процента трафика нет: размер теста зависит от риска и числа пользователей.`});
 chrome(s,9,"ВЫПУСК · СНАЧАЛА МАЛЕНЬКИЙ РИСК");
 addHeroText(s,"Не переключай всех\nодним нажатием.","Сначала сравни в тени, затем дай немного трафика, потом решай.");
 stage(s,"canary",{x:8.53,y:1.99,size:3.70,rot:[8,-26,0],caption:"наблюдаем → расширяем или откатываем",capY:6.04,px:740});
 const phases=[["1","ТЕНЬ","Модель считает, но ответ не видит пользователь.",C.cyan],["2","ЧАСТЬ ТРАФИКА","Пробуем на ограниченной группе запросов.",C.gold],["3","ВСЕМ","Расширяем запуск, если проверки зелёные.",C.lime]];
 phases.forEach(([n,h,d,col],i)=>{
  const yy=2.52+i*.90;
  s.rect({x:L,y:yy,w:7.10,h:.72,fill:C.panel,line:col,lineT:70,lineW:.75,radius:.06});
  s.text(n,{x:L+.17,y:yy+.20,w:.28,h:.22,size:14,bold:true,color:col,align:"center"});
  s.text(h,{x:L+.64,y:yy+.12,w:2.0,h:.22,size:10,bold:true,color:col,charSpacing:.6});
  s.text(d,{x:L+2.50,y:yy+.12,w:4.35,h:.39,size:9.5,color:C.white,lineSpacingMultiple:1.0});
 });
 callout(s,"АВАРИЙНЫЙ ПЛАН","До запуска договорись: что считаем проблемой и как быстро вернуться назад.",{y:5.47,w:7.10,h:.74,color:C.coral,size:10.8}); slides.push(s);
}
// 10 — monitor model usefulness, not only server health.
{
 const s=new Slide({notes:`Допустим, приложение открывается быстро и не показывает ошибок. Но датчик кофемашины сломался: система считает, что молоко ещё есть, а Дима уже отменяет заказы. Сервер работает, а для гостя услуга не работает.

Поэтому следят за четырьмя вещами: отвечает ли сервис, свежие ли данные, насколько точен прогноз и приносит ли он пользу. Например, стало ли меньше отмен и нехватки напитков.

Изменение входных данных называют data drift — сдвигом данных. Это повод проверить модель, но не доказательство, что она испортилась. Задержка ответа — это время от запроса до ответа. А бизнес-показатель — результат, который важен человеку или компании, например число отмен. Связывайте тревожный сигнал с конкретным действием: кто проверит причину и что сделает дальше?`});
 chrome(s,10,"МОНИТОРИНГ · ЗЕЛЁНЫЙ СЕРВЕР ≠ ХОРОШАЯ МОДЕЛЬ");
 addHeroText(s,"Сервис онлайн.\nА модель ещё полезна?","Смотрим на систему целиком — от входных данных до результата для человека.");
 stage(s,"monitor",{x:8.62,y:1.97,size:3.65,rot:[8,-24,0],caption:"четыре разных сигнала",capY:6.02,px:740});
 const signals=[["СЕРВИС","скорость ответа · ошибки · доступность",C.cyan],["ДАННЫЕ","пропуски · свежесть · формат",C.teal],["ПРОГНОЗ","ошибка по дням · точность оценок",C.gold],["ПОЛЬЗА","нехватка · продажи · отмены",C.lime]];
 signals.forEach(([a,b,col],i)=>{
  const xx=L+(i%2)*3.56,yy=2.65+Math.floor(i/2)*1.07;
  s.rect({x:xx,y:yy,w:3.34,h:.86,fill:C.panel,line:col,lineT:70,lineW:.72,radius:.07});
  s.rect({x:xx+.16,y:yy+.18,w:.22,h:.22,shape:"ellipse",fill:col,fillT:12,line:col,lineW:.7});
  s.text(a,{x:xx+.51,y:yy+.13,w:2.55,h:.20,size:9.2,bold:true,color:col,charSpacing:.7});
  s.text(b,{x:xx+.51,y:yy+.39,w:2.58,h:.36,size:9.6,color:C.white,lineSpacingMultiple:1.0});
 });
 callout(s,"ПРИМЕР","Приложение работает, а популярный напиток всё равно заканчивается — пора искать причину.",{y:5.12,w:6.95,h:.83,color:C.coral,size:10.6}); slides.push(s);
}
// 11 — investigate before retraining and never auto-promote untested candidates.
{
 const s=new Slide({notes:`Ошибка выросла — хочется сразу переобучить модель. Но сначала проверьте, что случилось. Не загрузился файл? Изменилось расписание? Кофемашина была на ремонте? Если причина в сломанном датчике, новая модель проблему не исправит.

Сначала проверяем данные и входные настройки. Если с ними всё в порядке, выясняем, правда ли изменился спрос. Только тогда обучаем новую версию и сравниваем её со старой на тех же проверках.

Новый запуск обучения не должен сам становиться рабочей моделью. Его сначала проверяют, затем выпускают постепенно. Так мы не путаем временную поломку с настоящим изменением поведения покупателей.`});
 chrome(s,11,"ОБНОВЛЕНИЕ · НЕ «ПЕРЕОБУЧИТЬ ЛЮБОЙ ЦЕНОЙ»");
 addHeroText(s,"Сигнал — это повод\nразобраться, не кнопка.","Сначала причина, потом новый кандидат, затем проверка и решение.");
 stage(s,"retrain",{x:8.55,y:2.0,size:3.70,rot:[10,-24,0],caption:"проверка прежде автозамены",capY:6.03,px:740});
 const steps=[["Что изменилось?","Данные, расписание или поведение?",C.cyan],["Можно ли доверять входу?","Проверяем схему, пропуски и свежесть.",C.gold],["Новый кандидат лучше?","Сравниваем на тех же проверках.",C.lime],["Решение","Выпустить постепенно — или оставить старую.",C.coral]];
 steps.forEach(([a,b,col],i)=>{
  const yy=2.48+i*.73;
  s.rect({x:L,y:yy,w:7.08,h:.57,fill:C.panel,line:col,lineT:72,lineW:.65,radius:.06});
  s.text(String(i+1).padStart(2,"0"),{x:L+.14,y:yy+.17,w:.42,h:.17,size:9,bold:true,color:col});
  s.text(a,{x:L+.72,y:yy+.09,w:2.15,h:.22,size:10.6,bold:true,color:C.white});
  s.text(b,{x:L+2.95,y:yy+.10,w:3.98,h:.25,size:9.3,color:C.muted});
 });
 callout(s,"БЕЗОПАСНО","Ни один новый запуск не заменяет рабочую модель без проверок.",{y:5.66,w:7.08,h:.68,color:C.lime,size:11.3}); slides.push(s);
}
// 12 — practical agent use with bounded authority and human approval.
{
 const s=new Slide({notes:`Представьте утро в кафе: очередь выросла, приложение тормозит, а поставка молока задержалась. AI-агент — программа на основе искусственного интеллекта, которая может выполнять цепочку поручений. Например, собрать записи из журналов и подготовить короткую сводку.

Но агенту не нужно право отменять меню или заказывать продукты. Ему можно разрешить читать нужные данные и запускать тест, а решение о рабочем изменении оставить человеку. Это не недоверие к технологии, а разумное ограничение последствий ошибки.

Спросите аудиторию: что вы доверили бы агенту — собрать отчёт, отправить предупреждение или изменить прогноз? Пусть назовут и условие, при котором такое действие безопасно.`});
 chrome(s,12,"AI-АГЕНТЫ · ПОМОЩНИК, А НЕ НАЧАЛЬНИК");
 addHeroText(s,"Пусть агент готовит\nработу — не решает риск.","AI (Artificial Intelligence — искусственный интеллект) помогает собрать факты и предложить проверку. Выпуск решает человек.");
 stage(s,"agents",{x:8.46,y:1.94,size:3.86,rot:[10,-30,0],caption:"разрешённые инструменты · журнал · решение человека",capY:6.02,px:760});
 const tasks=[["СОБРАТЬ","логи и историю запусков",C.cyan],["ПРЕДЛОЖИТЬ","возможную причину сбоя",C.gold],["ПРОВЕРИТЬ","только в тестовой среде",C.teal],["ОДОБРИТЬ","человек решает про выпуск",C.lime]];
 tasks.forEach(([a,b,col],i)=>{
  const yy=2.48+i*.66;
  s.rect({x:L,y:yy,w:7.05,h:.50,fill:C.panel,line:col,lineT:73,lineW:.62,radius:.06});
  s.text(a,{x:L+.15,y:yy+.15,w:1.48,h:.18,size:9,bold:true,color:col,charSpacing:.8});
  s.text(b,{x:L+1.85,y:yy+.14,w:4.95,h:.20,size:10.3,color:C.white});
 });
 callout(s,"ГРАНИЦА","Агент может предложить решение; права, тесты и человек ограничивают последствия.",{y:5.44,w:7.05,h:.77,color:C.lime,size:10.8}); slides.push(s);
}
// 13 — a striking research story, with the MLOps connection carefully bounded.
{
 const s=new Slide({notes:`Здесь необычный пример — математическая задача о движении жидкостей и газов. OpenAI сообщила, что тысячи цифровых агентов искали решение около 88 часов. Это заявление компании о своём эксперименте.

Доказательство проверяли в Lean — программе для формальной проверки математики. Она проверяет, следует ли доказательство из записанных условий. Но сама по себе она не решает, правильно ли люди записали именно ту задачу, которую хотели решить. Это отдельный шаг.

Институт Клэя ведёт список знаменитых нерешённых задач; на дату слайда эта задача всё ещё отмечена как активная, премия не присуждена. Здесь важно разделять заявление компании, проверку записи доказательства и оценку математического сообщества. MLOps может помочь организовать тысячи вычислительных попыток, но не заменяет математическое доказательство.`});
 chrome(s,13,"НЕОБЫЧНЫЙ ПРИМЕР · АГЕНТЫ В МАТЕМАТИКЕ");
 addHeroText(s,"Тысячи цифровых\nпомощников — не учёных.","OpenAI описала агентный поиск; проверка математики и MLOps — разные вещи.");
 stage(s,"agents",{x:8.70,y:1.93,size:3.65,rot:[12,-36,0],caption:"поиск вариантов · формальная проверка",capY:6.00,px:740});
 const evidence=[
  ["ЗАЯВЛЕНИЕ","OpenAI","Специальная постановка Навье—Стокса с гладкой внешней силой. Масштаб поиска: около 10 тыс. агентов и 88 часов — по данным самой компании.",C.cyan],
  ["ФОРМАЛЬНАЯ ПРОВЕРКА","Lean","Проверяет, что доказательство следует из формально записанных предпосылок. Это не заменяет вопрос: та ли это задача, которую хотели решить?",C.gold],
  ["СТАТУС","Институт Клэя","Считает вопрос, вероятно, решённым; на 15.12.2026 задача всё ещё отмечена как активная. Премия не присуждена.",C.lime],
 ];
 evidence.forEach(([k,h,b,col],i)=>{const xx=L+i*2.36;s.rect({x:xx,y:2.50,w:2.20,h:2.52,fill:C.panel,line:col,lineT:65,lineW:.7,radius:.06});label(s,k,xx+.14,2.66,1.92,col);s.text(h,{x:xx+.14,y:2.99,w:1.90,h:.28,size:14,bold:true,color:C.white});s.text(b,{x:xx+.14,y:3.38,w:1.91,h:1.43,size:9.0,color:C.muted,lineSpacingMultiple:1.02});});
 s.rect({x:L,y:5.25,w:7.16,h:.66,fill:C.panel2,line:C.coral,lineT:46,lineW:.8,radius:.06});
 s.text("ВАЖНО",{x:L+.16,y:5.39,w:.72,h:.16,size:8.0,bold:true,color:C.coral,charSpacing:.8});
 s.text("MLOps помогло организовать попытки, но не доказало теорему.",{x:L+.98,y:5.38,w:5.94,h:.22,size:10.6,bold:true,color:C.white});
 s.text("Три разных вещи: заявление исследователей · формальная проверка · оценка сообщества.",{x:L,y:6.10,w:7.16,h:.22,size:9,color:C.faint,italic:true,align:"center"}); slides.push(s);
}
// 14 — Russian cases, expanded into readable evidence rows.
{
 const s=new Slide({notes:`В России MLOps решает разные задачи. X5 использует модели, чтобы планировать спрос и запасы. Компания оценила общий вклад всех своих AI-проектов в дополнительную прибыль примерно в пять миллиардов рублей за 2025 год. Это оценка самой X5, не эффект одной платформы.

Сбер ищет подозрительные платежи. Ozon Tech подбирает похожие товары и решает, в каком порядке их показать покупателю. В одном сценарии команда сообщила, что ранжирование — то есть сортировка товаров в выдаче — стало работать более чем втрое быстрее. Prod2Vec — название способа представить товары числами, чтобы искать похожие; это результат одной настройки, не универсальный эффект.

Яндекс.Cloud рассказывала о SpeechKit — сервисе для речи — и DataSphere, платформе для работы с данными и моделями. Названное число запросов относится к докладу 2021 года. MTS AI оценивала возможную цену собственных серверов для больших языковых моделей, а не экономию. Это разные задачи и источники, поэтому цифры нельзя сложить в рейтинг.`});
 chrome(s,14,"ПРАКТИКА · РОССИЙСКИЕ ПРИМЕРЫ");
 title(s,"Пять задач — пять разных\nповодов для MLOps",{w:8.9,size:29});
 s.text("Не рейтинг: смотрим на задачу, рабочий процесс и опубликованное свидетельство результата.",{x:L,y:2.03,w:9.5,h:.22,size:10.3,color:C.muted});
 stage(s,"caseworld",{x:10.62,y:.50,size:1.68,rot:[10,-24,0],caption:"",px:500});
 const x=L,y=2.40,w=11.75,rowH=.64;
 s.rect({x,y,w,h:3.92,fill:C.panel,fillT:4,line:C.cyan,lineT:57,lineW:.75,radius:.06});
 s.rect({x:x+.02,y:y+.02,w:w-.04,h:.43,fill:C.panel2,line:C.cyan,lineT:87,lineW:.3,radius:.04});
 const headers=[["КОМПАНИЯ",.17,1.22],["ЗАДАЧА",1.54,2.18],["ЧТО ДЕЛАЕТ КОМАНДА",3.84,3.25],["ОПУБЛИКОВАННЫЙ СИГНАЛ · АТРИБУЦИЯ",7.22,4.28]];
 headers.forEach(([t,dx,ww])=>s.text(t,{x:x+dx,y:y+.14,w:ww,h:.20,size:8.5,bold:true,color:C.cyan,charSpacing:.35}));
 const cases=[
  ["X5","спрос · запасы\nцены · рекомендации","AI Core: общая платформа для управления и проверки моделей.","≈ ₽5 млрд дополнительной прибыли от всех AI-проектов в 2025 году — оценка X5, не эффект одной MLOps-системы."],
  ["Сбер","антифрод: защита\nот мошенничества","Считает признаки, получает оценку модели и принимает решение в реальном времени.","100–200 мс — время обработки в описанном инженером Сбера контексте; не гарантия для всех операций."],
  ["Ozon Tech","похожие товары\nи ранжирование","Потоковое обновление товарных векторов; контролируемая выдача кандидатов.",">3× ускорение ранжирующей модели в Prod2Vec-конфигурации, о которой сообщила команда Ozon Tech."],
  ["Яндекс.Cloud","SpeechKit\nречевые сервисы","DataSphere показывали как путь от подготовки данных до запуска модели.","«Десятки тысяч запросов в секунду» — цифра из доклада 2021 года, не независимая оценка сегодняшней нагрузки."],
  ["MTS AI","обучение и\nработа моделей","Модели обучают и запускают в облаке MWS.","> ₽1 млрд — возможная стоимость своих серверов для обучения больших языковых моделей; это не оценка экономии."],
 ];
 cases.forEach(([name,task,method,result],i)=>{const yy=y+.48+i*rowH;if(i)s.line({x1:x+.14,y1:yy-.03,x2:x+w-.14,y2:yy-.03,color:"FFFFFF",lineT:89,width:.45});s.text(name,{x:x+.17,y:yy+.10,w:1.20,h:.32,size:10.2,bold:true,color:C.cyan});s.text(task,{x:x+1.54,y:yy+.08,w:2.14,h:.43,size:9.6,bold:true,color:C.white,lineSpacingMultiple:1.0});s.text(method,{x:x+3.84,y:yy+.07,w:3.20,h:.47,size:9.6,color:C.muted,lineSpacingMultiple:1.0});s.text(result,{x:x+7.22,y:yy+.07,w:4.26,h:.49,size:9.5,color:C.white,lineSpacingMultiple:1.0});});
 s.text("Читайте каждую цифру в контексте: какая была задача, с чем сравнивали и кто опубликовал результат.",{x:L,y:6.40,w:11.75,h:.24,size:9.5,color:C.gold,italic:true,align:"center"}); slides.push(s);
}
// 15 — global cases, with actual outcomes and source attribution kept visible.
{
 const s=new Slide({notes:`На мировых примерах тоже нет одной универсальной победы. Delivery Hero борется с мошенничеством при использовании промокодов. Google Cloud сообщает о более чем двадцати моделях и снижении мошенничества на 70 процентов. Это опубликованная история клиентского проекта, не гарантия для любой компании.

Uber использует COTA — название помощника, который предлагает операторам поддержки варианты ответа. Airbnb обновляла числовой профиль интересов гостя почти сразу после его действий. Такой профиль называют вектором. Компания также сообщала о результате A/B-теста: пользователей разделили на две группы и сравнили варианты.

Netflix описывает платформу, которая направляет запросы к сотням моделей. Lloyds перенесла модели на общую платформу; по истории Google Cloud, проверка дохода для ипотеки стала занимать секунды вместо дней. Сравнивать эти цифры напрямую нельзя: у компаний разные задачи, исходные условия и способы измерения.`});
 chrome(s,15,"ПРАКТИКА · МИРОВЫЕ ПРИМЕРЫ");
 title(s,"Что меняется, когда модель\nдоходит до продукта?",{w:9.0,size:29});
 s.text("Публикуемые цифры ниже — из отчётов компаний или их облачных партнёров; сравнивать надо с осторожностью.",{x:L,y:2.03,w:9.7,h:.22,size:10.2,color:C.muted});
 stage(s,"serving",{x:10.72,y:.57,size:1.52,rot:[9,-26,0],caption:"",px:500});
 const x=L,y=2.40,w=11.75,rowH=.64;
 s.rect({x,y,w,h:3.92,fill:C.panel,fillT:4,line:C.lime,lineT:57,lineW:.75,radius:.06});
 s.rect({x:x+.02,y:y+.02,w:w-.04,h:.43,fill:C.panel2,line:C.lime,lineT:87,lineW:.3,radius:.04});
 const headers=[["КОМПАНИЯ",.17,1.22],["ЗАДАЧА",1.54,2.18],["MLOps-ПРИЁМ",3.84,3.25],["ОПУБЛИКОВАННЫЙ РЕЗУЛЬТАТ · АТРИБУЦИЯ",7.22,4.28]];
 headers.forEach(([t,dx,ww])=>s.text(t,{x:x+dx,y:y+.14,w:ww,h:.20,size:8.5,bold:true,color:C.lime,charSpacing:.3}));
 const cases=[
  ["Delivery Hero","промокоды\nи мошенничество","Более 20 моделей; проверки, история версий и запуск по регионам.","На 70% меньше мошенничества с промокодами; цикл до 4 часов — цифры из истории Google Cloud о Delivery Hero."],
  ["Uber","ответы службы\nподдержки (COTA)","Жизненный цикл включает плановое переобучение и снятие старых версий.","−6,6% среднего времени обработки обращения в онлайн-тесте — результат, описанный Uber."],
  ["Airbnb","поиск и\nрекомендации","События гостя запускают обновление векторного представления почти в реальном времени.","Почти 2 дня → типично 10–30 сек; +≈0,33% броней без отмен в A/B-тесте — по данным Airbnb."],
  ["Netflix","маршрутизация\nверсий моделей","Обслуживание запросов и безопасное переключение: сначала проверка в тени, затем пробный запуск и возможность отката.","Около 1 млн запросов/с для всей платформы обработки запросов (срез Netflix за 2025 год)."],
  ["Lloyds","ипотечная\nпроверка дохода","15 систем, сотни моделей перенесены на общую ML-платформу.","Дни → секунды для проверки дохода; история клиента от Google Cloud и Lloyds."],
 ];
 cases.forEach(([name,task,method,result],i)=>{const yy=y+.48+i*rowH;if(i)s.line({x1:x+.14,y1:yy-.03,x2:x+w-.14,y2:yy-.03,color:"FFFFFF",lineT:89,width:.45});s.text(name,{x:x+.17,y:yy+.10,w:1.20,h:.32,size:9.5,bold:true,color:C.lime});s.text(task,{x:x+1.54,y:yy+.08,w:2.14,h:.43,size:9.6,bold:true,color:C.white,lineSpacingMultiple:1.0});s.text(method,{x:x+3.84,y:yy+.07,w:3.20,h:.47,size:9.5,color:C.muted,lineSpacingMultiple:1.0});s.text(result,{x:x+7.22,y:yy+.07,w:4.26,h:.49,size:9.4,color:C.white,lineSpacingMultiple:1.0});});
 s.text("Источники — отчёты компаний и истории клиентов от поставщиков; каждый результат относится к своей задаче.",{x:L,y:6.40,w:11.75,h:.24,size:9.3,color:C.gold,italic:true,align:"center"}); slides.push(s);
}
// 16 — two first-party case studies: a quiet feature bug and safe deployment at scale.
{
 const s=new Slide({notes:`У Spotify проблема была не в том, что рекомендации перестали считаться. Данные для обучения модели и данные в рабочем сервисе готовили немного по-разному. Эту разницу не замечали около четырёх месяцев, а качество рекомендаций могло страдать. Spotify описала этот случай как урок: сравнивать данные на всём пути — от обучения до сервиса.

Uber показывает другую сторону MLOps — масштаб. В публикации 2025 года компания указала более 400 задач с моделями, свыше 20 тысяч запусков обучения в месяц и более 15 миллионов ответов модели в секунду на пике. Для важных сценариев новую модель проверяют «в тени»: она получает реальные запросы, но не влияет на ответ клиенту.

Это данные самих компаний. Не нужно копировать масштаб Uber; полезно перенять привычки: сравнивать входные данные и проверять новую версию до запуска.`});
 chrome(s,16,"КЕЙСЫ · ОШИБКА НЕ ВИДНА, ПОКА НЕ СРАВНИШЬ");
 title(s,"Один тихий сбой.\nОдна большая страховка.",{w:8.9,size:29});
 stage(s,"cafe",{x:10.87,y:.62,size:1.35,rot:[9,-25,0],caption:"",px:480});
 s.text("Уроки из рабочих систем: модель должна получать привычные ей данные, а новую версию важно проверить до запуска.",{x:L,y:2.03,w:9.7,h:.22,size:10.5,color:C.muted});
 const x1=L,x2=6.82,y=2.43,w=5.72,h=3.55;
 s.rect({x:x1,y,w,h,fill:C.panel,line:C.coral,lineT:55,lineW:.75,radius:.07});
 s.text("SPOTIFY · РЕКОМЕНДАЦИИ",{x:x1+.20,y:y+.20,w:5.25,h:.18,size:9.2,bold:true,color:C.coral,charSpacing:.6});
 s.text("4 месяца",{x:x1+.20,y:y+.56,w:4.95,h:.50,size:25,bold:true,color:C.white,font:"head"});
 s.text("Признаки при обучении и в рабочем сервисе преобразовывались немного по-разному.",{x:x1+.20,y:y+1.20,w:5.22,h:.63,size:12.0,color:C.white,lineSpacingMultiple:1.02});
 s.line({x1:x1+.20,y1:y+2.00,x2:x1+w-.20,y2:y+2.00,color:"FFFFFF",lineT:86,width:.5});
 s.text("ПОЧЕМУ ВАЖНО",{x:x1+.20,y:y+2.18,w:2.0,h:.17,size:8.7,bold:true,color:C.gold,charSpacing:.5});
 s.text("Сервис отвечал, но качество рекомендаций могло страдать — и это не замечали.",{x:x1+.20,y:y+2.48,w:5.18,h:.48,size:10.5,color:C.muted,lineSpacingMultiple:1.0});
 s.text("РЕШЕНИЕ: одинаково готовить признаки для обучения и для рабочей системы.",{x:x1+.20,y:y+3.12,w:5.15,h:.23,size:9.8,bold:true,color:C.lime});
 s.rect({x:x2,y,w,h,fill:C.panel,line:C.cyan,lineT:55,lineW:.75,radius:.07});
 s.text("UBER · БЕЗОПАСНЫЙ ВЫПУСК",{x:x2+.20,y:y+.20,w:5.25,h:.18,size:9.2,bold:true,color:C.cyan,charSpacing:.6});
 const stats=[[">400","действующих задач с ML"],["20 000+","запусков обучения в месяц"],[">15 млн/с","ответов модели на пике"],[">75%","важных онлайн-сценариев тестируют в тени"]];
 stats.forEach(([v,d],i)=>{const xx=x2+.20+(i%2)*2.70,yy=y+.58+Math.floor(i/2)*.98;s.rect({x:xx,y:yy,w:2.52,h:.80,fill:C.panel2,line:C.cyan,lineT:82,lineW:.5,radius:.05});s.text(v,{x:xx+.12,y:yy+.11,w:2.28,h:.30,size:17,bold:true,color:i===2?C.lime:C.white,font:"head"});s.text(d,{x:xx+.12,y:yy+.45,w:2.28,h:.29,size:8.7,color:C.muted,lineSpacingMultiple:1.0});});
 s.text("Проверка в тени: новая модель видит те же запросы, но пока не влияет на ответ клиенту.",{x:x2+.20,y:y+2.72,w:5.20,h:.42,size:10.0,color:C.white,lineSpacingMultiple:1.0});
 s.text("Цифры — публикация Uber, 2025; это масштаб и применение мер защиты, а не обещание бизнес-эффекта.",{x:L,y:6.27,w:11.75,h:.24,size:9.2,color:C.gold,italic:true,align:"center"}); slides.push(s);
}
// 17 — practical close: a small, safe operating loop before platform ambition.

{
 const s=new Slide({notes:`После всех примеров легко решить, что сначала нужна большая платформа. На деле начните с одной модели, от которой зависит важное решение. Назначьте человека, который понимает, зачем она нужна и кто заметит ошибку.

Запишите, какие данные и версия модели используются. Выберите несколько проверок: среднее качество, важные для продукта случаи и скорость ответа. Сначала сравните новую версию со старой, затем выпустите её на небольшой части запросов. Заранее решите, как вернуть старую.

Маленькой команде может хватить журнала, проверок и понятного плана отката. Общая платформа пригодится, когда моделей и команд станет больше. Вернёмся к Маше: прогноз не обязан угадывать каждый день. Команда должна понимать, что увидела модель, заметить промах и знать, что делать. Хороший MLOps — это не самая большая платформа, а меньше утренних сюрпризов у кофейной стойки.`});
 chrome(s,17,"НАЧАТЬ · НЕ С ПЛАТФОРМЫ, А С ОТВЕТСТВЕННОСТИ");
 addHeroText(s,"Первый шаг — маленький.\nОтветственность — настоящая.","Вариант старта для одной важной модели. Сроки адаптируйте к своему продукту.");
 stage(s,"finale",{x:8.60,y:1.95,size:3.65,rot:[9,-27,0],caption:"проверить → выпустить → заметить → исправить",capY:6.02,px:740});
 const plan=[["01 · ВЫБРАТЬ","Одна модель, один владелец, одна цена ошибки.",C.cyan],["02 · ЗАПИСАТЬ","Данные, код, настройки, текущий ориентир.",C.teal],["03 · СРАВНИТЬ","Средний результат, важные сегменты, скорость.",C.gold],["04 · ВЫПУСТИТЬ","Маленький риск, наблюдение, проверенный откат.",C.lime]];
 plan.forEach(([h,d,col],i)=>{const yy=2.47+i*.72;s.rect({x:L,y:yy,w:7.12,h:.57,fill:C.panel,line:col,lineT:68,lineW:.65,radius:.06});s.text(h,{x:L+.15,y:yy+.15,w:1.47,h:.18,size:9.5,bold:true,color:col,charSpacing:.2});s.text(d,{x:L+1.78,y:yy+.13,w:5.12,h:.25,size:10.4,color:C.white});});
 s.rect({x:L,y:5.55,w:7.12,h:.75,fill:C.panel2,line:C.gold,lineT:52,lineW:.75,radius:.06});
 s.line({x1:L+3.56,y1:5.67,x2:L+3.56,y2:6.18,color:"FFFFFF",lineT:82,width:.55});
 s.text("МАЛЕНЬКОЙ КОМАНДЕ",{x:L+.16,y:5.66,w:3.15,h:.18,size:8.8,bold:true,color:C.cyan,charSpacing:.25});
 s.text("Журнал · проверки · ручной откат",{x:L+.16,y:5.94,w:3.15,h:.20,size:9.3,color:C.white});
 s.text("НЕСКОЛЬКИМ КОМАНДАМ",{x:L+3.76,y:5.66,w:3.16,h:.18,size:8.8,bold:true,color:C.gold,charSpacing:.2});
 s.text("Общий реестр · автоматизация",{x:L+3.76,y:5.94,w:3.16,h:.20,size:9.3,color:C.white});
 slides.push(s);
}

// Persistent off-canvas models allow PowerPoint Morph to move exhibits between scenes.
for(let i=0;i<slides.length;i++){
 const cur=slides[i].hero,nxt=slides[i+1]?.hero,prev=slides[i-1]?.hero;
 // If the same exhibit is on both sides of a slide, keep one ghost only; it morphs from the prior scene.
 if(cur&&nxt&&cur.key!==nxt.key&&(!prev||prev.key!==nxt.key)) slides[i].model(nxt.key,{x:W+.8,y:nxt.y+.25,s:nxt.s,rot:[nxt.rot[0],nxt.rot[1]+75,nxt.rot[2]],name:`!!m-${nxt.key}`,ghost:true});
 if(cur&&slides[i+1]&&(!nxt||cur.key!==nxt.key)) slides[i+1].model(cur.key,{x:-cur.s-.8,y:cur.y+.25,s:cur.s,rot:[cur.rot[0],cur.rot[1]-75,cur.rot[2]],name:`!!m-${cur.key}`,ghost:true});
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
 pres.layout="LAYOUT_WIDE"; pres.title="MLOps: как довести прогноз до реальной работы";
 pres.author="MyWorkAiBrain"; pres.subject="Data → train → registry → serving → monitoring → retraining";
 toPptx(pres,slides);const buf=await pres.write({outputType:"nodebuffer"});const zip=await JSZip.loadAsync(buf);
 await injectModels(zip,slides,path.join(MODELS,"glb"));await injectTiming(zip,slides);await dedupeMedia(zip);
 const out=path.join(OUT,"mlops-3d-presentation.pptx");fs.writeFileSync(out,await zip.generateAsync({type:"nodebuffer",compression:"DEFLATE",compressionOptions:{level:8}}));
 console.log("wrote",out,(fs.statSync(out).size/1e6).toFixed(1)+" MB",slides.length,"slides"); writeScript();
 if(process.argv.includes("--preview"))await preview();
}
const HEADS=["Кофе закончился перед парой","Спрос изменился — прогноз не заметил","Пять шагов MLOps","Не подсказывайте будущее","Паспорт эксперимента","Выпускать v4? Решаем у кофейной стойки","Версии и откат","Три способа запуска","Постепенный выпуск","Мониторинг пользы","Переобучение с проверкой","Агенты под контролем","Агенты и математика","Пять российских кейсов","Пять мировых кейсов","Spotify и Uber: уроки из реальной работы","С чего начать команде"];
function writeScript(){let md="# Текст выступления к презентации «MLOps: как довести прогноз до реальной работы»\n\n**Формат:** 17 слайдов, ориентир 16–20 минут в спокойном темпе с паузами на вопросы. Заметки докладчика ниже продублированы в `.pptx`. Все схемы отрисованы кодом, а 3D-экспонаты смоделированы специально для этого проекта.\n";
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
if(require.main===module) main().catch(e=>{console.error(e);process.exit(1);});
module.exports={slides,prepareModels,HEADS,W,H,A,SCH,MODELS};
