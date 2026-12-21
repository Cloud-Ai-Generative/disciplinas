/* ═══════════ ODA: Arquitetura de Microsserviços e APIs (base: ODA DevEnv) ═══════════ */
const TEMA_KEY = 'amaTheme';

/* ── Mermaid ── */
function getMermaidTheme(){return document.documentElement.getAttribute('data-theme')==='dark'?'dark':'default';}
function initMermaid(){mermaid.initialize({startOnLoad:false,theme:getMermaidTheme(),securityLevel:'strict',flowchart:{useMaxWidth:false,htmlLabels:true,curve:'basis',padding:20},sequence:{useMaxWidth:false,actorMargin:50,width:160,height:44,boxMargin:8,noteMargin:10,messageMargin:35},themeVariables:{fontSize:'18px'}});}
async function renderMermaidIn(c){if(!window.mermaid||!c)return;for(const b of c.querySelectorAll('.mermaid-box:not([data-rendered])')){const code=b.dataset.code,n=b.querySelector('.mermaid');if(!n||!code)continue;try{const{svg}=await mermaid.render('m'+Math.random().toString(36).slice(2,8),code);n.innerHTML=svg;b.setAttribute('data-rendered','1');}catch(e){n.innerHTML='<pre style="color:#ef4444;padding:10px">Erro no diagrama: '+e.message+'</pre>';}}}
const MM_TOOLBAR=`<div class="mermaid-toolbar"><button class="mermaid-btn" onclick="showMermaidCode(this)" title="Ver e copiar o código Mermaid"><span class="ico">⟨/⟩</span><span class="lbl">Código</span></button><button class="mermaid-btn" onclick="mZoom(this.closest('.mermaid-box'),-1)" title="Diminuir"><span class="ico">−</span><span class="lbl">Zoom</span></button><button class="mermaid-btn" onclick="mZoom(this.closest('.mermaid-box'),1)" title="Aumentar"><span class="ico">+</span><span class="lbl">Zoom</span></button><button class="mermaid-btn" onclick="mZoom(this.closest('.mermaid-box'),0)" title="Tamanho original"><span class="ico">↺</span><span class="lbl">Reset</span></button><button class="mermaid-btn" onclick="mFS(this.closest('.mermaid-box'),1)" title="Tela cheia"><span class="ico">⛶</span><span class="lbl">Tela cheia</span></button></div><button class="mermaid-close-fs" onclick="mFS(this.closest('.mermaid-box'),0)">✕</button>`;
function injectMermaidToolbars(){document.querySelectorAll('.mermaid-box').forEach(b=>{if(!b.querySelector('.mermaid-toolbar'))b.insertAdjacentHTML('afterbegin',MM_TOOLBAR);});}
const ZL=['','zoom-125','zoom-150','zoom-175','zoom-200'];
function mZoom(b,d){let c=0;ZL.forEach((k,i)=>{if(k&&b.classList.contains(k))c=i;});c=d===0?0:Math.max(0,Math.min(4,c+d));ZL.forEach(k=>k&&b.classList.remove(k));if(ZL[c])b.classList.add(ZL[c]);}
function mFS(b,on){b.classList.toggle('fullscreen',!!on);document.body.style.overflow=on?'hidden':'';}
function showMermaidCode(btn){document.getElementById('modal-code-content').textContent=btn.closest('.mermaid-box').dataset.code;document.getElementById('code-modal').classList.add('active');}
function closeCodeModal(){document.getElementById('code-modal').classList.remove('active');}
function copyModalCode(f){const c=document.getElementById('modal-code-content').textContent;const out=f==='github'?'```mermaid\n'+c+'\n```':c;navigator.clipboard.writeText(out).then(()=>showToast(f==='github'?'Formato GitHub copiado!':'Mermaid copiado!'));}
function copyCode(btn){const w=btn.closest('.code-editor-wrap')||btn.parentElement;const p=w.querySelector('.code-editor,pre');if(!p)return;navigator.clipboard.writeText(p.textContent).then(()=>{btn.textContent='✅ Copiado!';btn.classList.add('copied');setTimeout(()=>{btn.textContent='📋 Copiar';btn.classList.remove('copied');},1500);});}

function copiarEndereco(btn,txt){const ok=()=>{btn.textContent='✅ Copiado!';btn.classList.add('copied');setTimeout(()=>{btn.textContent='📋 Copiar';btn.classList.remove('copied');},1500);};const alt=()=>{const c=btn.parentElement.querySelector('code');if(!c)return;const r=document.createRange();r.selectNodeContents(c);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);};try{navigator.clipboard.writeText(txt).then(ok,alt);}catch(e){alt();}}

/* ── Abas (lazy-load de tabs/*.html) ── */
function loadTab(t){
  const p=document.getElementById(t);
  if(!p)return Promise.reject(new Error('Painel '+t+' não existe'));
  if(p.dataset.loaded)return Promise.resolve();
  p.dataset.loaded='1';
  return fetch('tabs/'+t+'.html')
    .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.text();})
    .then(html=>{const tmp=document.createElement('div');tmp.innerHTML=html.trim();const sec=tmp.querySelector('section.tab-panel');p.innerHTML=sec?sec.innerHTML:html;injectMermaidToolbars();renderMermaidIn(p);posCarregar(p);})
    .catch(e=>{p.dataset.loaded='';throw e;});
}
function irAncora(a){const el=document.getElementById(a);if(!el)return;el.style.scrollMarginTop='90px';el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('ancora-destaque');setTimeout(()=>el.classList.remove('ancora-destaque'),2200);}
function switchTab(t,a){
  if(t!=='inicio'&&document.getElementById(t)&&precisaCracha())avisarCracha();
  const panel=document.getElementById(t);if(!panel)return;
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===t));
  if(!panel.dataset.loaded){
    loadTab(t).then(()=>{if(a)setTimeout(()=>irAncora(a),350);}).catch(e=>{panel.innerHTML='<div class="card"><div class="warning-banner"><strong>⚠️ Erro ao carregar tabs/'+t+'.html:</strong> '+e.message+'. Abra a página por um servidor HTTP (GitHub Pages, Live Server ou npx serve), não direto do arquivo.</div></div>';});
  }else{setTimeout(()=>renderMermaidIn(panel),80);if(a)setTimeout(()=>irAncora(a),150);}
  if(!a)window.scrollTo({top:0,behavior:'smooth'});
  try{history.replaceState(null,'','#'+t);}catch(e){}
}

/* ── Checkpoint: feedback por alternativa, com "tente outra" ── */
function fimFrase(t){t=(t||'').trim();return /[.!?]$/.test(t)?t:t+'.';}
function rotulo(o){const t=o.textContent.trim().replace(/[.]$/,'');return '<em>'+t+'</em>'+(o.dataset.exp?': '+fimFrase(o.dataset.exp):'.');}
function listaOutras(c,certa,icone){
  const itens=[...c.querySelectorAll('.quiz-opt')].filter(o=>o!==certa&&o.dataset.exp);
  if(!itens.length)return '';
  return '<details class="outras"><summary>Ver por que as outras opções não servem</summary><ul class="exp-opcoes">'+itens.map(o=>'<li>'+icone(o)+' <strong>'+o.textContent.trim().replace(/[.]$/,'')+'</strong>: '+fimFrase(o.dataset.exp)+'</li>').join('')+'</ul></details>';
}
function responder(btn){
  const q=btn.closest('.quiz-q');if(q.dataset.done||btn.disabled)return;
  const fb=q.querySelector('.quiz-fb');
  if(btn.dataset.correct!=='1'){
    btn.classList.add('bad');btn.disabled=true;
    fb.innerHTML='<strong>🔴 Ainda não.</strong> '+rotulo(btn)+' <strong>Tente outra opção.</strong>';
    fb.classList.add('show');return;
  }
  q.dataset.done='1';btn.classList.add('ok');q.querySelectorAll('.quiz-opt').forEach(o=>o.disabled=true);
  fb.innerHTML='<strong>🎉 Isso mesmo, '+nomeAluno()+'!</strong> '+rotulo(btn)+' '+(fb.dataset.exp||'')+listaOutras(q,btn,()=>'🔴');
  fb.classList.add('show');
}
function refazerQuiz(id){document.querySelectorAll('#'+id+' .quiz-q').forEach(q=>{delete q.dataset.done;q.querySelectorAll('.quiz-opt').forEach(o=>{o.classList.remove('ok','bad');o.disabled=false;});q.querySelector('.quiz-fb').classList.remove('show');});}

/* ── Diversos ── */
function showToast(m){const c=document.getElementById('toast-container');const d=document.createElement('div');d.className='toast';d.textContent=m;c.appendChild(d);setTimeout(()=>{d.classList.add('hiding');setTimeout(()=>d.remove(),300);},3000);}
function toggleFaq(e){e.classList.toggle('open');}
function filterGloss(){const t=document.getElementById('gloss-search').value.toLowerCase();document.querySelectorAll('#gloss-table tbody tr').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(t)?'':'none';});}
const INDICE=[
  {tab:'inicio',title:'Início: a PagUai',k:'pagUai fintech história personagens helena joana rafa diego geraldo tech lead product owner sre coordenadora arquitetura avatar crachá sprints mapa unidade jornada'},
  {tab:'sprint-03',title:'Sprint 3: mensageria com filas, tópicos e brokers',k:'mensageria rabbitmq broker fila tópico topic exchange binding chave de roteamento routing key evento pagamentoaprovado contaaberta produtor consumidor ack confirmação retry dead letter dlq idempotência pelo menos uma vez consistência eventual modelo de leitura notificações worker asyncapi kafka outbox dual write shovel quorum adr 0005'},
  {tab:'sprint-02',title:'Sprint 2: Strangler Fig e API First: o primeiro serviço sai do monólito',k:'strangler fig gateway yarp extrato serviço síncrona assíncrona contrato openapi api first design first contract first code first mock prism spectral lint sala de contrato lívia paginação cursor problem details rfc 9457 falha parcial timeout 502 503 adr 0004'},
  {tab:'sprint-01',title:'Sprint 1: bounded contexts e o monólito modular',k:'bounded context contexto delimitado ddd domínio subdomínio central suporte genérico linguagem ubíqua mapa de contextos monólito modular contrato schema testes de arquitetura netarchtest saldo pagamentos extrato adr 0002 0003 critérios extração event storming'},
  {tab:'sprint-00',title:'Sprint 0: o monólito PagUai, vantagens e custos',k:'monólito monolito docker compose scalar mailpit postgres adr vantagens custos deploy acoplamento laboratório checkpoint c4'},
  {tab:'ambiente',title:'Ambiente: preparar a máquina',k:'ambiente instalar docker desktop engine git vs code dotnet sdk winget brew apt codespaces verificar check-env progresso windows macos linux'},
  {tab:'diagramas',title:'Diagramas e ADRs',k:'diagrama desenho solução implantação resiliência c4 adr como ler zona disponibilidade aws azure google cloud fluxo pix legenda'},
  {tab:'tecnologias',title:'Tecnologias e nuvem',k:'ficha tecnologia nuvem aws azure google cloud equivalente postgresql docker compose mailpit scalar dotnet rds cloud sql'},
  {tab:'problemas',title:'Problemas comuns',k:'git tag checkout fetch detached head diff stash erro porta ocupada 8080 port already allocated dns resource temporarily unavailable root dubious ownership buildx migration health errou'},
  {tab:'glossario',title:'Glossário',k:'glossário termos definição monólito microsserviço adr c4 contêiner compose migration smtp'}
];
function runGlobalSearch(term){const res=document.getElementById('global-search-results');if(!term||term.length<2){res.classList.remove('active');return;}const t=term.toLowerCase();const f=INDICE.filter(x=>x.title.toLowerCase().includes(t)||x.k.includes(t));res.innerHTML=f.length?f.map(x=>'<div class="search-result-item" onclick="switchTab(\''+x.tab+'\');this.parentElement.classList.remove(\'active\');document.getElementById(\'global-search-input\').value=\'\'"><strong>'+x.title+'</strong></div>').join(''):'<div class="search-result-item text-muted">Nada encontrado.</div>';res.classList.add('active');}
function alternarTema(){const n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(TEMA_KEY,n);}catch(e){}document.querySelectorAll('.mermaid-box').forEach(b=>b.removeAttribute('data-rendered'));initMermaid();renderMermaidIn(document.querySelector('.tab-panel.active'));}

document.addEventListener('keydown',e=>{const tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'){if(e.key==='Escape')e.target.blur();return;}
  if(e.key==='/'){document.getElementById('global-search-input').focus();e.preventDefault();}
  if(e.key.toLowerCase()==='d'&&!e.ctrlKey&&!e.metaKey){alternarTema();e.preventDefault();}
  if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==='f'){document.body.classList.toggle('focus-mode');e.preventDefault();}
  if(e.key==='Escape'){closeCodeModal();document.querySelectorAll('.mermaid-box.fullscreen').forEach(b=>mFS(b,0));document.getElementById('global-search-results').classList.remove('active');}});
document.addEventListener('click',e=>{if(!e.target.closest('.global-search'))document.getElementById('global-search-results').classList.remove('active');});
window.addEventListener('DOMContentLoaded',()=>{
  try{const st=localStorage.getItem(TEMA_KEY);if(st)document.documentElement.setAttribute('data-theme',st);}catch(e){}
  initMermaid();
  const inicial=(location.hash||'').slice(1);
  switchTab(document.getElementById(inicial)?inicial:'inicio');
  document.getElementById('theme-toggle').onclick=alternarTema;
  document.getElementById('focus-toggle').onclick=()=>document.body.classList.toggle('focus-mode');
  document.getElementById('print-btn').onclick=()=>window.print();
});
window.addEventListener('hashchange',()=>{const t=(location.hash||'').slice(1);const btn=document.querySelector('.tab-btn[data-tab="'+t+'"]');if(btn&&!btn.classList.contains('active'))switchTab(t);});
(function(){const st=document.createElement('style');st.textContent='.ancora-destaque{outline:3px solid var(--primary);outline-offset:4px;border-radius:8px;transition:outline-color .6s}';document.head.appendChild(st);})();

/* ═══════════ Recursos trazidos da ODA SENAC (adaptados à PagUai) ═══════════ */
const PASSOS_KEY='amaPassos', SO_KEY='amaSO', PERFIL_KEY='amaPerfil';
const NOME_PADRAO='Arquiteto(a)', AVATAR_PADRAO='🧑‍🦲';
/* ── Dica de como abrir o terminal, embaixo de cada bloco de comando ── */
/* ── Terminais: rótulo com atalho, prompt $ nos blocos de bash e explicação completa só no primeiro bloco ── */
const TERMINAIS={
  vscode:{atalho:'View → Terminal · Ctrl+\'',menu:'Menu View → Terminal (Exibir → Terminal). Ctrl+\' é o atalho do teclado brasileiro (ABNT2); no teclado americano: Ctrl+`. O seu VS Code mostra o atalho certo ao lado de View → Terminal. Terminal a mais: botão + no painel',
    dica:'⌨️ Para abrir o terminal do VS Code: menu <strong>View → Terminal</strong> (em português, <strong>Exibir → Terminal</strong>). Para um terminal a mais, o botão <strong>+</strong> no canto direito do painel. Atalho: no teclado brasileiro (ABNT2), <kbd>Ctrl</kbd>+<kbd>\'</kbd> (a tecla de aspas, à esquerda do 1); no teclado americano, <kbd>Ctrl</kbd>+<kbd>`</kbd> (a tecla à esquerda do 1). O seu VS Code mostra o atalho certo ao lado de View → Terminal.'},
  admin:{atalho:'Iniciar → botão direito',menu:'Botão direito no menu Iniciar → Terminal (Admin); no Windows 10, Windows PowerShell (Admin); depois, Sim',
    dica:'⌨️ Para abrir como administrador: clique com o botão direito no menu Iniciar → <strong>Terminal (Admin)</strong> (no Windows 10, <strong>Windows PowerShell (Admin)</strong>) e clique em <strong>Sim</strong>.'},
  ubuntu:{atalho:'Ctrl+Alt+T',menu:'Atalho Ctrl+Alt+T, ou procure "Terminal" na lista de aplicativos',
    dica:'⌨️ Para abrir o terminal do Ubuntu: o atalho <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>, ou procure "Terminal" na lista de aplicativos.'}};
const DICA_BASH=' No Windows, confira que é o <strong>Git Bash</strong>: o nome <code>bash</code> aparece no painel do terminal, à direita. O <code>$</code> no começo das linhas só indica um comando do terminal: não digite o <code>$</code>, e o botão 📋 Copiar já deixa ele de fora. Nos próximos blocos, o atalho fica ao lado do nome do terminal.';
function tipoTerminal(t){if(t.startsWith('powershell como administrador'))return 'admin';if(t.startsWith('terminal do ubuntu'))return 'ubuntu';if(t.startsWith('terminal'))return 'vscode';return '';}
function promptBash(pre,semPrompt){if(pre.dataset.prompt)return;pre.dataset.prompt='1';const html=pre.innerHTML.split('\n');const linhas=pre.textContent.split('\n');let cont=false;pre.textContent='';
  linhas.forEach((l,i)=>{const sp=document.createElement('span');if(html.length===linhas.length&&/data-v=/.test(html[i]))sp.innerHTML=html[i];else sp.textContent=l;const com=l.trim().startsWith('#');const cmd=!semPrompt&&l.trim()&&!com&&!cont;sp.className=cmd?'ln cmd':(com?'ln coment':'ln');pre.appendChild(sp);if(i<linhas.length-1)pre.appendChild(document.createTextNode('\n'));cont=/\\\s*$/.test(l);});}
function dicasTerminal(c){const vistos={};
  c.querySelectorAll('.code-editor-wrap').forEach(w=>{const l=w.querySelector('.code-filepath');if(!l||l.dataset.term)return;const t=l.textContent.trim().toLowerCase();const k=tipoTerminal(t);if(!k)return;l.dataset.term=k;
    const bash=t.includes('(bash)')||k==='ubuntu';const pre=w.querySelector('pre.code-editor');if(pre)promptBash(pre,!bash);
    const so=(w.closest('.so[data-so]')||{dataset:{}}).dataset.so||'todos';const chave=k+(bash?'-bash':'');
    const primeiro=!vistos[chave+'|todos']&&!vistos[chave+'|'+so];vistos[chave+'|'+so]=1;
    const T=TERMINAIS[k];const txt=document.createElement('span');txt.className='fp-txt';txt.textContent=l.textContent;l.textContent='';l.appendChild(txt);
    if(primeiro&&w.closest('[data-dica-feita]'))return;
    if(primeiro){const d=document.createElement('div');d.className='code-dica';d.innerHTML=T.dica+(bash&&k==='vscode'?DICA_BASH:'');w.insertAdjacentElement('afterend',d);}
    else{const a=document.createElement('button');a.type='button';a.className='code-atalho';const pz=T.atalho.split(' · ');a.innerHTML='⌨️ '+(pz.length>1?'<span class="at-menu">'+pz[0]+' · </span>'+pz[1]:pz[0]);a.title=T.menu;a.setAttribute('aria-label','Como abrir este terminal: '+T.menu);
      a.onclick=()=>{let d=w.nextElementSibling;if(d&&d.classList.contains('code-dica')){d.remove();return;}d=document.createElement('div');d.className='code-dica';d.innerHTML=T.dica;w.insertAdjacentElement('afterend',d);};l.appendChild(a);}
  });}
/* ── Siglas: forma completa e tradução ao passar o mouse ou tocar ── */
const SIGLAS={"ADR": "Architecture Decision Record: registro de decisão de arquitetura", "API": "Application Programming Interface: interface de programação de aplicações", "AMQP": "Advanced Message Queuing Protocol: protocolo avançado de filas de mensagens", "BFF": "Backend for Frontend: back-end feito para um front-end específico", "BIOS": "Basic Input/Output System: programa de configuração do computador, que roda antes do sistema", "UEFI": "Unified Extensible Firmware Interface: a versão atual do BIOS", "BRL": "código de moeda ISO 4217: real brasileiro", "C4": "Context, Containers, Components, Code: os quatro níveis de diagrama: contexto, contêineres, componentes e código", "CI": "Continuous Integration: integração contínua", "CD": "Continuous Delivery: entrega contínua", "CLI": "Command-Line Interface: interface de linha de comando", "CRLF": "Carriage Return + Line Feed: a quebra de linha do Windows", "LF": "Line Feed: a quebra de linha do Linux e do macOS", "DDD": "Domain-Driven Design: design orientado ao domínio", "HTTP": "Hypertext Transfer Protocol: protocolo de transferência de hipertexto", "HTTPS": "Hypertext Transfer Protocol Secure: HTTP seguro, com criptografia", "JSON": "JavaScript Object Notation: formato de texto para dados, nascido no JavaScript", "JWT": "JSON Web Token: token de acesso no formato JSON", "LTS": "Long-Term Support: versão com suporte de longo prazo", "MQTT": "Message Queuing Telemetry Transport: protocolo leve de mensagens, comum em IoT", "MVP": "Minimum Viable Product: produto mínimo viável", "NAT": "Network Address Translation: tradução de endereços de rede", "OWASP": "Open Worldwide Application Security Project: projeto aberto e mundial de segurança de aplicações", "QR Code": "Quick Response Code: código de resposta rápida", "RAM": "Random Access Memory: memória de acesso aleatório, a memória do computador", "REST": "Representational State Transfer: transferência de estado representacional", "RFC": "Request for Comments: documento que define um padrão da internet", "SDK": "Software Development Kit: kit de desenvolvimento de software", "SMTP": "Simple Mail Transfer Protocol: protocolo de envio de e-mail", "SOAP": "Simple Object Access Protocol: protocolo de troca de mensagens em XML", "SQL": "Structured Query Language: linguagem de consulta a bancos de dados", "SRE": "Site Reliability Engineering: engenharia de confiabilidade", "UI": "User Interface: interface do usuário", "UML": "Unified Modeling Language: linguagem de modelagem unificada", "URL": "Uniform Resource Locator: endereço de um recurso na web", "VT-x": "Virtualization Technology: virtualização no processador Intel", "SVM": "Secure Virtual Machine: virtualização no processador AMD", "WSL": "Windows Subsystem for Linux: Subsistema do Windows para Linux", "XML": "Extensible Markup Language: linguagem de marcação extensível", "YAML": "YAML Ain't Markup Language: formato de texto para dados e configurações", "YARP": "Yet Another Reverse Proxy: biblioteca de proxy reverso da Microsoft", "ABNT2": "padrão da Associação Brasileira de Normas Técnicas: o teclado brasileiro", "AZ": "Availability Zone: zona de disponibilidade"};
function siglasDica(c){const chaves=Object.keys(SIGLAS).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));const re=new RegExp('(^|[^\\w/.$-])('+chaves.join('|')+')(s?)(?![\\w-])','g');
  const pular=new Set(['CODE','PRE','A','ABBR','SCRIPT','STYLE','TEXTAREA','BUTTON','INPUT','SELECT','OPTION','KBD','H1','H2','H3','H4','H5','H6','SVG']);
  const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT,{acceptNode(n){let e=n.parentElement;while(e&&e!==c){if(pular.has(e.tagName)||e.classList.contains('mermaid')||e.classList.contains('mermaid-box')||e.classList.contains('code-filepath'))return NodeFilter.FILTER_REJECT;e=e.parentElement;}return re.test(n.nodeValue)?(re.lastIndex=0,NodeFilter.FILTER_ACCEPT):NodeFilter.FILTER_REJECT;}});
  const nos=[];while(w.nextNode())nos.push(w.currentNode);
  nos.forEach(n=>{const t=n.nodeValue;re.lastIndex=0;const f=document.createDocumentFragment();let i=0,m;while((m=re.exec(t))){const ini=m.index+m[1].length;f.appendChild(document.createTextNode(t.slice(i,ini)));const ab=document.createElement('abbr');ab.className='sigla';ab.tabIndex=0;ab.title=SIGLAS[m[2]];ab.dataset.dica=SIGLAS[m[2]];ab.textContent=m[2]+m[3];f.appendChild(ab);i=ini+m[2].length+m[3].length;}f.appendChild(document.createTextNode(t.slice(i)));n.parentNode.replaceChild(f,n);});}

function posCarregar(p){dicasTerminal(p);siglasDica(p);if(window.iniciarSalas)iniciarSalas(p);renderBuscas(p);restaurarPassos(p);atualizarProgresso();aplicarPerfil(p);aplicarDados(p);const so=document.body.getAttribute('data-so');if(so)escolherSO(so);}

/* ── Buscas para ir além (Google, YouTube e Google Acadêmico) ── */
const URL_BUSCA={g:['🔎 Google','https://www.google.com/search?hl=pt-BR&q='],y:['🎬 YouTube','https://www.youtube.com/results?search_query='],s:['🎓 Google Acadêmico','https://scholar.google.com/scholar?hl=pt-BR&q=']};
function linkBusca(tipo,termo){const [rot,url]=URL_BUSCA[tipo];return '<a class="ext" target="_blank" rel="noopener" href="'+url+encodeURIComponent(termo)+'">'+rot+': <em>'+termo+'</em></a>';}
function blocoTermo(termo,tipos){return '<div class="busca-item">'+tipos.split('').map(t=>linkBusca(t,termo)).join('')+'</div>';}
function renderBuscas(c){c.querySelectorAll('.buscas:not([data-ok])').forEach(b=>{
  let html='<h5>🔗 Buscas para ir além</h5>';
  try{if(b.dataset.itens){JSON.parse(b.dataset.itens).forEach(t=>html+=blocoTermo(t,'gy'));}
      if(b.dataset.scholar){html+='<div class="busca-item">'+linkBusca('s',b.dataset.scholar)+'</div>';}}catch(e){return;}
  b.innerHTML=html;b.setAttribute('data-ok','1');});}

/* ── Progresso dos passos (salvo só neste navegador) ── */
function lerPassos(){try{return JSON.parse(localStorage.getItem(PASSOS_KEY)||'{}');}catch(e){return {};}}
function gravarPassos(o){try{localStorage.setItem(PASSOS_KEY,JSON.stringify(o));}catch(e){}}
function restaurarPassos(c){const s=lerPassos();c.querySelectorAll('.check-passo input[data-passo]').forEach(i=>{i.checked=!!s[i.dataset.passo];i.closest('.check-passo').classList.toggle('feito',i.checked);});}
function marcarPasso(i){const s=lerPassos();s[i.dataset.passo]=i.checked;gravarPassos(s);atualizarCracha();i.closest('.check-passo').classList.toggle('feito',i.checked);atualizarProgresso();if(i.checked)showToast('✅ Passo concluído!');}
function atualizarProgresso(){document.querySelectorAll('.progresso').forEach(p=>{const area=p.closest('.tab-panel')||document;const todos=area.querySelectorAll('.check-passo input[data-passo]');if(!todos.length)return;const feitos=[...todos].filter(i=>i.checked).length;p.querySelector('.barra span').style.width=(100*feitos/todos.length)+'%';p.querySelector('.conta').textContent=feitos+' de '+todos.length+' passos';});}
function zerarPassos(){gravarPassos({});document.querySelectorAll('.check-passo input').forEach(i=>{i.checked=false;i.closest('.check-passo').classList.remove('feito');});atualizarProgresso();}

/* ── Sistema operacional: Windows, macOS ou Linux ── */
function detectarSO(){const u=navigator.userAgent;if(/Windows/i.test(u))return 'win';if(/Mac/i.test(u))return 'mac';return 'linux';}
function escolherSO(so){document.body.setAttribute('data-so',so);try{localStorage.setItem(SO_KEY,so);}catch(e){}document.querySelectorAll('.os-btn[data-os]').forEach(b=>b.classList.toggle('active',b.dataset.os===so));}
document.addEventListener('click',e=>{const b=e.target.closest('.os-btn[data-os]');if(b)escolherSO(b.dataset.os);});

/* ── Perfil: nome e avatar (salvos só neste navegador, nada é enviado) ── */
function lerPerfil(){try{return JSON.parse(localStorage.getItem(PERFIL_KEY)||'{}');}catch(e){return {};}}
function gravarPerfil(o){try{localStorage.setItem(PERFIL_KEY,JSON.stringify(o));}catch(e){}}
function genAluno(){return lerPerfil().avGen||'n';}
function porGenero(f,m,n){const g=genAluno();return g==='f'?f:g==='m'?m:n;}
function nomeAluno(){const n=(lerPerfil().nome||'').trim();return n||porGenero('Arquiteta','Arquiteto',NOME_PADRAO);}
function cargoAluno(){return porGenero('Arquiteta de Software','Arquiteto de Software','Arquiteto(a) de Software');}
function avatarAluno(){return lerPerfil().avatar||AVATAR_PADRAO;}
/* ── Avatares de pessoa: tom de pele e gênero (padrão Unicode) ── */
const AV_TONS=[['','amarelo, sem tom definido'],['\u{1F3FB}','pele clara'],['\u{1F3FC}','pele média-clara'],['\u{1F3FD}','pele média'],['\u{1F3FE}','pele média-escura'],['\u{1F3FF}','pele escura']];
const AV_GENS=[['f','Feminino'],['m','Masculino'],['n','Neutro']];
const AV_BASE={f:'👩',m:'👨',n:'🧑'}, AV_SINAL={f:'‍♀️',m:'‍♂️',n:''}, ZWJ='‍';
const AV_FIG={
 pessoas:[
  {t:'obj',o:'💻',nome:{f:'Mulher programando',m:'Homem programando',n:'Pessoa programando'}},
  {t:'sinal',b:'👱',nome:{f:'Mulher loira',m:'Homem loiro',n:'Pessoa loira'}},
  {t:'obj',o:'🦰',nome:{f:'Mulher ruiva',m:'Homem ruivo',n:'Pessoa ruiva'}},
  {t:'obj',o:'🦱',nome:{f:'Mulher de cabelo cacheado',m:'Homem de cabelo cacheado',n:'Pessoa de cabelo cacheado'}},
  {t:'obj',o:'🦳',nome:{f:'Mulher de cabelo branco',m:'Homem de cabelo branco',n:'Pessoa de cabelo branco'}},
  {t:'obj',o:'🦲',nome:{f:'Mulher careca',m:'Homem careca',n:'Pessoa careca'}}],
 heroi:[
  {t:'sinal',b:'🦸',nome:{f:'Super-heroína',m:'Super-herói',n:'Pessoa super-heroína'}},
  {t:'sinal',b:'🧙',nome:{f:'Maga',m:'Mago',n:'Pessoa maga'}},
  {t:'sinal',b:'🧝',nome:{f:'Elfa',m:'Elfo',n:'Pessoa elfa'}},
  {t:'obj',o:'🚀',nome:{f:'Astronauta (mulher)',m:'Astronauta (homem)',n:'Astronauta'}},
  {t:'tom',b:'🥷',nome:{f:'Ninja',m:'Ninja',n:'Ninja'}}]};
function montarAvatar(f,g,tom){if(f.t==='obj')return AV_BASE[g]+tom+ZWJ+f.o;if(f.t==='sinal')return f.b+tom+AV_SINAL[g];return f.b+tom;}
function avPrefs(){const p=lerPerfil();return {tom:p.avTom||'',gen:p.avGen||'n'};}
function avFigAtual(p){if(p.avFig)return p.avFig;return p.avatar?null:'pessoas:5';}
function avAjustar(k,v){const p=lerPerfil();p[k]=v;const fig=avFigAtual(p);if(fig){const [g,i]=fig.split(':');const f=AV_FIG[g]&&AV_FIG[g][+i];if(f){p.avatar=montarAvatar(f,p.avGen||'n',p.avTom||'');p.avFig=fig;}}gravarPerfil(p);renderAvatares(document);aplicarPerfil(document);}
function renderAvatares(c){const tons=c.querySelector('#avatar-tons');if(!tons)return;const {tom,gen}=avPrefs();
  const btn=(cls,attr,txt,label,ativo,fn)=>`<button type="button" class="${cls}${ativo?' active':''}" ${attr} aria-pressed="${ativo}" title="${label}" aria-label="${label}" onclick="${fn}">${txt}</button>`;
  tons.innerHTML=AV_TONS.map(([t,n])=>btn('avatar-tom','data-tom="'+t+'"','✋'+t,'Tom de pele: '+n,t===tom,"avAjustar('avTom','"+t+"')")).join('');
  c.querySelector('#avatar-generos').innerHTML=AV_GENS.map(([g,n])=>btn('avatar-gen','data-gen="'+g+'"',n,'Gênero: '+n,g===gen,"avAjustar('avGen','"+g+"')")).join('');
  const nomeTom=(AV_TONS.find(x=>x[0]===tom)||AV_TONS[0])[1];
  for(const [grupo,id] of [['pessoas','#avatares-pessoas'],['heroi','#avatares-heroi']]){const el=c.querySelector(id);if(!el)continue;
    el.innerHTML=AV_FIG[grupo].map((f,i)=>{const a=montarAvatar(f,gen,tom);const n=f.nome[gen]+(tom?', '+nomeTom:'');return `<button type="button" class="avatar-opt" data-avatar="${a}" data-fig="${grupo}:${i}" onclick="escolherAvatar(this.dataset.avatar,this.dataset.fig)" title="${n}" aria-label="${n}">${a}</button>`;}).join('');}}
function aplicarPerfil(c){c=c||document;setTimeout(()=>aplicarDados(c));if(c.querySelector&&c.querySelector('#avatar-tons')&&!c.querySelector('#avatar-tons').children.length)renderAvatares(c);c.querySelectorAll('[data-aluno-nome]').forEach(e=>e.textContent=nomeAluno());c.querySelectorAll('[data-aluno-avatar]').forEach(e=>e.textContent=avatarAluno());
  const inp=c.querySelector('#perfil-nome');if(inp&&document.activeElement!==inp)inp.value=lerPerfil().nome||'';
  c.querySelectorAll('.avatar-opt').forEach(b=>b.classList.toggle('active',b.dataset.avatar===avatarAluno()));
  const g=genAluno();c.querySelectorAll('[data-gn]').forEach(e=>e.textContent=e.dataset['g'+g]||e.dataset.gn);
  c.querySelectorAll('[data-aluno-cargo]').forEach(e=>e.textContent=cargoAluno());atualizarCracha();}
function salvarNome(v){const p=lerPerfil();p.nome=v.slice(0,40);gravarPerfil(p);aplicarPerfil(document);}
function escolherAvatar(a,fig){const p=lerPerfil();p.avatar=a;p.avatarEscolhido=true;if(fig)p.avFig=fig;else delete p.avFig;gravarPerfil(p);aplicarPerfil(document);showToast(a+' Avatar escolhido!');}

/* ── Exercício de decisão: escolha do time, alternativa válida ou errada ── */
const ICONE_DEC={time:'🟢',alt:'🟠',errada:'🔴'};
function decidir(btn){
  const d=btn.closest('.decisao');if(d.dataset.done||btn.disabled)return;
  const fb=d.querySelector('.decisao-fb');const t=btn.dataset.tipo;
  if(t==='errada'){btn.classList.add('bad','escolhida');btn.disabled=true;fb.innerHTML='<strong>🔴 Ainda não.</strong> '+rotulo(btn)+' <strong>Tente outra opção.</strong>';fb.classList.add('show');return;}
  if(t==='alt'){btn.classList.add('alt','escolhida');btn.disabled=true;fb.innerHTML='<strong>🟠 Alternativa válida.</strong> '+rotulo(btn)+' <strong>Mas o time escolheu outra. Qual será?</strong>';fb.classList.add('show');return;}
  d.dataset.done='1';btn.classList.add('ok','escolhida');d.querySelectorAll('.quiz-opt').forEach(o=>o.disabled=true);
  let html='<strong>🎉 Você encontrou a escolha do time, '+nomeAluno()+'!</strong> '+rotulo(btn)+(fb.dataset.exp?' '+fb.dataset.exp:'');
  html+=listaOutras(d,btn,o=>ICONE_DEC[o.dataset.tipo]);
  if(d.dataset.adr)html+='<p class="regra-adr">📌 Esta decisão está registrada no <strong>ADR '+d.dataset.adr+'</strong>. Se o contexto mudar, ninguém edita o ADR antigo: propõe-se um <strong>novo ADR</strong> que o substitui.</p>';
  fb.innerHTML=html;fb.classList.add('show');
}
function refazerDecisao(btn){const d=btn.closest('.decisao');delete d.dataset.done;d.querySelectorAll('.quiz-opt').forEach(o=>{o.classList.remove('escolhida','ok','bad','alt');o.disabled=false;});d.querySelector('.decisao-fb').classList.remove('show');}

/* ── Preveja e revele ── */
function revelarPrevisao(btn){const b=btn.closest('.preveja');b.classList.add('aberta');btn.style.display='none';}

/* ── Desenhos: troca de aba, zoom e passos do fluxo ── */
function verDesenho(btn,grupo,arq){
  document.querySelectorAll('.visoes[data-grupo="'+grupo+'"] .btn').forEach(b=>b.classList.toggle('active',b===btn));
  const img=document.getElementById('img-'+grupo);img.src='desenhos/'+arq+'.webp';img.alt=btn.textContent.trim();
  const ed=document.getElementById('edit-'+grupo);if(ed){ed.href='desenhos/paguai-'+arq+'.drawio.svg';ed.setAttribute('download','paguai-'+arq+'.drawio.svg');}
  const ab=document.getElementById('abrir-'+grupo);if(ab)ab.href='desenhos/'+arq+'.webp';
}
function zoomDesenho(w){w.classList.toggle('zoom');}
function verPasso(btn){const f=btn.closest('.fluxo');f.querySelectorAll('.passo-btn').forEach(b=>b.classList.toggle('active',b===btn));f.querySelector('.explica').innerHTML=btn.dataset.exp;}
function verPeca(btn){const c=btn.closest('.pecas-wrap');c.querySelectorAll('.peca').forEach(b=>b.classList.toggle('active',b===btn));c.querySelector('.peca-def').innerHTML='<strong>'+btn.textContent+'</strong>: '+btn.dataset.def;}

window.addEventListener('DOMContentLoaded',()=>{let so=null;try{so=localStorage.getItem(SO_KEY);}catch(e){}escolherSO(so||detectarSO());aplicarPerfil(document);});

/* ── Modo leitura: botão fixo para sair, tecla Esc e aviso ── */
(function(){
  function garantirBotaoSair(){if(document.getElementById('sair-leitura'))return;const b=document.createElement('button');b.id='sair-leitura';b.type='button';b.className='btn sair-leitura';b.textContent='✕ Sair do modo leitura';b.onclick=()=>alternarLeitura(false);document.body.appendChild(b);}
  function alternarLeitura(forcar){garantirBotaoSair();const on=document.body.classList.toggle('focus-mode',forcar);if(typeof showToast==='function')showToast(on?'📖 Modo leitura ativado. Esc ou o botão no canto para sair.':'Modo leitura desativado.');}
  window.alternarLeitura=alternarLeitura;
  function ligar(){garantirBotaoSair();const t=document.getElementById('focus-toggle');if(t){t.textContent='📖 Modo leitura';t.onclick=()=>alternarLeitura();}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ligar);else ligar();
  window.addEventListener('load',ligar);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('focus-mode'))alternarLeitura(false);},true);
})();


/* ── Crachá: prévia, obrigatório na primeira visita, download em PNG ── */
function armazenamentoOk(){try{localStorage.setItem('amaTeste','1');localStorage.removeItem('amaTeste');return true;}catch(e){return false;}}
function crachaFeito(){return !!lerPerfil().crachaPronto;}
function crachaCompleto(){const p=lerPerfil();return (p.nome||'').trim().length>=2;}
function precisaCracha(){return armazenamentoOk()&&!crachaFeito()&&!crachaCompleto();}
let abaPendente=null;
function atualizarCracha(){
  document.body.classList.toggle('cracha-ok',!precisaCracha());
  const nome=(lerPerfil().nome||'').trim();
  document.querySelectorAll('[data-cracha-nome]').forEach(e=>e.textContent=nome||'Seu nome aqui');
  const n=Object.values(lerPassos()).filter(Boolean).length;
  document.querySelectorAll('[data-cracha-prog]').forEach(e=>e.textContent=n+(n===1?' passo concluído':' passos concluídos')+' no ODA');
  const bt=document.getElementById('cracha-pronto'),st=document.getElementById('cracha-status');
  if(bt){const ok=crachaCompleto();bt.disabled=!ok&&!crachaFeito();
    bt.textContent='✅ Crachá pronto: começar pela aba 🧰 Ambiente';}
  if(st){const p=lerPerfil();const falta=[];if((p.nome||'').trim().length<2)falta.push('o nome');
    st.textContent=!armazenamentoOk()?'Este navegador não está guardando dados (por exemplo, numa janela anônima): o crachá não vai ficar salvo.':falta.length?'Falta '+falta.join(' e ')+'.':'Crachá salvo. Você pode mudar o nome e o avatar quando quiser.';}
}
function crachaPronto(){if(!crachaCompleto()&&!crachaFeito())return;const p=lerPerfil();p.crachaPronto=true;gravarPerfil(p);atualizarCracha();
  showToast('🪪 Crachá pronto. Bom trabalho, '+nomeAluno()+'!');switchTab('ambiente');}
let crachaAvisado=false;
function avisarCracha(){if(crachaAvisado)return;crachaAvisado=true;setTimeout(()=>showToast('🪪 Dica: monte o seu crachá na aba Início, para o time chamar você pelo nome.'),600);}
function baixarCracha(){
  const W=600,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const cs=getComputedStyle(document.documentElement),prim=(cs.getPropertyValue('--primary')||'#0284c7').trim(),FONT=getComputedStyle(document.body).fontFamily;
  const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();};
  x.fillStyle='#ffffff';rr(0,0,W,H,36);x.fill();x.strokeStyle='#cbd5e1';x.lineWidth=3;x.stroke();
  x.fillStyle='#e2e8f0';rr(W/2-60,28,120,22,11);x.fill();
  x.fillStyle=prim;x.fillRect(0,80,W,120);x.fillStyle='#fff';x.textAlign='center';x.font='800 52px '+FONT;x.fillText('PagUai',W/2,145);x.font='500 22px '+FONT;x.fillText('Pagamento sem complicação, uai!',W/2,182);
  x.font='190px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.fillText(avatarAluno(),W/2,440);
  x.fillStyle='#0f172a';let nome=(lerPerfil().nome||'').trim()||nomeAluno();let fs=46;x.font='800 '+fs+'px '+FONT;while(x.measureText(nome).width>W-60&&fs>24){fs-=2;x.font='800 '+fs+'px '+FONT;}x.fillText(nome,W/2,540);
  x.fillStyle=prim;x.font='700 30px '+FONT;x.fillText(cargoAluno(),W/2,590);x.fillStyle='#475569';x.font='500 26px '+FONT;x.fillText('Time de Arquitetura',W/2,630);
  const n=Object.values(lerPassos()).filter(Boolean).length;x.fillStyle='#f1f5f9';rr(70,670,W-140,56,14);x.fill();x.fillStyle='#0f172a';x.font='600 24px '+FONT;x.fillText(n+(n===1?' passo concluído':' passos concluídos')+' no ODA',W/2,706);
  x.strokeStyle='#cbd5e1';x.setLineDash([8,8]);x.beginPath();x.moveTo(40,780);x.lineTo(W-40,780);x.stroke();x.setLineDash([]);
  x.fillStyle='#64748b';x.font='500 20px '+FONT;x.fillText('Empresa fictícia · Arquitetura de Microsserviços e APIs',W/2,820);x.fillText('PUC Minas',W/2,850);
  c.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='cracha-paguai.png';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);showToast('⬇️ Crachá baixado!');},'image/png');
}

/* ── Limpar os dados deste navegador (crachá, progresso, preferências) ── */
function abrirLimpeza(on){const b=document.getElementById('limpeza'),bt=document.getElementById('btn-limpar');if(!b)return;b.hidden=!on;if(bt)bt.setAttribute('aria-expanded',on?'true':'false');}
function limparDados(){
  const q=id=>{const e=document.getElementById(id);return e&&e.checked;};
  const c=q('limpar-cracha'),pr=q('limpar-progresso'),pf=q('limpar-pref');
  if(!c&&!pr&&!pf){showToast('Marque o que quer apagar.');return;}
  try{
    if(c){localStorage.removeItem(PERFIL_KEY);localStorage.removeItem(DADOS_KEY);const i=document.getElementById('perfil-nome');if(i)i.value='';renderAvatares(document);}
    if(pr){zerarPassos();}
    if(pf){localStorage.removeItem(SO_KEY);localStorage.removeItem(TEMA_KEY);document.documentElement.removeAttribute('data-theme');escolherSO(detectarSO());try{localStorage.removeItem(SO_KEY);}catch(e){}}
  }catch(e){}
  aplicarPerfil(document);aplicarDados(document);atualizarCracha();abrirLimpeza(false);showToast('🧹 Dados apagados deste navegador.');
}

/* ── Material dinâmico: campos [data-campo] preenchem [data-v] em todo o ODA ── */
const DADOS_KEY='amaDados';
function lerDados(){try{return JSON.parse(localStorage.getItem(DADOS_KEY)||'{}')||{};}catch(e){return {};}}
function gravarDados(d){try{localStorage.setItem(DADOS_KEY,JSON.stringify(d));}catch(e){}}
function limparCampo(k,v){v=(v||'').replace(/["`$\\]/g,'').trim();if(k==='usuario')v=v.replace(/^https?:\/\/(www\.)?github\.com\//i,'').replace(/^@/,'').replace(/[\/\s].*$/,'');return v;}
function validarCampo(inp){const k=inp.dataset.campo,v=limparCampo(k,inp.value);let msg='';if(k==='usuario'&&v&&!/^[A-Za-z0-9-]+$/.test(v.replace(/^@/,'')))msg='Use só letras, números e hífen, como no endereço do seu perfil.';if(k==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))msg='Confira o e-mail.';inp.classList.toggle('invalido',!!msg);let a=inp.parentElement.querySelector('.aviso-campo');if(msg&&!a){a=document.createElement('span');a.className='aviso-campo';inp.after(a);}if(a)a.textContent=msg;}
function aplicarDados(c){const d=lerDados();if(!d.nome){const n=(lerPerfil().nome||'').trim();if(n)d.nome=n;}
  document.querySelectorAll('[data-v]').forEach(sp=>{if(!sp.dataset.padrao)sp.dataset.padrao=sp.textContent;const v=d[sp.dataset.v];sp.textContent=v||sp.dataset.padrao;sp.classList.toggle('preenchido',!!v);});
  (c||document).querySelectorAll('input[data-campo]').forEach(inp=>{if(document.activeElement!==inp)inp.value=d[inp.dataset.campo]||'';
    if(!inp.dataset.ligado){inp.dataset.ligado='1';inp.addEventListener('input',()=>{const dd=lerDados();dd[inp.dataset.campo]=limparCampo(inp.dataset.campo,inp.value);gravarDados(dd);validarCampo(inp);aplicarDados();});}});}

/* ── Caminho de volta: link para outra aba guarda a origem (Regra fixa: didática, item c) ── */
let voltaOrigem=null;
function rotuloOrigem(el){const p=el.closest('.tab-panel');const btn=p&&document.querySelector('.tab-btn[data-tab="'+p.id+'"]');let r=btn?btn.textContent.replace(/em breve/,'').replace(/\s+/g,' ').trim():'';
  r=r.replace(/^(\d+)\s*/,'Sprint $1 · ');
  const sb=el.closest('.step-box');const h=sb&&sb.querySelector('h4');
  if(h){let t=h.textContent.replace(/⏱️.*$/,'').replace(/\s+/g,' ').trim();const m=t.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);if(m)t=(p&&p.id==='ambiente'?'passo ':'fase ')+m[1]+': '+m[2];r+=' · '+t;}
  return r;}
function mostrarVolta(o){let b=document.getElementById('barra-volta');if(!o){if(b)b.hidden=true;return;}
  if(!b){b=document.createElement('button');b.id='barra-volta';b.type='button';b.onclick=()=>history.back();document.body.appendChild(b);}
  b.textContent='↩ Voltar para '+o.rot;b.hidden=false;}
document.addEventListener('click',e=>{const a=e.target.closest('a.btn-ir, a.mapa-cx');if(!a)return;const p=a.closest('.tab-panel');if(!p)return;
  const rot=a.closest('.mapa-sprint')?'o mapa da sprint':a.closest('.mapa')?'o diagrama':rotuloOrigem(a);
  a.dataset.voltaId=a.dataset.voltaId||('v'+Date.now());voltaOrigem={tab:p.id,y:window.scrollY,rot:rot,el:a.dataset.voltaId};
  try{history.replaceState({volta:voltaOrigem},'','#'+p.id);history.pushState({destino:1},'',location.hash);}catch(err){}
  setTimeout(()=>mostrarVolta(voltaOrigem),50);},true);
document.addEventListener('click',e=>{if(e.target.closest('.tab-btn'))mostrarVolta(null);});
window.addEventListener('popstate',e=>{const o=e.state&&e.state.volta;if(!o)return;mostrarVolta(null);const atual=document.querySelector('.tab-panel.active');if(!atual||atual.id!==o.tab){switchTab(o.tab);setTimeout(()=>voltarAoPonto(o),400);}else{voltarAoPonto(o);}});

function voltarAoPonto(o){const el=o.el&&document.querySelector('[data-volta-id="'+o.el+'"]');if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('ancora-destaque');setTimeout(()=>el.classList.remove('ancora-destaque'),1800);}else window.scrollTo({top:o.y,behavior:'smooth'});}
