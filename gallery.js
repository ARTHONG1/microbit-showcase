'use strict';
const cards=[...document.querySelectorAll('article')];
const filters=[...document.querySelectorAll('.filters button')];
const input=document.querySelector('input[type=search]');
const empty=document.querySelector('#empty');
const normalize=s=>s.normalize('NFC').toLowerCase().replace(/[\s:·-]/g,'');
const texts=cards.map(c=>normalize(c.textContent+c.dataset.tags+c.dataset.cat));
let category=filters[0];
function filter(next=category){
 category=next;
 filters.forEach(b=>b.setAttribute('aria-pressed',b===category));
 const terms=input.value.trim().split(/\s+/).map(normalize);
 let count=0;
 cards.forEach((card,i)=>{
  card.hidden=(category!==filters[0]&&category.textContent!==card.dataset.cat)||!terms.every(t=>texts[i].includes(t));
  if(!card.hidden)count++;
 });
 document.querySelector('#count').textContent=count;
 empty.hidden=count!==0;
}
filters.forEach(b=>b.onclick=()=>filter(b));
input.oninput=()=>filter();
empty.querySelector('button').onclick=()=>{input.value='';filter(filters[0]);input.focus()};
filter();
const patterns={logo:'0101011111111110111000100',a:'0000001010000001000101110',b:'0010000010111110001000100'};
if(window.mountBoard){
 const board=mountBoard(document.querySelector('#board'),{onButton(key,down){if(down)board.show(patterns[key])}});
 board.show(patterns.logo); board.scene(40);
 if(document.querySelector('.vb-flat')) document.querySelector('#hint').textContent='2D 보드의 A와 B를 눌러 LED를 바꿔 보세요.';
}
