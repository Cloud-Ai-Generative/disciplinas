/* Motor da cena do hospital. Não conhece a história: lê o caso e as regras de arquivos separados. */
window.Hospital=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ORDEM=['papeis','passagem','chegada','prontuario','decisao'];
let C,R,H,E,I,api,raiz;
const hora=()=>{const [a,b]=H.hora.split(':'),m=a*60+ +b+(E.p==='desfecho'?R.efeito[E.conduta].minutos:0);return `${m/60|0}h${String(m%60).padStart(2,'0')}`};
const envio=c=>c.envio||c.opcoes.find(o=>o.id===E.opc[c.id]);
/* o que o hospital enxerga depende só do que foi enviado */
const naTela=c=>R.tela[c.id]?.[E.opc[c.id]]||[envio(c).palavras,''];
const bolha=(id,t)=>`<div class="b"><p>${t||api.texto(id)}</p>${api.botao(id)}</div>`;
const foto=(n,alt)=>`<div class="pac" role="img" aria-label="${esc(alt)}"><img src="marta/${n}.jpg" alt=""><img class="pisH" src="marta/${n}_f.jpg" alt=""><div class="nm"><h3>${esc(H.paciente)}</h3><p>${esc(H.idade)}${E.p==='desfecho'?(n==='camisola'?', em observação':', recuperada'):''}</p></div></div>`;
const ficcao='<p class="nota fc"><b>Protocolo inventado, só para aprendizado.</b> Não use como orientação de saúde.</p>';
const relogio=()=>`<p class="hr">${hora()}</p>`;
const ficha=(toca)=>`<div class="fic"><header><h3>Prontuário do hospital</h3><p>Dados fictícios, recebidos pela rede</p></header><dl>${C.campos.map(c=>{const [v,o]=naTela(c);return `<div><dt>${toca?`<button class="lnk" data-h="campo" data-v="${c.id}" id="k-${c.id}">${esc(c.rotulo)}</button>`:esc(c.rotulo)}</dt><dd>${api.sig(esc(v))}${o?`<small>${api.sig(esc(o))}</small>`:''}</dd></div>`}).join('')}</dl></div>`;
const T={
 papeis:()=>{const P=H.papeis;return `<div class="cols um"><div class="lado"><h2 tabindex="-1">${esc(P.titulo)}</h2>${bolha(P.fala)}<div class="duo">${[0,1].map(i=>`<section class="b${i?' ag':''}"><div data-q="1"><p class="qd">${esc(P.quando[i])}</p><h3>${esc(P.nomes[i])}</h3></div><dl>${P.linhas.map(l=>`<div data-q="1"><dt>${esc(l[0])}</dt><dd>${esc(l[i+1])}</dd></div>`).join('')}</dl>${api.botao(P.falas[i])}</section>`).join('')}</div><button class="bt" data-h="ir" data-v="passagem">${esc(P.botao)}</button></div></div>`},
 passagem:()=>`<div class="pas1"><h2 tabindex="-1">${esc(H.passagem.titulo)}</h2>${bolha(H.passagem.fala)}<button class="bt" data-h="ir" data-v="chegada">${esc(H.passagem.botao)}</button></div>`,
 chegada:()=>`<div class="cols">${foto(H.chegada.imagem,H.chegada.alt)}<div class="lado"><h2 tabindex="-1">A paciente chegou</h2>${relogio()}${bolha(H.chegada.fala)}<button class="bt" data-h="ir" data-v="prontuario">${esc(H.chegada.botao)}</button>${api.termos('saude')}</div></div>`,
 prontuario:()=>`<div class="cols">${foto(H.chegada.imagem,H.chegada.alt)}<div class="lado"><h2 tabindex="-1">Dados enviados pelo posto</h2><div id="hfala">${bolha(E.campo?H.prontuario.explica[E.campo]:H.prontuario.fala)}</div>${ficha(true)}<button class="bt" data-h="ir" data-v="decisao">${esc(H.prontuario.botao)}</button></div></div>`,
 decisao:()=>`<div class="cols dec">${ficha(false)}<div class="lado"><h2 tabindex="-1">O que a equipe faz com esta informação?</h2>${relogio()}<div id="hfala">${bolha(E.termos?H.decisao.explica:H.decisao.fala)}</div>${E.termos?'':`<button class="lnk" data-h="termos" id="termos">Entenda as opções</button>`}${E.fim?`<p class="nota fc"><b>Você pode rever, mas não mudar:</b> a escolha já foi feita.</p>`:''}<div class="ops2">${H.decisao.opcoes.map(o=>`<button data-h="decide" data-v="${o.id}" id="h-${o.id}"${E.fim?` disabled${o.id===E.conduta?' class="foi"':''}`:''}><b>${esc(o.texto)}</b><span>${esc(o.nota)}</span></button>`).join('')}</div>${E.fim?'<button class="bt" data-h="ir" data-v="desfecho" id="denovo">Ver o resultado de novo</button>':ficcao}</div></div>`,
 desfecho:()=>{const e=R.efeito[E.conduta],x=e[E.opc[H.decisivo]],c=C.campos.find(c=>c.id===H.decisivo),[v,o]=naTela(c);return `<div class="cols">${foto(e.imagem,H.alts[e.imagem])}<div class="lado"><h2 tabindex="-1">${esc(e.titulo)}</h2>${bolha(x.fala,esc(x.texto))}<dl class="res"><div><dt>Você enviou</dt><dd>${esc(envio(c).palavras)}</dd></div><div><dt>A tela mostrou</dt><dd>${esc(v)}</dd></div><div><dt>Você escolheu</dt><dd>${esc(H.decisao.opcoes.find(q=>q.id===E.conduta).texto)}</dd></div><div><dt>O tratamento começou</dt><dd>${hora()}</dd></div></dl><p class="nota">Agora volte a ser Analista de Integração e descubra o que aconteceu com o dado.</p><div class="bts"><button class="bt" data-h="rastrear" id="rastrear">Rastrear o caminho do dado</button>${api.viu()?'<button class="b2" data-h="refazer" id="refazer">Testar outro envio</button>':''}</div></div></div>`}};
const pinta=(novo=true)=>{const id=document.activeElement?.id;raiz.dataset.p=E.p;raiz.innerHTML=T[E.p]();
 if(novo){raiz.scrollTop=0;raiz.querySelector('h2').focus({preventScroll:true})}else if(id)document.getElementById(id)?.focus({preventScroll:true});
 api.mudou();const b=raiz.querySelector('.b');if(!novo)b.scrollIntoView({block:'nearest'});E.p==='papeis'?api.falas([...raiz.querySelectorAll('.b')]):api.fala(b)};
const anota=(a,x={})=>E.hist.push({acao:a,...x});
const A={
 ir(v){E.p=v;E.campo=null;anota('abriu',{tela:v});pinta()},
 campo(v){E.campo=v;anota('leu',{campo:v});pinta(false)},
 termos(){E.termos=true;anota('termos');pinta(false)},
 decide(v){E.conduta=v;E.fim=true;E.p='desfecho';anota('decidiu',{conduta:v});api.rodadas.push({envio:E.opc[H.decisivo],conduta:v});pinta()},
 refazer(){api.refazer()},rastrear(){api.rastrear()}};
const pisca=()=>setTimeout(()=>{const i=raiz?.querySelector('.pisH');if(i&&!matchMedia('(prefers-reduced-motion:reduce)').matches){i.style.opacity=1;setTimeout(()=>i.style.opacity='',raiz.dataset.p==='desfecho'?130:260)}pisca()},2600+Math.random()*3200);
return {papel:()=>H?[H.papel,H.lugar]:['',''],
 voltar(){const i=E.p==='desfecho'?ORDEM.length:ORDEM.indexOf(E.p);if(i<=(E.curto?1:0)){api.antes();return}E.p=ORDEM[i-1];E.campo=null;anota('voltou');pinta()},
 async abre(el,estado,integ,ap){api=ap;I=integ;
  if(!C){[C,R]=await Promise.all(['casos/marta.json','regras.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()})));H=C.hospital;raiz=el;raiz.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)A[b.dataset.h](b.dataset.v)});pisca();
   for(const n of[H.chegada.imagem,'recuperada','camisola'])for(const f of['','_f'])new Image().src=`marta/${n}${f}.jpg`}
  E=estado;E.opc??={...I.opc};if(!E.p){E.curto=api.rodadas.length>0;E.p=E.curto?'passagem':'papeis'}E.hist??=[];pinta()}};
})();
