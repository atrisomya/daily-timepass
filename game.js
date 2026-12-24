"use strict";
/* Movies live in the movies folder. This file is the game itself. */
const lines=t=>t.split("\n").map(l=>l.trim()).filter(Boolean);
const parse=t=>lines(t).map(l=>{const p=l.split("|").map(x=>x.trim());return{t:p[0],c:p.slice(1)}}).filter(m=>{
  const ok=m.t&&m.c.length===5&&m.c.every(Boolean);if(!ok)console.error("Skipped, needs a title and exactly 5 clues:",m.t);return ok});
const LISTS={hollywood:parse(HOLLYWOOD),bollywood:parse(BOLLYWOOD)};
const FIRST_DAY=Date.UTC(2026,11,24)/864e5;       // the date of movie #1. Change this to your launch date.

/* ============================================================
   GAMES ON THE HOME PAGE. To add another game later, put it in its
   own folder and add a line here with  url:"foldername/"
   ============================================================ */
const GAMES=[
  {id:"hollywood",name:"Hollywood",color:"#2450d8"},
  {id:"bollywood",name:"Bollywood",color:"#c4125f"}
];
const CLUES=5;
const TITLES={};
for(const[k,more]of[["hollywood",MORE_H],["bollywood",MORE_B]])
  TITLES[k]=[...new Set([...LISTS[k].map(m=>m.t),...lines(more)])].sort((a,b)=>a.localeCompare(b));

const $=i=>document.getElementById(i);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem("tp:"+k));return v===null?d:v}catch(e){return d}},
  set(k,v){try{localStorage.setItem("tp:"+k,JSON.stringify(v))}catch(e){}}};
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const plural=(n,w)=>`${n} ${w}${n===1?"":"s"}`;

/* ---------- streak, shared by every game ----------
   Finishing any game counts. One missed day is forgiven every 7 days. */
const streakData=()=>store.get("streak",{n:0,best:0,last:-9,free:-99,days:[]});
const canForgive=(s,d)=>d-s.last===2&&(d-1)-s.free>=7;
function streakNow(d=today()){const s=streakData();return d-s.last<=1||canForgive(s,d)?s.n:0}
function markPlayed(d){
  const s=streakData();if(s.last===d)return;
  if(d-s.last===1)s.n++;else if(canForgive(s,d)){s.n++;s.free=d-1}else s.n=1;
  s.last=d;s.best=Math.max(s.best,s.n);s.days=[...s.days,d].slice(-30);store.set("streak",s);
}

/* ---------- home ---------- */
let view="home",day=today();
const saved=id=>{const o=store.get("g:"+id,null);return o&&o.day===day?o:{day,tries:[],done:0}};
const movie=id=>{const l=LISTS[id];return l[(((day-FIRST_DAY)%l.length)+l.length)%l.length]};
const number=()=>day-FIRST_DAY+1;

function home(){
  view="home";document.body.removeAttribute("data-g");
  const s=streakData(),n=streakNow(day),played=s.last===day;
  const msg=played?(n===1?"Day one done. See you tomorrow.":"Safe for today. See you tomorrow."):n?(day-s.last===2?"You missed yesterday. That one's free. Play today to keep it.":"Finish any game today to keep it."):"Finish any game to start a streak.";
  const wd=["S","M","T","W","T","F","S"];
  const week=Array.from({length:7},(_,i)=>{const d=day-6+i,on=s.days.includes(d),fr=s.free===d;
    return`<div class="${on?"on":fr?"free":""} ${d===day?"now":""}"><i>${on?"✓":fr?"❄":""}</i>${wd[(d+4)%7]}</div>`}).join("");
  $("app").innerHTML=`<h1>Daily Timepass</h1>
  <section class="streak" aria-label="Your streak"><div class="row"><span class="n">${n}</span><div><b>day streak${s.best>n?`, best ${s.best}`:""}</b><p>${msg}</p></div></div><div class="week" aria-hidden="true">${week}</div></section>
  <h2>Badly Described Movies</h2><p class="lead">Guess the movie from a terrible description. Wrong guesses unlock better ones.</p>
  <div class="tix">${GAMES.map(g=>{
    if(g.url)return`<button class="tick" style="--c:${g.color}" data-url="${g.url}"><span><b>${g.name}</b><em>${g.note||"Play today's"}</em></span><span class="stub">Play</span></button>`;
    const o=saved(g.id),st=o.done===1?`Got it<br>in ${o.tries.length}`:o.done?"Missed<br>it":o.tries.length?"Carry<br>on":"Play";
    return`<button class="tick" style="--c:${g.color}" data-go="${g.id}"><span><b>${g.name}</b><em>Movie ${number()}</em></span><span class="stub">${st}</span></button>`}).join("")}</div>
  <p class="foot" id="wait"></p>`;
  wait();
}
function wait(){const w=$("wait");if(!w)return;const d=new Date(),m=Math.max(1,Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4));w.textContent=`New movies in ${Math.floor(m/60)}h ${m%60}m.`}

/* ---------- the movie game ---------- */
let S,M,picked=null,hi=-1,opts=[];
function open_(id){view=id;document.body.dataset.g=id;S=saved(id);M=movie(id);picked=null;draw();scrollTo(0,0)}
function draw(){
  const id=view,g=GAMES.find(x=>x.id===id),shown=S.done?CLUES:S.tries.length+1;
  const clues=M.c.slice(0,shown).map((c,i)=>{
    const t=S.tries[i],win=S.done===1&&i===S.tries.length-1;
    return`<li class="${!S.done&&i===shown-1?"new":""}">${esc(c)}${win?`<small class="r">✓ Got it here</small>`:t===undefined?"":`<small>${t===null?"Skipped":"✗ "+esc(t)}</small>`}</li>`}).join("");
  const reel=Array.from({length:CLUES},(_,i)=>`<i class="${i<S.tries.length?(S.done===1&&i===S.tries.length-1?"y":"x"):!S.done&&i===S.tries.length?"cur":""}"></i>`).join("");
  $("app").innerHTML=`<div class="top"><button class="back" data-home>← All games</button><span class="pill">🔥 ${streakNow(day)}</span></div>
  <h2>${g.name}, movie ${number()}</h2>
  <div class="screen ${S.done?"done":""}" id="screen">${S.done?`<div class="res"><h2>${esc(M.t)}</h2><p>${verdict()}</p></div>`:""}<ol class="clues">${clues}</ol><div class="reel" aria-hidden="true">${reel}</div></div>
  ${S.done?after():`<form id="f" autocomplete="off"><label for="in">Which movie is it?</label>
    <input id="in" type="text" placeholder="Start typing a title" autocomplete="off" autocorrect="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="sug" aria-autocomplete="list" enterkeyhint="go">
    <ul class="sug" id="sug" role="listbox" hidden></ul>
    <div class="acts"><button class="btn main" id="guess" disabled>Guess</button><button type="button" class="btn" id="skip">${shown<CLUES?"Skip to next clue":"Give up"}</button></div></form>`}`;
  wait();
}
const verdict=()=>S.done===1?["Got it from one clue. Show-off.","Got it in two. Very good.","Got it in three. Respectable.","Got it in four. It counts.","Got it on the last clue. Phew."][S.tries.length-1]:"That's the one you missed.";
function after(){
  const t=store.get("st:"+view,{p:0,w:0,d:[0,0,0,0,0]}),mx=Math.max(1,...t.d);
  const other=GAMES.find(g=>g.id!==view&&!g.url&&!saved(g.id).done);
  return`<div class="acts"><button class="btn main" id="share">Share</button>${other?`<button class="btn" data-go="${other.id}">Play ${other.name}</button>`:`<button class="btn" data-home>All games</button>`}</div>
  <section class="after"><h3>${plural(streakNow(day),"day")} in a row</h3><p>Solved ${t.w} of ${t.p}. Clues needed:</p>
  <div class="bars">${t.d.map((n,i)=>`<div class="${S.done===1&&i===S.tries.length-1?"me":""}">${i+1}<span style="width:${Math.max(8,100*n/mx)}%">${n}</span></div>`).join("")}</div></section><p class="foot" id="wait"></p>`;
}
function attempt(title){                              // title, or null for a skip
  if(S.done)return;
  S.tries.push(title);
  if(title===M.t)S.done=1;else if(S.tries.length>=CLUES)S.done=-1;
  store.set("g:"+view,S);
  if(S.done){
    const k="st:"+view,t=store.get(k,{p:0,w:0,d:[0,0,0,0,0],last:-1});
    if(t.last!==day){t.last=day;t.p++;if(S.done===1){t.w++;t.d[S.tries.length-1]++}store.set(k,t)}
    markPlayed(day);
  }
  picked=null;draw();
  $("live").textContent=S.done?`The movie was ${M.t}.`:`Next clue: ${M.c[S.tries.length]}`;
  if(S.done){document.activeElement?.blur?.();scrollTo(0,0);$("share").focus({preventScroll:true})}
  else{if(title!==null)$("screen").classList.add("shake");$("in").focus({preventScroll:true});$("screen").scrollIntoView({block:"nearest"})}
}
/* search: matches any word, ignores accents and punctuation, and knows initials like DDLJ or ZNMD */
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/['’.!]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const IDX={};for(const k in TITLES)IDX[k]=TITLES[k].map(t=>{const n=norm(t),w=n.split(" ");return{t,n,bare:n.replace(/^(the|a) /,""),i:w.length>2?w.map(x=>x[0]).join(""):""}});
const ALIAS={k3g:"Kabhi Khushi Kabhie Gham","three idiots":"3 Idiots","twelfth fail":"12th Fail",mbbs:"Munna Bhai M.B.B.S.","sorcerers stone":"Harry Potter and the Philosopher's Stone"};
function search(q){
  q=norm(q);if(!q)return[];
  const al=q.length>2?Object.keys(ALIAS).filter(a=>a.startsWith(q)).map(a=>ALIAS[a]).filter(t=>TITLES[view].includes(t)):[];
  const r=IDX[view].map(x=>[x.t,x.n===q||x.bare===q?0:q.length>1&&x.i===q?1:x.n.startsWith(q)||x.bare.startsWith(q)?2:(" "+x.n).includes(" "+q)?3:q.length>2&&x.n.replace(/ /g,"").includes(q.replace(/ /g,""))?4:9])
    .filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  return[...new Set([...al,...r])].slice(0,6);
}
function suggest(){
  const v=$("in").value;picked=TITLES[view].find(t=>norm(t)===norm(v))||null;
  opts=picked&&hi===-2?[]:search(v);hi=-1;
  const u=$("sug"),q=norm(v);
  u.hidden=!q||(opts.length===1&&opts[0]===v)||(!opts.length&&!!picked);
  u.innerHTML=opts.length?opts.map((t,i)=>`<li role="option" id="s${i}" data-i="${i}" aria-selected="false">${esc(t)}${S.tries.includes(t)?" (tried)":""}</li>`).join(""):`<li class="none">Not in the list. Try another spelling.</li>`;
  $("in").setAttribute("aria-expanded",!u.hidden);button();
}
function button(){const b=$("guess"),dup=picked&&S.tries.includes(picked);b.disabled=!picked||dup;b.textContent=dup?"Already tried":"Guess"}
function choose(t){$("in").value=t;picked=t;$("sug").hidden=true;$("in").setAttribute("aria-expanded","false");$("in").removeAttribute("aria-activedescendant");button()}
function mark(i){hi=i;[...$("sug").children].forEach((l,k)=>l.setAttribute("aria-selected",k===i));$("in").setAttribute("aria-activedescendant","s"+i)}

function shareText(){
  const g=GAMES.find(x=>x.id===view),web=/^https?:$/.test(location.protocol)?"\n"+location.origin+location.pathname+"#"+view:"";
  const sq=S.tries.map((_,i)=>S.done===1&&i===S.tries.length-1?"🟩":"🟥").join("");
  return`Badly Described ${g.name} #${number()}\n🎬 ${sq} ${S.done===1?`${S.tries.length}/${CLUES}`:"Missed it"}\n"${M.c[0]}"\nWhich movie?${web}`;
}
async function share(){
  const text=shareText();
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({text});return}catch(e){if(e.name==="AbortError")return}}
  let ok=true;try{await navigator.clipboard.writeText(text)}catch(e){const a=document.createElement("textarea");a.value=text;document.body.append(a);a.select();try{ok=document.execCommand("copy")}catch(_){ok=false}a.remove()}
  const t=$("toast");t.textContent=ok?"Copied. Paste it anywhere.":"Your browser blocked copying.";$("live").textContent=t.textContent;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2000);
}

/* ---------- events ---------- */
function go(v){const h=v==="home"?"":v;if(location.hash.slice(1)===h)route();else location.hash=h}
function route(){day=today();const h=location.hash.slice(1);LISTS[h]?open_(h):(home(),scrollTo(0,0))}
addEventListener("hashchange",route);
document.addEventListener("click",e=>{
  const li=e.target.closest("#sug [data-i]");if(li){choose(opts[+li.dataset.i]);$("in").focus();return}
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.go)go(b.dataset.go);else if(b.dataset.url)location.href=b.dataset.url;else if("home"in b.dataset)go("home");
  else if(b.id==="skip")attempt(null);else if(b.id==="share")share();
});
document.addEventListener("mousedown",e=>{if(e.target.closest("#sug"))e.preventDefault()});
document.addEventListener("input",e=>{if(e.target.id==="in")suggest()});
document.addEventListener("submit",e=>{e.preventDefault();if(stale())return;if(picked&&!S.tries.includes(picked))attempt(picked)});
document.addEventListener("keydown",e=>{
  if(e.target.id!=="in"||$("sug").hidden||!opts.length)return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();mark((Math.max(hi,e.key==="ArrowUp"?0:-1)+(e.key==="ArrowDown"?1:-1)+opts.length)%opts.length)}
  else if(e.key==="Enter"&&(hi>=0||!picked)){e.preventDefault();choose(opts[Math.max(hi,0)])}
  else if(e.key==="Escape")$("sug").hidden=true;
});
function stale(){if(today()===day)return false;route();return true}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)stale()});
setInterval(()=>{if(!document.hidden&&!(view!=="home"&&S&&!S.done&&S.tries.length))stale();wait()},2e4);
route();
