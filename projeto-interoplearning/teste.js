/* Teste curto antes e depois do jogo: MINUTA. As perguntas ficam em teste.json; as respostas, só na memória da página. */
window.Teste=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lo=s=>s[0].toLowerCase()+s.slice(1),frases=t=>t.split(/(?<=[.!?])\s+/).length;
let D,E,F,api,raiz,L;
const intro=t=>`<h2 tabindex="-1">${esc(t.titulo)}</h2><div class="b"><p>${esc(t.texto)}</p>${api.botao(t.id)}</div>`;
const travado=()=>F==='antes'?E.trava:E.visto;
const pergunta=(p,n)=>`<div class="b per"><p class="rp">Pergunta ${n}</p><h2 tabindex="-1" id="tq" data-q="${frases(p.pergunta)}">${esc(p.pergunta)}</h2><div class="alt" role="radiogroup" aria-labelledby="tq">${p.opcoes.map((o,v)=>`<label data-q="1"><input type="radio" name="${p.id}" value="${v}"${E[F][p.id]===v?' checked':''}${travado()?' disabled':''}><span>${esc(o)}</span></label>`).join('')}</div>${api.botao(p.id)}</div>${travado()?'<p class="min">Esta resposta já foi usada na comparação e não muda mais.</p>':''}`;
const marcou=(p,k)=>{const v=E[k][p.id];return v===undefined?'Sem resposta':esc(p.opcoes[v])+(v===p.certa?' <span class="sen preservado">Certa</span>':p.erros[v]?' <span class="sen mudou">Errada</span>':'')};
/* explica cada opção errada que a pessoa marcou, antes ou depois, sem repetir */
const explica=p=>{const m=[...new Set(['antes','depois'].map(k=>E[k][p.id]))].filter(v=>v!==undefined&&v!==p.certa);
 return m.filter(v=>p.erros[v]).map(v=>p.erros[v]).map(e=>`<div class="b erro"><p><b>${esc(e.pergunta)}</b></p><p>${esc(e.texto)}</p>${api.botao(e.id)}</div>`).join('')+(E.depois[p.id]!==undefined&&E.depois[p.id]!==p.certa&&!p.erros[E.depois[p.id]]?`<div class="b erro"><p>${esc(D.naosei.texto)}</p>${api.botao(D.naosei.id)}</div>`:'')};
const resultado=()=>intro(D.resultado)+D.perguntas.map((p,i)=>`<section class="tcmp"><div class="b"><h3 data-q="1">Pergunta ${i+1}</h3><p>${esc(p.pergunta)}</p><p><b>Resposta certa: ${esc(lo(p.opcoes[p.certa]))}</b></p><p>Por que está certo: ${esc(lo(p.explica))}</p>${api.botao(p.res)}</div><dl>${p.soDepois?'':`<div><dt>Antes</dt><dd>${marcou(p,'antes')}</dd></div>`}<div><dt>${p.soDepois?'Sua resposta':'Depois'}</dt><dd>${marcou(p,'depois')}</dd></div></dl>${explica(p)}</section>`).join('');
const pinta=()=>{const n=E.i[F],fim=n>L.length;if(fim)E.visto=true;
 raiz.innerHTML=`<div class="carta op">${n===0?intro(D[F]):fim?resultado():pergunta(L[n-1],n)}<div class="rfim"><button class="bt" data-t="segue" id="tsegue">${n===0?'Começar':'Continuar'}</button>${n===0?'<button class="b2" data-t="pula" id="tpula">Agora não</button>':''}</div></div>`;
 raiz.scrollTop=0;raiz.querySelector('h2').focus({preventScroll:true});api.mudou();api.falas([...raiz.querySelectorAll('.b')])};
const A={segue(){if(E.i[F]<L.length+(F==='depois'?1:0)){E.i[F]++;pinta()}else api.segue()},pula(){api.segue()}};
return {voltar(){if(!E.i[F])api.volta();else{E.i[F]--;pinta()}},
 async abre(el,estado,fase,ap){api=ap;E=estado;F=fase;E.antes??={};E.depois??={};E.i??={antes:0,depois:0};
  if(!D){D=await fetch('teste.json').then(r=>{if(!r.ok)throw Error('teste.json');return r.json()});raiz=el;
   raiz.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)A[b.dataset.t]()});
   raiz.addEventListener('input',e=>{E[F][e.target.name]=+e.target.value})}
  L=D.perguntas.filter(p=>F==='depois'||!p.soDepois);pinta()}};
})();
