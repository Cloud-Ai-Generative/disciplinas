/* Motor da última parte: rastrear, entender, corrigir, comparar e fechar. Não conhece a história: lê o caso e as regras. */
window.Rastreio=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=i=>document.getElementById(i),ORDEM=['rastrear','entender','corrigir','comparar','fechar'];
let C,R,X,K,E,H,api,raiz,corpo;
const env=()=>H.opc[X.campo],op=v=>K.opcoes.find(o=>o.id===v),sen=v=>R.sentido[X.campo][v];
/* conta os campos com informação se o campo rastreado fosse enviado como v */
const conta=v=>C.campos.filter(c=>c.id===X.campo?op(v).informa:(c.envio||c.opcoes.find(o=>o.id===H.opc[c.id])).informa).length;
const marca=v=>`<span class="sen ${sen(v).situacao}">${sen(v).situacao[0].toUpperCase()+sen(v).situacao.slice(1)}</span>`;
const topo=()=>{const i=ORDEM.indexOf(E.p);return `<p class="rp">Passo ${i+1} de 5</p><ol class="rb" aria-hidden="true">${ORDEM.map((_,j)=>`<li class="${j<=i?'on':''}"></li>`).join('')}</ol><h2 tabindex="-1">${esc(X.titulos[i])}</h2>`};
/* desenhos: enfeitam o que o texto já diz, por isso ficam fora do leitor de tela (classe dz) */
const ico=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${Icones[n]}</svg>`;
const bil=(v,cor='',k='hospital')=>v==='fora'?`<span class="bil vaz ${cor}"><b>${esc(X.sumiu[k]||X.sumiu.hospital)}</b></span>`:`<span class="bil ${cor}"><small>${esc(X.bilhete)}</small>${v?`<b>${esc(op(v).palavras)}</b>`:'<i></i><i></i>'}</span>`;
const carimbo=()=>`<span class="car">${ico('check')}${esc(X.carimbo)}</span>`;
const cena=(k,v,cor)=>`<span class="arte a-${k} dz" aria-hidden="true">${k==='rede'?ico('network'):''}${bil(k==='posto'?'':v,cor,k)}${k==='rede'?carimbo():''}</span>`;
const nfr=t=>t.split(/(?<=[.!?])\s/).length;
const lista=(v,t,bom)=>{const n=conta(v),q=C.campos.length;return `<section class="tira ${bom?'bom':''}"><h3 data-q="1">${esc(t[0])}</h3><div class="duo2 dz" aria-hidden="true">${cena('posto',v)}${ico('arrow-right')}${cena('hospital',v,sen(v).situacao)}</div><ul><li data-q="1">${esc(t[1])}</li><li data-q="1">${esc(t[2])}</li><li data-q="1">Campos com informação: ${n} de ${q}.<span class="bar dz" aria-hidden="true">${C.campos.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></li><li data-q="1" class="fim ${sen(v).situacao}">${esc(t[3])}</li></ul></section>`};
const segue=(t,on=true)=>`<div class="rfim"><button class="bt" id="rsegue" data-x="segue"${on?'':' disabled'}>${t}</button></div>`;
const DES={duvida:()=>bil('')+'<span class="int">?</span>',carimbo:()=>bil('')+carimbo()+`<span class="lup">${ico('zoom-question')}</span>`,pessoas:()=>ico('user-edit')+bil('')+ico('eye')};
const T={
 rastrear(){const Q=X.caminho,v=env(),c=Q.certo[v],ac=E.resp===c,k=i=>`${E.tent.includes(i)?(i===c?' certo':' nao'):''}`;
  return `<div class="b cam"><p class="pg">${esc(Q.pergunta)}</p><ol class="cami">${Q.pontos.map(([i,n])=>{const t=Q.quadros[v][i],cor=ac&&(i==='envio'||i==='rede'||i==='hospital')?sen(v).situacao:'';return `<li><button data-q="${nfr(t)}" data-x="ponto" data-v="${i}" id="q-${i}" class="pto${k(i)}"${ac?' disabled':''}><span class="tq">${n}</span>${cena(i,v,cor)}<b class="dit">${esc(t)}</b></button></li>`}).join('')}</ol>${api.botao(Q.falas[v])}</div>
  <button class="b2 nen${k('nenhum')}" data-x="ponto" data-v="nenhum" id="q-nenhum"${ac?' disabled':''}>${esc(Q.nenhum)}</button>${segue('Entender o que aconteceu',ac)}`},
 entender(){const N=X.entender;return `<div class="b tri"><p class="pg">${esc(N.intro)}</p><div class="trio">${K.opcoes.map(o=>`<section data-q="2" class="${o.id===env()?'meu':''}"><div class="arte a-mesa dz" aria-hidden="true">${bil(o.id,sen(o.id).situacao)}${carimbo()}</div><div class="dz pil" aria-hidden="true">Sentido: ${marca(o.id)}</div><p>${esc(N.textos[o.id])}</p>${o.id===env()?'<em class="seu">Foi o seu envio</em>':''}</section>`).join('')}</div>${api.botao(N.quadro)}</div>${segue('Corrigir o envio')}`},
 corrigir(){const v=E.corr;return `<div class="cor"><div><p class="pg" id="rpg">${esc(X.corrigir.pergunta)}</p><div class="opc" role="radiogroup" aria-labelledby="rpg">${K.opcoes.map(o=>`<button role="radio" id="c-${o.id}" data-x="corr" data-v="${o.id}" aria-checked="${v===o.id}">${esc(o.texto)}</button>`).join('')}</div></div>
  <div class="ver"><h3>O que chega ao hospital</h3><div class="arte a-hospital">${v?bil(v,sen(v).situacao):bil('')}</div>${v?`<p class="bala">${esc(X.corrigir.baloes[v])}</p><p class="pil">Sentido: ${marca(v)}</p>`:'<p>Escolha uma opção para ver o bilhete mudar.</p>'}</div></div>${segue('Comparar os envios',v===X.corrigir.certo)}`},
 comparar(){const v=env(),w=X.comparar.par[v],bom=v===X.corrigir.certo;return `<div class="b tri"><div class="par">${lista(v,X.comparar.tiras[v][0],bom)}${lista(w,X.comparar.tiras[v][1],!bom)}</div>${api.botao(X.comparar.falas[v])}</div>${segue('Fechar a missão')}`},
 fechar(){const f=X.fechar;return `<div class="b tri"><ol class="ide">${f.ideias.map((i,n)=>`<li data-q="1"><div class="arte des dz" aria-hidden="true">${DES[f.desenhos[n]]()}</div><span>${esc(i)}</span></li>`).join('')}</ol><p class="nota fc">${esc(f.aviso)}</p>${api.botao(f.quadro)}</div><div class="rfim">${api.pode()?'<button class="bt" data-x="opiniao" id="opiniao">Perguntas finais e opinião</button>':''}<button class="${api.pode()?'b2':'bt'}" data-x="refazer" id="outro">Testar outro envio</button><button class="b2" data-x="inicio" id="inicio">Voltar ao início</button></div>`}};
const dalva=()=>{const v=env(),Q=X.caminho;return E.p==='rastrear'?(E.resp?(E.resp===Q.certo[v]?Q.acerto[v]:Q.erro[E.resp]):X.intro):E.p==='entender'?X.entender.fala:E.p==='corrigir'?(E.corr?X.corrigir.falas[E.corr]:X.corrigir.fala):E.p==='comparar'?X.comparar.fala[v]:X.fechar.fala};
const anota=(a,x={})=>E.hist.push({acao:a,...x});
const pinta=(novo=true)=>{const id=document.activeElement?.id;api.guarda();raiz.dataset.p=E.p;const b=api.bolha(dalva());$('rbal').replaceChildren(b);corpo.innerHTML=topo()+T[E.p]();api.mudou();const ar=E.p==='fechar'&&api.area();if(ar)corpo.querySelector('.rfim').before(ar);
 if(novo){raiz.scrollTop=0;corpo.querySelector('h2').focus({preventScroll:true})}
 else{const e=$(id);(e&&!e.disabled?e:$('rsegue'))?.focus({preventScroll:true});if(matchMedia('(max-width:860px)').matches)raiz.scrollTo({top:0,behavior:'smooth'})}
 const q=corpo.querySelector('.b');api.falas(novo?['z'+(ORDEM.indexOf(E.p)+1),b,...(q?[q]:[]),...(ar?[ar.querySelector('.b')]:[])]:[b])};
const vai=p=>{E.p=p;if(p==='fechar')api.fim();anota('abriu',{passo:p});pinta()};
const A={ponto(v){E.resp=v;if(!E.tent.includes(v))E.tent.push(v);anota('apontou',{ponto:v});pinta(false)},
 corr(v){E.corr=v;anota('corrigiu',{opcao:v});pinta(false)},
 segue(){vai(ORDEM[ORDEM.indexOf(E.p)+1])},opiniao(){api.opiniao()},refazer(){api.refazer()},inicio(){api.inicio()}};
return {voltar(){const i=ORDEM.indexOf(E.p);i?vai(ORDEM[i-1]):api.antes()},
 async abre(el,estado,hosp,ap){api=ap;H=hosp;
  if(!C){[C,R]=await Promise.all(['casos/marta.json','regras.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()})));X=C.rastreio;K=C.campos.find(c=>c.id===X.campo);raiz=el;corpo=$('rcorpo');
   raiz.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b&&!b.disabled)A[b.dataset.x](b.dataset.v)});
   raiz.addEventListener('keydown',e=>{if(!e.target.closest('[role=radio]')||!/^Arrow/.test(e.key))return;e.preventDefault();const l=[...raiz.querySelectorAll('[role=radio]')],n=l[(l.indexOf(e.target)+(/Down|Right/.test(e.key)?1:l.length-1))%l.length];n.focus();A.corr(n.dataset.v)})}
  E=estado;E.p??='rastrear';E.tent??=[];E.hist??=[];pinta()}};
})();
