/* Motor da tela de integração. Não conhece a história: lê o caso e as regras de arquivos separados. */
window.Integracao=(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let C,R,E,api,raiz,ro,nos={};
const novo=()=>({links:{...C.ligados},opc:{},man:[],min:0,envios:0,erros:[],aceito:false,sel:null,fhir:false,ouvi:[],hist:[]});
const campo=i=>C.campos.find(c=>c.id===i),dest=i=>C.destinos.find(d=>d.id===i);
const env=c=>c.envio||c.opcoes.find(o=>o.id===E.opc[c.id]);
const min=h=>{const [a,b]=h.split(':');return a*60+ +b},hora=()=>{const m=min(C.relogio.inicio)+E.min;return `${m/60|0}:${String(m%60).padStart(2,'0')}`},tarde=()=>min(hora())>min(C.relogio.prazo);
const pronto=c=>E.links[c.id]&&env(c);
const anota=(a,x={})=>E.hist.push({acao:a,hora:hora(),...x});
/* confere só a forma, como a rede simulada */
const confere=()=>C.campos.flatMap(c=>{const d=E.links[c.id],x=d!==c.id?R.forma.destinoErrado[d]:R.forma.opcaoInvalida[c.id]?.[E.opc[c.id]];return x?[{campo:c.id,texto:x,fala:R.forma.falas[d!==c.id?'destino':c.id]}]:[]});
const informados=()=>C.campos.filter(c=>E.links[c.id]&&env(c)?.informa).length;
const medidor=()=>{const n=informados(),t=C.campos.length;return `<div class="cp"><span>Campos com informação: <b>${n} de ${t}</b></span><span aria-hidden="true">${C.campos.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></div>`};
/* explicação narrada: a do campo na primeira vez que ele é aberto, ou a do erro, quando há recusa */
const falaDe=i=>E.erros.find(x=>x.campo===i)?.fala||campo(i).fala;
const explica=()=>{const i=E.sel;if(!i)return;const f=falaDe(i);if(!E.ouvi.includes(f)){E.ouvi.push(f);api.fala(nos[f])}};
const passos=()=>{const n=C.campos.length,l=C.campos.filter(c=>E.links[c.id]).length,p=C.campos.filter(pronto).length,a=l<n?0:p<n?1:2;return `<ol class="pas" aria-label="Passos">${[['Ligar os campos',`${l} de ${n}`],['Escolher como enviar',`${p} de ${n}`],['Enviar e ler a resposta','']].map(([t,q],i)=>`<li class="${i<a?'feito':''}"${i===a?' aria-current="step"':''}><b>${i+1}</b><span>${t}${q?` <small>${q}</small>`:''}</span></li>`).join('')}</ol>`};
const detalhe=()=>{const c=E.sel&&campo(E.sel);if(!c)return `<h3>${E.erros.length?'Escolha um campo para corrigir':api.sig('Escolha um campo da UBS')}</h3><p style="margin-top:8px">Clique no campo e depois no destino dele. No computador, você também pode arrastar.</p><p style="margin-top:12px">Quando os dois estiverem ligados, as opções de envio aparecem aqui.</p><div style="margin-top:16px">${api.termos('ti')}</div>`;
 const d=E.links[c.id],e=env(c);
 return `<h3>${esc(c.rotulo)}</h3><p class="vl">${esc(c.codigo)}: ${c.valor?esc(c.valor):'(em branco)'}</p><div id="exp"></div>
 ${E.man.includes(c.id)?'<div id="mexp"></div>':`<button class="lnk" id="man" data-a="man">Consultar o manual deste campo (${C.relogio.manual} min)</button>`}
 ${d?`${c.opcoes?`<p class="pg" id="pg">${api.sig(esc(c.pergunta))}</p><div class="opc" role="radiogroup" aria-labelledby="pg">${c.opcoes.map(o=>`<button id="o-${o.id}" role="radio" aria-checked="${E.opc[c.id]===o.id}" data-a="opc" data-v="${o.id}">${esc(o.texto)}</button>`).join('')}</div>`:''}
 <div class="pv"><b>O que será enviado</b><div class="vs" role="group" aria-label="Como ver o envio">${[['vp','p','Em palavras',!E.fhir],['vf','c','Em código',E.fhir]].map(([i,v,t,on])=>`<button id="${i}" data-a="vf" data-v="${v}" aria-pressed="${on}">${t}</button>`).join('')}</div><p class="vleg">Palavras são para as pessoas lerem. Código é o que o computador lê. Trocar aqui não muda o envio.</p>
 ${!e?'<p style="font-weight:400">Escolha uma opção acima para ver aqui o que será enviado.</p>':E.fhir?`<p style="font-weight:400">Código no padrão ${api.sig('HL7 FHIR')}:</p><pre tabindex="0">${e.fhir&&d===c.id?esc(JSON.stringify(e.fhir,null,2)):e.fhir?esc(dest(d).fhir+': "'+(c.valor||'')+'"'):'Nada será enviado.'}</pre>`:`<p>${esc(dest(d).rotulo)}: ${api.sig(esc(e.palavras))}</p>`}</div>
 <button class="lnk" id="sol" data-a="sol" style="margin-top:14px">Desligar este cabo</button>`:'<p class="pg">Agora escolha o destino em “'+esc(C.destino)+'”.</p>'}`};
const situ=c=>E.erros.some(x=>x.campo===c.id)?'<em>Corrigir</em>':!E.links[c.id]?'<em>Ligar</em>':!env(c)?'<em>Decidir envio</em>':'<em class="ok">Pronto</em>';
const quadro=()=>`${E.erros.length?`<div class="rec" role="alert"><h3>${api.sig('A RNDS simulada recusou a mensagem')}</h3><ul>${E.erros.map(x=>`<li><button class="lnk" data-a="sel" data-v="${x.campo}">${esc(x.texto)}</button></li>`).join('')}</ul></div>`:''}
 <div class="ihd"><h2 tabindex="-1">${esc(C.chamado)}: ${api.sig(esc(C.titulo))}</h2><p class="rl ${tarde()?'tarde':''}"><b>${hora()}</b> · prazo ${C.relogio.prazo}</p></div>${passos()}
 <div class="mesaI ${E.sel&&!E.links[E.sel]?'arm':''}" id="mesaI"><svg id="fiosI" aria-hidden="true"></svg><h3>${api.sig(esc(C.origem))}</h3><h3>${esc(C.destino)}</h3>
 ${C.campos.map((c,i)=>{const d=C.destinos[i],l=Object.keys(E.links).find(k=>E.links[k]===d.id);return `<button class="cel ${E.links[c.id]?'on':''}" id="s-${c.id}" data-a="sel" data-v="${c.id}" data-s="${c.id}" aria-pressed="${E.sel===c.id}"><b>${esc(c.codigo)}</b><span>${c.valor?esc(c.valor):'(em branco)'}${situ(c)}</span></button><button class="cel ${l?'on':''}" id="d-${d.id}" data-a="lig" data-v="${d.id}" data-d="${d.id}"${l?` aria-label="${esc(d.rotulo)}, ligado a ${esc(campo(l).codigo)}"`:''}><b>${esc(d.rotulo)}</b><span>${esc(d.fhir).replace(/([a-z])([A-Z])/g,'$1<wbr>$2')}</span></button>`}).join('')}</div>`;
const pe=()=>{if(E.rever)return `<p class="rvi"><b>Você pode rever, mas não mudar:</b> a mensagem já foi enviada.</p><div class="env"><button class="bt" id="fimrev" data-a="fimrev">Voltar à mensagem aceita</button></div>`;const f=C.campos.filter(c=>!pronto(c));return `${medidor()}<div class="env"><span class="fal">${f.length>3?`Faltam ${f.length} campos`:f.length?`${f.length===1?'Falta':'Faltam'}: ${f.map(c=>`<button class="lnk" id="f-${c.id}" data-a="vai" data-v="${c.id}">${esc(c.codigo)}</button>`).join('')}`:`O envio leva ${C.relogio.envio} min.`}</span><button class="bt" id="enviar" data-a="enviar" ${f.length?'disabled':''}>Enviar para a rede</button></div>`};
const aceito=()=>`<div><h2 tabindex="-1">Mensagem aceita</h2><p style="margin-top:8px">${api.sig('A RNDS simulada')} conferiu a forma dos campos e não encontrou erros. Envio concluído às ${hora()}, ${tarde()?'depois do prazo':'dentro do prazo'}.</p>
 <dl>${C.campos.map(c=>`<dt>${esc(c.rotulo)}</dt><dd>${api.sig(esc(env(c).palavras))}</dd>`).join('')}</dl>${medidor()}
 <div class="bts"><button class="bt" data-a="seguir" id="seguir">Continuar: três semanas depois</button></div></div>`;
const cabos=(tmp)=>{const m=$('mesaI'),s=$('fiosI');if(!m)return;const B=m.getBoundingClientRect(),f=(a,b,k)=>{const h=(b[0]-a[0])*.5;return `<path d="M${a} C${a[0]+h} ${a[1]} ${b[0]-h} ${b[1]} ${b}" fill="none" ${k}/><circle cx="${a[0]}" cy="${a[1]}" r="5" fill="#123640"/><circle cx="${b[0]}" cy="${b[1]}" r="5" fill="#123640"/>`},p=(id,l)=>{const r=$(id).getBoundingClientRect();return [(l?r.left:r.right)-B.left,r.top+r.height/2-B.top]};
 s.innerHTML=Object.entries(E.links).map(([o,d])=>{const er=E.erros.some(x=>x.campo===o);return f(p('s-'+o),p('d-'+d,1),er?'stroke="#b4481f" stroke-width="3.5" stroke-dasharray="7 6"':`stroke="#2f7f93" stroke-width="${E.sel===o?5:3.5}"`)}).join('')+(tmp?f(p('s-'+tmp.o),[tmp.x-B.left,tmp.y-B.top],'stroke="#b4481f" stroke-width="3.5"'):'')};
let ultimo=null;
const pinta=foco=>{const rs=raiz.scrollTop,ds=raiz.querySelector('.det')?.scrollTop||0;const id=foco||document.activeElement?.id;const q=raiz;
 q.querySelectorAll('.quadro,.det,.pe,.ac').forEach(e=>{e._t=e.scrollTop});const t=q.querySelector('.quadro')?._t||0;
 q.querySelectorAll('.quadro,.det,.pe,.ac').forEach(e=>e.remove());
 if(E.aceito&&!E.rever)q.insertAdjacentHTML('beforeend',`<div class="ac">${aceito()}</div>`);
 else{q.insertAdjacentHTML('beforeend',`<div class="quadro">${quadro()}</div><aside class="det" aria-label="Campo selecionado">${detalhe()}</aside><div class="pe">${pe()}</div>`);q.querySelector('.quadro').scrollTop=t;if(E.sel){const f=falaDe(E.sel);$('exp').replaceWith(nos[f]??=api.bolha(f));const m=campo(E.sel).manual;$('mexp')?.replaceWith(nos[m]??=api.bolha(m))}ro.disconnect();ro.observe($('mesaI'));cabos();if(ultimo===E.sel){q.querySelector('.det').scrollTop=ds;q.scrollTop=rs}ultimo=E.sel}
 if(id==='h2')q.querySelector('h2').focus({preventScroll:true});else if(id)$(id)?.focus({preventScroll:true})};
const estreito=()=>matchMedia('(max-width:860px)').matches,mostra=s=>raiz.querySelector(s)?.scrollIntoView({block:s==='.rec'?'start':'nearest',behavior:'smooth'});
const liga=(o,d)=>{for(const k in E.links)if(E.links[k]===d)delete E.links[k];E.links[o]=d;E.erros=E.erros.filter(x=>x.campo!==o);E.sel=o;anota('ligou',{campo:o,destino:d})};
const A={
 sel(v){E.sel=E.sel===v&&!E.erros.length?null:v;return E.sel&&E.links[v]&&estreito()?'.det':''},
 vai(v){E.sel=v;return estreito()?(E.links[v]?'.det':'#s-'+v):''},
 lig(v){const l=Object.keys(E.links).find(k=>E.links[k]===v);if(E.sel&&(!E.links[E.sel]||!l)){liga(E.sel,v);return estreito()?'.det':''}if(l){E.sel=l;return estreito()?'.det':''}api.avisa('Escolha primeiro um campo do posto.')},
 opc(v){E.opc[E.sel]=v;E.erros=E.erros.filter(x=>x.campo!==E.sel);anota('escolheu',{campo:E.sel,opcao:v});return '.pv'},
 man(){E.man.push(E.sel);E.min+=C.relogio.manual;anota('manual',{campo:E.sel})},
 vf(v){E.fhir=v==='c';return '.pv'},sol(){anota('desligou',{campo:E.sel});delete E.links[E.sel]},
 enviar(){E.min+=C.relogio.envio;E.envios++;E.erros=confere();E.aceito=!E.erros.length;anota('enviou',{erros:E.erros.map(x=>x.campo)});E.sel=null;E.ouvi=E.ouvi.filter(f=>!E.erros.some(x=>x.fala===f));api.diz(E.aceito?'i3':'i2');api.mudou();return E.aceito?'h2':'.rec'},
 seguir(){api.seguir()},fimrev(){E.rever=false;E.sel=null;anota('fim da revisão');return 'h2'}};
const acao=(a,v)=>{if(E.rever){if(a==='lig'){v=Object.keys(E.links).find(k=>E.links[k]===v);a='sel'}if(['opc','sol','man'].includes(a)){api.avisa('A mensagem já foi enviada. Aqui você só pode rever.');return}}const r=A[a](v);if(a==='seguir')return;pinta(r==='h2'?'h2':a==='man'||a==='sol'?'s-'+E.sel:undefined);if(['sel','vai','lig'].includes(a))explica();if(a==='man'){const m=nos[campo(E.sel).manual];api.fala(m);m.scrollIntoView({block:'nearest',behavior:'smooth'})}if(r&&/^[.#]/.test(r))mostra(r)};
let arr=null,pulou=false;
const liga1=()=>{raiz.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(pulou){pulou=false;return}if(b&&!b.disabled)acao(b.dataset.a,b.dataset.v)});
 raiz.addEventListener('keydown',e=>{const r=e.target.closest('[role=radio]');if(!r||!/^Arrow/.test(e.key))return;e.preventDefault();const l=[...raiz.querySelectorAll('[role=radio]')],n=l[(l.indexOf(r)+(/Down|Right/.test(e.key)?1:l.length-1))%l.length];n.focus();acao('opc',n.dataset.v)});
 raiz.addEventListener('pointerdown',e=>{pulou=false;const s=e.target.closest('[data-s]');if(s&&!E.rever&&e.pointerType==='mouse'&&e.button===0)arr={o:s.dataset.s,x:e.clientX,y:e.clientY,on:false}});
 addEventListener('pointermove',e=>{if(!arr)return;if(!arr.on&&Math.hypot(e.clientX-arr.x,e.clientY-arr.y)<7)return;arr.on=true;e.preventDefault();cabos({o:arr.o,x:e.clientX,y:e.clientY});raiz.querySelectorAll('.alvo').forEach(a=>a.classList.remove('alvo'));document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-d]')?.classList.add('alvo')});
 addEventListener('pointerup',e=>{const a=arr;arr=null;if(!a?.on)return;pulou=true;setTimeout(()=>pulou=false,50);const d=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-d]');if(d)liga(a.o,d.dataset.d);pinta();if(d)explica()})};
return {rever(){E.rever=true;E.sel=null;anota('reviu');pinta('h2');api.mudou()},
 async abre(el,estado,ap){api=ap;
 if(!C){[C,R]=await Promise.all(['casos/marta.json','regras.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()})));raiz=el;ro=new ResizeObserver(()=>cabos());liga1()}
 E=estado;if(!E.links)Object.assign(E,novo());E.ouvi??=[];pinta('h2');api.mudou();api.diz(E.aceito?'i3':'i1')}};
})();
