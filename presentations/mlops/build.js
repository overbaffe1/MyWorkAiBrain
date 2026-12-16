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

// 01 — one familiar story makes the lifecycle problem concrete.
{
 const s=new Slide({notes:`Давайте представим обычный обеденный перерыв. К двенадцати люди уже стоят у стойки, кто-то спешит на пару, а популярное блюдо закончилось. Хотя утром модель уверенно обещала: всем хватит. Для гостя это не «ошибка алгоритма» — это пустая тарелка и короткий перерыв. Для сотрудника столовой — срочный вопрос: что готовить прямо сейчас?

Это наш учебный пример, не история конкретной компании. Через него разберём, как устроить работу так, чтобы команда не оставалась один на один с неожиданностью. MLOps — это не волшебная кнопка. Это порядок, который помогает готовить, проверять, выпускать и поддерживать модель в реальной жизни.`});
 chrome(s,1,"УЧЕБНЫЙ СЦЕНАРИЙ · СТОЛОВАЯ");
 stage(s,"cafe",{x:7.55,y:1.08,size:4.65,rot:[8,-22,-5],caption:"прогноз → приготовление → реальный спрос",capY:6.25,px:820});
 s.text("Прогноз идеальный.\nОбед — нет.",{x:L,y:1.58,w:6.7,h:1.55,font:"head",size:39,color:C.white,lineSpacingMultiple:.94,name:"!!title"});
 s.text("Очередь уже у стойки, а популярного блюда больше нет.",{x:L,y:3.42,w:6.35,h:.65,size:18,color:C.lime,font:"head",lineSpacingMultiple:1.0});
 const tags=[["ДАННЫЕ?",C.cyan],["ПРОГНОЗ?",C.gold],["ОБНОВЛЕНИЕ?",C.coral]];
 tags.forEach(([t,col],i)=>{
  const x=L+i*2.12;
  s.rect({x,y:4.52,w:1.92,h:.54,fill:C.panel,line:col,lineT:42,lineW:.8,radius:.12});
  s.text(t,{x:x+.08,y:4.69,w:1.76,h:.18,size:9.4,bold:true,color:col,align:"center",charSpacing:.8});
 });
 callout(s,"ВОПРОС","Как помочь людям за стойкой, когда привычный спрос внезапно меняется?",{y:5.40,w:6.62,h:.87,color:C.lime,size:12.2}); slides.push(s);
}
// 02 — good offline predictions can become stale in a changing world.
{
 const s=new Slide({notes:`На графике факт и прогноз сначала идут рядом. Потом расписание меняется, студентов после занятий приходит больше, а прогноз этого не замечает. Линии условные — мы не выдаём их за реальные данные. Они просто показывают знакомую ситуацию: вчерашняя закономерность сегодня уже не сработала.

Если на минуту забыть про график, за ним есть люди: студент рассчитывал поесть быстро, а сотруднику нужно принять решение, пока очередь растёт. Поэтому мало спросить: «Сервер отвечает?» Важно спросить: «Ответ всё ещё помогает?» MLOps нужен, чтобы замечать такое расхождение и спокойно выяснять причину, а не искать виноватого после сбоя.`});
 chrome(s,2,"ПРОБЛЕМА · МИР МЕНЯЕТСЯ БЫСТРЕЕ КОДА");
 addHeroText(s,"Спрос изменился.\nПрогноз не заметил.","На тесте всё выглядело хорошо — а в новой ситуации модель отстала.");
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
 ["Пн","Вт","Ср","Чт","Пт","Сб"].forEach((d,i)=>s.text(d,{x:px[i]-.18,y:cy0+ch+.09,w:.36,h:.18,size:8.4,color:C.muted,align:"center"}));
 s.text("больше спроса",{x:cx0,y:cy0-.18,w:1.35,h:.16,size:8.2,color:C.faint});
 s.line({x1:x+.25,y1:y+2.10,x2:x+.47,y2:y+2.10,color:C.cyan,width:2});s.text("прогноз",{x:x+.55,y:y+2.01,w:.82,h:.17,size:8.8,color:C.white});
 s.line({x1:x+1.45,y1:y+2.10,x2:x+1.67,y2:y+2.10,color:C.gold,width:2});s.text("факт",{x:x+1.76,y:y+2.01,w:.54,h:.17,size:8.8,color:C.white});
 s.text("Схема для объяснения — данные условные",{x:x+4.35,y:y+2.01,w:2.35,h:.17,size:7.7,color:C.faint,italic:true,align:"right"});
 stage(s,"forecast",{x:8.35,y:2.05,size:3.8,rot:[8,-29,-4],caption:"слежение за фактом и прогнозом",capY:6.10,px:740});
 callout(s,"ГЛАВНОЕ","Качество модели нужно проверять и после запуска.",{y:5.46,w:6.95,h:.72,color:C.lime,size:13}); slides.push(s);
}
// 03 — the whole path in a human-scale vocabulary.
{
 const s=new Slide({notes:`Вот маршрут, по которому мы будем идти: собрать данные, проверить их, обучить кандидата, сравнить с тем, что уже работает, и наблюдать за результатом.

В столовой это звучит очень просто: посмотреть на заказы и меню; убедиться, что записи свежие; посчитать новый прогноз; не выбрасывать старый только потому, что появился новый; затем проверить, как прогноз ведёт себя в обеденный час. Если что-то пошло не так, команда возвращается к данным и разбирается.

Автоматизация здесь не вместо людей. Она помогает не забывать одни и те же важные шаги, даже когда команда занята.`});
 chrome(s,3,"КАРТА · ОТ ДАННЫХ ДО РАБОЧЕГО СЕРВИСА");
 addHeroText(s,"Пять шагов от идеи\nдо полезного прогноза","Не перепрыгиваем через проверки — иначе ошибка уедет вместе с моделью.");
 stage(s,"lifecycle",{x:8.45,y:1.92,size:3.8,rot:[12,-22,0],caption:"петля возвращает опыт в следующий запуск",capY:6.05,px:760});
 const steps=[["01","Собрать","данные"],["02","Проверить","вход"],["03","Обучить","кандидата"],["04","Сравнить","и выпустить"],["05","Наблюдать","за фактом"]];
 steps.forEach(([n,h,d],i)=>{
  const yy=2.50+i*.64,col=[C.cyan,C.teal,C.gold,C.lime,C.coral][i];
  s.rect({x:L,y:yy,w:6.85,h:.50,fill:C.panel,fillT:6,line:col,lineT:65,lineW:.65,radius:.08});
  s.rect({x:L+.12,y:yy+.09,w:.33,h:.32,shape:"ellipse",fill:col,fillT:12,line:col,lineW:.7});
  s.text(n,{x:L+.12,y:yy+.17,w:.33,h:.12,size:7.8,bold:true,color:C.white,align:"center"});
  s.text(h,{x:L+.62,y:yy+.09,w:2.50,h:.25,size:13,bold:true,color:C.white});
  s.text(d,{x:L+4.12,y:yy+.12,w:2.45,h:.20,size:10.4,color:col,align:"right"});
  if(i<4)s.text("↓",{x:L+.24,y:yy+.47,w:.16,h:.18,size:10,color:C.muted,align:"center"});
 });
 callout(s,"ПРОСТАЯ ФОРМУЛА","Изменение модели должно оставлять след и проходить проверку.",{y:5.93,w:6.85,h:.64,color:C.lime,size:11.8}); slides.push(s);
}
// 04 — point-in-time data and leakage.
{
 const s=new Slide({notes:`Представьте, мы в десять утра решаем, сколько приготовить к обеду. Вечером становится понятно, кто вернул блюдо или отказался от заказа. Эту вечернюю информацию нельзя подмешать в утренний прогноз: утром её ещё не существовало для нашей системы.

Если обучить модель с такой подсказкой, на тесте всё будет выглядеть почти волшебно. А в настоящем дне модель растеряется. Это называется утечкой данных — модель случайно увидела часть ответа.

Поэтому важно сохранять не только что произошло, но и когда эти сведения стали доступны. В больших данных время — не мелкая техническая деталь, а часть смысла записи.`});
 chrome(s,4,"ДАННЫЕ · НЕ ПОДСКАЗЫВАЙТЕ МОДЕЛИ ОТВЕТ");
 addHeroText(s,"Модель должна знать\nтолько прошлое","Событие могло произойти — но признак ещё не успел поступить.");
 const x=L,y=2.58,w=6.95;
 s.line({x1:x+.32,y1:y+1.33,x2:x+6.58,y2:y+1.33,color:C.muted,width:1.4});
 const events=[
  ["10:00","Покупка","Событие записано",C.cyan],
  ["10:01","Прогноз","Можно использовать\nтолько прошлые данные",C.lime],
  ["18:00","Возврат","Ответ стал известен\nтолько сейчас",C.coral],
 ];
 events.forEach(([time,head,body,col],i)=>{
  const xx=x+.55+i*2.70;
  s.rect({x:xx-.07,y:y+1.24,w:.18,h:.18,shape:"ellipse",fill:col,line:col,lineW:1});
  s.text(time,{x:xx-.35,y:y+.20,w:1.10,h:.23,size:12,bold:true,color:col,align:"center"});
  s.text(head,{x:xx-.55,y:y+.52,w:1.48,h:.25,size:13,bold:true,color:C.white,align:"center"});
  s.text(body,{x:xx-.73,y:y+1.57,w:1.86,h:.58,size:9.5,color:C.muted,align:"center",lineSpacingMultiple:1.02});
 });
 s.rect({x:x+.06,y:y+2.39,w:6.82,h:.43,fill:C.panel,line:C.coral,lineT:50,lineW:.7,radius:.06});
 s.text("Вечерний возврат нельзя использовать для утреннего прогноза.",{x:x+.22,y:y+2.52,w:6.50,h:.19,size:10.2,bold:true,color:C.white,align:"center"});
 stage(s,"timeline",{x:8.58,y:2.10,size:3.55,rot:[8,-24,0],caption:"временная метка решает всё",capY:6.02,px:700});
 callout(s,"ПОМНИТЕ","Обучение должно видеть ту же информацию, что была доступна в момент реального решения.",{y:5.77,w:6.95,h:.68,color:C.gold,size:10.9}); slides.push(s);
}
// 05 — run manifest, made concrete and readable.
{
 const s=new Slide({notes:`Когда у нас что-то получилось, хочется сказать: «Запускай так же завтра». Но завтра ноутбук обновился, данные уже другие, а коллега не знает, какие настройки мы меняли. И результат не повторяется.

Поэтому эксперименту нужен паспорт: версия данных, кода и библиотек, настройки обучения, проверки и сохранённый файл модели. Как рецепт на кухне: не просто «суп понравился», а что положили, сколько варили и для какого количества порций.

Поля на слайде — пример того, что полезно записывать, не реальные метрики. Смысл не в бумажной бюрократии, а в том, чтобы через неделю можно было понять, что именно мы сделали.`});
 chrome(s,5,"ВОСПРОИЗВОДИМОСТЬ · ПАСПОРТ ЭКСПЕРИМЕНТА");
 addHeroText(s,"Не «я запускал ноутбук».\nА вот точный рецепт.","Сохраняем всё, что нужно, чтобы понять и повторить результат.");
 stage(s,"runbook",{x:8.63,y:2.05,size:3.45,rot:[10,-28,0],caption:"данные · код · настройки · результат",capY:6.05,px:720});
 const x=L,y=2.48,w=7.0,row=.47;
 const fields=[["ДАННЫЕ","какой снимок использовали?",C.cyan],["КОД","какая версия программы?",C.teal],["НАСТРОЙКИ","что задали обучению?",C.gold],["СРЕДА","какие библиотеки и версии?",C.blue],["ПРОВЕРКА","какие метрики и ограничения?",C.lime],["МОДЕЛЬ","какой артефакт сохранили?",C.coral]];
 fields.forEach(([a,b,col],i)=>{
  const yy=y+i*row;
  s.rect({x,y:yy,w,h:.38,fill:C.panel,fillT:5,line:col,lineT:78,lineW:.6,radius:.045});
  s.text(a,{x:x+.14,y:yy+.11,w:1.28,h:.17,size:9.4,bold:true,color:col});
  s.text(b,{x:x+1.48,y:yy+.11,w:w-1.65,h:.18,size:10.1,color:C.white});
 });
 callout(s,"ЗАЧЕМ?","Чтобы не гадать, почему новая версия изменилась.",{y:5.58,w:7.0,h:.68,color:C.lime,size:12.2}); slides.push(s);
}
// 06 — evaluation is a decision, not a single leaderboard score.
{
 const s=new Slide({notes:`Вот кандидат — новая версия модели. Кажется, она точнее. Но точнее для кого и ценой чего? В среднем прогноз может стать лучше, а в дни больших мероприятий — хуже. Или антифрод станет строже и начнёт чаще задерживать обычные платежи.

Поэтому сначала договариваемся, какие ошибки для нас особенно дороги. Затем сравниваем старую и новую версии на одинаковых проверках: качество, важные группы, скорость ответа, нагрузка. Если обязательный пункт провален, мы не выдаём кандидата за победителя.

Это похоже на контроль перед подачей блюда: красивой тарелки мало, надо убедиться, что еда готова и её хватит всем. Одного универсального числа для всех задач нет.`});
 chrome(s,6,"ПРОВЕРКА · НЕ ВЫПУСКАЕМ ПО ОДНОЙ ЦИФРЕ");
 addHeroText(s,"Новый кандидат лучше?\nПроверим по делу.","Сравниваем с рабочей моделью — и по качеству, и по ограничениям.");
 stage(s,"quality",{x:8.55,y:1.98,size:3.65,rot:[9,-26,0],caption:"пройти все важные пороги",capY:6.02,px:720});
 const gates=[["1","Лучше ли прогноз на данных, которых модель не видела?",C.cyan],["2","Не стала ли хуже важная группа или ситуация?",C.gold],["3","Успевает ли сервис ответить и выдержать нагрузку?",C.lime]];
 gates.forEach(([n,t,col],i)=>{
  const yy=2.60+i*.78;
  s.rect({x:L,y:yy,w:7.10,h:.60,fill:C.panel,line:col,lineT:65,lineW:.7,radius:.06});
  s.rect({x:L+.16,y:yy+.14,w:.30,h:.30,shape:"ellipse",fill:col,fillT:10,line:col,lineW:.8});
  s.text(n,{x:L+.16,y:yy+.22,w:.30,h:.12,size:8,bold:true,color:C.white,align:"center"});
  s.text(t,{x:L+.65,y:yy+.15,w:6.22,h:.28,size:11.3,bold:true,color:C.white});
 });
 s.text("Если хотя бы один обязательный ответ — «нет», оставляем текущую модель.",{x:L,y:5.10,w:7.0,h:.38,size:11.2,color:C.coral,font:"head"});
 callout(s,"ВАЖНО","Условия выпуска задаём до сравнения, а не подгоняем под победителя.",{y:5.68,w:7.1,h:.65,color:C.gold,size:10.9}); slides.push(s);
}
// 07 — registry as the shelf of verified editions and a safe pointer.
{
 const s=new Slide({notes:`Реестр моделей можно представить как полку с подписанными изданиями. Здесь видно, какая версия работает, какая проверяется и откуда каждая появилась.

На схеме v3 — текущая рабочая версия, v4 — кандидат. Если после запуска новая версия ведёт себя хуже, команда может вернуть указатель на v3. Не нужно в панике искать файл в чате и надеяться, что он тот самый.

Сам реестр не делает модель хорошей. Он даёт людям память и возможность управлять изменениями: кто собрал версию, чем её проверили и как вернуться назад. Для команды это разница между «кажется, вот тот файл» и «мы точно знаем, что сейчас работает».`});
 chrome(s,7,"ВЕРСИИ · ПАМЯТЬ И ПУТЬ НАЗАД");
 addHeroText(s,"Храним версии.\nПереключаем указатель.","Модель не затирают: можно сравнить кандидатов и вернуть проверенную.");
 stage(s,"registry",{x:8.57,y:1.95,size:3.75,rot:[8,-34,0],caption:"артефакт · проверка · текущая версия",capY:6.04,px:740});
 const versions=[["v2","архив · не используется",C.faint],["v3","проверена · работает сейчас",C.lime],["v4","кандидат · идёт проверка",C.gold]];
 versions.forEach(([v,t,col],i)=>{
  const yy=2.62+i*.80;
  s.rect({x:L,y:yy,w:7.1,h:.62,fill:i===1?C.panel2:C.panel,line:col,lineT:i===1?30:75,lineW:.75,radius:.06});
  s.text(v,{x:L+.20,y:yy+.16,w:.78,h:.24,size:15,bold:true,color:col});
  s.text(t,{x:L+1.12,y:yy+.19,w:4.70,h:.22,size:11.3,color:C.white});
  if(i===1){s.rect({x:L+5.95,y:yy+.16,w:.86,h:.29,fill:C.lime,fillT:6,radius:.12});s.text("LIVE",{x:L+5.95,y:yy+.22,w:.86,h:.12,size:7.6,bold:true,color:C.ink,align:"center",charSpacing:.7});}
 });
 s.text("Если v4 хуже — вернуть рабочую метку на v3.",{x:L,y:5.25,w:7.1,h:.31,size:13,bold:true,color:C.white,font:"head"});
 callout(s,"ОТКАТ","Вернуться к проверенной версии — обычно быстрее и безопаснее, чем срочно переобучать.",{y:5.77,w:7.1,h:.65,color:C.coral,size:10.8}); slides.push(s);
}
// 08 — choose the serving pattern by how quickly the product needs an answer.
{
 const s=new Slide({notes:`У модели есть разные способы отвечать продукту. Если столовая планирует закупки вечером, удобно заранее посчитать спрос на завтра. Если приложение помогает человеку выбрать блюдо прямо сейчас, нужен быстрый ответ на запрос. А если заказ меняет остатки на кухне, полезно обновлять расчёты по мере поступления событий.

Это пакетный, онлайн- и потоковый режимы. Ни один не «самый современный» по умолчанию. Представьте, что мы строим скоростной онлайн-сервис для задачи, которая обновляется раз в день: будет дорого и бессмысленно.

Начинаем с простого вопроса: как быстро человеку нужен ответ и как часто меняется информация?`});
 chrome(s,8,"ЗАПУСК · КАК МОДЕЛЬ ОТВЕЧАЕТ ПРОДУКТУ");
 addHeroText(s,"Три способа получить\nпрогноз — выбери свой.","Решает потребность продукта: заранее, сразу или по событию.");
 stage(s,"serving",{x:8.70,y:2.02,size:3.55,rot:[8,-25,0],caption:"выбор зависит от нужной скорости",capY:6.02,px:730});
 const items=[
  ["ПАКЕТОМ","Заранее много ответов","План закупок на завтра",C.cyan],
  ["СРАЗУ","Ответ на запрос","Что показать студенту сейчас?",C.lime],
  ["ПОТОКОМ","Реакция на событие","Заказ поступил — обновили счётчик",C.coral],
 ];
 items.forEach(([a,b,d,col],i)=>{
  const yy=2.60+i*.88;
  s.rect({x:L,y:yy,w:7.05,h:.70,fill:C.panel,line:col,lineT:72,lineW:.72,radius:.06});
  s.text(a,{x:L+.16,y:yy+.14,w:1.42,h:.20,size:9.3,bold:true,color:col,charSpacing:.8});
  s.text(b,{x:L+1.72,y:yy+.11,w:2.12,h:.25,size:11.5,bold:true,color:C.white});
  s.text(d,{x:L+3.93,y:yy+.14,w:2.92,h:.21,size:9.2,color:C.muted});
 });
 callout(s,"ПРАВИЛО","Выбирай serving по свежести и задержке, которые нужны пользователю.",{y:5.55,w:7.05,h:.73,color:C.lime,size:11.2}); slides.push(s);
}
// 09 — safe deployment: shadow, limited traffic, then promote.
{
 const s=new Slide({notes:`Новая модель прошла лабораторные проверки, но это ещё не повод сразу показывать её всем. Сначала можно дать ей те же запросы в тени: она считает, команда сравнивает ответы, а гость ничего не замечает.

Потом новую версию пробуют на ограниченной части реальных запросов. Смотрят не только на точность, но и на скорость, ошибки и то, не стало ли хуже людям. Если всё спокойно — долю постепенно увеличивают. Если тревожно — возвращаются на прежнюю версию.

Такой осторожный запуск часто называют canary. Доля трафика зависит от риска и продукта; это решение команды, не число из универсального рецепта.`});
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
 const s=new Slide({notes:`Представьте: приложение работает быстро, серверы зелёные, но советует блюдо, которое уже закончилось. Для человека всё равно это неудачный сервис.

Поэтому наблюдаем за несколькими вещами: доступен ли сервис, свежие ли данные, не изменилось ли поведение прогнозов и есть ли польза для продукта. Некоторые ответы становятся известны не сразу — например, реальный результат заказа. Тогда часть качества мы сможем посчитать позже.

Если данные немного изменились, это ещё не значит, что модель сломалась. Это сигнал посмотреть внимательнее. Хороший мониторинг помогает не только увидеть тревогу, но и задать правильный вопрос: что именно сейчас перестало работать для людей?`});
 chrome(s,10,"МОНИТОРИНГ · ЗЕЛЁНЫЙ СЕРВЕР ≠ ХОРОШАЯ МОДЕЛЬ");
 addHeroText(s,"Сервис онлайн.\nА модель ещё полезна?","Смотрим на систему целиком — от входных данных до результата для человека.");
 stage(s,"monitor",{x:8.62,y:1.97,size:3.65,rot:[8,-24,0],caption:"четыре разных сигнала",capY:6.02,px:740});
 const signals=[["СЕРВИС","отвечает быстро?",C.cyan],["ДАННЫЕ","полные и свежие?",C.teal],["ПРОГНОЗ","ошибок не стало больше?",C.gold],["ПОЛЬЗА","решение помогает?",C.lime]];
 signals.forEach(([a,b,col],i)=>{
  const xx=L+(i%2)*3.56,yy=2.65+Math.floor(i/2)*1.07;
  s.rect({x:xx,y:yy,w:3.34,h:.86,fill:C.panel,line:col,lineT:70,lineW:.72,radius:.07});
  s.rect({x:xx+.16,y:yy+.18,w:.22,h:.22,shape:"ellipse",fill:col,fillT:12,line:col,lineW:.7});
  s.text(a,{x:xx+.51,y:yy+.13,w:2.55,h:.20,size:9.2,bold:true,color:col,charSpacing:.7});
  s.text(b,{x:xx+.51,y:yy+.44,w:2.58,h:.22,size:10.2,color:C.white});
 });
 callout(s,"ПРИМЕР","API работает, но кафе всё чаще не хватает популярного блюда — пора разбираться.",{y:5.12,w:6.95,h:.83,color:C.coral,size:10.6}); slides.push(s);
}
// 11 — investigate before retraining and never auto-promote untested candidates.
{
 const s=new Slide({notes:`Увидели тревогу — очень заманчиво нажать «переобучить». Но сначала остановимся на минуту. Может быть, вчера не загрузился файл. Может, изменилось расписание, меню или поведение студентов. А может, модель действительно отстала.

Сначала проверяем входные данные и выясняем причину. Потом создаём кандидата, сравниваем его с рабочей версией и выпускаем только если он проходит нужные проверки. Иначе сохраняем старую модель и продолжаем разбираться.

Переобучение по расписанию бывает полезным, но календарь сам по себе не знает, стала ли новая модель лучше. Автоматизируем повторяемые шаги, а решение о последствиях принимаем ответственно.`});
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
 callout(s,"БЕЗОПАСНО","Ни один новый run не заменяет рабочую модель без проверок.",{y:5.66,w:7.08,h:.68,color:C.lime,size:11.3}); slides.push(s);
}
// 12 — practical agent use with bounded authority and human approval.
{
 const s=new Slide({notes:`Агент может помочь команде в рутине: собрать последние запуски, найти записи об ошибке, коротко сравнить, что менялось, подготовить безопасный тест. Это уже полезно — инженер может быстрее заняться причиной, а не копировать сведения из пяти окон.

Но выдавать агенту ключи от рабочего сервиса и право самостоятельно заменять модель — совсем другая история. Доступы ограничивают, действия записывают, тестируют в отдельной среде, а выпуск подтверждает человек.

Представьте хорошего стажёра: можно попросить его собрать материалы и предложить план. Но прежде чем менять что-то важное, мы всё-таки сами проверим последствия. Здесь человечность — не лозунг, а конкретная ответственность за то, что увидит пользователь.`});
 chrome(s,12,"AI-АГЕНТЫ · ПОМОЩНИК, А НЕ НАЧАЛЬНИК");
 addHeroText(s,"Пусть агент готовит\nработу — не решает риск.","Собрать факты, предложить проверку, записать действия. Выпуск одобряет человек.");
 stage(s,"agents",{x:8.46,y:1.94,size:3.86,rot:[10,-30,0],caption:"разрешённые инструменты · журнал · approval",capY:6.02,px:760});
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
 const s=new Slide({notes:`Здесь необычная история. OpenAI рассказала, что в исследовании по специальной постановке задачи Навье—Стокса использовала тысячи программных агентов, которые параллельно пробовали варианты. Компания сообщила примерно о десяти тысячах агентов и результате примерно за 88 часов. Это цифры из рассказа самой OpenAI, а не независимый замер.

Где связь с нашим разговором? Только в организации множества попыток: задачи распределили, запуски записали, результаты собрали и формальную запись проверили. Это напоминает инженерную дисциплину MLOps, но не математическое доказательство. MLOps не решает уравнения.

OpenAI говорит о специальной постановке с гладкой внешней силой, а не о том, что любой реальный поток обязательно становится бесконечным. Clay называл задачу apparently settled, но на 15 декабря 2026 года оставлял её в статусе Active. Премия не присуждена. Тут важно не только впечатлиться масштабом вычислений, но и аккуратно различать заявление, формальную проверку и экспертное принятие результата.`});
 chrome(s,13,"НЕОБЫЧНЫЙ ПРИМЕР · АГЕНТЫ В МАТЕМАТИКЕ");
 addHeroText(s,"Тысячи цифровых\nпомощников — не учёных.","OpenAI описала агентный поиск; проверка математики и MLOps — разные вещи.");
 stage(s,"agents",{x:8.70,y:1.93,size:3.65,rot:[12,-36,0],caption:"поиск вариантов · формальная проверка",capY:6.00,px:740});
 const phases=[["1","ЗАДАЧА","исследователи задают вопрос",C.cyan],["2","АГЕНТЫ","программы пробуют варианты",C.gold],["3","LEAN","проверяет формальную запись",C.lime]];
 phases.forEach(([n,h,d,col],i)=>{
  const yy=2.56+i*.82;
  s.rect({x:L,y:yy,w:7.20,h:.63,fill:C.panel,line:col,lineT:70,lineW:.7,radius:.06});
  s.text(n,{x:L+.17,y:yy+.18,w:.28,h:.18,size:13,bold:true,color:col});
  s.text(h,{x:L+.64,y:yy+.14,w:1.38,h:.20,size:9.5,bold:true,color:col,charSpacing:.7});
  s.text(d,{x:L+2.13,y:yy+.14,w:4.80,h:.23,size:10.2,color:C.white});
 });
 s.rect({x:L,y:5.18,w:7.20,h:.65,fill:C.panel2,line:C.coral,lineT:46,lineW:.8,radius:.06});
 s.text("MLOps здесь — про учёт и координацию, не про доказательство.",{x:L+.20,y:5.39,w:6.80,h:.22,size:10.2,bold:true,color:C.white,align:"center"});
 s.text("OpenAI: ~10 тыс. агентов, ~88 ч · цифры компании. Clay: Active на 15.12.2026.",{x:L,y:6.03,w:7.20,h:.22,size:8.1,color:C.faint,italic:true,align:"center"}); slides.push(s);
}
// 14 — visible two-country case matrix + a practical summary.
{
 const s=new Slide({notes:`В конце посмотрим, где похожие практики встречаются в компаниях. Таблица — не рейтинг и не обещание, что у всех получится такой же эффект. Это десять разных задач, где модель нужно не просто обучить, а поддерживать в работе.

В России X5 описывает платформу AI Core и модели для спроса, запасов, цен и рекомендаций. Около пяти миллиардов рублей дополнительной операционной прибыли — оценка самой X5 для совокупного эффекта AI за 2025 год, а не «деньги, заработанные одним MLOps-инструментом». Сбер рассказывает об антифроде, где решение по транзакции должно приходить быстро. Ozon — о потоковых векторных представлениях товаров и контроле моделей. Яндекс показывал цикл DataSphere на примере SpeechKit. MTS AI рассказывала о переносе обучения и рабочих предсказаний в облако; оценка более миллиарда рублей относится к возможным вложениям в собственную инфраструктуру, которые могли не понадобиться.

За рубежом Delivery Hero описывает автоматизацию моделей против злоупотребления ваучерами. Uber — общую платформу, в том числе для времени прибытия. Airbnb — обновление рекомендаций почти в реальном времени. Netflix — маршрутизацию версий моделей. Lloyds — общую платформу и автоматизацию проверки дохода для ипотеки. Цифры в этих примерах опубликованы компаниями или их поставщиками; так и нужно их пересказывать.

И главный вывод совсем практический: не надо начинать с самой модной платформы. Начните с одной модели, которая уже важна людям. Договоритесь, как заметите проблему, кто проверит обновление и как вернётесь назад. Когда этот небольшой контур станет надёжным, его можно расширять.`});
 chrome(s,14,"ПРАКТИКА · КОМПАНИИ ВНЕДРЯЮТ MLOPS ПО-РАЗНОМУ");
 title(s,"Где MLOps уже работает —\nи что он даёт?",{w:8.8,size:29});
 s.text("10 примеров · одна идея: модель нужно безопасно довести до реального сервиса",{x:L,y:1.93,w:8.8,h:.25,size:11.2,color:C.muted});
 stage(s,"caseworld",{x:10.52,y:.65,size:1.78,rot:[10,-24,0],caption:"",px:520});
 const leftX=L,rightX=6.82,pw=5.72,top=2.34,rowH=.60;
 function caseTable(x,country,accent,items){
  s.rect({x,y:top,w:pw,h:3.72,fill:C.panel,fillT:3,line:accent,lineT:58,lineW:.8,radius:.06});
  label(s,country,x+.14,top+.12,2.1,accent);
  s.text("КОМПАНИЯ",{x:x+.15,y:top+.47,w:1.10,h:.15,size:7.1,bold:true,color:C.faint,charSpacing:.55});
  s.text("ГДЕ",{x:x+1.30,y:top+.47,w:1.10,h:.15,size:7.1,bold:true,color:C.faint,charSpacing:.55});
  s.text("ЧТО ДАЁТ MLOps",{x:x+2.43,y:top+.47,w:3.08,h:.15,size:7.1,bold:true,color:C.faint,charSpacing:.55});
  items.forEach(([company,where,benefit],i)=>{
   const yy=top+.70+i*rowH;
   if(i)s.line({x1:x+.13,y1:yy-.04,x2:x+pw-.13,y2:yy-.04,color:"FFFFFF",lineT:91,width:.5});
   s.text(company,{x:x+.15,y:yy+.04,w:1.08,h:.40,size:9.0,bold:true,color:accent,lineSpacingMultiple:1.0});
   s.text(where,{x:x+1.30,y:yy+.04,w:1.04,h:.44,size:8.4,color:C.white,lineSpacingMultiple:1.0});
   s.text(benefit,{x:x+2.43,y:yy+.04,w:3.08,h:.46,size:8.1,color:C.muted,lineSpacingMultiple:1.0});
  });
 }
 caseTable(leftX,"РОССИЯ",C.cyan,[
  ["X5","спрос,\nзапасы","AI Core объединяет обучение, проверку и запуск; ₽5 млрд — оценка эффекта X5"],
  ["Сбер","антифрод\nплатежей","проверка транзакций онлайн; инженер Сбера описал 100–200 мс"],
  ["Ozon","матчинг\nтоваров","векторы товаров считают потоком; команда описывает контроль деградации"],
  ["Яндекс","SpeechKit\n(2021)","DataSphere для полного ML-цикла; доклад называет масштаб до десятков тыс. RPS"],
  ["МТС AI","обучение\nв облаке","обучение и инференс в облаке; >₽1 млрд возможных вложений не потребовалось"],
 ]);
 caseTable(rightX,"ДРУГИЕ СТРАНЫ",C.lime,[
  ["Delivery Hero","ваучерный\nфрод","20+ моделей, общий цикл; компания сообщает о снижении фрода на 70%"],
  ["Uber","ETA —\nвремя пути","Michelangelo ведёт модель от данных и обучения до выпуска и контроля"],
  ["Airbnb","поиск\nжилья","обновления за 10–30 сек; A/B дал небольшой прирост броней без отмен"],
  ["Netflix","личные\nрекомендации","canary и маршрутизация версий; serving-платформа: ~1 млн запросов/сек"],
  ["Lloyds","модели\nбанка","сотни моделей на общей платформе; доход для ипотеки — дни → секунды"],
 ]);
 s.rect({x:L,y:6.26,w:11.75,h:.57,fill:C.panel2,line:C.gold,lineT:46,lineW:.8,radius:.07});
 s.text("ВЫВОД",{x:L+.16,y:6.45,w:.72,h:.15,size:8.2,bold:true,color:C.gold,charSpacing:.8});
 s.text("MLOps помогает обновлять модели без хаоса: проверить → выпустить → заметить проблему → откатить.",{x:L+1.02,y:6.40,w:10.43,h:.23,size:10.0,bold:true,color:C.white});
 slides.push(s);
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
const HEADS=["Хороший прогноз — плохой обед","Спрос изменился — прогноз не заметил","Пять шагов MLOps","Не подсказывайте будущее","Паспорт эксперимента","Проверка кандидата","Версии и откат","Три способа запуска","Постепенный выпуск","Мониторинг пользы","Переобучение с проверкой","Агенты под контролем","Агенты и математика","MLOps в компаниях"];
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
