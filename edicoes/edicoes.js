/*
 * LISTA DE EDIÇÕES DO THE CARUSO NEWS
 * -------------------------------
 * A edição mais recente vem PRIMEIRO. Ela é a que abre na página inicial.
 *
 * Para publicar uma nova edição:
 *   1. Crie a pasta  edicoes/AAAA-MM-N/  (N = 1 para a edição do início do mês,
 *      2 para a do fim do mês; ex.: edicoes/2026-12-1/)
 *   2. Coloque dentro dela o arquivo edicao.js e a pasta fotos/
 *      (dica: copie uma edição existente e edite)
 *   3. Adicione uma linha no TOPO da lista abaixo.
 *
 *   id     → nome da pasta da edição
 *   numero → número da edição
 *   nome   → como a edição aparece no site
 */
var CARUSO_EDICOES = [
  { id: "2026-12-2", numero: 27, nome: "Dezembro 2026 | 2ª edição" },
  { id: "2026-12-1", numero: 26, nome: "Dezembro 2026 | 1ª edição" },
  { id: "2026-11", numero: 25, nome: "Novembro de 2026" }
];
