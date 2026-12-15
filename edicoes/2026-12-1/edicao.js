/*
 * THE CARUSO NEWS — Edição 26 · Início de dezembro de 2026
 * ========================================================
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
  id: "2026-12-1",

  materias: [
    {
      slug: "autorizacoes-ambientais-epr-litoral-pioneiro",
      titulo: "Três autorizações ambientais são emitidas para obras da EPR Litoral Pioneiro",
      resumo: "A equipe de Licenciamento Ambiental garantiu, junto ao IAT e ao IBAMA, o avanço de obras nas rodovias BR-369 e BR-277, no Paraná.",
      topicos: [
        "Licença de Instalação para duplicar 29,5 km da BR-369",
        "Supressão de vegetação na BR-277, com recuperação de 4,21 ha de APP",
        "Plano de Resgate de Flora aprovado para as obras do 4º ano da BR-369"
      ],
      indicador: { valor: "29,5", texto: "km de duplicação licenciados na BR-369" },
      autor: "Hemanueli Preis",
      funcao: "Coordenadora de Projetos",
      fotos: [
        { arquivo: "fotos/epr-reuniao-2.jpg", legenda: "Apresentação dos estudos ambientais da duplicação da BR-369 em Reunião Técnica Informativa, em Andirá (PR).", foco: "35% 40%", focoCelular: "50% 30%" },
        { arquivo: "fotos/epr-reuniao-1.jpg", legenda: "Comunidade acompanha a reunião no Cine Teatro São Carlos, em Andirá.", foco: "37% 40%", focoCelular: "45% 35%" },
        { arquivo: "fotos/epr-reuniao-5.jpg", legenda: "Comunidade acompanha a reunião na Câmara Municipal de Bandeirantes.", foco: "64% 45%", focoCelular: "50% 40%" },
        { arquivo: "fotos/epr-reuniao-3.jpg", legenda: "Equipe da CARUSO no credenciamento dos participantes em Bandeirantes.", foco: "48% 40%", focoCelular: "50% 22%" },
        { arquivo: "fotos/epr-reuniao-6.jpg", legenda: "Equipe da CARUSO no credenciamento dos participantes em Andirá.", foco: "58% 45%", focoCelular: "50% 30%" },
        { arquivo: "fotos/epr-reuniao-8.jpg", legenda: "Equipe da CARUSO em Andirá.", foco: "58% 38%", focoCelular: "50% 22%" },
        { arquivo: "fotos/epr-reuniao-7.jpg", legenda: "Comunidade chega para a reunião técnica.", foco: "52% 40%", focoCelular: "50% 28%" },
        { arquivo: "fotos/epr-reuniao-9.jpg", legenda: "Início da Reunião Técnica Informativa.", foco: "30% 50%", focoCelular: "45% 45%" },
        { arquivo: "fotos/epr-reuniao-4.jpg", legenda: "Equipe da CARUSO esclarece dúvidas da população.", foco: "43% 35%", focoCelular: "50% 14%" },
        { arquivo: "fotos/epr-reuniao-10.jpg", legenda: "Convite para as Reuniões Técnicas Informativas em Andirá e Bandeirantes.", ajuste: "inteira" }
      ],
      texto: `
Entre os dias 3 e 11 de dezembro, a equipe de Licenciamento Ambiental da CARUSO conquistou a emissão de três autorizações ambientais junto ao IAT e ao IBAMA, viabilizando o avanço de importantes intervenções nas rodovias BR-369 e BR-277, no Paraná.

Confira as autorizações emitidas:

### Licença de Instalação nº 24408 – IAT (03/12)

Autoriza a ampliação de capacidade da BR-369, entre os km 22+300 e 51+800, contemplando 29,5 km de duplicação e obras de arte nos municípios de Cambará, Andirá e Bandeirantes. A licença tem validade até 2031.

### Autorização de Supressão de Vegetação – IBAMA (10/12)

Autoriza a supressão de vegetação para as obras de melhoria na BR-277, entre os km 4+700 e 6+500, e na Avenida Ayrton Senna da Silva, em São José dos Pinhais. A autorização contempla uma área de supressão de 18,23 hectares e prevê a recuperação de 4,21 hectares de Áreas de Preservação Permanente (APP) como medida compensatória.

### Autorização Ambiental nº 65867 – IAT (11/12)

Aprova o Plano de Resgate de Flora das obras do 4º ano da BR-369, que prevê a coleta de sementes e outros materiais vegetais da região antes e durante as atividades de supressão de vegetação, contribuindo para o aproveitamento e a conservação da flora local.

As três conquistas são resultado de meses de trabalho técnico, elaboração de estudos, atendimento a pareceres e acompanhamento dos processos junto aos órgãos ambientais.

Parabéns a toda a equipe envolvida por mais essa conquista e pela contribuição para o avanço dos projetos da EPR Litoral Pioneiro!
`
    },
    {
      slug: "dispensa-ambiental-subestacao-brumado",
      titulo: "Dispensa Ambiental para a Ampliação da Subestação de Brumado",
      resumo: "Junto ao INEMA, a equipe concluiu o processo que dispensa a ampliação da subestação, na Bahia, do licenciamento ambiental convencional.",
      topicos: [
        "Dispensa obtida em dezembro para o projeto NEO AMBIENTAL",
        "O que muda com a dispensa e quais obrigações continuam valendo",
        "Trabalho conjunto entre as equipes da CARUSO e da Neoenergia"
      ],
      autor: "Hannah Amaral",
      funcao: "Coordenadora de Projetos",
      projeto: "NEO AMBIENTAL",
      fotos: [
        { arquivo: "fotos/subestacao.jpg", legenda: "Subestação de energia elétrica (imagem ilustrativa).", foco: "62% 55%", focoCelular: "55% 55%" }
      ],
      texto: `
Concluímos neste mês de dezembro o processo de obtenção da Dispensa de Licenciamento Ambiental para a ampliação da Subestação de Brumado, na Bahia, junto ao Instituto do Meio Ambiente e Recursos Hídricos (INEMA) para o projeto NEO AMBIENTAL.

A Dispensa de Licenciamento Ambiental é um ato administrativo emitido pelo órgão ambiental que reconhece que determinada atividade ou empreendimento, considerando suas características e o enquadramento na legislação aplicável, não está sujeito ao procedimento convencional de licenciamento ambiental. Isso não significa ausência de responsabilidades ambientais: o empreendedor continua obrigado a cumprir as normas aplicáveis e a obter eventuais autorizações específicas necessárias à execução da atividade.

Embora a emissão do documento represente a etapa final de um processo administrativo, por trás dessa conquista houve muito trabalho de análise técnica, alinhamento entre equipes, interlocução com o cliente e compreensão dos procedimentos e particularidades do órgão ambiental.

Foi um trabalho construído a várias mãos, que exigiu comprometimento, colaboração e, principalmente, capacidade de encontrar caminhos para viabilizar as demandas dentro dos prazos estabelecidos.

Fica aqui meu agradecimento a todos os profissionais envolvidos, tanto da nossa equipe CARUSO quanto da Neoenergia, pela parceria e dedicação ao longo desse processo.

Mais do que uma entrega, fica a satisfação de contribuir para soluções ambientais que conciliam os requisitos do licenciamento com as necessidades de desenvolvimento dos empreendimentos.

Seguimos em frente, construindo resultados em equipe!
`
    },

    /* Matéria 03 */
    {
      slug: "festa-de-fim-de-ano",
      titulo: "Partiu serra: a festa de fim de ano da CARUSO está chegando!",
      resumo: "Este ano tem festa, porque a gente merece! Vai ser um dia inteiro de confraternização em Bom Jardim da Serra, com churrasco fogo de chão, banda e muita diversão.",
      topicos: [
        "Sexta-feira, 18 de dezembro, do fim da manhã até a noite",
        "Churrasco fogo de chão, banda e opções de lazer",
        "Ônibus executivo de ida e volta, com saída às 7h30"
      ],
      indicador: { valor: "18", texto: "de dezembro: um dia inteiro de festa" },
      confete: true,             // confete caindo devagar em volta do título
      fotos: [
        { arquivo: "fotos/festa-1.jpg", legenda: "Área externa do Campos da Montanha Residencial, em Bom Jardim da Serra (SC).", foco: "56% 62%", focoCelular: "50% 58%" },
        { arquivo: "fotos/festa-2.jpg", legenda: "O espaço fica entre as araucárias da serra catarinense.", foco: "45% 55%", focoCelular: "50% 50%" },
        { arquivo: "fotos/festa-3.jpg", legenda: "Salão com lareira e vista para a serra.", foco: "55% 55%", focoCelular: "50% 55%" },
        { arquivo: "fotos/festa-4.jpg", legenda: "Sala de jogos, com mesa de sinuca.", foco: "50% 58%", focoCelular: "50% 55%" },
        { arquivo: "fotos/festa-5.jpg", legenda: "Brinquedoteca para os pequenos.", foco: "52% 58%", focoCelular: "50% 60%" },
        { arquivo: "fotos/festa-6.jpg", legenda: "O ônibus 048 Executivo, que vai levar a equipe até a serra.", ajuste: "inteira", focoCelular: "50% 62%" },
        { arquivo: "fotos/festa-7.jpg", legenda: "Poltronas reclináveis para a viagem de ida e volta.", foco: "50% 50%", focoCelular: "50% 50%" },
        { arquivo: "fotos/festa-8.jpg", legenda: "Conforto para as 3h40 de estrada.", foco: "62% 55%", focoCelular: "50% 55%" }
      ],
      texto: `
A confraternização de fim de ano da CARUSO acontece na **sexta-feira, 18 de dezembro**, com um dia inteiro de celebração: começa no fim da manhã e segue até a noite.

### Onde vai ser

O destino é a serra: o **Campos da Montanha Residencial**, em Bom Jardim da Serra (SC). O dia vai ter churrasco fogo de chão, banda ao vivo e outras opções de lazer. O espaço conta com salão com lareira, sala de jogos, brinquedoteca e área externa com vista para as araucárias.

- Endereço: SC-390, Bom Jardim da Serra (SC), 88640-000
- Telefone: (48) 3461-8100
- [Ver o local no mapa](https://share.google/kunC6lHUAVXWWFcTh)

### Como chegar

Vai ter ônibus de ida e volta para quem preferir. Quem quiser também pode alugar um lugar para ficar por lá, por conta própria.

- Saída: sexta-feira, 18/12, às 7h30
- Volta: prevista para as 20h30
- Tempo de viagem: cerca de 3h40 na ida e 3h40 na volta
- Acompanhante pode ir no ônibus? Pode, sim!

### O ônibus

Vamos de **048 Executivo**, com:

- Ar-condicionado
- Poltronas reclináveis
- Entradas para carregar o celular
- Banheiro e água a bordo
- Amplo bagageiro
- Suspensão a ar
- Seguro APP para todos os passageiros

### O cardápio

Churrasco fogo de chão caprichado:

- **Para começar:** pãoliça, tulipa e panceta
- **Carnes:** entrecot, picanha e costela
- **Acompanhamentos:** arroz, farofa, maionese e salada

Separa um casaquinho, porque a noite na serra pode esfriar, e vem celebrar com a gente tudo o que construímos em 2026!
`
    }
  ]
});
