const appColors = {
  TikTok: "var(--tiktok)", Instagram: "var(--instagram)", WhatsApp: "var(--whatsapp)",
  Waze: "var(--waze)", Risk: "var(--risk)", Safari: "var(--safari)", Fotos: "var(--fotos)"
};

// Cada fila conserva los minutos indicados para toda la franja original.
const records = [
  ["2026-11-03",0,2,61,"TikTok"],["2026-11-03",9,10,22,"Waze"],["2026-11-03",17,18,26,"Waze"],["2026-11-03",21,24,83,"Instagram"],["2026-11-03",21,22,12,"WhatsApp"],
  ["2026-11-02",0,1,31,"Instagram"],["2026-11-02",1,3,96,"TikTok"],["2026-11-02",9,10,27,"Waze"],["2026-11-02",13,14,24,"Waze"],["2026-11-02",14,15,34,"Instagram"],["2026-11-02",16,17,28,"Instagram"],["2026-11-02",19,20,11,"Waze"],["2026-11-02",21,22,25,"Instagram"],
  ["2026-11-01",10,15,81,"Instagram"],["2026-11-01",11,16,36,"TikTok"],["2026-11-01",11,16,15,"WhatsApp"],["2026-11-01",16,17,48,"Risk"],["2026-11-01",21,22,11,"Waze"],["2026-11-01",23,24,42,"Instagram"],
  ["2026-10-31",11,13,44,"Instagram"],["2026-10-31",15,17,43,"TikTok"],["2026-10-31",9,10,4,"WhatsApp"],
  ["2026-10-30",0,1,43,"TikTok"],["2026-10-30",8,9,43,"TikTok"],["2026-10-30",8,10,39,"Instagram"],["2026-10-30",10,11,18,"Waze"],["2026-10-30",18,20,8,"TikTok"],["2026-10-30",8,19,30,"WhatsApp"],["2026-10-30",21,23,67,"Instagram"],
  ["2026-10-29",0,2,79,"TikTok"],["2026-10-29",0,1,18,"Instagram"],["2026-10-29",8,9,7,"Instagram"],["2026-10-29",8,16,21,"WhatsApp"],["2026-10-29",14,15,18,"Safari"],["2026-10-29",18,21,24,"Instagram"],["2026-10-29",19,21,38,"WhatsApp"],["2026-10-29",13,14,26,"Waze"],["2026-10-29",16,18,43,"Waze"],
  ["2026-10-28",0,1,55,"Instagram"],["2026-10-28",9,10,23,"Waze"],["2026-10-28",8,12,12,"WhatsApp"],["2026-10-28",13,23,35,"WhatsApp"],["2026-10-28",13,14,16,"Waze"],["2026-10-28",13,17,22,"TikTok"],["2026-10-28",14,21,36,"Instagram"],["2026-10-28",23,24,58,"Instagram"],
  ["2026-10-27",1,2,91,"TikTok"],["2026-10-27",9,10,25,"Instagram"],["2026-10-27",10,13,25,"TikTok"],["2026-10-27",11,13,25,"Instagram"],["2026-10-27",12,13,13,"WhatsApp"],["2026-10-27",13,14,17,"Waze"],["2026-10-27",14,15,18,"Instagram"],["2026-10-27",15,17,37,"TikTok"],["2026-10-27",17,21,9,"WhatsApp"],["2026-10-27",18,19,13,"Waze"],["2026-10-27",22,23,10,"Instagram"],["2026-10-27",23,24,45,"TikTok"],
  ["2026-10-26",0,1,27,"TikTok"],["2026-10-26",7,9,7,"Instagram"],["2026-10-26",8,11,11,"WhatsApp"],["2026-10-26",14,16,43,"Instagram"],["2026-10-26",20,21,10,"WhatsApp"],["2026-10-26",20,21,10,"Waze"],["2026-10-26",22,24,44,"Instagram"],["2026-10-26",23,24,25,"TikTok"],
  ["2026-10-25",10,12,20,"Instagram"],["2026-10-25",11,13,11,"WhatsApp"],["2026-10-25",14,15,5,"WhatsApp"],["2026-10-25",14,15,10,"Instagram"],["2026-10-25",15,17,45,"Risk"],["2026-10-25",16,17,15,"Instagram"],["2026-10-25",18,20,7,"WhatsApp"],["2026-10-25",22,23,29,"Instagram"],["2026-10-25",23,24,5,"WhatsApp"],["2026-10-25",23,24,33,"TikTok"],
  ["2026-10-24",0,1,13,"TikTok"],["2026-10-24",10,11,15,"TikTok"],["2026-10-24",12,13,11,"Instagram"],["2026-10-24",12,13,19,"TikTok"],["2026-10-24",14,15,4,"Instagram"],["2026-10-24",21,22,26,"Fotos"],["2026-10-24",21,22,24,"WhatsApp"],
  ["2026-10-23",0,1,14,"Instagram"],["2026-10-23",1,2,50,"TikTok"],["2026-10-23",10,11,18,"Waze"],["2026-10-23",13,14,15,"Waze"],["2026-10-23",13,14,9,"WhatsApp"],["2026-10-23",21,23,33,"Instagram"],["2026-10-23",22,23,15,"Risk"],["2026-10-23",23,24,14,"TikTok"],
  ["2026-10-22",0,1,33,"Instagram"],["2026-10-22",9,10,9,"Instagram"],["2026-10-22",10,11,12,"TikTok"],["2026-10-22",11,12,24,"Instagram"],["2026-10-22",11,13,16,"WhatsApp"],["2026-10-22",13,14,21,"Waze"],["2026-10-22",16,17,7,"Instagram"],["2026-10-22",19,20,26,"Waze"],["2026-10-22",23,24,10,"TikTok"],
  ["2026-10-21",1,2,34,"TikTok"],["2026-10-21",8,9,14,"TikTok"],["2026-10-21",9,10,34,"TikTok"],["2026-10-21",10,11,39,"TikTok"],["2026-10-21",12,13,15,"Instagram"],["2026-10-21",13,14,26,"Waze"],["2026-10-21",12,13,21,"TikTok"],["2026-10-21",21,22,18,"Waze"],["2026-10-21",22,24,48,"Instagram"],["2026-10-21",22,23,13,"WhatsApp"],["2026-10-21",23,24,14,"TikTok"],
  ["2026-10-20",1,3,30,"Instagram"],["2026-10-20",9,10,22,"Waze"],["2026-10-20",13,14,25,"Waze"],["2026-10-20",17,20,38,"WhatsApp"],["2026-10-20",17,18,25,"Safari"],["2026-10-20",21,22,6,"Instagram"],["2026-10-20",23,24,7,"Instagram"],["2026-10-20",22,24,46,"WhatsApp"],["2026-10-20",22,23,30,"Risk"]
].map(([date,start,end,minutes,app]) => ({date,start,end,minutes,app}));

const dailyTotals = [
  ["2026-10-20",347],["2026-10-21",412],["2026-10-22",337],["2026-10-23",312],["2026-10-24",165],
  ["2026-10-25",267],["2026-10-26",339],["2026-10-27",461],["2026-10-28",360],["2026-10-29",350],
  ["2026-10-30",322],["2026-10-31",161],["2026-11-01",348],["2026-11-02",459],["2026-11-03",341]
].map(([date,minutes]) => ({date,minutes}));


const colors={TikTok:"#111111",Instagram:"#d62976",WhatsApp:"#25d366",Waze:"#31a8ff",Risk:"#b3262e",Safari:"#087aff",Fotos:"#5294f5"};
const appMarks={
 TikTok:`<svg viewBox="0 0 64 64"><path fill="#25f4ee" d="M38 7v29a10 10 0 1 1-8-9.8v9a2 2 0 1 0 2 2V7h6c1 7 6 11 14 12v8c-6 0-11-2-14-6v15a18 18 0 1 1-8-14.8V7z" transform="translate(-2 0)"/><path fill="#fe2c55" d="M38 7v29a10 10 0 1 1-8-9.8v9a2 2 0 1 0 2 2V7h6c1 7 6 11 14 12v8c-6 0-11-2-14-6v15a18 18 0 1 1-8-14.8V7z" transform="translate(2 0)"/><path fill="#fff" d="M38 7v29a10 10 0 1 1-8-9.8v9a2 2 0 1 0 2 2V7h6c1 7 6 11 14 12v8c-6 0-11-2-14-6v15a18 18 0 1 1-8-14.8V7z"/></svg>`,
 Instagram:`<svg viewBox="0 0 64 64"><rect x="12" y="12" width="40" height="40" rx="12" fill="none" stroke="#fff" stroke-width="5"/><circle cx="32" cy="32" r="10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="45" cy="19" r="3" fill="#fff"/></svg>`,
 WhatsApp:`<svg viewBox="0 0 64 64"><path fill="#fff" d="M32 9a22 22 0 0 0-18.8 33.4L10 55l13-3.1A22 22 0 1 0 32 9zm0 39a17 17 0 0 1-8.6-2.3l-1.1-.6-7.7 1.8 2-7.5-.7-1.2A17 17 0 1 1 32 48z"/><path fill="#25d366" d="M25 21c-1.1-1.7-2.4-1.5-3.4-1.5-1.8 0-3.6 2.2-3.6 5.2s2.2 6.1 2.5 6.6c.3.4 4.3 7 10.7 9.5 5.2 2 6.3 1.6 7.4 1.5 1.1-.1 3.6-1.5 4.2-3 .5-1.5.5-2.8.4-3.1-.2-.3-.6-.5-1.3-.9s-4-2-4.6-2.2c-.6-.2-1-.3-1.4.4-.4.7-1.7 2.2-2.1 2.7-.4.4-.8.5-1.5.2-.7-.4-2.8-1-5.3-3.2-2-1.8-3.3-4-3.7-4.7-.4-.7 0-1 .3-1.4l1-1.2c.4-.4.5-.7.7-1.1.2-.4.1-.8 0-1.2z"/></svg>`,
 Waze:`<svg viewBox="0 0 64 64"><path fill="#fff" d="M32 9c-12 0-21 8-21 19 0 7 4 12 10 16l-2 9 10-5h5c12 0 21-8 21-19S44 9 32 9z"/><circle cx="25" cy="28" r="3" fill="#31a8ff"/><circle cx="40" cy="28" r="3" fill="#31a8ff"/><path d="M24 37q8 7 16 0" fill="none" stroke="#31a8ff" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="19" r="2" fill="#31a8ff"/><circle cx="48" cy="19" r="2" fill="#31a8ff"/></svg>`,
 Risk:`<svg viewBox="0 0 64 64"><path fill="#d7353d" stroke="#fff" stroke-width="2" d="M32 7 51 15v15c0 12-8 21-19 27C21 51 13 42 13 30V15z"/><path fill="#fff" d="m32 16 3.6 9.5 10 .4-7.8 6.2 2.8 9.7-8.6-5.5-8.6 5.5 2.8-9.7-7.8-6.2 10-.4z"/></svg>`,
 Safari:`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="23" fill="#fff"/><circle cx="32" cy="32" r="19" fill="none" stroke="#087aff" stroke-width="2"/><path d="m42 19-7 16-14 10 7-16z" fill="#ff4b55"/><path d="m22 45 7-16 14-10-7 16z" fill="#1688ff"/><circle cx="32" cy="32" r="3" fill="#fff"/></svg>`,
 Fotos:`<svg viewBox="0 0 64 64"><path fill="#ff453a" d="M32 31C20 24 24 9 32 8s12 16 0 23z"/><path fill="#ff9f0a" d="M33 32c7-12 22-8 23 0s-16 12-23 0z"/><path fill="#ffd60a" d="M32 33c12-7 8-22 0-23s-12 16 0 23z"/><path fill="#34c759" d="M31 32c-7 12-22 8-23 0s16-12 23 0z"/><path fill="#00c7be" d="M32 33c-12 7-8 22 0 23s12-16 0-23z"/><path fill="#0a84ff" d="M33 32c-7-12-22-8-23 0s16 12 23 0z"/><circle cx="32" cy="32" r="5" fill="#fff"/></svg>`
};
function appIcon(app,extra=""){return `<span class="app-logo ${extra}" data-app="${app}" style="--brand:${colors[app]}" aria-hidden="true">${appMarks[app]}</span>`;}
const fmt=n=>{const h=Math.floor(n/60),m=n%60;return h?`${h} h ${String(m).padStart(2,"0")} min`:`${m} min`};
const dates={"10":"OCT","11":"NOV"};
const shortDate=d=>{const [,m,day]=d.split("-");return `${Number(day)} ${dates[m]}`};

// Porcentajes a partir de la suma de las duraciones registradas por app.
const greenPalette=["#53785a","#75a278","#8bad88","#aabd9f","#bdcfb8","#d1dfcc","#e1eadf"];
const appTotals=Object.fromEntries(Object.keys(colors).map(app=>[app,0]));
records.forEach(record=>appTotals[record.app]+=record.minutes);
const totalRecorded=Object.values(appTotals).reduce((sum,value)=>sum+value,0);
const appShares=Object.entries(appTotals).map(([app,minutes])=>({app,minutes,percent:minutes/totalRecorded*100})).sort((a,b)=>b.minutes-a.minutes);
appShares.forEach((item,index)=>item.color=greenPalette[index]);
function renderAppShares(){
 const list=document.querySelector("#app-share-list"),graphic=document.querySelector("#share-graphic"),cards=document.querySelector("#share-app-cards");
 list.innerHTML=appShares.map((item,index)=>`<div class="share-stat" data-app="${item.app}" style="--share-color:${item.color}"><strong>${item.percent.toFixed(1)}%</strong><span>${item.app}</span><small>${fmt(item.minutes)} registrados</small></div>`).join("");
 cards.innerHTML=appShares.map(item=>`<div class="share-app-card" data-app="${item.app}" style="--share-color:${item.color}">${appIcon(item.app,"share-card-icon")}<span><strong>${item.app}</strong><small>${fmt(item.minutes)} en 15 días</small></span></div>`).join("");
 let cursor=0;const appStops=appShares.map(item=>{const start=cursor;cursor+=item.percent;return {item,start,end:cursor};});
 const center={x:20,y:250},inner=104,outer=236,point=(radius,angle)=>({x:center.x+radius*Math.cos(angle*Math.PI/180),y:center.y+radius*Math.sin(angle*Math.PI/180)});
 const rays=Array.from({length:168},(_,index)=>{const angle=-82+index*(164/167),pct=index/167*100,app=appStops.find(stop=>pct>=stop.start&&pct<stop.end)?.item||appShares[appShares.length-1],start=point(inner,angle),end=point(outer,angle);return `<line data-app="${app.app}" x1="${start.x.toFixed(1)}" y1="${start.y.toFixed(1)}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" stroke="${app.color}" stroke-width="${index%4===0?2.3:1.6}" opacity="${index%4===0?.82:.55}"/>`;}).join("");
 const outerStart=point(outer,-82),outerEnd=point(outer,82),innerStart=point(inner,-82),innerEnd=point(inner,82);
 const band=`M ${outerStart.x} ${outerStart.y} A ${outer} ${outer} 0 0 1 ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A ${inner} ${inner} 0 0 0 ${innerStart.x} ${innerStart.y} Z`;
 const arc=`M ${outerStart.x} ${outerStart.y} A ${outer} ${outer} 0 0 1 ${outerEnd.x} ${outerEnd.y}`;
 graphic.innerHTML=`<svg class="radial-share" viewBox="0 0 280 500" aria-hidden="true"><defs><radialGradient id="share-glow" cx="100%" cy="50%" r="100%"><stop offset="0" stop-color="#75a278" stop-opacity=".3"/><stop offset="1" stop-color="#c2d9c3" stop-opacity=".05"/></radialGradient></defs><path class="share-glow" d="M ${center.x} ${center.y} L ${outerStart.x} ${outerStart.y} A ${outer} ${outer} 0 0 1 ${outerEnd.x} ${outerEnd.y} Z" fill="url(#share-glow)"/><path class="share-band" d="${band}" fill="#dce8da"/><path class="share-arc" d="${arc}" fill="none" stroke="#9ab59a" stroke-width="1" stroke-dasharray="1 4"/>${rays}<circle cx="${center.x}" cy="${center.y}" r="3" fill="#53785a"/></svg>`;
 const highlight=app=>{document.querySelectorAll(".share-layout [data-app]").forEach(element=>{element.classList.toggle("is-active",element.dataset.app===app);element.classList.toggle("is-dim",Boolean(app)&&element.dataset.app!==app);});};
 document.querySelectorAll(".share-stat,.share-app-card").forEach(item=>{item.addEventListener("pointerenter",()=>highlight(item.dataset.app));item.addEventListener("pointerleave",()=>highlight(null));item.addEventListener("focus",()=>highlight(item.dataset.app));item.addEventListener("blur",()=>highlight(null));});
}
function renderDiary(){
 const grid=document.querySelector("#dg-grid"),modal=document.querySelector("#dg-modal");
 if(!grid||!modal)return;
 const panel=document.querySelector("#dg-panel"),tip=document.querySelector("#dg-tooltip"),gantt=document.querySelector("#dg-gantt"),stats=document.querySelector("#dg-stats"),title=document.querySelector("#dg-title"),kicker=document.querySelector("#dg-kicker"),prev=document.querySelector("#dg-prev"),next=document.querySelector("#dg-next"),legend=document.querySelector("#dg-legend .ramp");
 // Un verde por aplicación (solo la paleta verde de la web)
 const appGreens={Instagram:"#53785a",TikTok:"#75a278",Waze:"#8bad88",WhatsApp:"#aabd9f",Risk:"#3a5c42",Safari:"#9cc49c",Fotos:"#c2d9c3"};
 const days=dailyTotals.map(item=>item.date).sort();
 const totalByDate=Object.fromEntries(dailyTotals.map(item=>[item.date,item.minutes]));
 const rowsByDate={};records.forEach(record=>{(rowsByDate[record.date]??=[]).push(record);});
 const p2=n=>String(n).padStart(2,"0"),hourLabel=h=>`${p2(h%24)}:00`;
 const cap=text=>text.charAt(0).toUpperCase()+text.slice(1);
 // Intensidad: del verde claro (menos uso) al verde oscuro (más uso)
 const lo=[194,217,195],hi=[83,120,90],values=Object.values(totalByDate),min=Math.min(...values),max=Math.max(...values);
 const intensity=minutes=>(minutes-min)/(max-min||1);
 const tone=t=>`rgb(${lo.map((c,i)=>Math.round(c+(hi[i]-c)*t)).join(",")})`;
 legend.innerHTML=[0,.33,.66,1].map(t=>`<i style="background:${tone(t)}"></i>`).join("");

 // Calendario: 7 columnas, de lunes a domingo, solo con los días registrados
 const lead=(new Date(`${days[0]}T12:00:00`).getDay()+6)%7;
 grid.innerHTML='<span class="dg-empty" aria-hidden="true"></span>'.repeat(lead)+days.map((date,index)=>{
  const minutes=totalByDate[date],t=intensity(minutes),dayNumber=Number(date.slice(8)),monthTag=index===0||dayNumber===1?`<span class="dg-month">${dates[date.slice(5,7)]}</span>`:"";
  return `<button class="dg-day" type="button" data-date="${date}" aria-label="${dayNumber} de ${new Intl.DateTimeFormat("es-ES",{month:"long"}).format(new Date(`${date}T12:00:00`))}, ${fmt(minutes)} de uso"><span class="dg-num">${dayNumber}</span>${monthTag}<span class="dg-meter"><i style="--w:${Math.round(28+t*72)}%;--tone:${tone(t)}"></i></span></button>`;
 }).join("");

 // Panel con la línea de tiempo del día
 let current=null,trigger=null,closeTimer=null;
 const hideTip=()=>{tip.hidden=true;};
 const showTip=(segment,x,y)=>{
  tip.innerHTML=`<strong>${segment.dataset.app}</strong><span>${segment.dataset.time}</span><br><span>${segment.dataset.min} de uso</span>`;
  tip.hidden=false;
  const w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=`${Math.max(8,Math.min(window.innerWidth-w-8,x-w/2))}px`;
  tip.style.top=`${y-h-14<8?y+18:y-h-14}px`;
 };
 const draw=date=>{
  current=date;hideTip();
  const index=days.indexOf(date),entries=(rowsByDate[date]||[]).slice().sort((a,b)=>a.start-b.start||a.end-b.end);
  const byApp={};entries.forEach(record=>{(byApp[record.app]??=[]).push(record);});
  const apps=Object.keys(byApp).map(app=>({app,minutes:byApp[app].reduce((sum,record)=>sum+record.minutes,0)})).sort((a,b)=>b.minutes-a.minutes);
  kicker.textContent=`DÍA ${index+1} DE ${days.length}`;
  title.textContent=cap(new Intl.DateTimeFormat("es-ES",{weekday:"long",day:"numeric",month:"long"}).format(new Date(`${date}T12:00:00`)));
  stats.innerHTML=`<div class="dg-stat"><small>TOTAL DE USO</small><strong>${fmt(totalByDate[date])}</strong></div><div class="dg-stat"><small>APP MÁS USADA</small><strong>${apps[0].app}<em>${fmt(apps[0].minutes)}</em></strong></div>`;
  const ticks=Array.from({length:9},(_,i)=>i*3);
  let segmentIndex=0;
  gantt.innerHTML=`<div class="dg-axis"><span></span><div class="dg-axis-scale">${ticks.map(h=>`<span style="left:${h/24*100}%">${p2(h)}</span>`).join("")}</div></div>`+apps.map(item=>`<div class="dg-row"><div class="dg-label"><strong>${item.app}</strong><small>${fmt(item.minutes)}</small></div><div class="dg-plot">${byApp[item.app].map(record=>`<button class="dg-seg" type="button" data-app="${record.app}" data-time="${hourLabel(record.start)}–${hourLabel(record.end)}" data-min="${fmt(record.minutes)}" aria-label="${record.app}, ${hourLabel(record.start)} a ${hourLabel(record.end)}, ${fmt(record.minutes)}" style="--l:${record.start/24*100}%;--w:${(record.end-record.start)/24*100}%;--c:${appGreens[record.app]||"#75a278"};--i:${segmentIndex++}"></button>`).join("")}</div></div>`).join("");
  prev.disabled=index===0;next.disabled=index===days.length-1;
 };
 const open=(date,button)=>{
  clearTimeout(closeTimer);trigger=button||trigger;draw(date);
  modal.hidden=false;document.documentElement.classList.add("dg-lock");
  requestAnimationFrame(()=>{modal.classList.add("is-open");panel.scrollTop=0;panel.focus({preventScroll:true});});
 };
 const close=()=>{
  if(modal.hidden)return;
  modal.classList.remove("is-open");hideTip();document.documentElement.classList.remove("dg-lock");
  closeTimer=setTimeout(()=>{modal.hidden=true;if(trigger)trigger.focus({preventScroll:true});},260);
 };
 const step=direction=>{const index=days.indexOf(current)+direction;if(index>=0&&index<days.length){draw(days[index]);panel.scrollTop=0;}};

 grid.addEventListener("click",event=>{const button=event.target.closest(".dg-day");if(button)open(button.dataset.date,button);});
 prev.addEventListener("click",()=>step(-1));next.addEventListener("click",()=>step(1));
 document.querySelector("#dg-close").addEventListener("click",close);
 modal.querySelector("[data-dg-close]").addEventListener("click",close);
 gantt.addEventListener("pointermove",event=>{const segment=event.target.closest(".dg-seg");if(segment)showTip(segment,event.clientX,event.clientY);else hideTip();});
 gantt.addEventListener("pointerleave",hideTip);
 gantt.addEventListener("focusin",event=>{const segment=event.target.closest(".dg-seg");if(segment){const rect=segment.getBoundingClientRect();showTip(segment,rect.left+rect.width/2,rect.top);}});
 gantt.addEventListener("focusout",hideTip);
 panel.addEventListener("scroll",hideTip,{passive:true});
 document.addEventListener("keydown",event=>{
  if(modal.hidden)return;
  if(event.key==="Escape"){event.preventDefault();close();}
  else if(event.key==="ArrowLeft"){event.preventDefault();step(-1);}
  else if(event.key==="ArrowRight"){event.preventDefault();step(1);}
  else if(event.key==="Tab"){
   const items=[...panel.querySelectorAll("button:not(:disabled)")];if(!items.length)return;
   const first=items[0],last=items[items.length-1];
   if(event.shiftKey&&(document.activeElement===first||document.activeElement===panel)){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
}
function renderPatterns(){
 const stage=document.querySelector("#pt-stage");
 if(!stage)return;
 const svg=document.querySelector("#pt-arc"),hoursEl=document.querySelector("#pt-hours"),info=document.querySelector("#pt-info"),cardsEl=document.querySelector("#pt-cards"),section=document.querySelector("#patrones");
 // Un verde por aplicación (solo la paleta verde de la web)
 const appGreens={Instagram:"#53785a",TikTok:"#75a278",Waze:"#8bad88",WhatsApp:"#aabd9f",Risk:"#3a5c42",Safari:"#9cc49c",Fotos:"#c2d9c3"};
 const p2=n=>String(n).padStart(2,"0"),mod=(n,m)=>((n%m)+m)%m,pct=n=>`${Math.round(n)} %`;
 const totalDays=new Set(records.map(record=>record.date)).size;

 // 1) Día medio: para cada hora, minutos acumulados por app en los 15 días.
 //    Una franja de varias horas reparte sus minutos por igual entre las horas que abarca.
 const hours=Array.from({length:24},(_,hour)=>{
  const perApp={},daysByApp={};
  records.forEach(record=>{
   if(record.start<=hour&&hour<record.end){
    perApp[record.app]=(perApp[record.app]||0)+record.minutes/(record.end-record.start);
    (daysByApp[record.app]??=new Set()).add(record.date);
   }
  });
  const total=Object.values(perApp).reduce((sum,value)=>sum+value,0);
  const ranked=Object.entries(perApp).map(([app,minutes])=>({app,minutes,days:daysByApp[app].size})).sort((a,b)=>b.minutes-a.minutes);
  const winner=ranked[0]||null;
  return {hour,perApp,total,winner,share:winner?winner.minutes/total*100:0};
 });

 // 2) Franjas: mañana 6–13 h, tarde 14–20 h, noche 21–5 h
 const range=(from,to)=>{const list=[];for(let h=from;h!==mod(to+1,24);h=mod(h+1,24))list.push(h);return list;};
 const bands=[{name:"MAÑANA",label:"6–13 h",hours:range(6,13)},{name:"TARDE",label:"14–20 h",hours:range(14,20)},{name:"NOCHE",label:"21–5 h",hours:range(21,5)}].map(band=>{
  const perApp={};let total=0;
  band.hours.forEach(h=>{Object.entries(hours[h].perApp).forEach(([app,minutes])=>{perApp[app]=(perApp[app]||0)+minutes;total+=minutes;});});
  const leader=Object.entries(perApp).sort((a,b)=>b[1]-a[1])[0]||null;
  const peak=band.hours.reduce((best,h)=>hours[h].total>hours[best].total?h:best,band.hours[0]);
  return {...band,leader:leader&&{app:leader[0],share:leader[1]/total*100},peak};
 });
 cardsEl.innerHTML=bands.map((band,index)=>`<button class="pt-card" type="button" data-band="${index}" title="Ir a la hora con más uso de la franja (${p2(band.peak)}:00)"><span class="pt-card-top"><span>${band.name}</span><span>${band.label.toUpperCase()}</span></span><span>${band.leader?`<strong>${band.leader.app}</strong><small>${pct(band.leader.share)} del uso de la franja</small><span class="pt-card-bar"><i style="width:${band.leader.share}%;background:${appGreens[band.leader.app]}"></i></span>`:`<strong>—</strong><small>Sin registros</small>`}</span></button>`).join("");

 // 3) Rueda
 const STEP=22,rad=Math.PI/180;
 const g={W:0,H:0,cx:0,cy:0,R:0,off:0,spacing:0};
 hoursEl.innerHTML=hours.map(item=>`<button class="pt-hour" type="button" tabindex="-1" data-h="${item.hour}" aria-label="${p2(item.hour)}:00">${p2(item.hour)}</button>`).join("");
 const hourNodes=[...hoursEl.children];
 svg.innerHTML='<circle class="ring"></circle>'+hours.map(()=>'<circle class="dot"></circle>').join("");
 const ring=svg.querySelector(".ring"),dotNodes=[...svg.querySelectorAll(".dot")];

 const peakHour=hours.reduce((best,item)=>item.total>hours[best].total?item.hour:best,0);
 let target=peakHour,pos=peakHour,raf=0,shown=-1;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

 function measure(){
  const rect=stage.getBoundingClientRect(),compact=rect.width<620;
  g.W=rect.width;g.H=rect.height;
  g.spacing=g.H/4.4;g.R=g.spacing/Math.sin(STEP*rad);
  const arcX=g.W*(compact?.19:.2);
  g.cx=arcX-g.R;g.cy=g.H/2;g.off=compact?24:46;
  const big=Math.min(g.H*.17,compact?60:92);
  stage.style.setProperty("--pt-big",`${big}px`);
  stage.style.setProperty("--pt-info-left",`${Math.round(arcX+g.off+big*1.28+(compact?18:34))}px`);
  svg.setAttribute("viewBox",`0 0 ${g.W} ${g.H}`);
  ring.setAttribute("cx",g.cx);ring.setAttribute("cy",g.cy);ring.setAttribute("r",g.R);
 }
 function layout(){
  hourNodes.forEach((node,h)=>{
   const d=mod(h-pos+12,24)-12,ad=Math.abs(d),dot=dotNodes[h];
   if(ad>2.9){node.style.opacity=0;node.style.visibility="hidden";dot.setAttribute("opacity",0);return;}
   const phi=d*STEP,r=g.R+g.off;
   const scale=ad<=1?1-ad*.54:.46-(ad-1)*.1;
   const opacity=ad<=1?1-ad*.58:Math.max(0,.42-(ad-1)*.3);
   node.style.visibility="visible";
   node.style.opacity=Math.max(0,opacity);
   node.style.transform=`translate(${g.cx+r*Math.cos(phi*rad)}px,${g.cy+r*Math.sin(phi*rad)}px) rotate(${phi}deg) scale(${Math.max(.2,scale)}) translate(0,-50%)`;
   node.classList.toggle("is-sel",ad<.5);
   dot.setAttribute("cx",g.cx+g.R*Math.cos(phi*rad));dot.setAttribute("cy",g.cy+g.R*Math.sin(phi*rad));
   dot.setAttribute("r",ad<.5?5.5:3);dot.setAttribute("opacity",Math.max(0,1-ad*.4));dot.classList.toggle("is-sel",ad<.5);
  });
 }
 function renderInfo(h){
  const item=hours[h];
  info.innerHTML=item.winner
   ?`<div class="pt-info-inner"><strong class="pt-app">${item.winner.app}</strong><span class="pt-phrase">${pct(item.share)} de mi tiempo a esta hora</span><span class="pt-sub">${item.winner.days} de ${totalDays} días · ${(item.winner.minutes/totalDays).toFixed(1).replace(".",",")} min de media</span><span class="pt-meter"><b style="width:${item.share}%;background:${appGreens[item.winner.app]}"></b></span></div>`
   :`<div class="pt-info-inner"><strong class="pt-app">Sin registros</strong><span class="pt-phrase">No usé el móvil a esta hora en ninguno de los ${totalDays} días.</span></div>`;
  const band=bands.findIndex(entry=>entry.hours.includes(h));
  cardsEl.querySelectorAll(".pt-card").forEach((card,index)=>card.classList.toggle("is-active",index===band));
  stage.setAttribute("aria-valuetext",`${p2(h)}:00, ${item.winner?item.winner.app:"sin registros"}`);
 }
 function sync(){const h=mod(Math.round(target),24);if(h!==shown){shown=h;renderInfo(h);}}
 function tick(){
  const diff=target-pos;
  if(Math.abs(diff)<.003){pos=target;layout();raf=0;return;}
  pos+=diff*.2;layout();raf=requestAnimationFrame(tick);
 }
 function go(newTarget,instant){
  target=newTarget;sync();
  if(reduced||instant){pos=target;layout();return;}
  if(!raf)raf=requestAnimationFrame(tick);
 }
 const step=direction=>go(Math.round(target)+direction);
 const goToHour=h=>go(Math.round(target)+(mod(h-Math.round(target)+12,24)-12));

 // Arrastrar con ratón o dedo (en vertical)
 let drag=null;
 stage.addEventListener("pointerdown",event=>{
  if(event.button!==undefined&&event.button!==0)return;
  drag={y:event.clientY,start:pos,moved:false,node:event.target.closest(".pt-hour")};
  stage.setPointerCapture(event.pointerId);
 });
 stage.addEventListener("pointermove",event=>{
  if(!drag)return;
  const dy=event.clientY-drag.y;
  if(!drag.moved&&Math.abs(dy)>6){drag.moved=true;stage.classList.add("is-dragging");}
  if(drag.moved){target=drag.start-dy/g.spacing;pos=target;sync();layout();}
 });
 const release=()=>{
  if(!drag)return;
  const wasClick=!drag.moved,node=drag.node;
  drag=null;stage.classList.remove("is-dragging");
  if(wasClick&&node){goToHour(Number(node.dataset.h));}
  else go(Math.round(target));
 };
 stage.addEventListener("pointerup",release);stage.addEventListener("pointercancel",release);

 // Rueda del ratón / trackpad, solo cuando el cursor está sobre la rueda
 let acc=0,lastStep=0;
 stage.addEventListener("wheel",event=>{
  event.preventDefault();
  acc+=(event.deltaY||event.deltaX)*(event.deltaMode===1?16:1);
  const now=performance.now();
  if(Math.abs(acc)>=40&&now-lastStep>90){step(acc>0?1:-1);acc=0;lastStep=now;}
 },{passive:false});

 // Flechas del teclado
 let inView=false;
 new IntersectionObserver(entries=>{inView=entries.some(entry=>entry.isIntersecting);},{threshold:.4}).observe(section);
 document.addEventListener("keydown",event=>{
  if(!inView||event.metaKey||event.ctrlKey||event.altKey)return;
  const diary=document.querySelector("#dg-modal");if(diary&&!diary.hidden)return;
  const focused=document.activeElement===stage,key=event.key;
  if(key==="ArrowRight"||(focused&&key==="ArrowDown")){event.preventDefault();step(1);}
  else if(key==="ArrowLeft"||(focused&&key==="ArrowUp")){event.preventDefault();step(-1);}
 });

 // Tarjetas: llevan la rueda a la hora con más uso de su franja
 cardsEl.addEventListener("click",event=>{const card=event.target.closest(".pt-card");if(card)goToHour(bands[Number(card.dataset.band)].peak);});

 measure();
 if("ResizeObserver" in window)new ResizeObserver(()=>{measure();layout();}).observe(stage);else window.addEventListener("resize",()=>{measure();layout();});
 // Entrada: la rueda gira hasta la hora de más uso al llegar a la sección
 pos=target-6;layout();sync();
 const intro=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){intro.disconnect();go(target);}},{threshold:.35});intro.observe(stage);
}

function renderTuDia(){
 const line=document.querySelector("#td-line");
 if(!line)return;
 const chipsEl=document.querySelector("#td-chips"),hint=document.querySelector("#td-hint"),count=document.querySelector("#td-count"),compareBtn=document.querySelector("#td-compare"),repeatBtn=document.querySelector("#td-repeat"),buildView=document.querySelector("#td-build"),resultView=document.querySelector("#td-result"),rings=document.querySelector("#td-rings"),title=document.querySelector("#td-title"),lead=document.querySelector("#td-lead"),facts=document.querySelector("#td-facts"),detail=document.querySelector("#td-detail"),readout=document.querySelector("#td-readout"),legend=document.querySelector("#td-legend");
 // Un verde por aplicación (solo la paleta verde de la web)
 const appGreens={Instagram:"#53785a",TikTok:"#75a278",Waze:"#8bad88",WhatsApp:"#aabd9f",Risk:"#3a5c42",Safari:"#9cc49c",Fotos:"#c2d9c3"};
 const codes={Instagram:"IG",TikTok:"TT",Waze:"WZ",WhatsApp:"WA",Risk:"RK",Safari:"SF",Fotos:"FT"};
 const p2=n=>String(n).padStart(2,"0"),code=app=>codes[app]||app.slice(0,2).toUpperCase(),colorOf=app=>appGreens[app]||"#75a278";
 const hrs=n=>`${n} ${n===1?"hora":"horas"}`;
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const mix=(hex,other,t)=>"#"+rgb(hex).map((c,i)=>Math.round(c+(rgb(other)[i]-c)*t).toString(16).padStart(2,"0")).join("");
 const textOn=hex=>{const [r,g,b]=rgb(hex);return (0.299*r+0.587*g+0.114*b)>150?"#1d2b20":"#ffffff";};

 // Las apps de los datos, de más a menos minutos
 const minutesByApp={};records.forEach(record=>{minutesByApp[record.app]=(minutesByApp[record.app]||0)+record.minutes;});
 const apps=Object.keys(minutesByApp).sort((a,b)=>minutesByApp[b]-minutesByApp[a]);

 // Mi día medio: la app dominante de cada hora (mismo cálculo que PATRONES)
 const mine=Array.from({length:24},(_,hour)=>{
  const perApp={};
  records.forEach(record=>{if(record.start<=hour&&hour<record.end)perApp[record.app]=(perApp[record.app]||0)+record.minutes/(record.end-record.start);});
  const ranked=Object.entries(perApp).sort((a,b)=>b[1]-a[1]);
  return {app:ranked[0]?ranked[0][0]:null,total:ranked.reduce((sum,item)=>sum+item[1],0)};
 });
 const myPeak=mine.reduce((best,item,hour)=>item.total>mine[best].total?hour:best,0);

 // Estado del usuario
 let selected=null,user=Array(24).fill(null);

 chipsEl.innerHTML=apps.map(app=>`<button class="td-chip" type="button" data-app="${app}" aria-pressed="false" style="--c:${colorOf(app)}"><i></i>${app}</button>`).join("")+'<button class="td-chip td-erase" type="button" data-app="__erase" aria-pressed="false"><i>×</i>Borrar</button>';
 line.innerHTML=Array.from({length:24},(_,hour)=>`<button class="td-cell" type="button" data-h="${hour}" aria-label="${p2(hour)}:00, sin app"><span class="td-code"></span><span class="td-hour">${p2(hour)}</span></button>`).join("");
 const cells=[...line.children],chips=[...chipsEl.children];

 const paintCell=hour=>{
  const cell=cells[hour],app=user[hour];
  cell.classList.toggle("is-set",!!app);
  if(app){cell.style.setProperty("--c",colorOf(app));cell.style.setProperty("--tc",textOn(colorOf(app)));}else{cell.style.removeProperty("--c");cell.style.removeProperty("--tc");}
  cell.firstElementChild.textContent=app?code(app):"";
  cell.setAttribute("aria-label",`${p2(hour)}:00, ${app||"sin app"}`);
 };
 const refresh=()=>{
  const filled=user.filter(Boolean).length;
  count.innerHTML=`<b>${filled}</b> DE 24 HORAS RELLENAS`;
  compareBtn.disabled=filled===0;
 };
 const select=app=>{
  selected=app;
  chips.forEach(chip=>chip.setAttribute("aria-pressed",String(chip.dataset.app===app)));
  hint.textContent=app==="__erase"?"Modo borrar: toca o arrastra sobre las horas que quieras vaciar.":app?`Pintando con ${app}. Toca o arrastra sobre las horas en las que más la usas.`:hint.dataset.default;
 };
 hint.dataset.default=hint.textContent;
 chipsEl.addEventListener("click",event=>{const chip=event.target.closest(".td-chip");if(chip)select(selected===chip.dataset.app?null:chip.dataset.app);});

 // Pintar tocando o arrastrando (una app por hora)
 let painting=null,lastHour=-1;
 const apply=hour=>{
  if(hour===lastHour)return;lastHour=hour;
  const value=painting==="erase"?null:selected;
  if(user[hour]===value)return;
  user[hour]=value;paintCell(hour);refresh();
 };
 const nudge=()=>{chipsEl.classList.remove("is-nudge");void chipsEl.offsetWidth;chipsEl.classList.add("is-nudge");hint.textContent="Primero elige una app arriba.";};
 line.addEventListener("pointerdown",event=>{
  const cell=event.target.closest(".td-cell");if(!cell||(event.button!==undefined&&event.button!==0))return;
  if(!selected){nudge();return;}
  const hour=Number(cell.dataset.h);
  painting=(selected==="__erase"||user[hour]===selected)?"erase":"paint";
  lastHour=-1;apply(hour);
  line.setPointerCapture(event.pointerId);
 });
 line.addEventListener("pointermove",event=>{
  if(!painting)return;
  const under=document.elementFromPoint(event.clientX,event.clientY),cell=under&&under.closest&&under.closest(".td-cell");
  if(cell&&line.contains(cell))apply(Number(cell.dataset.h));
 });
 const stop=()=>{painting=null;lastHour=-1;};
 line.addEventListener("pointerup",stop);line.addEventListener("pointercancel",stop);
 // Teclado: Enter o espacio sobre una hora
 line.addEventListener("click",event=>{
  if(event.detail!==0)return;
  const cell=event.target.closest(".td-cell");if(!cell)return;
  if(!selected){nudge();return;}
  const hour=Number(cell.dataset.h);
  user[hour]=(selected==="__erase"||user[hour]===selected)?null:selected;paintCell(hour);refresh();
 });

 // Comparar: dos anillos concéntricos (exterior = tú, interior = yo)
 const CX=230,CY=230,pad=.7,rad=Math.PI/180;
 const pt=(angle,r)=>[CX+r*Math.cos(angle*rad),CY+r*Math.sin(angle*rad)].map(n=>n.toFixed(2));
 const wedge=(hour,rIn,rOut)=>{
  const a0=hour*15-90+pad,a1=(hour+1)*15-90-pad,[x0,y0]=pt(a0,rOut),[x1,y1]=pt(a1,rOut),[x2,y2]=pt(a1,rIn),[x3,y3]=pt(a0,rIn);
  return `M${x0} ${y0}A${rOut} ${rOut} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${rIn} ${rIn} 0 0 0 ${x3} ${y3}Z`;
 };
 const ringOut=[150,192],ringIn=[98,140];
 const userTint=hex=>mix(hex,"#d4e8a0",.5);
 const segment=(hour,app,[rIn,rOut],tint,isMine)=>{
  const mid=hour*15+7.5-90,[tx,ty]=pt(mid,(rIn+rOut)/2);
  if(!app)return `<g class="td-seg is-empty${isMine?" is-mine":""}" style="--i:${hour}"><path d="${wedge(hour,rIn,rOut)}"/></g>`;
  const fill=tint(colorOf(app));
  return `<g class="td-seg${isMine?" is-mine":""}" style="--i:${hour}"><path d="${wedge(hour,rIn,rOut)}" fill="${fill}"/><text x="${tx}" y="${ty}" fill="${textOn(fill)}">${code(app)}</text></g>`;
 };
 const countBy=list=>{const result={};list.forEach(app=>{if(app)result[app]=(result[app]||0)+1;});return result;};
 const firstFrom6=list=>{for(let h=6;h<24;h++)if(list[h])return h;return -1;};

 function compare(){
  const myApps=mine.map(item=>item.app);
  const same=[],bothEmpty=[];
  for(let h=0;h<24;h++){if(user[h]&&user[h]===myApps[h])same.push(h);else if(!user[h]&&!myApps[h])bothEmpty.push(h);}
  const total=same.length+bothEmpty.length;

  // Anillos
  let svg="";
  svg+=Array.from({length:24},(_,h)=>segment(h,user[h],ringOut,userTint,false)).join("");
  svg+=Array.from({length:24},(_,h)=>segment(h,myApps[h],ringIn,hex=>hex,true)).join("");
  svg+=[...same,...bothEmpty].map(h=>{const [x,y]=pt(h*15+7.5-90,145);return `<circle class="td-match${same.includes(h)?"":" is-void"}" cx="${x}" cy="${y}" r="3.6" style="--i:${h}"/>`;}).join("");
  svg+=[0,3,6,9,12,15,18,21].map(h=>{const [x,y]=pt(h*15+7.5-90,212);return `<text class="td-tick" x="${x}" y="${y}">${p2(h)}</text>`;}).join("");
  svg+=`<text class="td-big" x="${CX}" y="${CY+14}">${total}</text><text class="td-big-sub" x="${CX}" y="${CY+34}">DE 24 HORAS</text>`;
  svg+=Array.from({length:24},(_,h)=>`<path class="td-hit" tabindex="0" data-h="${h}" d="${wedge(h,98,192)}" aria-label="${describe(h)}"/>`).join("");
  rings.innerHTML=svg;

  // Texto del resultado
  title.textContent=`Coincidimos en ${total} de 24 horas`;
  const lines=[];
  const u0=firstFrom6(user),m0=firstFrom6(myApps);
  if(u0>=0&&m0>=0)lines.push(user[u0]===myApps[m0]?`Los dos empezamos el día con ${user[u0]}.`:`Tú empiezas el día con ${user[u0]}; yo, con ${myApps[m0]}.`);
  const peakLabel=`${p2(myPeak)}:00`;
  lines.push(user[myPeak]===myApps[myPeak]?`A las ${peakLabel}, mi hora de más uso, coincidimos: ${myApps[myPeak]}.`:user[myPeak]?`A las ${peakLabel}, mi hora de más uso, tú pones ${user[myPeak]}; yo, ${myApps[myPeak]}.`:`A las ${peakLabel}, mi hora de más uso, tú no marcas nada; yo, ${myApps[myPeak]}.`);
  const uc=countBy(user),mc=countBy(myApps);
  const gap=apps.map(app=>({app,u:uc[app]||0,m:mc[app]||0})).sort((a,b)=>Math.abs(b.u-b.m)-Math.abs(a.u-a.m))[0];
  if(gap&&Math.abs(gap.u-gap.m)>=2)lines.push(`${gap.app}: ${hrs(gap.u)} en tu día, ${hrs(gap.m)} en el mío.`);
  lead.textContent=lines[0];
  facts.innerHTML=lines.slice(1).map(text=>`<li>${text}</li>`).join("");
  detail.textContent=`${hrs(same.length)} con la misma app`+(bothEmpty.length?` · ${hrs(bothEmpty.length)} sin uso en común`:"");
  readout.textContent="Toca o pasa el cursor sobre una hora para ver las dos versiones.";
  const used=apps.filter(app=>uc[app]||mc[app]);
  legend.innerHTML=used.map(app=>`<li style="--c:${colorOf(app)}"><i></i>${code(app)} · ${app}</li>`).join("");

  buildView.hidden=true;resultView.hidden=false;
  resultView.scrollIntoView({behavior:"smooth",block:"nearest"});
  title.focus({preventScroll:true});
 }
 function describe(h){
  const myApp=mine[h].app;
  return `${p2(h)}:00. Tú: ${user[h]||"sin uso"}. Yo: ${myApp||"sin uso"}.${(user[h]&&user[h]===myApp)||(!user[h]&&!myApp)?" Coincidimos.":""}`;
 }
 const showHour=event=>{const hit=event.target.closest&&event.target.closest(".td-hit");if(hit)readout.textContent=describe(Number(hit.dataset.h));};
 rings.addEventListener("pointerover",showHour);rings.addEventListener("focusin",showHour);
 rings.addEventListener("click",showHour);

 compareBtn.addEventListener("click",compare);
 repeatBtn.addEventListener("click",()=>{
  user=Array(24).fill(null);cells.forEach((_,h)=>paintCell(h));select(null);refresh();
  resultView.hidden=true;buildView.hidden=false;
  buildView.scrollIntoView({behavior:"smooth",block:"nearest"});
  chips[0].focus({preventScroll:true});
 });
 refresh();
}

function renderMemoria(){
 const root=document.querySelector("#memoria");
 if(!root)return;
 const $=selector=>root.querySelector(selector);
 const appGreens={Instagram:"#53785a",TikTok:"#75a278",Waze:"#8bad88",WhatsApp:"#aabd9f",Risk:"#3a5c42",Safari:"#9cc49c",Fotos:"#c2d9c3"};
 const codes={Instagram:"IG",TikTok:"TT",Waze:"WZ",WhatsApp:"WA",Risk:"RK",Safari:"SF",Fotos:"FT"};
 const code=app=>codes[app]||app.slice(0,2).toUpperCase(),colorOf=app=>appGreens[app]||"#75a278";
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const textOn=hex=>{const [r,g,b]=rgb(hex);return (0.299*r+0.587*g+0.114*b)>150?"#1d2b20":"#ffffff";};
 const p2=n=>String(n).padStart(2,"0");
 const fmtMin=n=>{const v=Math.round(n);return v<1?"<1 min":fmt(v);};
 const dayNames=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],dayInitials=["D","L","M","X","J","V","S"];
 const monthNames={"10":"octubre","11":"noviembre"};
 const dateOf=date=>new Date(`${date}T12:00:00`);

 // ───────── Datos del proyecto (se calculan desde records y dailyTotals)
 const days=dailyTotals.map(item=>item.date).sort();
 const totalByDate=Object.fromEntries(dailyTotals.map(item=>[item.date,item.minutes]));
 const minutesByApp={};records.forEach(record=>{minutesByApp[record.app]=(minutesByApp[record.app]||0)+record.minutes;});
 const apps=Object.keys(minutesByApp).sort((a,b)=>minutesByApp[b]-minutesByApp[a]);
 root.querySelectorAll("[data-mm-fact]").forEach(node=>{
  const facts={days:days.length,records:records.length,apps:apps.length};
  if(facts[node.dataset.mmFact]!==undefined)node.textContent=facts[node.dataset.mmFact];
 });
 // minutos por hora y app de cada día (una franja de varias horas reparte sus minutos por igual)
 const perHour={};
 days.forEach(date=>{perHour[date]=Array.from({length:24},()=>({}));});
 records.forEach(record=>{
  const span=record.end-record.start;
  for(let h=record.start;h<record.end;h++){perHour[record.date][h][record.app]=(perHour[record.date][h][record.app]||0)+record.minutes/span;}
 });

 // ───────── Menú secundario: resalta el apartado que se está leyendo
 const subLinks=[...root.querySelectorAll(".mm-nav a")],blocks=[...root.querySelectorAll(".mm-block")];
 const subObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   subLinks.forEach(link=>link.classList.toggle("is-active",link.hash===`#${entry.target.id}`));
   const active=subLinks.find(link=>link.classList.contains("is-active"));
   if(active)active.parentElement.scrollTo({left:active.offsetLeft-active.parentElement.clientWidth/2+active.offsetWidth/2,behavior:"smooth"});
  });
 },{rootMargin:"-30% 0px -60% 0px"});
 blocks.forEach(block=>subObserver.observe(block));

 // ───────── 3 · Datos: reproducción de «Tiempo de uso»
 const state={date:days[0],hour:null,app:null};
 const strip=$("#mm-strip"),chart=$("#mm-chart"),list=$("#mm-st-list"),kicker=$("#mm-st-kicker"),total=$("#mm-st-total"),sub=$("#mm-st-sub"),listTitle=$("#mm-st-list-title"),bars=$("#mm-bars"),xl=$("#mm-xl");
 strip.innerHTML=days.map(date=>`<button type="button" data-date="${date}" aria-pressed="false" aria-label="${dayNames[dateOf(date).getDay()]} ${Number(date.slice(8))} de ${monthNames[date.slice(5,7)]}"><span>${dayInitials[dateOf(date).getDay()]}</span><b>${Number(date.slice(8))}</b></button>`).join("");
 const maxDay=Math.max(...Object.values(totalByDate)),avgDay=Object.values(totalByDate).reduce((a,b)=>a+b,0)/days.length;
 bars.innerHTML=days.map(date=>`<button class="mm-bar" type="button" data-date="${date}" aria-pressed="false" aria-label="${Number(date.slice(8))} de ${monthNames[date.slice(5,7)]}: ${fmt(totalByDate[date])}" style="--h:${totalByDate[date]/maxDay*88}%"><i></i><span>${fmt(totalByDate[date])}</span></button>`).join("")+`<div class="mm-avg" style="bottom:${avgDay/maxDay*88}%"><span>MEDIA · ${fmt(Math.round(avgDay))}</span></div>`;
 xl.innerHTML=days.map((date,i)=>`<span>${Number(date.slice(8))}${i===0||date.endsWith("-01")?`<br>${dates[date.slice(5,7)]}`:""}</span>`).join("");

 const W=300,baseY=124,plotH=104,barW=W/24;
 function drawStChart(){
  const hours=perHour[state.date],sums=hours.map(item=>Object.values(item).reduce((a,b)=>a+b,0)),maxY=Math.max(60,...sums);
  let svg=[60,30,0].map(v=>{const y=baseY-v/maxY*plotH;return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="${v?"#e6e9e3":"#cfd5cb"}" stroke-width="1"/><text x="${W+6}" y="${y+3}">${v?v+" min":"0"}</text>`;}).join("");
  svg+=[0,6,12,18].map(h=>`<text x="${h*barW}" y="${baseY+16}">${p2(h)}</text>`).join("");
  hours.forEach((item,h)=>{
   const x=h*barW+1.2,w=barW-2.4,isSel=state.hour===h;
   if(isSel)svg+=`<rect x="${h*barW}" y="6" width="${barW}" height="${baseY-6}" rx="3" fill="#53785a" opacity=".1"/>`;
   let y=baseY;
   apps.forEach(app=>{
    const minutes=item[app];if(!minutes)return;
    const height=minutes/maxY*plotH;y-=height;
    const dim=(state.app&&state.app!==app)||(state.hour!==null&&!isSel);
    svg+=`<rect class="bar" x="${x}" y="${y}" width="${w}" height="${Math.max(height,1.2)}" rx="1.6" fill="${state.app&&state.app!==app?"#dfe5dc":colorOf(app)}" opacity="${dim?.4:1}"/>`;
   });
   svg+=`<rect class="hit" tabindex="0" role="button" data-h="${h}" x="${h*barW}" y="0" width="${barW}" height="${baseY+4}" aria-label="${p2(h)}:00, ${fmtMin(sums[h])}"/>`;
  });
  chart.innerHTML=svg;
 }
 function drawStList(){
  const scope=state.hour===null?records.filter(record=>record.date===state.date).reduce((acc,record)=>{acc[record.app]=(acc[record.app]||0)+record.minutes;return acc;},{}):perHour[state.date][state.hour];
  const rows=Object.entries(scope).filter(entry=>entry[1]>0.05).sort((a,b)=>b[1]-a[1]),max=rows.length?rows[0][1]:1;
  listTitle.textContent=state.hour===null?"APLICACIONES MÁS USADAS":`APLICACIONES · ${p2(state.hour)}:00–${p2((state.hour+1)%24)}:00`;
  list.innerHTML=rows.length?rows.map(([app,minutes])=>`<li><button class="mm-row${state.app&&state.app!==app?" is-dim":""}" type="button" data-app="${app}" aria-pressed="${state.app===app}" style="--c:${colorOf(app)};--tc:${textOn(colorOf(app))}"><span class="mm-ico">${code(app)}</span><strong>${app}</strong><em>${fmtMin(minutes)}</em><i><b style="width:${Math.max(4,minutes/max*100)}%"></b></i></button></li>`).join(""):`<li class="mm-st-empty">Sin uso registrado en esta hora.</li>`;
 }
 function drawSt(){
  const date=state.date,d=dateOf(date),label=`${dayNames[d.getDay()]}, ${Number(date.slice(8))} de ${monthNames[date.slice(5,7)]}`;
  strip.querySelectorAll("button").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.date===date)));
  bars.querySelectorAll(".mm-bar").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.date===date)));
  kicker.textContent=state.hour===null?`TIEMPO DE USO · ${label}`:`${label} · ${p2(state.hour)}:00`;
  if(state.hour===null){total.textContent=fmt(totalByDate[date]);sub.textContent="Total del día";}
  else{const sum=Object.values(perHour[date][state.hour]).reduce((a,b)=>a+b,0);total.textContent=fmtMin(sum);sub.innerHTML=`En esa hora · <button type="button" class="mm-st-clear" data-clear>ver todo el día</button>`;}
  drawStChart();drawStList();
  const active=strip.querySelector('[aria-pressed="true"]');if(active)strip.scrollTo({left:active.offsetLeft-strip.clientWidth/2+active.offsetWidth/2,behavior:"smooth"});
 }
 const setDay=date=>{state.date=date;drawSt();};
 strip.addEventListener("click",event=>{const button=event.target.closest("button");if(button)setDay(button.dataset.date);});
 bars.addEventListener("click",event=>{const button=event.target.closest(".mm-bar");if(button)setDay(button.dataset.date);});
 chart.addEventListener("click",event=>{const hit=event.target.closest(".hit");if(!hit)return;const h=Number(hit.dataset.h);state.hour=state.hour===h?null:h;drawSt();});
 chart.addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.classList.contains("hit")){event.preventDefault();const h=Number(event.target.dataset.h);state.hour=state.hour===h?null:h;drawSt();chart.querySelector(`.hit[data-h="${h}"]`).focus();}});
 list.addEventListener("click",event=>{const row=event.target.closest(".mm-row");if(!row)return;state.app=state.app===row.dataset.app?null:row.dataset.app;drawSt();});
 sub.addEventListener("click",event=>{if(event.target.closest("[data-clear]")){state.hour=null;drawSt();}});
 drawSt();

 // ───────── 4 · Narrativa: style tile con los valores reales de la web
 const readStyle=(selector,fallback)=>{
  const el=document.querySelector(selector);if(!el)return fallback;
  const cs=getComputedStyle(el),size=parseFloat(cs.fontSize),ls=cs.letterSpacing==="normal"?0:parseFloat(cs.letterSpacing)/size;
  return {family:cs.fontFamily,name:cs.fontFamily.split(",")[0].replace(/["']/g,"").trim(),size,weight:cs.fontWeight,ls,upper:cs.textTransform==="uppercase",lh:cs.lineHeight};
 };
 const applySpec=(sampleSel,metaSel,spec,extra="")=>{
  const sample=$(sampleSel),meta=$(metaSel);if(!sample||!spec)return;
  sample.style.fontFamily=spec.family;sample.style.fontSize=`${spec.size}px`;sample.style.fontWeight=spec.weight;sample.style.letterSpacing=`${spec.ls}em`;sample.style.lineHeight=sample.id==="mm-spec-title"?".86":"1.4";
  meta.innerHTML=[`<span>${spec.name}</span>`,`<span>${Math.round(spec.size*10)/10} px</span>`,`<span>peso ${spec.weight}</span>`,`<span>tracking ${spec.ls.toFixed(3)} em</span>`].join("")+extra;
 };
 const specs={title:readStyle("#project-title"),menu:readStyle(".site-menu nav a"),label:readStyle(".intro-start"),body:readStyle("#mm-pregunta .mm-body")};
 applySpec("#mm-spec-title","#mm-spec-title-meta",specs.title,`<span>Si Akzidenz-Grotesk no está instalada, se ve con una fuente de respaldo</span>`);
 applySpec("#mm-spec-menu","#mm-spec-menu-meta",specs.menu);
 applySpec("#mm-spec-label","#mm-spec-label-meta",specs.label);
 applySpec("#mm-spec-body","#mm-spec-body-meta",specs.body);
 // el menú y las etiquetas van en mayúsculas
 $("#mm-spec-menu").style.textTransform="uppercase";$("#mm-spec-label").style.textTransform="uppercase";
 $("#mm-spec-body").style.lineHeight="1.65";

 const rootStyle=getComputedStyle(document.documentElement);
 const swatches=[["Verde 1",rootStyle.getPropertyValue("--green-1").trim()||"#c2d9c3"],["Verde 2",rootStyle.getPropertyValue("--green-2").trim()||"#aabd9f"],["Verde 3",rootStyle.getPropertyValue("--green-3").trim()||"#75a278"],["Verde 4",rootStyle.getPropertyValue("--green-4").trim()||"#53785a"],["Negro",rootStyle.getPropertyValue("--black").trim()||"#080908"],["Blanco","#ffffff"],["Fondo suave","#f4f6f1"]];
 const palette=$("#mm-palette");
 palette.innerHTML=swatches.map(([name,hex])=>`<li><button class="mm-sw" type="button" data-hex="${hex.toUpperCase()}" style="--c:${hex};--tc:${textOn(hex)}" aria-label="${name}, ${hex.toUpperCase()}. Pulsa para copiar el color"><span>${name.toUpperCase()}</span><b>${hex.toUpperCase()}</b></button></li>`).join("");
 palette.addEventListener("click",event=>{
  const swatch=event.target.closest(".mm-sw");if(!swatch)return;
  const hex=swatch.dataset.hex,label=swatch.querySelector("b");
  if(navigator.clipboard)navigator.clipboard.writeText(hex).catch(()=>{});
  label.textContent="COPIADO";setTimeout(()=>{label.textContent=hex;},1200);
 });

 // Las cuatro preguntas: acordeón (una abierta a la vez)
 const questions=[...root.querySelectorAll(".mm-q")],qButtons=questions.map(item=>item.querySelector(".mm-q-btn"));
 const toggleQ=index=>{
  questions.forEach((item,i)=>{const open=i===index&&!item.classList.contains("is-open");item.classList.toggle("is-open",open);qButtons[i].setAttribute("aria-expanded",String(open));});
  const item=questions[index];if(item.classList.contains("is-open"))setTimeout(()=>item.scrollIntoView({behavior:"smooth",block:"nearest"}),380);
 };
 qButtons.forEach((button,i)=>{
  button.addEventListener("click",()=>toggleQ(i));
  button.addEventListener("keydown",event=>{
   const keys={ArrowDown:(i+1)%qButtons.length,ArrowUp:(i-1+qButtons.length)%qButtons.length,Home:0,End:qButtons.length-1};
   if(event.key in keys){event.preventDefault();qButtons[keys[event.key]].focus();}
  });
 });

 // ───────── 5 · Valores: rueda tipo selector del iPhone
 const drum=$("#mm-drum"),items=[...drum.querySelectorAll(".mm-vi")],vinfo=$("#mm-vinfo");
 let ih=76,selectedValue=-1,ticking=false;
 const measureDrum=()=>{ih=items[0].offsetHeight||76;};
 const showValue=index=>{
  if(index===selectedValue)return;selectedValue=index;
  const item=items[index];
  vinfo.innerHTML=`<div class="mm-vinfo-in"><p class="mm-vinfo-n">${p2(index+1)} / ${p2(items.length)}</p><h3>${item.dataset.title}</h3><p>${item.dataset.desc}</p></div>`;
  items.forEach((node,i)=>node.setAttribute("aria-selected",String(i===index)));
 };
 const updateDrum=()=>{
  ticking=false;
  const center=drum.scrollTop+drum.clientHeight/2,padTop=(drum.clientHeight-ih)/2;
  items.forEach((item,i)=>{
   const d=(padTop+i*ih+ih/2-center)/ih,ad=Math.min(Math.abs(d),3);
   item.style.transform=`rotateX(${-d*26}deg) scale(${1-ad*.1})`;
   item.style.opacity=Math.max(.12,1-ad*.4);
   item.style.filter=ad<.35?"none":`blur(${Math.min(ad*1.5,4)}px)`;
   item.style.color=ad<.5?"":"#6f776c";
  });
  showValue(Math.max(0,Math.min(items.length-1,Math.round(drum.scrollTop/ih))));
 };
 const goValue=index=>drum.scrollTo({top:Math.max(0,Math.min(items.length-1,index))*ih,behavior:"smooth"});
 drum.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(updateDrum);}},{passive:true});
 drum.addEventListener("keydown",event=>{
  if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();goValue(selectedValue+(event.key==="ArrowDown"?1:-1));}
  if(event.key==="Home"){event.preventDefault();goValue(0);}
  if(event.key==="End"){event.preventDefault();goValue(items.length-1);}
 });
 drum.addEventListener("click",event=>{const item=event.target.closest(".mm-vi");if(item&&!drag.moved)goValue(items.indexOf(item));});
 // arrastrar con el ratón (con el dedo ya funciona el desplazamiento nativo)
 const drag={on:false,y:0,top:0,moved:false};
 drum.addEventListener("pointerdown",event=>{if(event.pointerType!=="mouse"||event.button!==0)return;drag.on=true;drag.moved=false;drag.y=event.clientY;drag.top=drum.scrollTop;});
 window.addEventListener("pointermove",event=>{
  if(!drag.on)return;const dy=event.clientY-drag.y;
  if(!drag.moved&&Math.abs(dy)>4){drag.moved=true;drum.classList.add("is-dragging");}
  if(drag.moved)drum.scrollTop=drag.top-dy;
 });
 window.addEventListener("pointerup",()=>{
  if(!drag.on)return;drag.on=false;
  if(drag.moved){drum.classList.remove("is-dragging");goValue(Math.round(drum.scrollTop/ih));setTimeout(()=>{drag.moved=false;},0);}
 });
 measureDrum();updateDrum();
 window.addEventListener("resize",()=>{measureDrum();updateDrum();});

 // ───────── 6 · Tono: mezclador con faders
 // AJUSTA AQUÍ el tono de la web: "target" es la posición correcta (0 = abajo, 100 = arriba)
 const channels=[
  {top:"DIVERTIDO",bottom:"SERIO",target:30,word:"serio"},
  {top:"CERCANO",bottom:"FRÍO",target:72,word:"cercano"},
  {top:"NARRATIVO",bottom:"TÉCNICO",target:66,word:"narrativo"},
  {top:"EXPRESIVO",bottom:"SOBRIO",target:28,word:"sobrio"}
 ];
 const LEDS=18,SNAP=4,RELEASE=9;
 const mixer=$("#mm-mixer"),chs=$("#mm-chs"),count=$("#mm-mixer-count"),result=$("#mm-result");
 chs.innerHTML=channels.map((ch,i)=>`<div class="mm-ch" data-i="${i}"><span class="mm-pole">${ch.top}</span><div class="mm-fader" data-fader><div class="mm-leds">${"<i></i>".repeat(LEDS)}</div><div class="mm-slot"></div><div class="mm-ticks"></div><div class="mm-knob" tabindex="0" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="${ch.bottom.toLowerCase()} – ${ch.top.toLowerCase()}"></div></div><span class="mm-pole">${ch.bottom}</span><div class="mm-read"></div></div>`).join("");
 const chEls=[...chs.querySelectorAll(".mm-ch")];
 const model=channels.map(ch=>({...ch,value:50,locked:false}));
 function paintCh(i){
  const m=model[i],el=chEls[i],knob=el.querySelector(".mm-knob"),leds=[...el.querySelectorAll(".mm-leds i")],read=el.querySelector(".mm-read");
  knob.style.top=`${100-m.value}%`;knob.setAttribute("aria-valuenow",Math.round(m.value));
  const lit=Math.round(m.value/100*LEDS);leds.forEach((led,k)=>led.classList.toggle("on",k<lit));
  el.classList.toggle("is-locked",m.locked);
  const v=Math.round(m.value),dominant=v>=50?m.top:m.bottom;
  read.innerHTML=m.locked?`<b>${dominant}</b>EN MI TONO`:`<b>${dominant}</b>${v} %`;
 }
 function paintMixer(){
  const n=model.filter(m=>m.locked).length;
  count.innerHTML=`<b>${n}</b> DE ${model.length} CANALES EN EL TONO`;
  const done=n===model.length;mixer.classList.toggle("is-done",done);
  if(done){result.classList.add("is-done");result.innerHTML=`<strong>Este es el tono.</strong>Un tono ${model.map(m=>m.word).slice(0,-1).join(", ")} y ${model[model.length-1].word}: personal, visual y descriptivo. Observo mis propios registros sin reproches.`;}
  else{result.classList.remove("is-done");result.textContent=n?"Vas bien: sigue buscando los canales que faltan.":"Aún no has encontrado el tono.";}
 }
 function setValue(i,raw){
  const m=model[i],target=m.target;raw=Math.max(0,Math.min(100,raw));
  const was=m.locked;
  if(m.locked){if(Math.abs(raw-target)>RELEASE){m.locked=false;m.value=raw;}else m.value=target;}
  else if(Math.abs(raw-target)<=SNAP){m.locked=true;m.value=target;}
  else m.value=raw;
  if(m.locked&&!was&&navigator.vibrate)navigator.vibrate(14);
  paintCh(i);paintMixer();
 }
 chEls.forEach((el,i)=>{
  const fader=el.querySelector("[data-fader]"),knob=el.querySelector(".mm-knob");
  const fromPointer=event=>{const rect=fader.getBoundingClientRect();return (1-(event.clientY-rect.top)/rect.height)*100;};
  let dragging=false;
  fader.addEventListener("pointerdown",event=>{dragging=true;fader.setPointerCapture(event.pointerId);knob.focus({preventScroll:true});setValue(i,fromPointer(event));});
  fader.addEventListener("pointermove",event=>{if(dragging)setValue(i,fromPointer(event));});
  const end=()=>{dragging=false;};fader.addEventListener("pointerup",end);fader.addEventListener("pointercancel",end);
  knob.addEventListener("keydown",event=>{
   const steps={ArrowUp:4,ArrowRight:4,ArrowDown:-4,ArrowLeft:-4,PageUp:12,PageDown:-12};
   if(event.key in steps){event.preventDefault();setValue(i,model[i].value+steps[event.key]);}
   else if(event.key==="Home"){event.preventDefault();setValue(i,0);}
   else if(event.key==="End"){event.preventDefault();setValue(i,100);}
  });
  paintCh(i);
 });
 paintMixer();
}

renderAppShares();renderDiary();renderPatterns();renderTuDia();renderMemoria();
const sections=[...document.querySelectorAll("main section[id]")];
const menuLinks=[...document.querySelectorAll(".site-menu a")];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)menuLinks.forEach(link=>link.classList.toggle("is-active",link.hash===`#${entry.target.id}`));}},{rootMargin:"-25% 0px -65% 0px"});
sections.forEach(section=>observer.observe(section));
