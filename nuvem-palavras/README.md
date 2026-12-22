# Nuvem de palavras

Escreva uma ou duas frases, compartilhe o link e veja a nuvem se formar ao vivo. Cada nuvem dura 24 horas.

- **Página:** https://cloud-ai-generative.github.io/disciplinas/nuvem-palavras/
- **Exemplo animado:** https://cloud-ai-generative.github.io/disciplinas/nuvem-palavras/?codigo=DEMO&ver=nuvem

Enquanto o Google Sheets não estiver ligado, a página fica em **modo demonstração**: tudo funciona, mas as palavras ficam só no aparelho de quem digitou.

## Ligar ao Google Sheets

### 1. Criar a planilha e colar o script
1. Crie uma planilha em https://sheets.new e dê um nome a ela. **Não compartilhe a planilha**: as chaves secretas ficam nela.
2. Abra **Extensões > Apps Script**.
3. Apague o que estiver no editor, cole todo o conteúdo de [`Codigo.gs`](Codigo.gs) e salve.

### 2. Configurar
1. No alto do editor, escolha a função **`configurar`** e clique em **Executar**.
2. Autorize o acesso com a sua conta. O Google pode avisar que o app não foi verificado, porque o script é seu e não passou por revisão. Nesse caso, clique em **Avançado** e depois em **Acessar (nome do projeto)**.
3. Confira a planilha: devem aparecer as abas **Nuvens** e **Palavras**.

Isso também agenda a limpeza, de hora em hora, das nuvens com mais de 24 horas.

### 3. Publicar
1. Clique em **Implantar > Nova implantação**.
2. Na engrenagem, escolha **App da Web**.
3. Em **Executar como**, escolha **Eu**.
4. Em **Quem pode acessar**, escolha **Qualquer pessoa** (não "Qualquer pessoa com Conta do Google").
5. Clique em **Implantar** e copie o endereço que termina em `/exec`.

Para testar, abra o endereço em uma janela anônima. Deve aparecer "O script da nuvem de palavras está funcionando."

Se a opção "Qualquer pessoa" não aparecer, o administrador da conta de escola ou empresa a bloqueou. Fale com ele ou use uma conta pessoal.

### 4. Ligar a página
No `index.html`, procure `const API_URL = '';` e cole o endereço entre as aspas:

```js
const API_URL = 'https://script.google.com/macros/s/SEU_CODIGO/exec';
```

Envie a mudança ao GitHub. A faixa amarela de demonstração some quando a ligação está feita.

## Os links

| Link | O que abre |
|---|---|
| `index.html` | Criar uma nuvem |
| `index.html?codigo=K7M4XP` | Enviar palavras |
| `index.html?codigo=K7M4XP&ver=nuvem` | Ver a nuvem |
| `index.html?codigo=K7M4XP#admin=...` | Gerenciar: apagar palavras, desfazer e encerrar |

O último é o link secreto. Quem o tiver pode gerenciar a nuvem.

## Como as palavras são contadas
- "Café", "cafe" e "CAFÉ!" são a mesma palavra, que cresce e ganha o selo 2x, 3x...
- Cada aparelho conta uma vez por palavra em cada frase. Quem limpar os dados do navegador consegue repetir.
- Uma palavra enviada nas duas frases vai para o centro, com as duas cores e a soma dos envios.

## Ajustes no `Codigo.gs`
No começo do arquivo ficam a duração, os limites e a lista `PALAVROES`. Depois de mudar o script, publique em **Implantar > Gerenciar implantações > Editar > Nova versão**. Assim o endereço continua o mesmo.

Para retirar uma palavra pela planilha, apague a linha dela na aba **Palavras**. Ela some da nuvem em cerca de um minuto.

## Limites
- O Google permite 30 execuções simultâneas por usuário. Se muita gente enviar no mesmo segundo, a página tenta de novo sozinha, e alguns envios demoram mais.
- Cada nuvem aceita até 3.000 envios e mostra na tela as 220 palavras mais enviadas.
- O filtro de palavrões é básico. Para turmas de crianças, acompanhe a nuvem pelo link secreto.

## Créditos
[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), de Kazuhiko Arase (licença MIT), e fonte [Gabarito](https://fonts.google.com/specimen/Gabarito) (licença SIL OFL). As duas estão dentro do `index.html`.
