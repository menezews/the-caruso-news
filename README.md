# The CARUSO News

Jornal mensal interno da CARUSO em formato de páginas, como um PDF interativo: uma capa e uma página para cada matéria. As páginas passam sozinhas, com tempo calculado para a leitura de cada uma. Na barra de baixo dá para voltar, pausar e avançar a qualquer momento.

É um site estático (só HTML, CSS e JavaScript), sem banco de dados e sem programa para instalar. Funciona no GitHub Pages e também abrindo o `index.html` direto no computador.

---

## Como funciona para quem lê

- **Capa** com o nome da edição, seguida de **uma página por matéria**: foto, manchete, linha de apoio, até 3 tópicos e, quando fizer sentido, um número em destaque.
- As páginas avançam sozinhas. A barra de progresso mostra quanto falta para a página atual acabar.
- **Botões:** voltar, pausar/continuar e avançar. Clicar em um tracinho da barra leva direto àquela página. No fim da edição, o botão do meio vira "recomeçar".
- **Clique na tela:** clicar na metade direita da página avança; na metade esquerda, volta (fora de botões e links). No computador, uma seta discreta mostra para onde o clique leva.
- O **autor e o cargo** aparecem discretamente na página de resumo, abaixo da linha de apoio.
- **Fotos ampliadas:** com a matéria inteira aberta, um botão pequeno no canto da foto abre a foto atual em tela cheia, com a biblioteca de todas as fotos da matéria embaixo (dá para trocar pelas miniaturas, pelas setas ou arrastando no celular).
- **Lupa nas fotos ampliadas:** no computador, o cursor vira uma lupinha quando passa sobre a foto; um clique liga a lupa (um círculo com contorno branco e leve distorção de lente), que acompanha o mouse, e outro clique desliga. Com a lupa ligada, a rodinha do mouse aumenta ou diminui o zoom. Trocar de foto ou fechar a galeria desliga a lupa. No celular, toque e segure a foto por um instante e arraste o dedo; a lupa aparece logo acima do dedo. Um aviso discreto explica isso na primeira vez que a galeria abre. Funciona sozinha em todas as matérias e edições, sem configurar nada.
- **Ler matéria inteira** abre o texto completo. A foto fica parada, só o texto rola, e a apresentação espera a pessoa terminar de ler.
- **Várias fotos por matéria**, trocando sozinhas com fade.
- **Edições:** o botão no canto direito da barra lista todas as edições publicadas.
- No computador a página aparece no formato paisagem; no celular e no tablet em pé, ocupa a tela inteira no formato retrato.
- Atalhos: setas ← → do teclado trocam de página, a barra de espaço pausa; no celular, dá para arrastar para os lados.
- Cada página tem seu próprio link (ex.: `.../#/2026-11/corredor-ecologico`), que pode ser enviado por e-mail ou WhatsApp.

---

## O que tem em cada pasta

```
caruso-news/
├── index.html            ← página do jornal (não precisa mexer)
├── config.js             ← textos da capa, tempos e contatos
├── edicoes/
│   ├── edicoes.js        ← LISTA de edições (a mais recente primeiro)
│   ├── 2026-12-1/
│   │   ├── edicao.js     ← matérias da edição 26 (início de dezembro)
│   │   └── fotos/
│   └── 2026-11/
│       ├── edicao.js     ← matérias da edição 25 (novembro)
│       └── fotos/
└── assets/               ← visual: estilos, script, fontes e logos
```

No dia a dia você só mexe em **`edicoes/`** (e, de vez em quando, no `config.js`).

---

## Publicar no GitHub Pages (pelo navegador, sem programar)

1. No GitHub, clique em **New repository**. Dê um nome (ex.: `caruso-news`) e deixe como **Public**.
2. Na página do repositório, clique em **Add file → Upload files** e arraste **todo o conteúdo** desta pasta (o `index.html` precisa ficar na raiz, não dentro de uma subpasta). Clique em **Commit changes**.
3. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch **main** e pasta **/ (root)**. Salve.
4. Em um ou dois minutos o endereço aparece no topo dessa mesma página, no formato `https://SEU-USUARIO.github.io/caruso-news/`.

Para atualizar, suba os arquivos novos ou alterados do mesmo jeito. O GitHub pode levar alguns minutos para mostrar a mudança.

---

## Publicar uma nova edição

A partir de dezembro de 2026 são duas edições por mês. A pasta de cada edição tem o formato `AAAA-MM-N`, com `N` = 1 para a edição do início do mês e 2 para a do fim do mês (ex.: `edicoes/2026-12-1` e `edicoes/2026-12-2`).

1. **Copie** a pasta de uma edição existente e renomeie para a edição nova (ex.: `edicoes/2026-12-2`).
2. Troque as fotos da pasta `fotos/`.
3. Abra o `edicao.js` da pasta nova, troque o `id` para o nome da pasta (ex.: `id: "2026-12-2"`) e edite as matérias.
4. Abra `edicoes/edicoes.js` e adicione uma linha **no topo** da lista:
   ```js
   { id: "2026-12-2", numero: 27, nome: "Fim de dezembro de 2026" },
   ```
5. Suba a pasta nova e o `edicoes.js` para o GitHub.

A edição do topo da lista é a que abre primeiro. O mês que aparece no cabeçalho das páginas ("DEZ 2026") sai automaticamente do nome da pasta. As páginas extras (aniversariantes, nossos números, despedidas, vendas e dicas) só aparecem na edição que tiver esses blocos no `edicao.js`.

---

## Como escrever uma matéria

Dentro de `materias: [ ... ]`, cada matéria é um bloco entre chaves `{ }`, separado do próximo por vírgula. **Cada matéria vira uma página, na ordem da lista.** A capa é criada sozinha.

```js
{
  slug: "corredor-ecologico",            // aparece no link; sem acentos nem espaços (opcional)
  titulo: "Novo corredor ecológico protege 1.200 hectares",
  resumo: "Consultoria técnica e escuta ativa conectam comunidades, empresas e conservação.",
  topicos: [
    "Diagnóstico de fauna e flora em campo",
    "Conexão de três fragmentos de Mata Atlântica",
    "Monitoramento participativo com comunidades locais"
  ],
  indicador: { valor: "1.200", texto: "hectares conectados" },   // opcional
  fotos: [
    { arquivo: "fotos/corredor-1.jpg", legenda: "Trecho do corredor visto do alto.", credito: "Fulano de Tal" },
    { arquivo: "fotos/corredor-2.jpg", foco: "top" }
  ],
  autor: "Claiton Machado",               // opcional
  funcao: "Resgatista de fauna",          // opcional
  projeto: "NEO PBA VDI 1B",              // opcional
  // dois ou mais autores: use "autores" no lugar de autor/funcao
  // autores: [{ nome: "Fulana", funcao: "Analista Ambiental" }, { nome: "Beltrana", funcao: "Supervisora Ambiental" }],
  video: "https://www.instagram.com/p/...", // opcional: mostra o botão "Assistir vídeo"
  tempo: 25,                              // opcional: segundos na tela
  texto: `
Primeiro parágrafo da matéria completa.

Segundo parágrafo. Deixe uma linha em branco entre parágrafos.

## Intertítulo

> Uma frase em destaque.

- Item de lista com **negrito**, *itálico* e [um link](https://exemplo.com)
`
},
```

**Para a página ficar bonita:**
- Manchete de até ~70 caracteres; linha de apoio de uma ou duas linhas. Manchetes mais longas ficam com letra menor, e páginas com muito conteúdo são compactadas automaticamente para caber na tela.
- Até **3 tópicos**, curtos (uma linha cada).
- `indicador`: número curto (`"42%"`, `"1.200"`, `"24h"`). Ele "conta" do zero até o valor quando a página aparece.
- Sem `texto`, o botão "Ler matéria inteira" não aparece. Assim dá para fazer páginas só de chamada, como um aviso (ex.: férias coletivas).
- `confete: true` faz cair alguns confetes devagar do topo da página, só na faixa da linha do cabeçalho. Eles podem passar pelo cabeçalho, mas somem com fade antes de chegar perto do título e do subtítulo, sem encostar em nenhuma letra (bom para avisos festivos, como as férias coletivas). Para quem configurou o aparelho para reduzir animações, o confete não aparece.
- `noFimDaEdicao: true` leva a matéria para o fim da edição, depois das páginas extras (vira a última página). Bom para avisos de encerramento, como as férias coletivas.
- Com `video`, aparece o botão "Assistir vídeo" ao lado do "Ler matéria inteira" e no fim da matéria inteira. O link abre em outra aba (Instagram, YouTube ou qualquer endereço).

### Quadros (seções fixas, como o Café Social)

Matérias com o campo `quadro` ganham um visual próprio: painel de texto azul-escuro, o nome do quadro com o ícone de xícara acima da manchete e um filete azul entre a foto e o texto. Tudo o mais funciona igual.

```js
{
  quadro: "Café Social",        // nome do quadro; use o mesmo em todas as matérias dele
  aberturaQuadro: true,         // só na primeira página do quadro: nome em destaque e "Nesta edição da coluna" acima dos tópicos
  titulo: "Conhecimento compartilhado, olhar ampliado",
  ...
}
```

As matérias do quadro devem vir em sequência na lista, logo depois da página de abertura.

### Depoimentos (ex.: amigo secreto)

Um bloco `depoimentos` cria uma página no visual das matérias: fotos trocando sozinhas (com o botão de ampliar no canto, que abre a galeria) e o texto inteiro no próprio slide, sem "Ler matéria inteira". O botão "Veja o que o pessoal achou!" abre as frases do pessoal no lugar do texto, escritas letra a letra.

```js
  depoimentos: {
    slug: "amigo-secreto",
    depoisDaMateria: 3,                         // opcional: entra logo depois da 3ª matéria (sem isso, depois de todas)
    titulo: "Teve amigo secreto na CARUSO!",
    autor: "Nome Sobrenome", funcao: "Cargo",   // opcional: "Por ..." abaixo do título
    natal: true,                                // opcional: enfeites de Natal pendurados no alto da foto
    texto: `Primeiro parágrafo.

Segundo parágrafo (linha em branco entre eles).`,
    botao: "Veja o que o pessoal achou!",      // opcional
    tempoFoto: 4,                               // opcional: segundos de cada foto
    fotos: [ { arquivo: "fotos/amigo-1.jpg", ajuste: "inteira" }, "fotos/amigo-2.jpg" ],
    itens: [
      { texto: "Frase mais longa...", autor: "Nome" },   // a primeira ganha mais espaço
      { texto: "Outra frase...", autor: "Nome" }
    ]
  }
```

- No computador o texto fica em duas colunas, com a letra do maior tamanho que cabe. No celular, se não couber, o texto rola.
- As frases aparecem uma de cada vez, na ordem da lista, cada uma no seu lugar, e ficam todas na tela. Meio segundo depois de uma terminar, começa a próxima. Coloque a mais longa primeiro. Enquanto as frases estão abertas, a apresentação espera.
- O link direto da página é `.../#/AAAA-MM/amigo-secreto` (o `slug`).

### Aniversariantes do mês

Depois da lista de matérias, o `edicao.js` pode ter um bloco `aniversariantes`. Ele vira a última página da edição, com a foto redonda, o nome e o dia/mês de cada pessoa (até 6 cabem bem na tela).

```js
  materias: [ ... ],

  aniversariantes: {
    titulo: "Aniversariantes de novembro",
    pessoas: [
      { nome: "Nome Sobrenome", data: "13/11", foto: "fotos/aniv-nome.jpg" }
    ]
  }
```

- Use fotos quadradas, com o rosto centralizado (ex.: 480 × 480 px). Sem foto, aparecem as iniciais da pessoa.
- Coloque só dia e mês, sem o ano de nascimento.
- O link direto da página é `.../#/AAAA-MM/aniversariantes`.

### Nossos números

Um bloco `numeros` (depois de `aniversariantes`) cria a página "Nossos números", com fundo azul e os números contando do zero quando a página aparece.

```js
  numeros: {
    titulo: "Nossos números",
    destaque: {                                   // número principal
      valor: "166", texto: "consultores no total",
      partes: [                                   // opcional: viram a barra dividida
        { valor: "82", texto: "consultores internos na sede" },
        { valor: "84", texto: "consultores internos em obra" }
      ]
    },
    itens: [                                      // outros números, ao lado
      { valor: "70", texto: "projetos em andamento" }
    ]
  }
```

O link direto da página é `.../#/AAAA-MM/nossos-numeros`.

### Despedidas

Um bloco `despedidas` cria uma página de agradecimento a quem saiu da empresa, com o mesmo fundo azul de "Nossos números": foto redonda e nome de cada pessoa (até 8 cabem bem na tela).

```js
  despedidas: {
    titulo: "Despedidas",
    texto: "Agradecemos a cada um pela dedicação e pelas contribuições ao Grupo CARUSO. Desejamos muito sucesso nos próximos caminhos!",
    pessoas: [
      { nome: "Nome Sobrenome", foto: "fotos/desp-nome.jpg" }
    ]
  }
```

As fotos seguem a mesma regra dos aniversariantes (quadradas, rosto no centro). O link direto da página é `.../#/AAAA-MM/despedidas`.

### Vendas do mês

Um bloco `vendas` cria a página "Vendas do mês", com o mesmo fundo azul de "Nossos números". Cada venda mostra "CLIENTE × CARUSO" em destaque e a descrição embaixo.

```js
  vendas: {
    titulo: "Vendas do mês",
    itens: [
      { cliente: "AXIA", descricao: "Descrição do contrato." }
    ]
  }
```

O "× CARUSO" é colocado automaticamente. O link direto da página é `.../#/AAAA-MM/vendas-do-mes`.

Com `juntoComDespedidas: true` no bloco `vendas`, despedidas e vendas dividem uma página só (link `.../#/AAAA-MM/despedidas-e-vendas`).

### Dicas culturais

Um bloco `dicas` cria a página "Nem tudo é trabalho...", com as capas lado a lado. Clicar em uma indicação abre uma janela com a capa grande e o texto completo, e a apresentação espera a pessoa fechar.

```js
  dicas: {
    titulo: "Nem tudo é trabalho...",
    autor: "Andréia Carvalho", funcao: "Cientista Social",
    introducao: "Texto curto de abertura.",
    fechamento: "Frase final (aparece na página no computador e no fim da última indicação).",
    itens: [
      { tipo: "Para ler", titulo: "Nome do livro", meta: "Autora | 2006", capa: "fotos/dica-livro.jpg",
        texto: `Texto completo da indicação.` }
    ]
  }
```

- Até 3 indicações cabem bem. As capas mantêm o formato original (livro, disco ou cartaz).
- O link direto da página é `.../#/AAAA-MM/dicas-culturais`.
- A ordem das páginas extras no fim da edição é: depoimentos (ou logo depois da matéria indicada em `depoisDaMateria`), aniversariantes, nossos números, despedidas, vendas do mês e dicas culturais. Matérias com `noFimDaEdicao: true` vêm depois de todas elas.

**Cuidados que evitam erro:**
- Textos entre aspas `"..."` não podem conter aspas duplas. Use aspas curvas (“ ”) ou simples (').
- O `texto` fica entre crases `` ` `` e pode ter quebras de linha, aspas e apóstrofos (só não use crase dentro dele).
- Não esqueça a vírgula entre uma matéria e outra, e entre os itens das listas.
- Se algo estiver errado, o jornal mostra uma mensagem dizendo qual arquivo não abriu.

### Fotos

- Quantas quiser por matéria; elas trocam sozinhas com fade e um leve zoom.
- Ritmo diferente numa matéria só: `tempoFoto: 2` (segundos de cada foto naquela matéria) e `transicaoFotos: "corte"` (troca seca entre as fotos, sem fade, com um zoom mais rápido). Os dois ficam no bloco da matéria, fora da lista `fotos` (ex.: a chamada das férias coletivas da edição 26).
- `ajuste: "inteira"` mostra a foto inteira, sem corte, sobre um fundo desfocado da própria foto. Bom para fotos largas, como fotos de grupo.
- **Trechos de vídeo** entram na mesma lista: `{ video: "fotos/festa-video-1.mp4", tempo: 7 }`. Eles tocam sem som no lugar da foto, pelo tempo indicado (em segundos), e na foto ampliada aparecem com controles, para ligar o som. A capa do vídeo é a imagem de mesmo nome em `.jpg` (ex.: `festa-video-1.jpg`), que também aparece nas miniaturas com um sinal de play. Prefira trechos curtos (5 a 10 segundos), em MP4, com até ~1,5 MB cada. `foco` e `focoCelular` funcionam igual às fotos.
- `legenda` (opcional) aparece sobre a foto quando a matéria inteira está aberta. Prefira legendas curtas (uma ou duas linhas).
- `descricao` (opcional) é um texto mais longo sobre a foto, mostrado só quando a pessoa amplia a foto. Bom para fichas de obras de arte.
- `credito` (opcional) aparece sempre sobre a foto, no formato "Foto: …".
- Autor, função e projeto aparecem na abertura da matéria inteira.
- As fotos são cortadas para preencher o quadro (vertical no computador, horizontal no celular). Use `foco` para dizer o que não pode ser cortado: `"top"`, `"bottom"`, `"left"`, `"right"` ou porcentagens como `"50% 30%"`.
- Enquadramento só no celular (o computador não muda): `focoCelular` (mesmo formato do `foco`), `ajusteCelular: "inteira"` (foto inteira sobre fundo desfocado) ou `mostrarCelular: "0% 50%"` (mostra só a faixa da foto entre essas alturas, de cima para baixo).
- Tamanho recomendado: **1600 px no lado maior**, em JPG, até ~400 KB cada.
- Use nomes de arquivo sem espaços e sem acentos. No GitHub, maiúsculas e minúsculas fazem diferença: `Foto.JPG` não é o mesmo que `foto.jpg`.

---

## Tempos e textos da capa (`config.js`)

- `capa`: rótulo, subtítulo e frase da capa. Uma edição pode trocar só para ela, com um campo `capa` no `edicao.js`.
- `tempoCapa`: segundos que a capa fica na tela (padrão 8).
- `palavrasPorMinuto`: velocidade de leitura usada para calcular o tempo de cada matéria (padrão 180). Diminua para deixar as páginas mais tempo na tela.
- `tempoMinimo` / `tempoMaximo`: limites do tempo de cada matéria, em segundos.
- `tempoFoto`: segundos de cada foto antes de passar para a próxima.
- `email`, `site`, `linkedin`, `instagram`: aparecem na lista de edições quando preenchidos.

Com os valores padrão, uma página com manchete, apoio, 3 tópicos e indicador fica cerca de 20 segundos na tela.

---

## Contador de visualizações (planilha Google)

O jornal pode registrar as visualizações numa planilha do Google que só você acessa. O envio vai para um script do Google (script.google.com), e não para um serviço de estatística, então os bloqueadores de anúncio normalmente não impedem a contagem.

**O que fica registrado** (uma linha por acontecimento, na aba *Registros*):
- *Abertura*: alguém abriu o jornal.
- *Página*: uma página apareceu na tela (capa, cada matéria e as páginas extras). As páginas que passam sozinhas também contam, mas só enquanto a aba está visível.
- *Matéria inteira*: alguém abriu "Ler matéria inteira".
- *Vídeo*: clique em "Assistir vídeo".
- *Dica cultural*: alguém abriu uma das dicas.
- *Fim da edição*: a apresentação chegou ao fim.

Cada acontecimento conta uma vez por visita (recarregar a página conta de novo). Junto vai o dispositivo (celular, tablet ou computador), a origem e um código aleatório guardado no navegador, que serve só para estimar quantas pessoas diferentes leram. Não vai nome, e-mail nem endereço IP.

A aba *Resumo* é um painel com a identidade do jornal: cartões com os números principais (leitores, aberturas, páginas vistas, quem leu matéria inteira, quem chegou ao fim, vídeos e dicas), gráfico de leitores por dia, ranking das matérias com o alcance de cada uma, dispositivo e origem do link em gráficos, vídeos e dicas e um comparativo entre edições. No topo há uma lista para escolher a edição: o painel abre sempre na mais recente, e a edição escolhida à mão fica até sair uma edição nova.

**Como instalar (uma vez só):**
1. No Google Drive, crie uma planilha nova (ex.: "CARUSO News – Visualizações").
2. Na planilha, abra **Extensões → Apps Script**. Apague o código que aparece, cole todo o conteúdo do arquivo `CARUSO-News-contador.gs` e clique em **Salvar**.
3. Na barra de cima, escolha a função **configurar** e clique em **Executar**. O Google pede autorização: escolha sua conta. Se aparecer "O Google não verificou este app", clique em **Avançado → Acessar** (é o seu próprio script). A planilha ganha as abas *Resumo* e *Registros*.
4. Clique em **Implantar → Nova implantação**, escolha o tipo **App da Web**, com *Executar como:* **Eu** e *Quem pode acessar:* **Qualquer pessoa**. Clique em **Implantar** e copie o **URL do app da Web** (termina em `/exec`).
5. No `config.js`, cole o endereço no campo `contador`, entre aspas, e suba o `config.js` para o GitHub (o endereço atual já está no `config.js`):
   ```js
   contador: "https://script.google.com/macros/s/.../exec",
   ```
6. Para testar, abra o jornal pelo endereço do GitHub, passe algumas páginas e feche a aba. Em até um minuto aparecem linhas na aba *Registros*.

**No dia a dia:**
- O painel se atualiza sempre que você abre a planilha, quando troca a edição na lista do topo ou pelo menu **CARUSO News → Atualizar painel agora**.
- Para não contar as suas próprias visitas, abra o jornal uma vez com `?naocontar` no fim do endereço (ex.: `https://usuario.github.io/caruso-news/?naocontar`). Isso vale para aquele navegador. Para voltar a contar, use `?contar`.
- Para saber de onde as pessoas vieram, divulgue links diferentes em cada canal:
  - no e-mail: `https://SEU-USUARIO.github.io/caruso-news/?origem=email`
  - no WhatsApp: `https://SEU-USUARIO.github.io/caruso-news/?origem=whatsapp`

  No painel, eles aparecem como "E-mail" e "WhatsApp". Quem chega sem essa marcação aparece como "Direto". Para um link direto a uma matéria, a marcação vem antes do `#` (ex.: `.../caruso-news/?origem=whatsapp#/2026-12/nome-da-materia`).
- Só são contadas as visitas feitas nos endereços de `contadorSites` (padrão: `github.io`). Testes abrindo o `index.html` no computador não contam. Se o jornal ganhar um domínio próprio, acrescente-o à lista.
- Se você trocar o código do script: cole o código novo, salve, execute **configurar** de novo e publique em **Implantar → Gerenciar implantações → editar (lápis) → Versão: Nova versão → Implantar**. O endereço continua o mesmo, e os registros já gravados não se perdem.
- Contas Google de empresa podem não permitir a opção "Qualquer pessoa". Nesse caso, use uma conta Gmail pessoal ou peça liberação ao TI.
- A contagem não é perfeita: firewalls de empresa ou bloqueadores muito agressivos ainda podem barrar o envio, e quem limpa os dados do navegador vira um "leitor novo".

---

## Testar no computador

Dê dois cliques no `index.html`. O jornal abre no navegador do mesmo jeito que vai ficar no GitHub.

## Detalhes

- Para quem configurou o computador ou o celular para reduzir animações, os movimentos viram fades simples (as páginas continuam avançando e podem ser pausadas).
- Fontes incluídas: DM Serif Display e Manrope, ambas com licença livre (SIL Open Font License, arquivos em `assets/fonts/`).
