/* Aulas por perfil, com a professora Lívia. Conteúdo aqui; motor logo abaixo. As aulas não falam dos erros do caso. */
window.Aulas={
 "nome": "Lívia",
 "intro": {
  "id": "L0",
  "titulo": "Aulas com a professora Lívia",
  "fala": "Oi! Eu sou a professora Lívia. Que bom ter você aqui. O nome do jogo junta duas palavras. Interop vem de interoperabilidade, e learning é aprendizagem, em inglês. Ou seja: aprender interoperabilidade. Já, já eu explico essa palavra comprida. Vamos conversar sobre como a informação anda dentro da saúde, com exemplos da sua área. São aulas curtas, e pode errar à vontade: aqui é lugar de testar. Só um combinado: esta atividade é só para aprendizado. Ela não orienta a sua profissão nem substitui normas, protocolos ou a sua formação. Eu sou uma personagem, e os exemplos são inventados."
 },
 "aulas": {
  "sis": {
   "nome": "Sistema de Informação em Saúde",
   "telas": [
    {
     "id": "L1",
     "titulo": "O que é um Sistema de Informação em Saúde",
     "fala": "Sabe quando você toma uma vacina e alguém anota na hora? Essa anotação começa uma viagem. Primeiro, alguém coleta o dado. Depois, o sistema organiza e guarda cada coisa no seu lugar. A gestão analisa: quantas doses foram aplicadas, quantas faltam. E a informação é entregue a quem precisa decidir. Esse conjunto de pessoas, regras e programas tem nome: Sistema de Informação em Saúde. O prontuário eletrônico é um exemplo.",
     "html": "<ol class=\"flu\"><li data-k=\"coletar\">[[pencil]]<b>Coletar</b><span>Alguém registra</span></li><li data-k=\"organizar\">[[folders]]<b>Organizar</b><span>O sistema guarda</span></li><li data-k=\"analisar\">[[chart-bar]]<b>Analisar</b><span>A gestão compara</span></li><li data-k=\"entregar\">[[user-check]]<b>Entregar</b><span>Alguém lê e decide</span></li></ol>",
     "acende": [
      "",
      "",
      "coletar",
      "organizar",
      "analisar",
      "entregar",
      "",
      ""
     ],
     "mais": {
      "id": "L1s",
      "texto": "Para a Organização Mundial da Saúde, esses sistemas reúnem, processam, analisam e comunicam dados. No Brasil, há também sistemas nacionais de nascimentos, de mortalidade e de doenças de notificação."
     }
    }
   ],
   "vez": {
    "id": "L10",
    "pergunta": "Qual destas situações mostra um Sistema de Informação em Saúde funcionando?",
    "html": "",
    "opcoes": [
     {
      "id": "L10a",
      "texto": "Um termômetro mostra a temperatura e apaga o número em seguida",
      "porque": "Quase! Essa confunde muita gente. Houve uma medida, mas nada foi guardado nem entregue a outra pessoa. Quer tentar de novo?",
      "icone": "temperature"
     },
     {
      "id": "L10b",
      "texto": "O posto registra as vacinas aplicadas, e a gestão usa os registros para planejar",
      "certa": true,
      "porque": "Muito bem, é essa mesmo! O posto registra as vacinas aplicadas, e a gestão usa os registros para planejar. O dado foi coletado, organizado, analisado e entregue a quem decide.",
      "icone": "vaccine",
      "depois": {
       "id": "L10b2",
       "texto": "Agora sim, você chegou lá! O posto registra as vacinas aplicadas, e a gestão usa os registros para planejar. O dado foi coletado, organizado, analisado e entregue a quem decide."
      },
      "junto": {
       "id": "L10b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: o posto registra as vacinas aplicadas, e a gestão usa os registros para planejar. O dado foi coletado, organizado, analisado e entregue a quem decide."
      }
     },
     {
      "id": "L10c",
      "texto": "Um cartaz na recepção mostra o horário do posto",
      "porque": "Ainda não, mas você está perto. O cartaz informa o público, mas não coleta nem organiza dados de saúde. Quer tentar de novo?",
      "icone": "clock"
     }
    ],
    "resumo": "Para lembrar: um Sistema de Informação em Saúde leva o dado de quem registra até quem precisa dele."
   }
  },
  "inter": {
   "nome": "O que é interoperabilidade",
   "telas": [
    {
     "id": "Li1",
     "titulo": "O que é interoperabilidade",
     "fala": "Palavra comprida, não é? Vamos por partes. Inter quer dizer entre. Operar é funcionar. Juntando tudo: sistemas diferentes que funcionam bem entre si. Isso pede duas coisas. A primeira é trocar o dado. A segunda é conseguir usar o que chegou. Pense em uma carta escrita em uma língua que você não lê. Ela chegou, mas não ajudou.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx\" data-k=\"inter\">[[link]]<b>Inter</b><span>Entre</span></div><div class=\"cx\" data-k=\"operar\">[[settings]]<b>Operar</b><span>Funcionar</span></div></div><h3 class=\"sub\">Pede duas coisas</h3><div class=\"fic3 q2\"><div class=\"cx\" data-k=\"trocar\">[[arrows-exchange]]<b>Trocar</b><span>O dado sai de um sistema e chega a outro</span></div><div class=\"cx\" data-k=\"usar\">[[circle-check]]<b>Usar</b><span>Quem recebe entende e aproveita o dado</span></div></div>",
     "acende": [
      "",
      "",
      "inter",
      "operar",
      "inter operar",
      "",
      "trocar",
      "usar",
      "",
      ""
     ],
     "mais": {
      "id": "Li1s",
      "texto": "Esta explicação segue a da HIMSS, uma associação internacional de informação em saúde. Para ela, os sistemas precisam acessar, trocar, integrar e usar dados em conjunto, dentro de um serviço e entre serviços diferentes."
     }
    },
    {
     "id": "Li2",
     "titulo": "Para que serve na saúde",
     "fala": "Você já contou a mesma história em dois serviços diferentes? É isso que queremos diminuir. Quando os sistemas se entendem, o dado acompanha a pessoa. O registro do posto pode ser visto no hospital, por quem tem permissão. A equipe não precisa digitar tudo outra vez. E a gestão junta os registros para planejar, por exemplo, uma campanha de vacina. No Brasil, a rede nacional que faz essa ligação é a RNDS.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx\" data-k=\"pessoa\">[[route]]<b>O dado acompanha a pessoa</b><span>Do posto ao hospital, para quem tem permissão</span></div><div class=\"cx\" data-k=\"digita\">[[keyboard]]<b>Menos digitação repetida</b><span>O que já foi registrado é aproveitado</span></div><div class=\"cx\" data-k=\"gestao\">[[chart-bar]]<b>Gestão que planeja</b><span>Registros reunidos ajudam a decidir</span></div><div class=\"cx\" data-k=\"rnds\">[[network]]<b>RNDS</b><span>A rede nacional que faz a ligação</span></div></div>",
     "acende": [
      "",
      "",
      "pessoa",
      "pessoa",
      "digita",
      "gestao",
      "rnds"
     ]
    },
    {
     "id": "Li3",
     "titulo": "Por que é difícil",
     "fala": "Imagine uma escada com quatro degraus. No primeiro, os sistemas se conectam. No segundo, combinam como escrever o dado. No terceiro, combinam o que ele quer dizer. Se eu marco um encontro às oito, é de manhã ou à noite? No quarto, as instituições combinam as regras: quem pode ver, e para quê. É no terceiro degrau que o nosso jogo se passa.",
     "html": "<ol class=\"escada\"><li data-k=\"d1\">[[plug]]<b>1. Conexão</b><span>Os sistemas se ligam</span></li><li data-k=\"d2\">[[braces]]<b>2. Formato</b><span>Como o dado é escrito</span></li><li data-k=\"d3\">[[bulb]]<b>3. Significado</b><span>O que o dado quer dizer</span></li><li data-k=\"d4\">[[users]]<b>4. Regras</b><span>Quem pode ver, e para quê</span></li></ol>",
     "acende": [
      "",
      "d1",
      "d2",
      "d3",
      "d3",
      "d4",
      "d3"
     ]
    }
   ],
   "vez": {
    "id": "L23",
    "pergunta": "O laboratório envia um resultado ao posto. Qual situação mostra interoperabilidade?",
    "html": "",
    "opcoes": [
     {
      "id": "L23a",
      "texto": "O resultado chega como foto, e alguém digita tudo de novo",
      "porque": "Ainda não, mas você está perto. O resultado chegou, mas o sistema do posto não consegue usar o que está na foto. Quer tentar de novo?",
      "icone": "keyboard"
     },
     {
      "id": "L23b",
      "texto": "O resultado chega e entra no lugar certo do sistema do posto",
      "certa": true,
      "porque": "Isso aí, você pegou a ideia! O resultado chega e entra no lugar certo do sistema do posto. O dado foi trocado, e quem recebeu consegue usar.",
      "icone": "circle-check",
      "depois": {
       "id": "L23b2",
       "texto": "Isso! Valeu tentar de novo. O resultado chega e entra no lugar certo do sistema do posto. O dado foi trocado, e quem recebeu consegue usar."
      },
      "junto": {
       "id": "L23b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: o resultado chega e entra no lugar certo do sistema do posto. O dado foi trocado, e quem recebeu consegue usar."
      }
     },
     {
      "id": "L23c",
      "texto": "O laboratório e o posto compram computadores iguais",
      "porque": "Boa tentativa. Olhe por outro lado. Máquinas iguais não garantem que os sistemas se entendam. Quer tentar de novo?",
      "icone": "device-desktop"
     }
    ],
    "resumo": "Para lembrar: interoperabilidade é trocar dados e conseguir usar o que chegou."
   }
  },
  "padroes": {
   "nome": "Como chegamos ao HL7 FHIR",
   "telas": [
    {
     "id": "Lh1",
     "titulo": "A linha do tempo dos padrões",
     "fala": "Lembra de quando cada celular tinha um carregador diferente? Com os sistemas de saúde foi parecido: cada um falava do seu jeito. Em 1987 surgiu a organização HL7, que cria padrões para trocar dados de saúde. Ela lançou a versão 2, com mensagens curtas de um sistema para outro. Deu certo, e muita gente usa até hoje. Mas cada lugar podia adaptar do seu jeito. Em 2000 veio o CDA, que leva documentos inteiros. Em 2005, a versão 3 trouxe mais estrutura, só que era difícil de programar. Enquanto isso, outro grupo seguiu um caminho diferente: descrever primeiro o conteúdo clínico. São o openEHR e a ISO 13606. Em 2011 apareceu a ideia do HL7 FHIR: blocos pequenos, com a tecnologia da web. A versão R4, usada neste jogo, é de 2018. E em 2020 o Brasil criou a RNDS, a rede nacional, que troca dados nesse padrão.",
     "html": "<ol class=\"tempo\"><li data-k=\"t1\"><b class=\"ano\">1987</b>[[message-dots]]<div><b>HL7, versão 2</b><span>Mensagens curtas. Cada lugar podia adaptar</span></div></li><li data-k=\"t2\"><b class=\"ano\">2000 a 2005</b>[[file-text]]<div><b>CDA e HL7, versão 3</b><span>Documentos inteiros e mais estrutura. Difícil de programar</span></div></li><li data-k=\"t3\"><b class=\"ano\">2003 a 2008</b>[[puzzle]]<div><b>openEHR e ISO 13606</b><span>Outro caminho: descrever primeiro o conteúdo clínico</span></div></li><li data-k=\"t4\"><b class=\"ano\">2011 a 2018</b>[[world]]<div><b>HL7 FHIR</b><span>Blocos pequenos, com a tecnologia da web</span></div></li><li data-k=\"t5\"><b class=\"ano\">2020</b>[[network]]<div><b>RNDS</b><span>A rede nacional do Brasil troca dados em HL7 FHIR</span></div></li></ol>",
     "acende": [
      "",
      "",
      "t1",
      "t1",
      "t1",
      "t1",
      "t2",
      "t2",
      "t3",
      "t3",
      "t4",
      "t4",
      "t5"
     ],
     "mais": {
      "id": "Lh1s",
      "texto": "HL7 vem de Health Level Seven. O sete é a camada de aplicação, em um modelo usado para explicar redes. FHIR quer dizer recursos rápidos para interoperabilidade em saúde."
     }
    },
    {
     "id": "Lh2",
     "titulo": "Cada um com o seu papel",
     "fala": "Será que o mais novo apagou os outros? Não. Eles convivem. O HL7 versão 2 é como um bilhete: curto e direto. Já o CDA parece uma carta: vai inteira. O openEHR e a ISO 13606 são como um molde: dizem o que cada informação clínica precisa ter. E o HL7 FHIR é como um jogo de montar: você pede só a peça que precisa. Só não espere mágica. O padrão organiza o dado, mas uma pessoa ainda precisa escolher o significado certo.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx pad\" data-k=\"p1\">[[message-dots]]<b>HL7, versão 2</b><span><em>Parece com</em>Bilhete</span><span><em>Ajuda muito em</em>Avisar outro sistema na hora</span><span><em>Cuidado</em>Cada lugar pode adaptar</span></div><div class=\"cx pad\" data-k=\"p2\">[[file-text]]<b>CDA</b><span><em>Parece com</em>Carta</span><span><em>Ajuda muito em</em>Guardar e enviar um documento inteiro</span><span><em>Cuidado</em>Difícil tirar só um dado</span></div><div class=\"cx pad\" data-k=\"p3\">[[clipboard-text]]<b>openEHR e ISO 13606</b><span><em>Parece com</em>Molde</span><span><em>Ajuda muito em</em>Descrever o conteúdo clínico</span><span><em>Cuidado</em>Pede acordo entre especialistas</span></div><div class=\"cx pad\" data-k=\"p4\">[[puzzle]]<b>HL7 FHIR</b><span><em>Parece com</em>Jogo de montar</span><span><em>Ajuda muito em</em>Buscar só o que precisa, pela web</span><span><em>Cuidado</em>O significado ainda precisa ser combinado</span></div></div>",
     "acende": [
      "",
      "",
      "",
      "p1",
      "p2",
      "p3",
      "p4",
      "p4",
      "p4"
     ]
    }
   ],
   "vez": {
    "id": "L24",
    "pergunta": "Um aplicativo precisa buscar só as medidas de peso de uma pessoa, pela web. Qual padrão combina mais?",
    "html": "",
    "opcoes": [
     {
      "id": "L24a",
      "texto": "CDA, que leva o documento inteiro",
      "porque": "Quase! Essa confunde muita gente. O CDA serve bem para um documento completo, e aqui basta uma parte. Quer tentar de novo?",
      "icone": "file-text"
     },
     {
      "id": "L24b",
      "texto": "HL7 versão 2, que avisa por mensagem",
      "porque": "Ainda não, mas você está perto. O HL7 versão 2 é bom para avisar outro sistema, e não foi pensado para a web. Quer tentar de novo?",
      "icone": "message-dots"
     },
     {
      "id": "L24c",
      "texto": "HL7 FHIR, que entrega blocos separados",
      "certa": true,
      "porque": "Perfeito, é isso! HL7 FHIR, que entrega blocos separados. Com ele, o aplicativo pede só o bloco que precisa.",
      "icone": "puzzle",
      "depois": {
       "id": "L24c2",
       "texto": "Aí está! HL7 FHIR, que entrega blocos separados. Com ele, o aplicativo pede só o bloco que precisa."
      },
      "junto": {
       "id": "L24c3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: HL7 FHIR, que entrega blocos separados. Com ele, o aplicativo pede só o bloco que precisa."
      }
     }
    ],
    "resumo": "Para lembrar: cada padrão resolveu um problema da sua época, e eles convivem até hoje."
   }
  },
  "fhir": {
   "nome": "HL7 FHIR",
   "telas": [
    {
     "id": "La2",
     "titulo": "Os recursos",
     "fala": "Se você já programou com classes, vai se sentir em casa. No HL7 FHIR, cada tipo de informação é um bloco, chamado recurso. Patient diz quem é a pessoa. Observation guarda medidas e exames. MedicationStatement guarda os medicamentos em uso. Encounter guarda os atendimentos. E todos apontam para a mesma pessoa. É assim que o quebra-cabeça se monta.",
     "html": "<div class=\"ap-d\"><div class=\"cx\">[[home-heart]]<b>Sistema do posto</b><span>Um cadastro só, com nomes próprios de campo</span></div><i class=\"st\" aria-hidden=\"true\"></i><div class=\"cx on\" data-k=\"patient\">[[user]]<b>Patient</b><span>Quem é a pessoa</span></div><div class=\"gr\"><p>Apontam para Patient:</p><div class=\"cx\" data-k=\"observation\">[[ruler-2]]<b>Observation</b><span>Medidas e exames</span></div><div class=\"cx\" data-k=\"med\">[[pill]]<b>MedicationStatement</b><span>Medicamentos em uso</span></div><div class=\"cx\" data-k=\"encounter\">[[calendar-event]]<b>Encounter</b><span>Atendimentos</span></div></div></div>",
     "acende": [
      "",
      "",
      "patient",
      "observation",
      "med",
      "encounter",
      "patient",
      "patient"
     ]
    },
    {
     "id": "La3",
     "titulo": "Um exemplo lado a lado",
     "fala": "Olhe este registro do posto: peso, 72. Quilos? De quem? Só quem conhece o sistema sabe. Agora o mesmo dado em HL7 FHIR. Aqui está o que foi medido. Aqui, de quem é. E aqui, o valor com a unidade. Ficou maior, é verdade. Mas agora ninguém precisa telefonar para perguntar.",
     "html": "<div class=\"ap-e\"><div data-k=\"posto\"><h3>No posto</h3><pre>PESO = 72</pre><p class=\"ap-p\">Quilos? De quem?</p></div><div><h3>Em HL7 FHIR (JSON)</h3><pre>{\n \"resourceType\": \"Observation\",\n \"status\": \"final\",\n<span data-k=\"code\"> \"code\": {\"coding\": [{\n   \"system\": \"http://loinc.org\",\n   \"code\": \"29463-7\"}]},</span><span data-k=\"subject\"> \"subject\": {\n   \"reference\": \"Patient/123\"},</span><span data-k=\"valor\"> \"valueQuantity\": {\n   \"value\": 72, \"unit\": \"kg\"}</span>}</pre></div></div><div class=\"fic3\"><div class=\"cx\" data-k=\"code\">[[barcode]]<b>code</b><span>O que foi medido</span></div><div class=\"cx\" data-k=\"subject\">[[user]]<b>subject</b><span>De quem é</span></div><div class=\"cx\" data-k=\"valor\">[[ruler-2]]<b>valueQuantity</b><span>O valor e a unidade</span></div></div>",
     "acende": [
      "posto",
      "posto",
      "posto",
      "posto",
      "",
      "code",
      "subject",
      "valor",
      "",
      ""
     ],
     "mais": {
      "id": "La3s",
      "texto": "Na LOINC, uma lista internacional de códigos, o número 29463-7 quer dizer peso corporal."
     }
    }
   ],
   "vez": {
    "id": "L12",
    "pergunta": "O posto guarda a altura de uma pessoa: 165 centímetros. Qual recurso leva esse dado?",
    "html": "<pre>altura = 165</pre>",
    "opcoes": [
     {
      "id": "L12a",
      "texto": "Patient",
      "porque": "Boa tentativa. Olhe por outro lado. O recurso Patient diz quem é a pessoa. A altura fica em Observation, que aponta para Patient. Quer tentar de novo?",
      "icone": "user"
     },
     {
      "id": "L12b",
      "texto": "Observation",
      "certa": true,
      "porque": "Perfeito, é isso! Observation. Altura é uma medida, como o peso do exemplo. O recurso leva o código, o valor e a unidade.",
      "icone": "ruler-2",
      "depois": {
       "id": "L12b2",
       "texto": "Aí está! Observation. Altura é uma medida, como o peso do exemplo. O recurso leva o código, o valor e a unidade."
      },
      "junto": {
       "id": "L12b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: Observation. Altura é uma medida, como o peso do exemplo. O recurso leva o código, o valor e a unidade."
      }
     },
     {
      "id": "L12c",
      "texto": "Encounter",
      "porque": "Quase! Essa confunde muita gente. O recurso Encounter registra o atendimento. A medida pode ter sido feita nele, mas fica em Observation. Quer tentar de novo?",
      "icone": "calendar-event"
     }
    ],
    "resumo": "Para lembrar: cada tipo de informação tem o seu recurso, e todos apontam para a pessoa."
   }
  },
  "caminho": {
   "nome": "O caminho do dado",
   "telas": [
    {
     "id": "L3",
     "titulo": "O caminho do dado",
     "fala": "Imagine um bilhete deixado na geladeira. Quem lê não estava lá quando você escreveu. Só tem o bilhete. Com o dado de saúde é parecido. Alguém mede a temperatura e registra. O registro fica no prontuário. Dali, pode ir para outro setor. Ou até para outro serviço, longe dali. Quem abre lá na ponta só conhece o que foi escrito.",
     "html": "<ol class=\"flu\"><li data-k=\"mede\">[[temperature]]<b>Quem mede</b><span>Registra o que viu</span></li><li data-k=\"pront\">[[clipboard-text]]<b>Prontuário</b><span>Guarda o registro</span></li><li data-k=\"setor\">[[users]]<b>Outro setor</b><span>Lê o registro</span></li><li data-k=\"servico\">[[building-hospital]]<b>Outro serviço</b><span>Recebe pela rede</span></li></ol>",
     "acende": [
      "",
      "",
      "",
      "",
      "mede",
      "pront",
      "setor",
      "servico",
      ""
     ]
    }
   ],
   "vez": {
    "id": "L14",
    "pergunta": "Em outro serviço, uma pessoa abre esse registro. O que ela sabe sobre a medida?",
    "html": "",
    "opcoes": [
     {
      "id": "L14a",
      "texto": "Só o que está no registro",
      "certa": true,
      "porque": "Muito bem, é essa mesmo! Só o que está no registro. Ela não viu a medida acontecer. O registro é a única fonte que ela tem.",
      "icone": "clipboard-text",
      "depois": {
       "id": "L14a2",
       "texto": "Isso! Valeu tentar de novo. Só o que está no registro. Ela não viu a medida acontecer. O registro é a única fonte que ela tem."
      },
      "junto": {
       "id": "L14a3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: só o que está no registro. Ela não viu a medida acontecer. O registro é a única fonte que ela tem."
      }
     },
     {
      "id": "L14b",
      "texto": "Tudo o que aconteceu na hora da medida",
      "porque": "Ainda não, mas você está perto. O que não foi escrito ficou com quem estava lá. Quer tentar de novo?",
      "icone": "hand-stop"
     },
     {
      "id": "L14c",
      "texto": "O que a rede explicar junto com o dado",
      "porque": "Boa tentativa. Olhe por outro lado. A rede leva o que recebeu. Ela não acrescenta explicações. Quer tentar de novo?",
      "icone": "network"
     }
    ],
    "resumo": "Para lembrar: o registro pode ser lido por pessoas que nunca se encontraram."
   }
  },
  "dado": {
   "nome": "O que torna um dado compreensível",
   "telas": [
    {
     "id": "L4",
     "titulo": "O que torna um dado compreensível",
     "fala": "Vou contar uma coisa: “temperatura 38”. Você entendeu? Mais ou menos, né? Agora escute: “38 graus Celsius, medida às 10 horas, no posto”. Bem melhor! A diferença é que o segundo não deixa dúvida. Diz o que é, a unidade, quando e onde. Repare que estou falando do dado, e não de como você deve registrar no trabalho. Para isso, valem as normas da sua profissão.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx\" data-k=\"dificil\">[[mood-confuzed]]<b>Difícil de entender</b><span>Temperatura 38</span></div><div class=\"cx\" data-k=\"facil\">[[mood-smile]]<b>Fácil de entender</b><span>Temperatura de 38 graus Celsius, medida às 10 horas, no posto</span></div></div>",
     "acende": [
      "dificil",
      "dificil",
      "dificil",
      "facil",
      "facil",
      "facil",
      "facil",
      "",
      ""
     ]
    }
   ],
   "vez": {
    "id": "L15",
    "pergunta": "Chegou a outro serviço: “pulso, 72”. O que falta para entender esse dado?",
    "html": "<p class=\"reg\">Pulso: 72</p>",
    "opcoes": [
     {
      "id": "L15a",
      "texto": "Nada, porque o número já diz tudo",
      "porque": "Boa tentativa. Olhe por outro lado. O número sozinho não diz a unidade nem o momento da medida. Quer tentar de novo?",
      "icone": "hash"
     },
     {
      "id": "L15b",
      "texto": "O nome do programa usado no posto",
      "porque": "Quase! Essa confunde muita gente. O programa não muda o sentido da medida. Faltam a unidade e o horário. Quer tentar de novo?",
      "icone": "device-desktop"
     },
     {
      "id": "L15c",
      "texto": "A unidade e o horário",
      "certa": true,
      "porque": "Isso aí, você pegou a ideia! A unidade e o horário. Sem eles, quem recebe precisa supor como e quando foi medido.",
      "icone": "clock",
      "depois": {
       "id": "L15c2",
       "texto": "Aí está! A unidade e o horário. Sem eles, quem recebe precisa supor como e quando foi medido."
      },
      "junto": {
       "id": "L15c3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: a unidade e o horário. Sem eles, quem recebe precisa supor como e quando foi medido."
      }
     }
    ],
    "resumo": "Para lembrar: um dado claro diz o que é, a unidade, quando e onde."
   }
  },
  "fichas": {
   "nome": "HL7 FHIR sem programação",
   "telas": [
    {
     "id": "Lo1",
     "titulo": "De onde veio o HL7 FHIR",
     "fala": "Fazer sistemas conversarem não é ideia nova. Primeiro vieram mensagens curtas, como um bilhete. Depois, documentos inteiros, como uma carta. E então chegou o HL7 FHIR, com fichas separadas: cada sistema pede só a que precisa. O pedido passa por uma API, que funciona como um cardápio: mostra o que dá para pedir. Em 2020 o Brasil criou a RNDS, a rede nacional, que usa o mesmo padrão. Não precisa decorar nenhuma data. Guarde só a ideia: do bilhete para a ficha.",
     "html": "<ol class=\"tempo\"><li data-k=\"t1\"><b class=\"ano\">1987</b>[[message-dots]]<div><b>Bilhete</b><span>Mensagens curtas</span></div></li><li data-k=\"t2\"><b class=\"ano\">2000</b>[[file-text]]<div><b>Carta</b><span>Documentos inteiros</span></div></li><li data-k=\"t3\"><b class=\"ano\">2011</b>[[folders]]<div><b>Fichas</b><span>O HL7 FHIR: cada sistema pede só a que precisa</span></div></li><li data-k=\"t4\"><b class=\"ano\">2020</b>[[network]]<div><b>RNDS</b><span>A rede nacional usa o HL7 FHIR</span></div></li></ol>",
     "acende": [
      "",
      "t1",
      "t2",
      "t3",
      "t3",
      "t4",
      "",
      ""
     ]
    },
    {
     "id": "L5",
     "titulo": "HL7 FHIR sem programação",
     "fala": "O nome assusta, eu sei. HL7 é a organização que criou o padrão. FHIR é o nome que ela deu a ele. É como o fabricante e o modelo de um carro. Juntos, formam o nome completo: HL7 FHIR. E a ideia cabe em uma gaveta de fichas. Uma ficha diz quem é a pessoa. Outra guarda o que foi medido, como o peso. Outra guarda o que a pessoa usa. O HL7 FHIR é o combinado de como essas fichas são. Com ele, sistemas diferentes acham cada informação no mesmo lugar. E você não precisa programar nada para entender isso.",
     "html": "<div class=\"soma\"><div class=\"cx\" data-k=\"n1\">[[building]]<b>HL7</b><span>A organização que criou</span></div><i aria-hidden=\"true\">+</i><div class=\"cx\" data-k=\"n2\">[[tag]]<b>FHIR</b><span>O nome do padrão</span></div><i aria-hidden=\"true\">=</i><div class=\"cx\" data-k=\"n3\">[[puzzle]]<b>HL7 FHIR</b><span>O nome completo</span></div></div><h3 class=\"sub\">Uma gaveta de fichas</h3><div class=\"fic3\"><div class=\"cx\" data-k=\"paciente\">[[user]]<b>Ficha do paciente</b><span>Quem é a pessoa</span></div><div class=\"cx\" data-k=\"medida\">[[ruler-2]]<b>Ficha da medida</b><span>Peso: 72 quilos</span></div><div class=\"cx\" data-k=\"remedio\">[[pill]]<b>Ficha do medicamento</b><span>O que a pessoa usa</span></div></div>",
     "acende": [
      "",
      "n1",
      "n2",
      "",
      "n3",
      "",
      "paciente",
      "medida",
      "remedio",
      "paciente medida remedio",
      "paciente medida remedio",
      ""
     ],
     "mais": {
      "id": "L5s",
      "texto": "No padrão, as fichas se chamam recursos. As três têm nomes em inglês: Patient, Observation e MedicationStatement."
     }
    }
   ],
   "vez": {
    "id": "L16",
    "pergunta": "O posto anotou: temperatura de 37 graus, às 10 horas. Em qual ficha essa informação entra?",
    "html": "",
    "opcoes": [
     {
      "id": "L16a",
      "texto": "Ficha do paciente",
      "porque": "Quase! Essa confunde muita gente. Ela diz quem é a pessoa. A medida fica em outra ficha, que aponta para ela. Quer tentar de novo?",
      "icone": "user"
     },
     {
      "id": "L16b",
      "texto": "Ficha da medida",
      "certa": true,
      "porque": "Perfeito, é isso! Ficha da medida. Temperatura é algo que foi medido. A ficha guarda o valor, a unidade e o horário.",
      "icone": "ruler-2",
      "depois": {
       "id": "L16b2",
       "texto": "Agora sim, você chegou lá! Ficha da medida. Temperatura é algo que foi medido. A ficha guarda o valor, a unidade e o horário."
      },
      "junto": {
       "id": "L16b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: ficha da medida. Temperatura é algo que foi medido. A ficha guarda o valor, a unidade e o horário."
      }
     },
     {
      "id": "L16c",
      "texto": "Ficha do medicamento",
      "porque": "Ainda não, mas você está perto. Ela guarda o que a pessoa usa. A temperatura não é um medicamento. Quer tentar de novo?",
      "icone": "pill"
     }
    ],
    "resumo": "Para lembrar: cada informação tem a sua ficha, e todos os sistemas combinam como ela é."
   }
  },
  "origem": {
   "nome": "De onde vem o que aparece na tela",
   "telas": [
    {
     "id": "L6",
     "titulo": "De onde vem o que aparece na tela",
     "fala": "Sabe foto antiga que aparece no celular como se fosse de hoje? Com dado também acontece. Todo dado nasceu em algum lugar: no próprio serviço, no laboratório ou em um posto. E nasceu em um dia. Mas ele pode ter chegado bem depois. Na tela, tudo aparece junto. Por isso, vale saber a história de cada um. Aqui falamos da origem do dado, e não de como usá-lo no cuidado.",
     "html": "<ol class=\"flu\"><li data-k=\"onde\">[[map-pin]]<b>Onde nasceu</b><span>Posto, laboratório ou serviço</span></li><li data-k=\"quando\">[[calendar]]<b>Quando nasceu</b><span>O dia da medida</span></li><li data-k=\"chegou\">[[truck-delivery]]<b>Quando chegou</b><span>O dia da entrega</span></li><li data-k=\"tela\">[[device-desktop]]<b>Onde aparece</b><span>Na tela de quem lê</span></li></ol>",
     "acende": [
      "",
      "",
      "onde",
      "quando",
      "chegou",
      "tela",
      "tela",
      ""
     ]
    }
   ],
   "vez": {
    "id": "L17",
    "pergunta": "A tela mostra um peso de 72 quilos. Ele foi medido em 3 de março, no posto Centro, e recebido no hospital em 20 de abril. Onde e quando esse dado nasceu?",
    "html": "<dl class=\"ap-n linha\"><div><dt>Peso</dt><dd>72 kg</dd></div><div><dt>Medido</dt><dd>3 de março, posto Centro</dd></div><div><dt>Recebido</dt><dd>20 de abril, hospital</dd></div></dl>",
    "opcoes": [
     {
      "id": "L17a",
      "texto": "No hospital, em 20 de abril",
      "porque": "Ainda não, mas você está perto. Esse é o dia em que o dado chegou. A medida é anterior. Quer tentar de novo?",
      "icone": "building-hospital"
     },
     {
      "id": "L17b",
      "texto": "No posto Centro, em 3 de março",
      "certa": true,
      "porque": "Boa! No posto Centro, em 3 de março. A tela mostra a origem e a data da medida.",
      "icone": "map-pin",
      "depois": {
       "id": "L17b2",
       "texto": "Isso! Valeu tentar de novo. No posto Centro, em 3 de março. A tela mostra a origem e a data da medida."
      },
      "junto": {
       "id": "L17b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: no posto Centro, em 3 de março. A tela mostra a origem e a data da medida."
      }
     },
     {
      "id": "L17c",
      "texto": "Não dá para saber",
      "porque": "Boa tentativa. Olhe por outro lado. A tela informa o lugar e o dia da medida, separados do dia da chegada. Quer tentar de novo?",
      "icone": "help-circle"
     }
    ],
    "resumo": "Para lembrar: a data em que o dado nasceu e a data em que chegou podem ser diferentes."
   }
  },
  "exame": {
   "nome": "O mesmo exame em dois sistemas",
   "telas": [
    {
     "id": "L7",
     "titulo": "O mesmo exame em dois sistemas",
     "fala": "Mandioca, aipim ou macaxeira? Você sabe que é tudo a mesma coisa. O computador, não. Um laboratório escreve “glicose”. Outro escreve “glicemia”. Para o computador, são dois textos diferentes. A saída é usar um código igual para todos, de uma lista como a LOINC. Aí os dois sistemas se entendem.",
     "html": "<div class=\"lig\"><div><div class=\"cx\" data-k=\"lab1\">[[flask]]<b>Laboratório 1</b><span>glicose</span></div><div class=\"cx\" data-k=\"lab2\">[[flask]]<b>Laboratório 2</b><span>glicemia</span></div></div><i class=\"st\" aria-hidden=\"true\"></i><div class=\"cx on\" data-k=\"codigo\">[[barcode]]<b>Mesmo código</b><span>Os dois sistemas reconhecem o exame</span></div></div>",
     "acende": [
      "",
      "",
      "",
      "lab1",
      "lab2",
      "lab2",
      "codigo",
      "codigo"
     ]
    }
   ],
   "vez": {
    "id": "L18",
    "pergunta": "O que ajuda dois sistemas a reconhecer o mesmo exame?",
    "html": "",
    "opcoes": [
     {
      "id": "L18a",
      "texto": "Usar o mesmo código, de uma lista combinada",
      "certa": true,
      "porque": "Muito bem, é essa mesmo! Usar o mesmo código, de uma lista combinada. O código tem um só significado para todos que usam a lista.",
      "icone": "barcode",
      "depois": {
       "id": "L18a2",
       "texto": "Aí está! Usar o mesmo código, de uma lista combinada. O código tem um só significado para todos que usam a lista."
      },
      "junto": {
       "id": "L18a3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: usar o mesmo código, de uma lista combinada. O código tem um só significado para todos que usam a lista."
      }
     },
     {
      "id": "L18b",
      "texto": "Escrever o nome do exame em letras maiúsculas",
      "porque": "Boa tentativa. Olhe por outro lado. O nome ainda pode mudar de um lugar para outro. Quer tentar de novo?",
      "icone": "letter-case"
     },
     {
      "id": "L18c",
      "texto": "Mandar os dois no mesmo tipo de arquivo",
      "porque": "Quase! Essa confunde muita gente. O tipo de arquivo diz como o dado é escrito. Ele não diz qual é o exame. Quer tentar de novo?",
      "icone": "file"
     }
    ],
    "resumo": "Para lembrar: um código combinado faz sistemas diferentes falarem do mesmo exame."
   }
  },
  "recepcao": {
   "nome": "Da recepção à gestão",
   "telas": [
    {
     "id": "L8",
     "titulo": "Da recepção à gestão",
     "fala": "Já viu corrida de revezamento? Cada pessoa corre um trecho e passa o bastão. Na saúde, o bastão é o dado. A recepção confere o cadastro e dá a largada. O atendimento registra o que foi feito. O sistema organiza e envia. E a gestão reúne tudo para planejar. Se o bastão cai no começo, todo mundo sente depois.",
     "html": "<div class=\"fic3 q4\"><div class=\"cx\" data-k=\"rec\">[[address-book]]<b>Recepção</b><span>Cadastro</span></div><div class=\"cx\" data-k=\"ate\">[[stethoscope]]<b>Atendimento</b><span>Registro</span></div><div class=\"cx\" data-k=\"sis\">[[server]]<b>Sistema</b><span>Envio</span></div><div class=\"cx\" data-k=\"ges\">[[chart-bar]]<b>Gestão</b><span>Planejamento</span></div></div>",
     "acende": [
      "",
      "",
      "",
      "rec",
      "ate",
      "sis",
      "ges",
      ""
     ]
    }
   ],
   "vez": {
    "id": "L19",
    "pergunta": "Toque nos quadros na ordem do caminho, do primeiro ao último.",
    "html": "",
    "opcoes": [
     {
      "id": "L19a",
      "texto": "O sistema organiza e envia",
      "ordem": 3,
      "porque": "Etapa 3. O sistema organiza e envia. Só é possível enviar o que já foi registrado.",
      "icone": "server"
     },
     {
      "id": "L19b",
      "texto": "A recepção confere o cadastro",
      "ordem": 1,
      "porque": "Etapa 1. A recepção confere o cadastro. O sistema precisa saber de quem é o registro.",
      "icone": "address-book"
     },
     {
      "id": "L19c",
      "texto": "A gestão reúne os dados e planeja",
      "ordem": 4,
      "porque": "Etapa 4. A gestão reúne os dados e planeja. Ela depende do que chegou das etapas anteriores. Isso aí, você montou o caminho!",
      "icone": "chart-bar"
     },
     {
      "id": "L19d",
      "texto": "O atendimento registra o que foi feito",
      "ordem": 2,
      "porque": "Etapa 2. O atendimento registra o que foi feito. O registro fica ligado ao cadastro.",
      "icone": "stethoscope"
     }
    ],
    "resumo": "Para lembrar: o dado passa de uma etapa para outra, e cada uma depende da anterior.",
    "ordem": true,
    "erro": "Quase! Este quadro usa algo que vem de uma etapa anterior. Qual delas está faltando?",
    "junto": {
     "id": "L19v",
     "texto": "Sem problema. Vamos ver juntos. Primeiro vem a recepção, depois o atendimento, depois o sistema e, por fim, a gestão."
    }
   }
  },
  "cadastro": {
   "nome": "Um cadastro que todos entendem",
   "telas": [
    {
     "id": "L9",
     "titulo": "Um cadastro que todos entendem",
     "fala": "Você tem algum contato repetido no celular, com nomes diferentes? Então já conhece este problema. A recepção escreve “Posto Centro”. O atendimento escreve “UBS Centro”. E a gestão, “Unidade Centro”. A gente entende que é o mesmo lugar. O computador conta três. Uma lista única de nomes resolve. Simples assim.",
     "html": "<div class=\"fic3\"><div class=\"cx\" data-k=\"rec\">[[address-book]]<b>Recepção</b><span>Posto Centro</span></div><div class=\"cx\" data-k=\"ate\">[[stethoscope]]<b>Atendimento</b><span>UBS Centro</span></div><div class=\"cx\" data-k=\"ges\">[[chart-bar]]<b>Gestão</b><span>Unidade Centro</span></div></div>",
     "acende": [
      "",
      "",
      "rec",
      "ate",
      "ges",
      "rec ate ges",
      "rec ate ges",
      "",
      ""
     ]
    }
   ],
   "vez": {
    "id": "L20",
    "pergunta": "Um relatório mostra três postos no Centro, mas só existe um. Qual é a causa mais provável?",
    "html": "",
    "opcoes": [
     {
      "id": "L20a",
      "texto": "O computador errou a conta",
      "porque": "Ainda não, mas você está perto. A conta está certa: há três nomes. O problema é que eles falam do mesmo lugar. Quer tentar de novo?",
      "icone": "calculator"
     },
     {
      "id": "L20b",
      "texto": "O relatório foi feito em um dia sem internet",
      "porque": "Boa tentativa. Olhe por outro lado. A falta de internet atrasa o envio. Ela não cria nomes diferentes. Quer tentar de novo?",
      "icone": "wifi-off"
     },
     {
      "id": "L20c",
      "texto": "O mesmo posto foi escrito de três jeitos",
      "certa": true,
      "porque": "Perfeito, é isso! O mesmo posto foi escrito de três jeitos. O computador contou cada nome como um lugar diferente.",
      "icone": "copy",
      "depois": {
       "id": "L20c2",
       "texto": "Isso! Valeu tentar de novo. O mesmo posto foi escrito de três jeitos. O computador contou cada nome como um lugar diferente."
      },
      "junto": {
       "id": "L20c3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: o mesmo posto foi escrito de três jeitos. O computador contou cada nome como um lugar diferente."
      }
     }
    ],
    "resumo": "Para lembrar: quando todos usam a mesma lista, os sistemas contam a mesma coisa."
   }
  },
  "api": {
   "nome": "APIs, da vida real à saúde",
   "telas": [
    {
     "id": "Lc1",
     "titulo": "API no dia a dia",
     "fala": "Você digita o CEP em um site, e o endereço aparece sozinho. Já reparou? O site não precisa guardar todas as ruas do Brasil. Ele pode perguntar a outro sistema. Essa pergunta passa por uma API. Pense no cardápio de um restaurante. Ele mostra o que dá para pedir, e você não precisa entrar na cozinha. No Pix da loja é parecido. O Banco Central definiu uma API padrão, para o sistema da loja falar com o banco. E o mapa dentro do aplicativo de entrega? Também costuma vir de uma API.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx\" data-k=\"cep\">[[mailbox]]<b>CEP</b><span>Você digita o número, e o endereço aparece</span></div><div class=\"cx\" data-k=\"card\">[[tools-kitchen-2]]<b>Cardápio</b><span>Mostra o que dá para pedir</span></div><div class=\"cx\" data-k=\"pix\">[[qrcode]]<b>Pix</b><span>O sistema da loja fala com o banco</span></div><div class=\"cx\" data-k=\"mapa\">[[map-2]]<b>Mapa</b><span>Aparece dentro de outro aplicativo</span></div></div>",
     "acende": [
      "cep",
      "cep",
      "cep",
      "cep",
      "",
      "card",
      "card",
      "pix",
      "pix",
      "mapa",
      "mapa"
     ],
     "mais": {
      "id": "Lc1s",
      "texto": "API é uma sigla em inglês. Quer dizer interface de programação de aplicações. Ela define o que um sistema aceita receber, o que ele entrega e como pedir."
     }
    },
    {
     "id": "Lc2",
     "titulo": "O HL7 FHIR e a API da saúde",
     "fala": "Agora vamos levar essa ideia para a saúde. O problema: cada sistema guarda os dados do seu jeito. Sem um padrão, cada ligação nova vira um trabalho novo. O HL7 FHIR ajuda de duas formas. A primeira: os recursos têm a mesma estrutura para todos. A segunda: a API também segue um padrão. O pedido é escrito do mesmo jeito. Veja este aqui: GET, Patient, 123. Ele quer dizer: traga os dados da pessoa número 123. É como no Pix: várias instituições, um combinado só.",
     "html": "<div class=\"fic3 um\"><div class=\"cx\" data-k=\"prob\">[[mood-confuzed]]<b>O problema</b><span>Cada sistema guarda os dados do seu jeito</span></div></div><h3 class=\"sub\">Como o HL7 FHIR ajuda</h3><div class=\"fic3 q2\"><div class=\"cx\" data-k=\"estr\">[[puzzle]]<b>Mesma estrutura</b><span>Os recursos seguem o mesmo modelo para todos</span></div><div class=\"cx\" data-k=\"ped\">[[send]]<b>Mesmo pedido</b><span>A API também segue um padrão</span></div></div><div class=\"fic3 um\"><div class=\"cx\" data-k=\"ex\">[[terminal-2]]<b>Exemplo</b><pre>GET /Patient/123</pre><span>Traga os dados da pessoa número 123</span></div></div>",
     "acende": [
      "",
      "prob",
      "prob",
      "",
      "estr",
      "ped",
      "ped",
      "ex",
      "ex",
      ""
     ],
     "mais": {
      "id": "Lc2s",
      "texto": "O HL7 FHIR não é só uma API. Ele também pode ser usado em documentos e em mensagens. E cada sistema informa quais recursos oferece, porque nem todos oferecem tudo."
     }
    },
    {
     "id": "La4",
     "titulo": "Como os sistemas conversam",
     "fala": "É uma conversa mesmo, com pergunta e resposta. Quem leva e traz é o HTTP, o mesmo da web. O posto diz: “guarde esta medida”. A rede confere o formato e responde: “guardei”. Se algo estiver fora do padrão, ela devolve e conta o motivo. Mais tarde, o hospital pede as medidas dessa pessoa. E a rede entrega o que encontrou. Esse jeito de pedir, com um verbo e um endereço, segue um estilo chamado REST. Quer ver por dentro? Tem uma parte opcional logo depois.",
     "html": "<div class=\"fic3 um\"><div class=\"cx\" data-k=\"p0\">[[arrows-exchange]]<b>HTTP</b><span>Leva o pedido e traz a resposta, como na web</span></div></div><ol class=\"ap-s ics\"><li data-k=\"p1\">[[send]]<b>Posto → rede</b><code>POST /Observation</code><span>Guarde esta medida</span></li><li data-k=\"p2\">[[circle-check]]<b>Rede → posto</b><code>201 Created</code><span>Guardei. Fora do padrão, a resposta é 400 ou 422, com o motivo</span></li><li data-k=\"p3\">[[search]]<b>Hospital → rede</b><code>GET /Observation?patient=123</code><span>Quais são as medidas desta pessoa?</span></li><li data-k=\"p4\">[[package]]<b>Rede → hospital</b><code>200 OK</code><span>Aqui estão</span></li></ol>",
     "acende": [
      "",
      "p0",
      "p1",
      "p2",
      "p2",
      "p3",
      "p4",
      "",
      "",
      ""
     ],
     "mais": {
      "id": "La4s",
      "texto": "Este exemplo é simplificado. Na rede real, os dados seguem juntos em um documento, e o acesso exige credenciamento e certificado digital.",
      "html": "<p class=\"ap-p\"><a href=\"https://hl7.org/fhir/R4/\" target=\"_blank\" rel=\"noopener\">Especificação oficial do HL7 FHIR R4, em inglês</a></p>"
     }
    }
   ],
   "vez": {
    "id": "L25",
    "pergunta": "Um aplicativo quer mostrar as vacinas que uma pessoa já tomou. Qual é o papel da API?",
    "html": "",
    "opcoes": [
     {
      "id": "L25a",
      "texto": "Desenhar a tela do aplicativo",
      "porque": "Boa tentativa. Olhe por outro lado. A tela é feita por quem cria o aplicativo. A API cuida da conversa entre os sistemas. Quer tentar de novo?",
      "icone": "device-desktop"
     },
     {
      "id": "L25b",
      "texto": "Definir o que o aplicativo pode pedir e como pedir",
      "certa": true,
      "porque": "Boa! Definir o que o aplicativo pode pedir e como pedir. É o cardápio: mostra o que está disponível e o jeito certo de pedir.",
      "icone": "tools-kitchen-2",
      "depois": {
       "id": "L25b2",
       "texto": "Agora sim, você chegou lá! Definir o que o aplicativo pode pedir e como pedir. É o cardápio: mostra o que está disponível e o jeito certo de pedir."
      },
      "junto": {
       "id": "L25b3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: definir o que o aplicativo pode pedir e como pedir. É o cardápio: mostra o que está disponível e o jeito certo de pedir."
      }
     },
     {
      "id": "L25c",
      "texto": "Trocar o sistema do posto por um novo",
      "porque": "Quase! Essa confunde muita gente. Cada serviço pode manter o seu sistema. A API é o ponto de contato entre eles. Quer tentar de novo?",
      "icone": "refresh"
     }
    ],
    "resumo": "Para lembrar: a API diz o que dá para pedir e como pedir. No HL7 FHIR, esse combinado segue um padrão."
   }
  },
  "rest": {
   "nome": "Da teoria à prática, opcional",
   "telas": [
    {
     "id": "Lb1",
     "titulo": "Quem é quem no restaurante",
     "fala": "Que bom que você ficou! Vamos voltar ao restaurante. A API é o cardápio: mostra o que dá para pedir. O HTTP é o garçom: leva o pedido e traz a resposta. O REST é o jeito combinado de pedir: um verbo, que diz o que fazer, e um endereço, que diz onde está a informação. E o HL7 FHIR é a receita: ela é igual em todas as cozinhas.",
     "html": "<div class=\"fic3 q4\"><div class=\"cx\" data-k=\"q1\">[[list-details]]<b>API</b><span>O cardápio: o que dá para pedir</span></div><div class=\"cx\" data-k=\"q2\">[[send]]<b>HTTP</b><span>O garçom: leva e traz</span></div><div class=\"cx\" data-k=\"q3\">[[pencil]]<b>REST</b><span>O jeito de pedir: verbo e endereço</span></div><div class=\"cx\" data-k=\"q4\">[[puzzle]]<b>HL7 FHIR</b><span>A receita, igual em todas as cozinhas</span></div></div><h3 class=\"sub\">Um pedido por partes</h3><pre>GET https://servidor.exemplo/fhir/Patient/123</pre><dl class=\"ap-n tres\"><div><dt>GET</dt><dd>O verbo: buscar</dd></div><div><dt>servidor.exemplo/fhir</dt><dd>Onde está o servidor</dd></div><div><dt>Patient/123</dt><dd>Qual recurso: a pessoa de número 123</dd></div></dl>",
     "acende": [
      "",
      "",
      "q1",
      "q2",
      "q3",
      "q4"
     ],
     "mais": {
      "id": "Lb1s",
      "texto": "REST é uma sigla em inglês. Em português, quer dizer transferência de estado representacional."
     }
    },
    {
     "id": "Ld1",
     "titulo": "HTTP por dentro",
     "fala": "O HTTP é o combinado que a web usa para levar pedidos e trazer respostas. Um lado pede. O pedido leva um verbo, um endereço e, às vezes, os dados. O outro lado responde. A resposta traz um código e, quase sempre, os dados. Cada pedido vale por si: o HTTP não guarda memória do anterior. Já viu HTTPS no começo de um endereço? O S é de segurança: a conversa vai protegida.",
     "html": "<div class=\"fic3 q2\"><div class=\"cx\" data-k=\"h1\">[[send]]<b>Pedido</b><span>Verbo, endereço e, às vezes, dados</span></div><div class=\"cx\" data-k=\"h2\">[[package]]<b>Resposta</b><span>Código e, quase sempre, dados</span></div><div class=\"cx\" data-k=\"h3\">[[database-off]]<b>Sem memória</b><span>Cada pedido vale por si</span></div><div class=\"cx\" data-k=\"h4\">[[shield-lock]]<b>HTTPS</b><span>O S é de segurança</span></div></div>",
     "acende": [
      "",
      "h1",
      "h1",
      "h2",
      "h2",
      "h3",
      "h4",
      "h4"
     ],
     "mais": {
      "id": "Ld1s",
      "texto": "HTTP é uma sigla em inglês. Quer dizer protocolo de transferência de hipertexto. Protocolo é um conjunto de regras que os dois lados seguem para se entender."
     }
    },
    {
     "id": "Lb2",
     "titulo": "Verbos e códigos",
     "fala": "O verbo diz o que você quer. O código conta o que aconteceu. Começou com dois? Deu certo. Com quatro? Há algo errado no pedido. Com cinco? O problema é do servidor, respire e tente mais tarde.",
     "html": "<div class=\"ap-e meio\"><div><h3 data-k=\"verbos\">Verbos</h3><dl class=\"kv\"><div><dt>GET</dt><dd>Busca</dd></div><div><dt>POST</dt><dd>Cria</dd></div><div><dt>PUT</dt><dd>Substitui</dd></div><div><dt>DELETE</dt><dd>Remove</dd></div></dl></div><div><h3 data-k=\"codigos\">Códigos mais comuns</h3><dl class=\"kv\"><div data-k=\"k2\"><dt>200</dt><dd>Deu certo</dd></div><div data-k=\"k2\"><dt>201</dt><dd>Recurso criado</dd></div><div data-k=\"k4\"><dt>400</dt><dd>Pedido mal escrito</dd></div><div data-k=\"k4\"><dt>401</dt><dd>Falta se identificar</dd></div><div data-k=\"k4\"><dt>403</dt><dd>Sem permissão</dd></div><div data-k=\"k4\"><dt>404</dt><dd>Não encontrado</dd></div><div data-k=\"k4\"><dt>422</dt><dd>Escrito certo, mas fora das regras do padrão</dd></div><div data-k=\"k5\"><dt>500</dt><dd>Falha no servidor</dd></div></dl></div></div>",
     "acende": [
      "verbos",
      "codigos",
      "k2",
      "k2",
      "k4",
      "k4",
      "k5",
      "k5"
     ]
    },
    {
     "id": "Lb3",
     "titulo": "A arquitetura",
     "fala": "Siga o dado comigo. Ele nasce no sistema do posto. O conector lê, monta os recursos e envia. A porta de entrada confere quem está pedindo. O servidor HL7 FHIR verifica o formato. E o banco de dados guarda.",
     "html": "<ol class=\"arq\"><li data-k=\"a1\">[[home-heart]]<b>Sistema do posto</b><span>Onde o dado nasce</span></li><li data-k=\"a2\">[[plug]]<b>Conector</b><span>Lê, monta e envia</span></li><li data-k=\"a3\">[[door]]<b>Porta de entrada: API</b><span>Confere quem pede</span></li><li data-k=\"a4\" class=\"on\">[[server]]<b>Servidor HL7 FHIR</b><span>Verifica o formato</span></li><li data-k=\"a5\">[[database]]<b>Banco de dados</b><span>Guarda</span></li></ol>",
     "acende": [
      "",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5"
     ],
     "mais": {
      "id": "Lb3s",
      "texto": "Tudo isso pode ficar em servidor próprio ou na nuvem. No servidor próprio, a equipe tem mais controle e cuida das máquinas. Na nuvem, o provedor cuida das máquinas, e é preciso acompanhar o custo, o contrato e o local dos dados."
     }
    },
    {
     "id": "Lb4",
     "titulo": "Segurança",
     "fala": "Dado de saúde é assunto sério, então a casa tem várias trancas. A conversa é cifrada. Cada sistema se identifica. Cada um vê só o que pode. E todo acesso fica registrado.",
     "html": "<div class=\"fic3 q4\"><div class=\"cx\" data-k=\"s1\">[[lock]]<b>Conversa cifrada</b><span>Quem intercepta não consegue ler</span></div><div class=\"cx\" data-k=\"s2\">[[id]]<b>Identificação</b><span>Certificado digital ou código temporário</span></div><div class=\"cx\" data-k=\"s3\">[[eye-off]]<b>Permissão mínima</b><span>Só o acesso necessário</span></div><div class=\"cx\" data-k=\"s4\">[[list-check]]<b>Registro de acessos</b><span>Quem consultou, o quê e quando</span></div></div>",
     "acende": [
      "",
      "s1",
      "s2",
      "s3",
      "s4"
     ],
     "mais": {
      "id": "Lb4s",
      "texto": "A Lei Geral de Proteção de Dados trata o dado de saúde como sensível e exige cuidado maior. E uma dica: senhas e chaves nunca ficam no código. Elas ficam em um cofre de segredos."
     }
    },
    {
     "id": "Lb5",
     "titulo": "Como implementar",
     "fala": "Quer tentar um dia? Comece pequeno e com dados inventados. Escolha um servidor, envie um recurso e confira a resposta. Deu certo? Aí você amplia. E pense desde o início no que fazer quando a rede cair, porque um dia ela cai.",
     "html": "<ol class=\"pas5\"><li data-k=\"i1\"><b>Mapear:</b> ligar cada campo do sistema a um recurso.</li><li data-k=\"i2\"><b>Escolher o servidor:</b> um de código aberto, como o HAPI FHIR, ou um serviço de nuvem.</li><li data-k=\"i3\"><b>Enviar um teste</b> com dados inventados.</li><li data-k=\"i4\"><b>Validar</b> o formato com a operação <code>$validate</code>.</li><li data-k=\"i5\"><b>Tratar falhas:</b> tentar de novo em erros 5xx, sem duplicar o registro.</li><li data-k=\"i6\"><b>Monitorar:</b> recusas, demora e quedas.</li></ol><h3 class=\"sub\">Um envio de teste pelo terminal</h3><pre>curl -X POST https://servidor.exemplo/fhir/Observation \\\n  -H \"Content-Type: application/fhir+json\" \\\n  -H \"Authorization: Bearer $TOKEN\" \\\n  -d @peso.json</pre><p class=\"ap-p\">O arquivo peso.json leva o recurso mostrado na trilha HL7 FHIR. O endereço é só um exemplo.</p>",
     "acende": [
      "",
      "i1",
      "i2 i3 i4",
      "",
      "",
      "i5"
     ]
    }
   ],
   "vez": {
    "id": "L13",
    "pergunta": "O hospital quer buscar as medidas de uma pessoa, sem mudar nada. Qual verbo ele usa?",
    "html": "",
    "opcoes": [
     {
      "id": "L13a",
      "texto": "GET",
      "certa": true,
      "porque": "Boa! GET. Este verbo busca a informação e não muda o que está guardado.",
      "icone": "search",
      "depois": {
       "id": "L13a2",
       "texto": "Agora sim, você chegou lá! GET. Este verbo busca a informação e não muda o que está guardado."
      },
      "junto": {
       "id": "L13a3",
       "texto": "Sem problema. Vamos ver juntos. A resposta é: GET. Este verbo busca a informação e não muda o que está guardado."
      }
     },
     {
      "id": "L13b",
      "texto": "POST",
      "porque": "Quase! Essa confunde muita gente. POST envia algo novo. Neste caso, o hospital só quer consultar. Quer tentar de novo?",
      "icone": "plus"
     },
     {
      "id": "L13c",
      "texto": "PUT",
      "porque": "Ainda não, mas você está perto. PUT troca o que está guardado por uma nova versão. Quer tentar de novo?",
      "icone": "refresh"
     }
    ],
    "resumo": "Para lembrar: o verbo diz o que fazer, e o código da resposta diz o que aconteceu."
   }
  }
 },
 "trilhas": [
  {
   "id": "ti",
   "nome": "TI",
   "rotulo": "TI (tecnologia da informação)",
   "aulas": [
    "sis",
    "inter",
    "padroes",
    "fhir",
    "api"
   ],
   "extra": "rest",
   "convite": "Ver também REST, parte opcional"
  },
  {
   "id": "enf",
   "nome": "Enfermagem",
   "aulas": [
    "sis",
    "inter",
    "caminho",
    "dado",
    "fichas"
   ]
  },
  {
   "id": "med",
   "nome": "Medicina",
   "aulas": [
    "sis",
    "inter",
    "origem",
    "exame",
    "fichas"
   ]
  },
  {
   "id": "out",
   "nome": "Outras áreas",
   "aulas": [
    "sis",
    "inter",
    "recepcao",
    "cadastro",
    "fichas"
   ]
  }
 ],
 "area": {
  "ti": "Você viu que a rede aceita os três envios, e que só um mantém o sentido. Ao integrar sistemas, converse com quem registra e com quem usa o dado para saber o que ele quer dizer. Este quadro é só para aprendizado e não orienta a sua profissão.",
  "enf": "Você viu que um campo em branco no posto pode mudar de sentido até o hospital. O que é registrado em um lugar pode ser lido longe dali, por alguém que só tem aquele registro. Este quadro é só para aprendizado e não orienta a sua profissão.",
  "med": "Você viu que a tela do hospital mostra o que chegou, e não tudo o que existe. Um dado carrega a história do caminho que fez. Este quadro é só para aprendizado e não orienta a sua profissão.",
  "out": "Você viu que um dado passa por muitas pessoas, e que cada uma pode mudar o que ele quer dizer. Entender esse caminho ajuda a melhorar os sistemas de saúde. Este quadro é só para aprendizado e não orienta a sua profissão."
 },
 "passa": {
  "4-1": [
   "Lp1",
   "Uma já foi, faltam três. Vamos?"
  ],
  "4-2": [
   "Lp2",
   "Metade do caminho! Seguimos?"
  ],
  "so1": [
   "Lp3",
   "Só mais uma. Você está indo muito bem."
  ],
  "fim": [
   "Lp5",
   "Pronto, você terminou! Agora vem a parte mais legal: usar isso no jogo."
  ],
  "5-1": [
   "Lp6",
   "Uma já foi, faltam quatro. Vamos?"
  ],
  "5-2": [
   "Lp7",
   "Duas já foram, faltam três. Seguimos?"
  ],
  "5-3": [
   "Lp8",
   "Mais da metade do caminho! Vamos em frente?"
  ]
 }
};
window.Aula=(()=>{
const D=Aulas,T=id=>D.trilhas.find(t=>t.id===id);let E,api,raiz;
const lista=()=>{const t=T(E.trilha);return E.mais?[...t.aulas,t.extra]:t.aulas};
/* cada trilha vira uma lista de telas: [aula, tela, número da aula, posição na aula, total na aula]; a última de cada aula é a atividade */
const passos=()=>lista().flatMap((k,n)=>{const a=D.aulas[k],l=[...a.telas,{vez:a.vez}];return l.map((t,i)=>[a,t,n+1,i+1,l.length])});
const sugere=p=>['enf','tec'].includes(p.funcao)?'enf':p.area==='ti'?'ti':p.funcao==='med'?'med':p.area==='outra'||p.funcao?'out':null;
const cod=s=>api.sig(s).replace(/\b(GET|POST|PUT)\b/g,'<code>$1</code>').replace(/\b(Patient|Observation|Encounter|MedicationStatement|Health Level Seven)\b/g,'<i lang="en">$1</i>');
const ico=s=>s.replace(/\[\[([\w-]+)\]\]/g,(_,n)=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${Icones[n]}</svg>`);
const mais=m=>m?`<details class="smais"><summary>Saiba mais</summary><div class="b"><p>${cod(m.texto)}</p>${api.botao(m.id)}</div>${m.html?api.sig(m.html):''}</details>`:'';
/* convite para a próxima aula, só depois da atividade */
const passa=n=>{const t=T(E.trilha).aulas.length,f=t-n,c=f<=0?'fim':f===1?'so1':t+'-'+n;return api.rever&&c==='fim'?null:D.passa[c]};
const balao=(id,t)=>`<div class="b"><p>${cod(t)}</p>${api.botao(id)}</div>`;
const pula=()=>`<button class="b2" data-l="pula" id="lpula">${api.rever?'Voltar ao jogo':'Pular as aulas'}</button>`;
const intro=()=>{const s=E.sugere;return `<h2 tabindex="-1">${D.intro.titulo}</h2><p class="ap-p">${s?`Pelo seu perfil, sugerimos a trilha de ${api.sig(T(s).nome)}. Você pode escolher outra.`:'Escolha a trilha mais próxima da sua área.'}</p><div class="tri3" role="group" aria-label="Trilhas">${D.trilhas.map(t=>`<button data-l="trilha" data-v="${t.id}" id="tr-${t.id}" class="${t.id===s?'sug':''}"><b>${t.rotulo||t.nome}</b><span>${t.id===s?'Sugerida para você':t.aulas.length+' aulas curtas'+(t.extra?' e uma opcional':'')}</span></button>`).join('')}</div><div class="rfim">${pula()}</div>`};
/* ===== SUA VEZ: escolher ou ordenar; toda resposta é explicada ===== */
const est=v=>E.vez[v.id]??={tent:[],ok:false,ult:null,feitas:0};
const atividade=v=>{const e=est(v);return `${v.html||''}<div class="b vez${v.ordem?' ord':''}" role="group" aria-label="Respostas">${v.opcoes.map((o,i)=>{const cer=v.ordem?o.ordem<=e.feitas:e.ok&&o.certa,err=!v.ordem&&e.tent.includes(i)&&!o.certa;return `<button data-q="1" data-l="resp" data-v="${i}" id="op-${v.id}-${i}" class="${cer?'vsim':err?'vnao':''}"${e.ok||cer?' disabled':''}>${ico(`[[${o.icone}]]`)}<span>${cod(o.texto)}</span>${cer?`<small>${v.ordem?o.ordem+'ª etapa':e.vista?'Resposta certa':'Você acertou'}</small>`:err?'<small>Ainda não</small>':''}</button>`}).join('')}${api.botao(v.id+'o')}</div>${e.ok?`<div class="b lembra"><p>${cod(v.resumo)}</p>${api.botao(v.id+'r')}</div>`:''}`};
const conv=(v,x)=>{const p=est(v).ok&&passa(x[2]);if(!p)return'';const[i,t]=p;return `<div class="b passa"><p>${cod(t)}</p>${api.botao(i)}</div>`};
const diz=v=>{const e=est(v);return e.ult===null?[v.id+'q',v.pergunta]:e.ult==='x'?[v.id+'x',v.erro]:e.vista&&v.ordem?[v.junto.id,v.junto.texto]:(o=>e.vista?[o.junto.id,o.junto.texto]:o.certa&&e.tent.length>1?[o.depois.id,o.depois.texto]:[o.id,o.porque])(v.opcoes[e.ult])};
/* a frase narrada acende o quadro de que ela fala. Se a frase e o quadro não cabem juntos na tela, mostra o quadro e repete a frase em uma legenda fixa embaixo */
let leg=null;const legenda=t=>{if(!leg){leg=document.createElement('div');leg.className='legm';leg.setAttribute('aria-hidden','true');document.body.append(leg)}leg.textContent=t||'';leg.hidden=!t;raiz.classList.toggle('comleg',!!t)};
const acende=(id,n,frase,rolou,mostra)=>{if(!raiz)return;raiz.querySelectorAll('.luz').forEach(e=>e.classList.remove('luz'));const t=E?.i&&passos()[E.i-1]?.[1];if(n<0&&!frase){legenda();return}
 const ks=t&&t.id===id&&n>=0?(t.acende?.[n]||'').split(' ').filter(Boolean):[],l=ks.flatMap(k=>[...raiz.querySelectorAll(`[data-k="${k}"]`)]);l.forEach(e=>e.classList.add('luz'));
 if(!frase?.length)return;const txt=frase.map(e=>e.textContent).join(' ').replace(/\s+/g,' ').replace(/ ([.,:;?!])/g,'$1').trim(),com=leg&&!leg.hidden;if(rolou){if(com)legenda(txt);return}
 const suave=d=>raiz.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),topo=document.querySelector('.som').offsetHeight+8;
 if(!l[0]){if(com)legenda(txt);else mostra(frase[0]);return}
 const a=frase[0].getBoundingClientRect(),b=l[0].getBoundingClientRect(),z=l.at(-1).getBoundingClientRect();
 if(z.bottom-a.top>innerHeight-topo-12){legenda(txt);const livre=innerHeight-topo-leg.offsetHeight-24,alt=z.bottom-b.top;suave(b.top-topo-Math.max(8,(livre-alt)/2));return}
 legenda();if(a.top<topo)suave(a.top-topo-8);else if(z.bottom>innerHeight-12)suave(z.bottom-innerHeight+12);else if(a.bottom>innerHeight)mostra(frase[0])};
const FELIZ=new Set(['L0',...Object.values(D.passa).map(p=>p[0]),...Object.values(D.aulas).flatMap(a=>a.vez.opcoes.flatMap(o=>o.certa?[o.id,o.depois.id]:o.ordem===a.vez.opcoes.length?[o.id]:[]))]);
const cara=id=>FELIZ.has(id)?'sorri':/^L\d+[qox]$/.test(id)?'pergunta':'neutra';
const pinta=(novo=true)=>{const foco=document.activeElement?.id,L=E.i&&passos(),x=E.i&&L[E.i-1],t=x?x[1]:D.intro,v=t.vez,fim=E.i===L.length,tr=T(E.trilha);api.mudou();
 raiz.querySelector('#abal').innerHTML=v?balao(...diz(v)):balao(t.id,t.fala);
 raiz.querySelector('#acorpo').innerHTML=x?`<p class="rp">Trilha de ${api.sig(tr.nome)}: aula ${x[2]} de ${lista().length}, parte ${x[3]} de ${x[4]}</p><ol class="rb" aria-hidden="true">${lista().map((_,j)=>`<li class="${j<x[2]?'on':''}"></li>`).join('')}</ol><h2 tabindex="-1">${v?'Sua vez':api.sig(t.titulo)}</h2>${v?atividade(v)+conv(v,x):ico(api.sig(t.html))+mais(t.mais)}<div class="rfim"><button class="bt" data-l="segue" id="lsegue"${v&&!est(v).tent.length?' disabled':''}>${!fim?'Continuar':api.rever?'Voltar ao jogo':'Ir para o jogo'}</button>${!fim?pula():tr.extra&&!E.mais?`<button class="b2" data-l="mais" id="lmais"${v&&!est(v).tent.length?' disabled':''}>${api.sig(tr.convite)}</button>`:''}</div>${v&&!est(v).tent.length?'<p class="ap-p sa">Escolha uma resposta para continuar. Não vale nota, e dá para tentar de novo.</p>':''}<p class="ap-p sa">Só para aprendizado: esta aula não orienta a prática de nenhuma profissão.</p>`:intro();
 if(novo){raiz.scrollTop=0;raiz.querySelector('h2').focus({preventScroll:true})}else{const f=document.getElementById(foco);(f&&!f.disabled?f:document.getElementById('lsegue')).focus({preventScroll:true});if(matchMedia('(max-width:860px)').matches)raiz.scrollTo({top:0,behavior:'smooth'})}
 api.caraL(v?diz(v)[0]:t.id);const q=raiz.querySelector('#abal .b'),o=raiz.querySelector('.vez'),r=raiz.querySelector('.lembra'),c=raiz.querySelector('.passa');api.falas(v?(novo&&!est(v).tent.length?[q,o]:r?[q,r,...(c?[c]:[])]:[q]):[q])};
/* quem segue sem acertar vê antes a resposta certa e o motivo */
const mostra=()=>{const x=passos()[E.i-1],v=x[1].vez;if(!v)return false;const e=est(v);if(e.ok)return false;e.ok=true;e.vista=true;if(v.ordem){e.feitas=4;e.ult=v.opcoes.findIndex(o=>o.ordem===4)}else e.ult=v.opcoes.findIndex(o=>o.certa);pinta(false);return true};
const A={trilha(v){E.trilha=v;E.mais=false;E.i=1;E.vistas??=[];pinta()},
 resp(i){const v=passos()[E.i-1][1].vez,e=est(v),o=v.opcoes[i];i=+i;e.tent.push(i);if(v.ordem){if(o.ordem===e.feitas+1){e.feitas++;e.ult=i;e.ok=e.feitas===v.opcoes.length}else e.ult='x'}else{e.ult=i;e.ok=!!o.certa}pinta(false)},
 mais(){if(mostra())return;E.mais=true;E.i++;pinta()},
 segue(){if(mostra())return;const L=passos(),t=L[E.i-1][1],id=t.id||t.vez.id;if(!E.vistas.includes(id))E.vistas.push(id);if(E.i<L.length){E.i++;pinta()}else{E.fim=true;api.segue()}},pula(){E.pulou=true;api.segue()}};
return {cara,acende,voltar(){if(!E.i)api.volta();else{E.i--;pinta()}},
 abre(el,estado,perfil,ap){api=ap;E=estado;E.i??=0;E.vez??={};E.sugere=sugere(perfil);if(!raiz){raiz=el;raiz.addEventListener('toggle',e=>{if(e.target.matches('.smais'))api.falas(e.target.open?[e.target.querySelector('.b')]:[])},true);raiz.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b&&!b.disabled)A[b.dataset.l](b.dataset.v)})}pinta()}};
})();
