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
│   └── 2026-11/
│       ├── edicao.js     ← matérias da edição de novembro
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

1. **Copie** a pasta de uma edição existente (ex.: `edicoes/2026-11`) e renomeie para o mês novo, no formato `AAAA-MM` (ex.: `edicoes/2026-12`).
2. Troque as fotos da pasta `fotos/`.
3. Abra o `edicao.js` da pasta nova, troque o `id` para o nome da pasta (ex.: `id: "2026-12"`) e edite as matérias.
4. Abra `edicoes/edicoes.js` e adicione uma linha **no topo** da lista:
   ```js
   { id: "2026-12", numero: 3, nome: "Dezembro de 2026" },
   ```
5. Suba a pasta nova e o `edicoes.js` para o GitHub.

A edição do topo da lista é a que abre primeiro. O mês que aparece no cabeçalho das páginas ("NOV 2026") sai automaticamente do nome da pasta.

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
- Sem `texto`, o botão "Ler matéria inteira" não aparece.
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
- A ordem das páginas extras no fim da edição é: aniversariantes, nossos números, despedidas, vendas do mês e dicas culturais.

**Cuidados que evitam erro:**
- Textos entre aspas `"..."` não podem conter aspas duplas. Use aspas curvas (“ ”) ou simples (').
- O `texto` fica entre crases `` ` `` e pode ter quebras de linha, aspas e apóstrofos (só não use crase dentro dele).
- Não esqueça a vírgula entre uma matéria e outra, e entre os itens das listas.
- Se algo estiver errado, o jornal mostra uma mensagem dizendo qual arquivo não abriu.

### Fotos

- Quantas quiser por matéria; elas trocam sozinhas com fade e um leve zoom.
- `ajuste: "inteira"` mostra a foto inteira, sem corte, sobre um fundo desfocado da própria foto. Bom para fotos largas, como fotos de grupo.
- `legenda` (opcional) aparece sobre a foto quando a matéria inteira está aberta. Prefira legendas curtas (uma ou duas linhas).
- `descricao` (opcional) é um texto mais longo sobre a foto, mostrado só quando a pessoa amplia a foto. Bom para fichas de obras de arte.
- `credito` (opcional) aparece sempre sobre a foto, no formato "Foto: …".
- Autor, função e projeto aparecem na abertura da matéria inteira.
- As fotos são cortadas para preencher o quadro (vertical no computador, horizontal no celular). Use `foco` para dizer o que não pode ser cortado: `"top"`, `"bottom"`, `"left"`, `"right"` ou porcentagens como `"50% 30%"`.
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

## Testar no computador

Dê dois cliques no `index.html`. O jornal abre no navegador do mesmo jeito que vai ficar no GitHub.

## Detalhes

- Para quem configurou o computador ou o celular para reduzir animações, os movimentos viram fades simples (as páginas continuam avançando e podem ser pausadas).
- Fontes incluídas: DM Serif Display e Manrope, ambas com licença livre (SIL Open Font License, arquivos em `assets/fonts/`).
