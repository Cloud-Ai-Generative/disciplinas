import re,sys,glob,html
sys.path.insert(0,'/home/claude/scripts')
from termos import SIGLAS,PLURAL,INGLES
VOID={'br','img','input','hr','meta','link','wbr','source'}
SKIP_TAGS={'code','pre','a','script','style','h1','h2','h3','h4','h5','h6','button','label','summary','th','title','textarea','option','select','kbd','abbr','strong'}
SKIP_CLS={'sprint-map','video-list','card-title','code-filepath','dur','faq-q','tempo','phase','step-num','search-bar','cracha','cracha-aviso','mermaid'}
def processa(path,dry):
    s=open(path,encoding='utf-8').read()
    out=[];pos=0;stack=[];feitos=set();log=[]
    texto_ant=''  # texto visível acumulado (para checar forma completa já citada)
    for m in re.finditer(r'<!--.*?-->|<(?:"[^"]*"|\'[^\']*\'|[^\'">])*>',s,flags=re.S):
        seg=s[pos:m.start()]
        bloq=any(t in SKIP_TAGS or (c & SKIP_CLS) for t,c in stack)
        if seg and not bloq:
            seg,novos=expande(seg,feitos,texto_ant,log,path)
        texto_ant+=html.unescape(s[pos:m.start()])
        out.append(seg); tag=m.group(0); out.append(tag); pos=m.end()
        if tag.startswith('<!--'):continue
        mt=re.match(r'<\s*(/)?\s*([a-zA-Z0-9]+)([^>]*)>',tag)
        if not mt:continue
        fech,nome,attrs=mt.group(1),mt.group(2).lower(),mt.group(3)
        if nome in VOID or attrs.strip().endswith('/'):continue
        if fech:
            for i in range(len(stack)-1,-1,-1):
                if stack[i][0]==nome: del stack[i:]; break
        else:
            cm=re.search(r'class="([^"]*)"',attrs); stack.append((nome,set(cm.group(1).split()) if cm else set()))
    out.append(s[pos:])
    if not dry: open(path,'w',encoding='utf-8').write(''.join(out))
    return log
PL_EN={'bounded contexts':'contextos delimitados','trade-offs':'trocas: o que se ganha e o que se paga','endpoints':'rotas da API','schemas':'estruturas dos dados','deploys':'publicações de versões','brokers':'intermediários de mensagens','pull requests':'pedidos para incorporar mudanças','gateways':'portas de entrada','branches':'ramificações','commits':'registros de mudanças no Git','forks':'cópias do repositório','mocks':'simulações','pipelines':'sequências automáticas de etapas','builds':'compilações','feature flags':'chaves que ligam e desligam funcionalidades'}
NAO_SEGUIDO={'NAT':' Gateway','JSON':' Schema','OWASP':' API Security','ack':' Mode'}
NAO_PRECEDIDO={'NAT':'Cloud '}
def dentro_paren(t,i):
    return t[:i].count('(')>t[:i].count(')')
def acha(txt,pat,flags=0,sig=None):
    for m in re.finditer(pat,txt,flags):
        if dentro_paren(txt,m.start()): continue
        if sig and sig in NAO_SEGUIDO and txt[m.end():].startswith(NAO_SEGUIDO[sig]): continue
        if sig and sig in NAO_PRECEDIDO and txt[:m.start()].endswith(NAO_PRECEDIDO[sig]): continue
        return m
    return None
def expande(seg,feitos,ant,log,path):
    ins=[]
    for sig,(forma,pt) in SIGLAS.items():
        if sig in feitos: continue
        pl='s?' if sig in PLURAL else ''
        pat=r'(?<![\w/.$-])'+re.escape(sig)+(r' Code' if sig=='QR' else '')+pl+r'(?![\w-])'
        m=acha(seg,pat,0,sig)
        if not m: continue
        feitos.add(sig)
        antes=html.unescape(ant+seg[:m.start()]).lower(); prox=html.unescape(seg[m.end():m.end()+120]).lower()
        if prox.startswith(' (') or forma.lower() in antes[-4000:] or forma.lower() in prox: continue
        plural=m.group(0).endswith('s') and sig in PLURAL
        f=forma+('s' if plural else ''); p=pt
        if plural: p={'API':'interfaces de programação de aplicações','ADR':'registros de decisão de arquitetura','URL':'endereços de recursos na web','SDK':'kits de desenvolvimento de software'}[sig]
        if sig=='QR': f,p='Quick Response Code','código de resposta rápida'
        fim=m.end(); mn=re.match(r' \d{3,4}\b',seg[fim:])
        if mn: fim+=mn.end()
        ins.append((fim,f' ({f}, {p})',m.group(0)))
    for termo,pt in INGLES.items():
        if termo in feitos: continue
        m=acha(seg,r'(?<![\w/.$-])'+re.escape(termo)+r's?(?![\w-])',re.I,termo)
        if not m: continue
        feitos.add(termo)
        prox=html.unescape(seg[m.end():m.end()+100]).lower(); antes=html.unescape(ant+seg[:m.start()]).lower()
        if prox.startswith(' (') or pt.lower() in prox or pt.lower() in antes[-300:]: continue
        w=m.group(0).lower(); p=PL_EN.get(w,pt)
        if termo=='broker' and seg[m.end():].startswith(' de mensagens'): p='intermediário'
        ins.append((m.end(),f' ({p})',m.group(0)))
    usados=set()
    for fim,t,w in sorted(ins,reverse=True):
        if fim in usados: continue
        usados.add(fim); seg=seg[:fim]+t+seg[fim:]
        log.append((path.split('/')[-1],w,html.unescape(seg[max(0,fim-70):fim+len(t)+25]).replace('\n',' ')))
    return seg,None
if __name__=='__main__':
    dry=sys.argv[1]=='dry'
    for f in sorted(glob.glob('tabs/*.html')):
        if 'glossario' in f: continue
        for l in processa(f,dry): print(' | '.join(l))
