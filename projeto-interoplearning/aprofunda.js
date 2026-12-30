/* "Quero me aprofundar": duas trilhas. Os exemplos não usam data, pressão nem alergia: não dão a resposta da missão. */
window.Aprofunda={
 "fhir": {
  "nome": "HL7 FHIR",
  "telas": [
   {
    "id": "a1",
    "titulo": "O que é cada nome",
    "fala": "HL7 é a organização internacional que cria padrões para trocar dados de saúde. O HL7 FHIR é o padrão mais novo dela. Ele usa tecnologias que a web já usa, e por isso é mais fácil de programar.",
    "html": "<dl class=\"ap-n\"><dt>HL7</dt><dd><i lang=\"en\">Health Level Seven</i>. O sete vem da camada 7, a de aplicação, do modelo de redes OSI.</dd><dt>FHIR</dt><dd><i lang=\"en\">Fast Healthcare Interoperability Resources</i>: recursos rápidos para interoperabilidade em saúde.</dd></dl><ol class=\"ap-l\"><li><b>HL7 v2</b><span>Mensagens em texto, separadas por barras</span></li><li><b>CDA</b><span>Documentos clínicos em XML</span></li><li class=\"on\"><b>HL7 FHIR</b><span>Recursos trocados pela web, em geral em JSON</span></li></ol><p class=\"ap-p\">XML e JSON são formatos de texto para organizar dados. O jogo usa o HL7 FHIR na versão R4.</p>"
   },
   {
    "id": "a2",
    "titulo": "Os recursos",
    "fala": "No HL7 FHIR, cada tipo de informação tem o seu bloco, chamado recurso. Um bloco diz quem é a pessoa. Os outros guardam medidas, medicamentos e alergias, e todos apontam para essa pessoa.",
    "html": "<div class=\"ap-d\"><div class=\"cx\"><b>Sistema do posto</b><span>Um cadastro só, com nomes próprios de campo</span></div><i class=\"st\" aria-hidden=\"true\"></i><div class=\"cx on\"><b>Patient</b><span>Quem é a pessoa</span></div><div class=\"gr\"><p>Apontam para Patient:</p><div class=\"cx\"><b>Observation</b><span>Medidas e exames</span></div><div class=\"cx\"><b>MedicationStatement</b><span>Medicamentos em uso</span></div><div class=\"cx\"><b>AllergyIntolerance</b><span>Alergias e intolerâncias</span></div></div></div><p class=\"ap-p\">Quem programa pode pensar em classes: o padrão define os atributos, e cada dado enviado é um objeto.</p>"
   },
   {
    "id": "a3",
    "titulo": "Um exemplo lado a lado",
    "fala": "De um lado, o peso como o posto guarda. Do outro, o mesmo dado em HL7 FHIR. O padrão diz o que foi medido, de quem é, o valor e a unidade. Assim, outro sistema entende sem precisar perguntar.",
    "html": "<div class=\"ap-e\"><div><h3>No posto</h3><pre>PESO = 72</pre><p class=\"ap-p\">Quilos? De quem? Só quem conhece o sistema sabe.</p></div><div><h3>Em HL7 FHIR (JSON)</h3><pre>{\n \"resourceType\": \"Observation\",\n \"status\": \"final\",\n \"code\": {\"coding\": [{\n   \"system\": \"http://loinc.org\",\n   \"code\": \"29463-7\"}]},\n \"subject\": {\n   \"reference\": \"Patient/123\"},\n \"valueQuantity\": {\n   \"value\": 72, \"unit\": \"kg\"}\n}</pre></div></div><dl class=\"ap-n\"><dt>code</dt><dd>O que foi medido. Na LOINC, lista internacional de códigos, 29463-7 quer dizer peso corporal.</dd><dt>subject</dt><dd>De quem é a medida.</dd><dt>valueQuantity</dt><dd>O valor e a unidade.</dd></dl>"
   },
   {
    "id": "a4",
    "titulo": "Como os sistemas conversam",
    "fala": "Essa conversa segue um estilo chamado REST, o mesmo de boa parte da web. Quem tem o dado envia, e quem precisa consulta. A rede confere se a mensagem segue o padrão e devolve uma resposta. Quando algo está fora do formato, ela recusa e diz o motivo.",
    "html": "<ol class=\"ap-s\"><li><b>Posto → rede</b><code>POST /Observation</code><span>Envia um recurso</span></li><li><b>Rede → posto</b><code>201 Created</code><span>Aceito. Se a forma estiver errada, a resposta é 400 ou 422, com o motivo</span></li><li><b>Hospital → rede</b><code>GET /Observation?patient=123</code><span>Pede as medidas de uma pessoa</span></li><li><b>Rede → hospital</b><code>200 OK</code><span>Devolve os recursos encontrados</span></li></ol><p class=\"ap-p\">Exemplo simplificado. Na rede real, os dados seguem juntos em um documento, e o acesso exige credenciamento e certificado digital.</p><p class=\"ap-p\"><a href=\"https://hl7.org/fhir/R4/\" target=\"_blank\" rel=\"noopener\">Especificação oficial do HL7 FHIR R4, em inglês</a></p>"
   }
  ]
 },
 "rest": {
  "nome": "Da teoria à prática",
  "telas": [
   {
    "id": "b1",
    "titulo": "O que é REST",
    "fala": "REST é um jeito de organizar a conversa entre sistemas pela web. Cada informação tem um endereço. Quem pede usa um verbo, como buscar ou enviar, e recebe uma resposta com um código. Cada pedido leva tudo o que é preciso para ser entendido.",
    "html": "<div class=\"rq\"><div class=\"cx\"><b>Quem pede</b><span>Sistema do posto ou do hospital</span></div><div class=\"ida\"><span>Pedido: verbo e endereço</span><i class=\"st\" aria-hidden=\"true\"></i><i class=\"st vem\" aria-hidden=\"true\"></i><span>Resposta: código e dados</span></div><div class=\"cx on\"><b>Quem responde</b><span>Servidor da rede</span></div></div><h3 class=\"sub\">Um pedido por partes</h3><pre>GET https://servidor.exemplo/fhir/Patient/123</pre><dl class=\"ap-n tres\"><div><dt>GET</dt><dd>O verbo: buscar</dd></div><div><dt>servidor.exemplo/fhir</dt><dd>Onde está o servidor</dd></div><div><dt>Patient/123</dt><dd>Qual recurso: a pessoa de número 123</dd></div></dl><p class=\"ap-p\">REST é a sigla de <i lang=\"en\">Representational State Transfer</i>, transferência de estado representacional.</p>"
   },
   {
    "id": "b2",
    "titulo": "Verbos e códigos",
    "fala": "O verbo diz o que fazer, e o código diz o que aconteceu. Códigos que começam com dois indicam sucesso. Com quatro, há um problema no pedido. Com cinco, a falha é do servidor.",
    "html": "<div class=\"ap-e meio\"><div><h3>Verbos</h3><dl class=\"kv\"><div><dt>GET</dt><dd>Busca</dd></div><div><dt>POST</dt><dd>Cria</dd></div><div><dt>PUT</dt><dd>Substitui</dd></div><div><dt>DELETE</dt><dd>Remove</dd></div></dl></div><div><h3>Códigos mais comuns</h3><dl class=\"kv\"><div><dt>200</dt><dd>Deu certo</dd></div><div><dt>201</dt><dd>Recurso criado</dd></div><div><dt>400</dt><dd>Pedido mal escrito</dd></div><div><dt>401</dt><dd>Falta se identificar</dd></div><div><dt>403</dt><dd>Sem permissão</dd></div><div><dt>404</dt><dd>Não encontrado</dd></div><div><dt>422</dt><dd>Escrito certo, mas fora das regras do padrão</dd></div><div><dt>500</dt><dd>Falha no servidor</dd></div></dl></div></div>"
   },
   {
    "id": "b3",
    "titulo": "A arquitetura",
    "fala": "O conector lê o sistema do posto, monta os recursos e envia. A porta de entrada confere quem está pedindo. O servidor HL7 FHIR verifica o formato e grava. Tudo isso pode ficar em computadores próprios ou na nuvem.",
    "html": "<ol class=\"arq\"><li><b>Sistema do posto</b><span>Onde o dado nasce</span></li><li><b>Conector</b><span>Lê, monta e envia</span></li><li><b>Porta de entrada (API)</b><span>Confere quem pede</span></li><li class=\"on\"><b>Servidor HL7 FHIR</b><span>Verifica o formato</span></li><li><b>Banco de dados</b><span>Guarda</span></li></ol><div class=\"ap-e meio\"><div><h3>Em servidor próprio</h3><p class=\"ap-p\">Mais controle sobre as máquinas. A equipe cuida de energia, cópias de segurança e atualizações.</p></div><div><h3>Na nuvem</h3><p class=\"ap-p\">Cresce conforme o uso, e o provedor cuida das máquinas. É preciso acompanhar custo, contrato e local dos dados.</p></div></div><p class=\"ap-p\">API é a sigla de <i lang=\"en\">Application Programming Interface</i>, a interface que um sistema oferece a outros.</p>"
   },
   {
    "id": "b4",
    "titulo": "Segurança",
    "fala": "Dado de saúde é sensível. Por isso, a conversa é cifrada, cada sistema precisa se identificar, cada um vê só o que pode, e todo acesso fica registrado.",
    "html": "<dl class=\"ap-n\"><dt>Conversa cifrada (HTTPS)</dt><dd>Quem intercepta a mensagem no caminho não consegue ler.</dd><dt>Identificação</dt><dd>Certificado digital ou um código temporário, chamado <i lang=\"en\">token</i>. O OAuth 2.0 é um padrão comum para isso.</dd><dt>Permissão mínima</dt><dd>Cada sistema recebe só o acesso de que precisa.</dd><dt>Registro de acessos</dt><dd>Quem consultou, o quê e quando.</dd><dt>Senhas e chaves</dt><dd>Nunca no código. Ficam em um cofre de segredos.</dd><dt>Lei Geral de Proteção de Dados (LGPD)</dt><dd>Trata dado de saúde como sensível e exige cuidado maior.</dd></dl>"
   },
   {
    "id": "b5",
    "titulo": "Como implementar",
    "fala": "Comece pequeno e sempre com dados inventados. Escolha um servidor, envie um recurso, confira a resposta e só depois amplie. Planeje também o que fazer quando a rede falhar.",
    "html": "<ol class=\"pas5\"><li><b>Mapear:</b> ligar cada campo do sistema a um recurso.</li><li><b>Escolher o servidor:</b> um de código aberto, como o HAPI FHIR, ou um serviço de nuvem.</li><li><b>Enviar um teste</b> com dados inventados.</li><li><b>Validar</b> o formato com a operação <code>$validate</code>.</li><li><b>Tratar falhas:</b> tentar de novo em erros 5xx, sem duplicar o registro.</li><li><b>Monitorar:</b> recusas, demora e quedas.</li></ol><h3 class=\"sub\">Um envio de teste pelo terminal</h3><pre>curl -X POST https://servidor.exemplo/fhir/Observation \\\n  -H \"Content-Type: application/fhir+json\" \\\n  -H \"Authorization: Bearer $TOKEN\" \\\n  -d @peso.json</pre><p class=\"ap-p\">O arquivo peso.json leva o recurso mostrado na trilha HL7 FHIR. O endereço é só um exemplo.</p>"
   }
  ]
 }
};
