/*
 * THE CARUSO NEWS — configurações gerais
 * --------------------------------------
 * Valores padrão usados em todas as edições. Uma edição pode trocar os textos
 * da capa no próprio edicao.js (campo "capa").
 */
var CARUSO_CONFIG = {
  // Textos da capa
  capa: {
    rotulo: "Comunicação interna",
    subtitulo: "",              // deixe "" para não mostrar
    frase: "Impacto positivo começa com informação."
  },

  // Tempo de cada página
  tempoCapa: 8,              // segundos que a capa fica na tela
  palavrasPorMinuto: 180,    // velocidade de leitura usada para calcular o tempo das matérias
  tempoMinimo: 12,           // nenhuma matéria fica menos que isso (segundos)
  tempoMaximo: 45,           // nem mais que isso (segundos)

  // Tempo (em segundos) de cada foto antes de passar para a próxima, dentro da mesma matéria
  tempoFoto: 6,

  // Contador de visualizações (planilha Google; veja "Contador de visualizações" no README)
  contador: "https://script.google.com/macros/s/AKfycbzqI95a1edzPgpZa8DzGXbNM9-pWo52YJlm2o4bExqt3gPkCbdQneZgN2bm0nLzKsxq_w/exec",  // "" desliga
  contadorSites: ["github.io"], // só conta visitas feitas nestes endereços (não conta testes no computador)

  // Contatos (aparecem na lista de edições; deixe "" para esconder)
  email: "",          // ex.: "comunicacao@seudominio.com.br"
  site: "",           // ex.: "https://www.seudominio.com.br"
  linkedin: "",
  instagram: ""
};
