'use strict';
const $=id=>document.getElementById(id), music=$('music'),player=$('player'),seek=$('seek');
const lessons=[
 [0,16,'지구에서 온 편지','AI는 어떤 움직임 둘을 구별할 수 있을까?'],
 [16,20.3,'내 이름으로 온 의뢰','AI가 알아본 움직임에 내 작품은 어떻게 답할까?'],
 [20.3,24,'첫 장면을 보여 줘','지금 만든 것 중 딱 한 장면만 보여 준다면?'],
 [24,28,'말없이 온 손님','설명 없이 써 본 친구는 어디에서 멈칫했어?'],
 [28,32,'개장 전 마지막 선택','첫 손님을 위해 딱 하나만 바꾼다면?'],
 [32,56,'달 기지 개장일','친구의 어떤 움직임이 네 작품을 깨웠어?']
];
const key='starlight-ai-v3-firstlight-1',blank='0'.repeat(25);
try{const data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data?.marks)&&data.marks.length===20){marks=data.marks.map(b=>typeof b==='string'&&/^[01]{25}$/.test(b)&&b.includes('1')?b:null);if(Number.isInteger(data.active)&&marks[data.active])active=data.active}}catch{}
let pendingLight=false,playing=false,start=0,end=56,episode=-1,t=0,raf=0,quiet,token=0,silent=false,origin=0,volatile=false;
function poster(){$('hold').hidden=true;pause();$('stage').classList.remove('showing');player.hidden=$('cue').hidden=true;$('poster').hidden=true;hero();$('poster').hidden=false;const n=marks.filter(Boolean).length;$('count').textContent=`내 신호 ${n} / 20　·　`+(n?`${active+1}번 선택`:'예시 상영')+(n&&n<20?' · 빈자리는 예시':'')+(volatile?' · 임시 저장':'')}
function clock(s){return '0:'+String(Math.floor(s)).padStart(2,'0')}
function paint(pos){t=Math.max(start,Math.min(end,pos));seek.value=t;$('time').textContent=clock(t-start)+' / '+clock(end-start);drawFrame(t)}
function wake(){player.classList.remove('quiet');clearTimeout(quiet);if(playing)quiet=setTimeout(()=>player.classList.add('quiet'),1750)}
function pause(){token++;playing=false;cancelAnimationFrame(raf);music.pause();$('toggle').textContent='재생';wake()}
function finish(){pause();player.hidden=true;if(episode<0){poster();return}drawFrame(end-.54);$('cue').hidden=false;$('ep').textContent=`제 ${episode+1} 화　·　${lessons[episode][2]}`;$('question').textContent=lessons[episode][3];$('home').focus()}
function tick(){if(!playing)return;let pos=silent?(performance.now()-origin)/1000:music.currentTime;if(pendingLight&&pos>=39.51){pause();paint(39.51);$('hold').hidden=false;$('toggle').textContent='점등';$('ignite').focus();return}if(pos>=end||(!silent&&music.ended)){finish();return}if(Math.abs(t-pos)>.017)paint(pos);raf=requestAnimationFrame(tick)}
function resume(){if(playing)return;if(!$('hold').hidden){$('hold').hidden=true;pendingLight=false;t=39.87}let id=++token;playing=true;wake();$('toggle').textContent='일시 정지';if(t>=end)t=start;
 function fallback(){if(id!==token)return;silent=true;origin=performance.now()-t*1000;$('sound').textContent='음원 없음';$('sound').disabled=true;tick()}
 if(silent)return fallback();music.currentTime=t;music.play().then(()=>{if(id===token)tick()}).catch(fallback)
}
function begin(a=0,b=56,i=-1){pause();start=a;end=b;episode=i;pendingLight=i===5;$('hold').hidden=true;seek.min=a;seek.max=b;$('poster').hidden=$('cue').hidden=true;$('stage').classList.add('showing');player.hidden=false;paint(a);resume()}
function jump(s){if(!$('hold').hidden)return;paint(pendingLight?Math.min(s,39.51):s);if(silent)origin=performance.now()-t*1000;else music.currentTime=t;wake()}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}
$('ignite').onclick=resume;$('play').onclick=()=>begin();$('ending').onclick=()=>begin(32);$('toggle').onclick=()=>playing?pause():resume();$('back').onclick=$('home').onclick=poster;$('again').onclick=()=>begin(start,end,episode);
$('sound').onclick=()=>{music.muted=!music.muted;$('sound').textContent=music.muted?'소리 켜기':'소리 끄기'};music.onerror=()=>{if(playing&&!silent){pause();silent=true;resume()}};
seek.oninput=()=>jump(+seek.value);player.onpointermove=player.onpointerdown=player.onfocusin=wake;
player.onclick=e=>{if(e.target===player){if(e.pointerType==='touch')wake();else $('toggle').click()}};
document.querySelectorAll('.full').forEach(el=>{if(!document.fullscreenEnabled)el.hidden=true;el.onclick=fullscreen});document.querySelectorAll('.close').forEach(el=>el.onclick=()=>el.closest('dialog').close());
document.onkeydown=e=>{if(document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='f'||e.key==='F')fullscreen();if(player.hidden)return;if(e.key==='Escape')poster();if(e.code==='Space'){e.preventDefault();$('toggle').click()}if(e.target!==seek&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();jump(t+(e.key==='ArrowRight'?2:-2))}};
$('lesson').onclick=()=>$('chapters').showModal();lessons.forEach(([a,b,name],i)=>{const el=document.createElement('button');el.innerHTML=`<b>0${i+1}</b>${name}<span>${Math.round(b-a)}초　▶</span>`;el.onclick=()=>{$('chapters').close();begin(a,b,i)};$('list').append(el)});
let bits;const slot=$('slot');const cells=Array.from({length:25},(_,i)=>{const el=document.createElement('button');el.setAttribute('aria-label',`${1+Math.floor(i/5)}행 ${1+i%5}열`);el.onclick=()=>fill(bits.slice(0,i)+(bits[i]==='1'?'0':'1')+bits.slice(i+1));$('grid').append(el);return el});
function fill(b){bits=b;cells.forEach((el,i)=>el.setAttribute('aria-pressed',b[i]==='1'));$('save').disabled=b===blank}
function select(){fill(marks[+slot.value]||blank)}slot.onchange=select;$('clear').onclick=()=>fill(blank);
$('edit').onclick=()=>{slot.replaceChildren(...marks.map((m,i)=>new Option(`${i+1}번${m?' · 저장됨':''}`,i)));slot.value=active;select();$('editor').showModal()};
$('save').onclick=()=>{active=+slot.value;marks[active]=bits;try{localStorage.setItem(key,JSON.stringify({active,marks}));volatile=false}catch{volatile=true}$('editor').close();poster()};
window.ready.then(()=>{$('load').hidden=true;poster()}).catch(err=>{$('load').textContent='장면을 열 수 없어요. assets 폴더를 확인해 주세요.';console.error(err)});
