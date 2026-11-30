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

  // Contatos (aparecem na lista de edições; deixe "" para esconder)
  email: "",          // ex.: "comunicacao@seudominio.com.br"
  site: "",           // ex.: "https://www.seudominio.com.br"
  linkedin: "",
  instagram: ""
};
