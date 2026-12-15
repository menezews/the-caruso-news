/*
 * THE CARUSO NEWS — Edição 27 · Final de dezembro de 2026
 * =======================================================
 * EM PREPARAÇÃO: esta edição ainda não aparece no site. Para publicar, adicione
 *   { id: "2026-12-2", numero: 27, nome: "Final de dezembro de 2026" }
 * no topo da lista em edicoes/edicoes.js.
 *
 * COMO EDITAR
 *  - Cada matéria vira uma página, na ordem desta lista. A capa é criada sozinha.
 *  - titulo     → manchete da página
 *  - resumo     → linha de apoio abaixo do título
 *  - topicos    → até 3 itens curtos (aparecem como 01, 02, 03)
 *  - indicador  → número em destaque no canto da página (opcional)
 *  - autor, funcao, projeto → aparecem na abertura da matéria inteira (opcionais)
 *  - video      → link de um vídeo; mostra o botão "Assistir vídeo" (opcional)
 *  - fotos      → quantas quiser; trocam sozinhas com fade.
 *                 legenda: aparece sobre a foto quando a matéria inteira está aberta
 *                 descricao: (opcional) texto mais longo, mostrado só na foto ampliada
 *                 focoCelular / ajusteCelular / mostrarCelular: enquadramento só no celular
 *                 credito: aparece sempre, como "Foto: ..."
 *                 foco:    parte da foto a priorizar no corte ("top", "left", "30% 50%"...)
 *                 ajuste: "inteira" → mostra a foto inteira, sem corte (bom para fotos
 *                          largas, como fotos de grupo), sobre um fundo desfocado
 *  - texto      → matéria inteira (botão "Ler matéria inteira"), entre crases (`).
 *                 Linha em branco separa parágrafos.  ## Intertítulo   > Citação   - Lista
 *  - tempo      → (opcional) segundos que a página fica na tela.
 */
CARUSO.registrarEdicao({
  id: "2026-12-2",

  materias: [
    /* Férias coletivas (só a página de chamada, sem matéria inteira).
       Guardada da edição 26 exatamente como estava. */
    {
      slug: "ferias-coletivas",
      titulo: "Pode separar o chapéu de sol: vêm aí as férias coletivas!",
      resumo: "A CARUSO vai fazer uma pausa no fim de ano para todo mundo descansar, curtir quem ama e voltar com as energias lá em cima em 2027.",
      topicos: [
        "Último dia de trabalho: quarta-feira, 23 de dezembro",
        "Volta às atividades: segunda-feira, 4 de janeiro",
        "Até lá, a única meta é desligar e recarregar as baterias"
      ],
      indicador: { valor: "11", texto: "dias para descansar e aproveitar" },
      confete: true,             // confete caindo devagar em volta do título
      transicaoFotos: "corte",   // troca seca entre as fotos, com zoom mais rápido
      tempoFoto: 2,              // segundos por foto
      fotos: [
        { arquivo: "fotos/ferias-2.jpg", legenda: "Modo férias: óculos cor-de-rosa e bebida gelada.", foco: "50% 40%", focoCelular: "50% 36%" },
        { arquivo: "fotos/ferias-1.jpg", legenda: "Modo férias: picolé e palavras cruzadas.", foco: "50% 50%", focoCelular: "50% 8%" },
        { arquivo: "fotos/ferias-4.jpg", legenda: "Modo férias: tutto passa.", foco: "50% 45%", focoCelular: "50% 24%" },
        { arquivo: "fotos/ferias-3.jpg", legenda: "Modo férias: bambolê no parque.", foco: "50% 45%", focoCelular: "50% 21%" }
      ]
    }
  ]
});
