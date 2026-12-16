const clock=document.getElementById('clock');
if(clock){const t=()=>clock.textContent=new Date().toLocaleTimeString('en-GB');t();setInterval(t,1000)}
const log=document.getElementById('log');
if(log){const L=['scout: 14 hiring posts scanned','scout: 3 drafts ready, none sent','shorts: render 07 queued','shorts: waiting for approval','studio: /film shot 3 done','studio: upscale ok','agent: nothing sent without a human'];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0;
const add=()=>{log.textContent+=`> ${L[i++%L.length]}\n`;log.textContent=log.textContent.split('\n').slice(-10).join('\n')};
for(let k=0;k<5;k++)add();
const btn=document.querySelector('.asc-toggle');let timer=reduce?0:setInterval(add,1800);
if(btn){if(reduce)btn.hidden=true;btn.onclick=()=>{const p=btn.getAttribute('aria-pressed')==='true';btn.setAttribute('aria-pressed',String(!p));btn.textContent=p?'PAUSE':'PLAY';p?(timer=setInterval(add,1800)):clearInterval(timer)}}}
