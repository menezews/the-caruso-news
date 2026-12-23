/*
 * THE CARUSO NEWS — Edição 27 · Dezembro 2026 | 2ª edição
 * =======================================================
 *
 * COMO EDITAR
 *  - Cada matéria vira uma página, na ordem desta lista. A capa é criada sozinha.
 *  - titulo     → manchete da página
 *  - resumo     → linha de apoio abaixo do título
 *  - topicos    → até 3 itens curtos (aparecem como 01, 02, 03)
 *  - indicador  → número em destaque no canto da página (opcional)
 *  - autor, funcao, projeto → aparecem na abertura da matéria inteira (opcionais)
 *  - autores    → para mais de um autor: [{ nome: "...", funcao: "..." }, { ... }]
 *  - video      → link de um vídeo; mostra o botão "Assistir vídeo" (opcional)
 *  - fotos      → quantas quiser; trocam sozinhas com fade.
 *                 legenda: aparece sobre a foto quando a matéria inteira está aberta
 *                 descricao: (opcional) texto mais longo, mostrado só na foto ampliada
 *                 focoCelular / ajusteCelular / mostrarCelular: enquadramento só no celular
 *                 credito: aparece sempre, como "Foto: ..."
 *                 foco:    parte da foto a priorizar no corte ("top", "left", "30% 50%"...)
 *                 ajuste: "inteira" → mostra a foto inteira, sem corte (bom para fotos
 *                          largas, como fotos de grupo), sobre um fundo desfocado
 *                 trecho de vídeo: { video: "fotos/x.mp4", tempo: 7 } (capa = x.jpg)
 *  - texto      → matéria inteira (botão "Ler matéria inteira"), entre crases (`).
 *                 Linha em branco separa parágrafos.  ## Intertítulo   > Citação   - Lista
 *  - tempo      → (opcional) segundos que a página fica na tela.
 */
CARUSO.registrarEdicao({
  id: "2026-12-2",

  materias: [
    /* Matéria 01 */
    {
      slug: "caminho-da-energia-ate-ilhabela",
      titulo: "Pelo ar, pela terra e pelo mar: o caminho da energia até Ilhabela - SP",
      resumo: "Com as obras da nova subestação e do ramal de 138 kV chegando ao fim, a SEACARUSO faz o balanço de mais de um ano de acompanhamento ambiental.",
      topicos: [
        "Linha dividida em três trechos: aéreo, subterrâneo e subaquático",
        "Cabos lançados no mar sem nenhum avistamento de baleias, golfinhos ou tartarugas",
        "Vistoria da CETESB terminou sem pontos de atenção"
      ],
      indicador: { valor: "7", texto: "torres montadas na encosta de São Sebastião" },
      autores: [
        { nome: "Gabriela Freire", funcao: "Analista Ambiental" },
        { nome: "Ana Beatriz Cipriano", funcao: "Supervisora Ambiental" }
      ],
      fotos: [
        { arquivo: "fotos/ilhabela-1.jpg", legenda: "Torre do trecho aéreo em São Sebastião, com Ilhabela ao fundo.", foco: "58% 45%", focoCelular: "50% 30%" },
        { arquivo: "fotos/ilhabela-2.jpg", legenda: "Os três trechos da linha, do continente até a Subestação Ilhabela 01.", ajuste: "inteira", ajusteCelular: "inteira" },
        { arquivo: "fotos/ilhabela-3.jpg", legenda: "Começo das obras em Ilhabela, em novembro de 2025.", foco: "62% 62%", focoCelular: "50% 74%" },
        { arquivo: "fotos/ilhabela-4.jpg", legenda: "Torres na encosta, já com os sinalizadores para as aves.", foco: "40% 45%", focoCelular: "50% 30%" },
        { arquivo: "fotos/ilhabela-5.jpg", legenda: "Balsa lança os cabos subaquáticos no canal de São Sebastião, em agosto.", foco: "50% 60%", focoCelular: "50% 62%" },
        { arquivo: "fotos/ilhabela-6.jpg", legenda: "A balsa vista de cima, com as bobinas dos cabos.", foco: "51% 50%", focoCelular: "50% 50%" },
        { arquivo: "fotos/ilhabela-7.jpg", legenda: "Trabalho no mar, na etapa de enterrar os cabos no leito do canal.", foco: "30% 40%", focoCelular: "50% 25%" },
        { arquivo: "fotos/ilhabela-8.jpg", legenda: "A Subestação 138 kV Ilhabela 01, na reta final das obras.", foco: "35% 40%", focoCelular: "50% 40%" },
        { arquivo: "fotos/ilhabela-9.jpg", legenda: "Equipe reunida durante a vistoria técnica da CETESB, em dezembro.", ajuste: "inteira", focoCelular: "45% 72%" }
      ],
      texto: `
Como se leva mais energia a uma ilha? Em Ilhabela, no litoral norte de São Paulo, a resposta passou por torres, perfurações e cabos lançados no fundo do mar. A implantação da Subestação 138 kV Ilhabela 01 e do Ramal 138 kV, empreendimento da Neoenergia, começou em outubro de 2025 e chega à reta final em dezembro de 2026. Durante todo esse percurso, a SEACARUSO esteve em campo e no escritório, cuidando do acompanhamento ambiental da obra.

### Uma obra, três caminhos

O projeto teve como objetivo ampliar a capacidade de abastecimento de energia da ilha. Para isso, a linha foi dividida em três trechos: aéreo, subterrâneo e subaquático. Cada um com suas peculiaridades.

O papel da nossa equipe foi acompanhar as exigências da Licença de Instalação emitida pela CETESB e os programas ambientais da obra. Na prática, isso significou monitorar água, sedimentos, ruído, erosão, resíduos, fauna e flora, além de manter o diálogo com as empreiteiras, a Neoenergia, o órgão ambiental e a população lindeira.

### Por baixo das ruas

Em dezembro de 2025, começaram as perfurações em Ilhabela. Com o método não destrutivo, os dutos avançaram por baixo das vias. Em São Sebastião, a mesma técnica levou os dutos até o poste 7, ponto em que a linha deixa o subsolo e se torna aérea.

Nas duas margens do canal foram construídas as caixas de emenda, onde os cabos subterrâneos encontram os subaquáticos. Na de Ilhabela, o solo com muita água exigiu escavar e escorar aos poucos, com acompanhamento arqueológico.

### Sete torres na encosta

Em São Sebastião, o trecho aéreo ganhou ritmo a partir de abril de 2026, com as primeiras fundações. A montagem das sete torres terminou em setembro, e em outubro os cabos chegaram ao poste 7. Em novembro e dezembro, os vãos receberam dispositivos anticolisão para as aves. No terreno inclinado, a chuva pediu atenção constante aos taludes e à drenagem.

### Agosto, o mês do mar

O momento mais aguardado veio em agosto de 2026, com o lançamento dos cabos subaquáticos. As atividades no mar estavam suspensas desde maio, por conta da temporada de cetáceos na região, e voltaram a ser liberadas apenas em agosto. Os navegantes foram avisados com antecedência, através de ações promovidas pelo Programa de Comunicação Social. De 1º a 16 de agosto, uma balsa lançou os cabos através do canal. Um observador a bordo e um drone no ar procuravam animais marinhos todos os dias, e a equipe estava instruída a parar a operação se algum animal se aproximasse.

A segunda etapa foi enterrar os cabos no leito do canal, a cerca de um metro de profundidade no solo. Ao longo da operação, nenhum avistamento de baleias, golfinhos ou tartarugas foi registrado. Em outubro, as emendas nas duas margens completaram a ligação entre o continente e a ilha.

### Dois dias com a CETESB

*Por Ana Beatriz Cipriano*

Nos dias 9 e 10 de dezembro, acompanhei a equipe da CETESB em uma vistoria técnica no empreendimento, etapa destinada à emissão do protocolo de liberação para a energização da linha.

Percorremos os trechos aéreo e subterrâneo, além da subestação, junto com os gestores da Neoenergia. Apresentei os aspectos ambientais e esclareci as dúvidas da equipe da CETESB, enquanto os gestores responderam às questões técnicas da subestação.

A vistoria terminou sem a identificação de pontos de atenção. A equipe também elogiou a organização do empreendimento e destacou que o padrão observado nas visitas anteriores foi mantido.

Para mim, esse resultado reforça o valor do trabalho integrado entre as equipes e representa mais um avanço importante rumo à energização da linha.

### O que fica de Ilhabela

Uma obra com tantas frentes ensina que o acompanhamento ambiental depende de um bom fluxo de comunicação. O registro feito em campo vira dado no escritório, o dado vira orientação para a obra, e a orientação volta para o campo. Esse vai e vem entre CARUSO, Neoenergia e empreiteiras permitiu tratar os problemas enquanto ainda havia tempo de resolvê-los.

O trabalho ainda tem um último capítulo. A Licença de Operação foi solicitada em outubro, e os relatórios finais dos programas ambientais serão protocolados ainda em dezembro de 2026. Até lá, fica o agradecimento a todos que fizeram parte dessa história, na ilha, no mar ou diante das planilhas.
`
    },

    /* Matéria 02 */
    {
      slug: "primeira-lo-noronha-verde",
      titulo: "CARUSO celebra conquista da primeira Licença de Operação do Complexo Noronha Verde",
      resumo: "A licença da SE Seccionadora coroa meses de dedicação de um time que superou os desafios ambientais e logísticos de Fernando de Noronha.",
      topicos: [
        "Licença emitida pela CPRH em 15 de dezembro de 2026",
        "Primeira LO do complexo, referente à Subestação Seccionadora",
        "Atuação integrada da equipe multidisciplinar da CARUSO"
      ],
      indicador: { valor: "1ª", texto: "Licença de Operação do Complexo Noronha Verde" },
      autor: "Luiz Alexandre Colin",
      funcao: "Gerente de Projetos",
      fotos: [
        { arquivo: "fotos/noronha-1.jpg", legenda: "Equipe entre os painéis solares do Complexo Noronha Verde.", foco: "52% 40%", focoCelular: "50% 35%" },
        { arquivo: "fotos/noronha-2.jpg", legenda: "Vista aérea de Fernando de Noronha.", foco: "50% 60%", focoCelular: "50% 55%" },
        { arquivo: "fotos/noronha-3.jpg", legenda: "Usina em obras.", foco: "55% 55%", focoCelular: "50% 55%" },
        { arquivo: "fotos/noronha-4.jpg", legenda: "Monitoramento de ruído.", foco: "80% 40%", focoCelular: "50% 30%" },
        { arquivo: "fotos/noronha-5.jpg", legenda: "Coleta de água em campo.", foco: "30% 60%", focoCelular: "50% 55%" },
        { arquivo: "fotos/noronha-6.jpg", legenda: "Viveiro de mudas.", foco: "50% 60%", focoCelular: "50% 55%" },
        { arquivo: "fotos/noronha-7.jpg", legenda: "Atendimento veterinário.", foco: "45% 45%", focoCelular: "50% 20%" },
        { arquivo: "fotos/noronha-8.jpg", legenda: "Ação de comunicação social com a comunidade.", foco: "32% 40%", focoCelular: "50% 35%" },
        { arquivo: "fotos/noronha-9.jpg", legenda: "Equipe reunida em campo.", ajuste: "inteira", focoCelular: "50% 60%" },
        { arquivo: "fotos/noronha-10.jpg", legenda: "Medidor de qualidade da água.", foco: "55% 50%", focoCelular: "50% 50%" },
        { arquivo: "fotos/noronha-11.jpg", legenda: "Acompanhamento de obra.", foco: "65% 55%", focoCelular: "50% 50%" }
      ],
      texto: `
O Projeto Noronha Verde, empreendimento da Neoenergia localizado em Fernando de Noronha (PE), alcançou um importante marco em sua trajetória: a emissão da primeira Licença de Operação (LO), referente à Subestação Seccionadora, em 15 de dezembro de 2026.

Emitida pela Agência Estadual de Meio Ambiente de Pernambuco (CPRH), a licença representa um avanço significativo no processo de regularização ambiental do empreendimento, autorizando a operação da subestação, observadas as exigências e condicionantes estabelecidas pelo órgão ambiental.

Mais do que uma conquista regulatória, esse resultado reflete meses de dedicação, planejamento, articulação institucional e atuação técnica integrada em um projeto marcado por desafios ambientais, logísticos e operacionais.

A localização do empreendimento em Fernando de Noronha, território de elevada sensibilidade ambiental e com requisitos específicos de conservação, exige uma gestão socioambiental criteriosa, alinhada às exigências dos órgãos licenciadores e às particularidades locais.

Nesse contexto, a atuação da CARUSO, por meio de sua equipe multidisciplinar, foi fundamental para apoiar o avanço do processo de licenciamento ambiental, reunindo esforços da Coordenação Técnica, dos especialistas dos meios físico, biótico e socioeconômico, da equipe de geoprocessamento e dos profissionais de campo e backoffice.

A conquista evidencia a importância da integração entre diferentes especialidades, do comprometimento técnico e da capacidade de superar desafios coletivamente.

Para a CARUSO, esse marco também reforça a parceria com a Neoenergia e o compromisso com a excelência na gestão socioambiental de empreendimentos estratégicos do setor elétrico.

A primeira Licença de Operação do Complexo Noronha Verde representa não apenas uma etapa concluída, mas o início de um novo ciclo de responsabilidades e oportunidades.

Ainda existem desafios importantes pela frente, mas essa conquista merece ser celebrada e compartilhada com todos os profissionais que contribuíram para torná-la possível.

Parabéns à equipe Noronha Verde e a todos os profissionais da CARUSO envolvidos nessa trajetória!

Essa conquista é de todos nós!
`
    },

    /* Matéria 03 */
    {
      slug: "terceira-cae-noronha-verde",
      titulo: "3ª CAE encerra com chave de ouro as ações do Programa de Comunicação Social do Projeto Noronha Verde em 2026",
      resumo: "O encontro reuniu comunidade, ICMBio e autoridades locais de Fernando de Noronha e fechou o ciclo de 2026 do Programa de Comunicação Social.",
      topicos: [
        "Comunidade local, ICMBio e autoridades de Fernando de Noronha reunidos",
        "Espaço de diálogo e de informação sobre o empreendimento",
        "Última CAE do ano fecha o ciclo de 2026 do programa"
      ],
      indicador: { valor: "3ª", texto: "CAE do Projeto Noronha Verde" },
      autor: "Silvandro Honório",
      funcao: "Coordenador de Projetos",
      fotos: [
        { arquivo: "fotos/cae-1.jpg", legenda: "Equipe socioambiental conduz a 3ª CAE com a comunidade e as instituições locais.", foco: "68% 50%", focoCelular: "50% 48%" },
        { arquivo: "fotos/cae-2.jpg", legenda: "Participantes reunidos no encontro, em Fernando de Noronha.", foco: "55% 55%", focoCelular: "50% 50%" },
        { arquivo: "fotos/cae-3.jpg", legenda: "Apresentação das ações do Programa de Comunicação Social em 2026.", foco: "35% 55%", focoCelular: "50% 55%" }
      ],
      texto: `
A equipe socioambiental da CARUSO, atuante no Projeto NEONORONHA, realizou a 3ª Comissão de Acompanhamento do Empreendimento (CAE), reunindo representantes da comunidade local, do Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio) e autoridades locais de Fernando de Noronha.

O encontro proporcionou um importante espaço de diálogo, troca de experiências, compartilhamento de informações sobre o empreendimento e fortalecimento da relação entre o projeto, a comunidade e as instituições locais.

A realização da última CAE do ano encerra com chave de ouro o ciclo de atividades do Programa de Comunicação Social do Projeto Noronha Verde em 2026, consolidando um trabalho pautado na transparência, na escuta ativa, na participação social e no fortalecimento dos vínculos institucionais.

Mais do que o cumprimento dos compromissos ambientais, essas iniciativas reafirmam a importância da comunicação social como instrumento de integração entre o empreendimento e o território, contribuindo para uma transição energética responsável e participativa em Fernando de Noronha.

Parabéns a toda a equipe envolvida pela dedicação, pelo comprometimento e pela excelência na condução das ações socioambientais ao longo de 2026!
`
    },

    /* Matéria 04 (aparece depois da página do amigo secreto) */
    // fotos: além de fotos, aceita trechos de vídeo: { video: "fotos/x.mp4", tempo: 7 }
    //        (tocam sem som no slide; na foto ampliada dá para ligar o som; a capa é o .jpg de mesmo nome)
    {
      slug: "festa-de-fim-de-ano",
      titulo: "Sol, música e boa companhia: assim foi a nossa festa de fim de ano",
      resumo: "No dia 18 de dezembro, a equipe do Grupo CARUSO subiu a serra para celebrar o ano em um dia de sol, com muita música, jogos e diversão.",
      topicos: [
        "Viagem animada, com bingo, Perfil, prêmios e música no ônibus",
        "Fogo de chão, música ao vivo, karaokê, sinuca e passeio a cavalo",
        "Comida boa, drinks gostosos e docinhos personalizados"
      ],
      indicador: { valor: "18", texto: "de dezembro: um dia inteiro de festa" },
      tempoFoto: 4,              // segundos de cada foto (os vídeos usam o próprio "tempo")
      fotos: [
        { arquivo: "fotos/festa-1.jpg", legenda: "A equipe reunida na confraternização de fim de ano, em Bom Jardim da Serra (SC).", foco: "50% 50%", focoCelular: "50% 45%" },
        { arquivo: "fotos/festa-2.jpg", legenda: "Embarque rumo à serra na manhã do dia 18.", foco: "50% 65%", focoCelular: "50% 57%" },
        { video: "fotos/festa-video-1.mp4", tempo: 7, legenda: "Animação no ônibus a caminho da festa.", foco: "50% 50%", focoCelular: "50% 35%" },
        { video: "fotos/festa-video-2.mp4", tempo: 7, legenda: "Bingo com prêmios durante a viagem.", foco: "50% 40%", focoCelular: "50% 12%" },
        { arquivo: "fotos/festa-5.jpg", legenda: "Churrasco no tradicional fogo de chão.", foco: "50% 90%", focoCelular: "50% 57%" },
        { arquivo: "fotos/festa-6.jpg", legenda: "Brinde e boas conversas ao ar livre.", foco: "50% 60%", focoCelular: "50% 43%" },
        { arquivo: "fotos/festa-7.jpg", legenda: "Um dia de sol para aproveitar a vista.", foco: "50% 60%", focoCelular: "50% 40%" },
        { arquivo: "fotos/festa-8.jpg", legenda: "Música ao vivo durante o almoço.", foco: "50% 20%", focoCelular: "50% 42%" },
        { arquivo: "fotos/festa-10.jpg", legenda: "Teve até passeio a cavalo.", foco: "50% 90%", focoCelular: "50% 60%" },
        { video: "fotos/festa-video-3.mp4", tempo: 7, legenda: "Voz e violão animando a noite.", foco: "50% 50%", focoCelular: "50% 42%" },
        { arquivo: "fotos/festa-3.jpg", legenda: "O espaço da festa, cercado de araucárias.", foco: "55% 50%", focoCelular: "50% 60%" },
        { arquivo: "fotos/festa-4.jpg", legenda: "A vista da serra, com araucárias e campo a perder de vista.", foco: "50% 55%", focoCelular: "50% 58%" },
        { arquivo: "fotos/festa-9.jpg", legenda: "Mesa de sinuca e lareira no salão.", foco: "50% 72%", focoCelular: "50% 63%" },
        { arquivo: "fotos/festa-11.jpg", legenda: "Quadra de esportes, com a serra ao fundo.", foco: "50% 80%", focoCelular: "50% 66%" },
        { arquivo: "fotos/festa-12.jpg", legenda: "Fim de tarde na serra.", foco: "50% 85%", focoCelular: "50% 60%" }
      ],
      texto: `
A sexta-feira, 18 de dezembro, foi dia de celebrar o ano que passou. O dia amanheceu lindo e ensolarado, perfeito para pegar a estrada rumo a Bom Jardim da Serra (SC), onde aconteceu a confraternização de fim de ano da CARUSO.

### Diversão desde a estrada

A festa começou antes mesmo da chegada. A viagem de ônibus foi tranquila e muito animada, com bingo, rodadas de Perfil, prêmios para os vencedores e até apresentações musicais a bordo.

### Um dia inteiro para aproveitar

Ao chegar, fomos recebidos por um lugar encantador, cercado de araucárias e com uma vista de tirar o fôlego. A programação teve de tudo um pouco:

- Churrasco no tradicional fogo de chão
- Música ao vivo e karaokê
- Mesa de sinuca, jogos de cartas e lareira acesa
- Passeio a cavalo
- A companhia de cachorros carinhosos, que conquistaram todo mundo

Foi um dia de risadas, boas conversas e momentos que aproximam ainda mais as nossas equipes.

### Um agradecimento especial

Agradecemos à Kely e à Glenda pela organização impecável da festa. A comida estava deliciosa, os drinks fizeram sucesso, os docinhos personalizados encantaram, e cada detalhe pensado com carinho deixou o evento ainda mais especial.

### Fotos e vídeos da festa

As fotos e os vídeos do evento estão reunidos numa pasta compartilhada no Google Drive. Acesse para ver, baixar e compartilhar os seus momentos favoritos. E se você tiver registros da festa, adicione os seus também!

- [Abrir a pasta de fotos e vídeos da festa no Google Drive](https://drive.google.com/drive/folders/11ZjSta44VEH7y5qJUUVJrBi2MqIyCKiV?usp=drive_link)
`
    },

    /* Matéria 05: férias coletivas (só a página de chamada, sem matéria inteira) */
    // noFimDaEdicao: true → vira a última página da edição, depois de vendas e despedidas
    {
      slug: "ferias-coletivas",
      noFimDaEdicao: true,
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
  ],

  // Página de depoimentos (aparece logo depois das matérias).
  // texto: aparece inteiro no próprio slide (deixe uma linha em branco entre os parágrafos).
  // fotos: trocam sozinhas como nas matérias, sem legenda; o botão no canto abre a galeria.
  // itens: frases que abrem no botão "Veja o que o pessoal achou!", escritas letra a letra.
  //   Aparecem uma de cada vez, na ordem da lista, e ficam todas na tela (a primeira ganha mais espaço).
  // natal: true → enfeites de Natal pendurados no alto da foto.
  // depoisDaMateria: 3 → a página entra logo depois da 3ª matéria (sem isso, vai depois de todas).
  depoimentos: {
    slug: "amigo-secreto",
    depoisDaMateria: 3,
    titulo: "Teve amigo secreto na CARUSO!",
    autor: "Luana Munster",
    funcao: "Especialista Ambiental",
    natal: true,
    texto: `Nosso amigo secreto deste ano teve teto de R$\u00a015 — e provou que o valor não está relacionado com diversão. O amigo secreto rendeu boas risadas.

Entre as sugestões da minha lista de presentes, eu pedi um pote grande. Quem me tirou foi o Denis, do Geo, que cumpriu a missão! Chegou com presentão em uma embalagem bem bonita!

Depois da entrega do presente e da alegria de ganhar um potão, ele contou a situação dele na hora de passar no caixa: ele foi pedir para embalar para presente e a atendente ficou visivelmente chocada ao descobrir que alguém ia presentear outra pessoa com um pote.

No fim, virou uma das histórias que renderam boas gargalhadas.

É fácil tratar dinâmicas simples como detalhe menor na correria de fim de ano. Na prática, momentos assim criam repertório compartilhado, quebram barreiras entre áreas e deixam a comunicação do dia a dia mais leve. Quando a equipe ri junto, a confiança cresce — e isso sustenta o clima organizacional muito mais do que qualquer discurso formal.

Essa diversão só foi possível pelo esforço conjunto de diversas pessoas e setores. Parabéns e obrigada a todos que colaboraram, especialmente ao Diogo, que ajudou a configurar certinho o sistema do nosso sorteio.`,
    botao: "Veja o que o pessoal achou!",
    tempoFoto: 4,              // segundos de cada foto
    fotos: [
      { arquivo: "fotos/amigo-1.jpg", ajuste: "inteira", ajusteCelular: "inteira" },
      { arquivo: "fotos/amigo-2.jpg", ajuste: "inteira", ajusteCelular: "inteira" },
      { arquivo: "fotos/amigo-3.jpg", foco: "52% 50%", focoCelular: "50% 45%" },
      { arquivo: "fotos/amigo-4.jpg", foco: "45% 50%", focoCelular: "50% 42%" },
      { arquivo: "fotos/amigo-5.jpg", foco: "40% 55%", focoCelular: "50% 52%" },
      { arquivo: "fotos/amigo-6.jpg", foco: "55% 60%", focoCelular: "50% 56%" },
      { arquivo: "fotos/amigo-7.jpg", foco: "45% 55%", focoCelular: "50% 45%" },
      { arquivo: "fotos/amigo-8.jpg", foco: "45% 55%", focoCelular: "50% 55%" },
      { arquivo: "fotos/amigo-9.jpg", foco: "55% 60%", focoCelular: "50% 60%" },
      { arquivo: "fotos/amigo-10.jpg", foco: "45% 55%", focoCelular: "50% 50%" },
      { arquivo: "fotos/amigo-11.jpg", foco: "55% 60%", focoCelular: "50% 62%" },
      { arquivo: "fotos/amigo-12.jpg", foco: "47% 55%", focoCelular: "50% 50%" },
      { arquivo: "fotos/amigo-13.jpg", foco: "50% 55%", focoCelular: "50% 55%" },
      { arquivo: "fotos/amigo-14.jpg", foco: "55% 55%", focoCelular: "50% 48%" },
      { arquivo: "fotos/amigo-15.jpg", foco: "55% 50%", focoCelular: "50% 45%" },
      { arquivo: "fotos/amigo-16.jpg", foco: "50% 55%", focoCelular: "50% 55%" },
      { arquivo: "fotos/amigo-17.jpg", foco: "50% 60%", focoCelular: "50% 58%" },
      { arquivo: "fotos/amigo-18.jpg", foco: "45% 55%", focoCelular: "50% 48%" },
      { arquivo: "fotos/amigo-19.jpg", foco: "55% 58%", focoCelular: "50% 55%" },
      { arquivo: "fotos/amigo-20.jpg", foco: "50% 55%", focoCelular: "50% 45%" }
    ],
    itens: [
      { texto: "Sei que amigo secreto costuma ser um tópico polêmico no final de ano, mas sou muito fã! É sempre bom interagir com o pessoal em outros contextos, que não os de reuniões, prazos e demandas, sair um pouco da rotina. O conceito da brincadeira é ótimo, nunca é sobre o valor do presente, o que gosto mais é do desafio de escolher, as indiretas pra tentar descobrir o amigo do outro ou quem te pegou, o mistério da revelação, partilhar alimento, tempo e risadas, tudo isso é muito divertido e necessário pra criar laços com nossos companheiros!", autor: "Priscila Bohrer" },
      { texto: "Gostei muito do amigo secreto, principalmente pela interação entre as equipes e os andares. Na correria do dia a dia, a gente esquece que convive com um número enorme de pessoas. Mais do que a troca de presentes, aquele momento compartilhado e o café da tarde coletivo são o que tornam o espaço mais amigável e acolhedor.", autor: "Denis de Lima" },
      { texto: "Recebi um presente lindo do meu amigo de gerência João, que me apresentou com muito carinho para os colegas. Tamo junto!", autor: "Gerly Sánchez" },
      { texto: "A experiência foi muito especial, principalmente porque quem me tirou foi uma amiga muito querida.", autor: "Inah Sátiro" },
      { texto: "A Rô que ganhou o presente do Rô pra respirar melhor nos finalmentes da Isa Energia rs", autor: "Roberta Barletta" }
    ]
  },

  // Página de aniversariantes (aparece depois das matérias).
  // foto: (opcional) sem foto, aparecem as iniciais no círculo.
  aniversariantes: {
    titulo: "Aniversariantes de dezembro",
    pessoas: [
      { nome: "Gerly Mattos Sánchez", data: "13/12", foto: "fotos/aniv-gerly.jpg" },
      { nome: "Inah Sátiro", data: "13/12", foto: "fotos/aniv-inah.jpg" },
      { nome: "Carolina Claudino dos Santos", data: "14/12", foto: "fotos/aniv-carolina.jpg" },
      { nome: "Diogo Andrade da Silva", data: "15/12", foto: "fotos/aniv-diogo.jpg" },
      { nome: "Cleiton Juarez Decarli", data: "17/12", foto: "fotos/aniv-cleiton.jpg" },
      { nome: "Niege Pinheiro Irigaray", data: "18/12", foto: "fotos/aniv-niege.jpg" },
      { nome: "Pedro Henrique Machado Porath", data: "26/12", foto: "fotos/aniv-pedro.jpg" }
    ]
  },

  // Página "Nossos números" (aparece depois dos aniversariantes).
  numeros: {
    titulo: "Nossos números",
    destaque: {
      valor: "148", texto: "consultores no total",
      partes: [
        { valor: "82", texto: "consultores internos na sede" },
        { valor: "66", texto: "consultores internos em obra" }
      ]
    },
    itens: [
      { valor: "70", texto: "projetos em execução" }
    ]
  },

  // Despedidas (aparece depois de "Nossos números").
  despedidas: {
    titulo: "Despedidas",
    texto: "Agradecemos pela dedicação e pelas contribuições ao Grupo CARUSO. Desejamos muito sucesso nos próximos caminhos!",
    pessoas: [
      { nome: "Thuany Costa", foto: "fotos/desp-thuany.jpg" }
    ]
  },

  // Vendas do mês. juntoComDespedidas: true → aparece na mesma página das despedidas.
  vendas: {
    titulo: "Vendas do mês",
    juntoComDespedidas: true,
    itens: [
      { cliente: "ARAUCO", descricao: "Assessoria técnica (cartografia) para NORMAM 303." }
    ]
  }
});
