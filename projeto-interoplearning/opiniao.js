/* Tela de opinião: MINUTA. As frases ficam em opiniao.json; as respostas, só na memória da página. */
window.Opiniao=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let O,E,api,raiz,L;
const texto=t=>`<h2 tabindex="-1">${esc(t.titulo)}</h2><div class="b"><p>${esc(t.texto)}</p>${api.botao(t.id)}</div>`;
const item=i=>`<div class="it"><div class="b"><p id="t-${i.id}">${esc(i.texto)}</p>${api.botao(i.id)}</div><div class="esc" role="radiogroup" aria-labelledby="t-${i.id}">${[...O.escala,'Prefiro não responder'].map((n,v)=>`<label><input type="radio" name="${i.id}" value="${v<5?v+1:'nr'}"${E.resp[i.id]===String(v<5?v+1:'nr')?' checked':''}><span>${n}</span></label>`).join('')}</div></div>`;
const pinta=()=>{const n=E.i,t=n&&L[n-1],total=L.length;
 raiz.innerHTML=`<div class="carta op">${n===0?texto(O.inicio)+`<p class="min">${api.sig(esc(O.aviso))}</p><div class="rfim"><button class="bt" data-o2="segue" id="osegue">Começar</button><button class="b2" data-o2="pula" id="opula">Agora não</button></div>`
 :n<=total?`<p class="rp">Parte ${t.id.slice(1)}</p><h2 tabindex="-1">${esc(t.titulo)}</h2><form>${t.itens.map(item).join('')}</form><div class="rfim"><button class="bt" data-o2="segue" id="osegue">Continuar</button></div>`
 :n===total+1?texto(O.comentario)+`<textarea id="ocom" rows="5" maxlength="1000" aria-label="Comentário, opcional">${esc(E.com||'')}</textarea><div class="rfim"><button class="bt" data-o2="segue" id="osegue">Concluir</button></div>`
 :texto(O.fim)+`<div class="rfim"><button class="bt" data-o2="refazer" id="ooutro">Testar outro envio</button><button class="b2" data-o2="inicio" id="oinicio">Voltar ao início</button></div>`}</div>`;
 raiz.scrollTop=0;raiz.querySelector('h2').focus({preventScroll:true});api.mudou();api.falas([...(n&&n<=total?[t.id]:[]),...raiz.querySelectorAll('.b')])};
const A={segue(){E.i++;pinta()},pula(){api.pula()},refazer(){api.refazer()},inicio(){api.inicio()}};
return {voltar(){if(!E.i)api.antes();else{E.i--;pinta()}},
 async abre(el,estado,area,ap){api=ap;E=estado;
  if(!O){O=await fetch('opiniao.json').then(r=>{if(!r.ok)throw Error('opiniao.json');return r.json()});raiz=el;
   raiz.addEventListener('click',e=>{const b=e.target.closest('[data-o2]');if(b)A[b.dataset.o2]()});raiz.addEventListener('submit',e=>e.preventDefault());
   raiz.addEventListener('input',e=>{if(e.target.id==='ocom')E.com=e.target.value;else E.resp[e.target.name]=e.target.value})}
  L=O.telas.filter(t=>!t.so||t.so.includes(area));E.i??=0;E.resp??={};pinta()}};
})();
