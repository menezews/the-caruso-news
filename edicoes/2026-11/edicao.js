/*
 * THE CARUSO NEWS — Edição de novembro de 2026
 * ============================================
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
  id: "2026-11",

  materias: [
    {
      slug: "ninho-improvisado-tie-preto",
      titulo: "Um ninho improvisado que salvou uma família de tiês",
      resumo: "Uma peneira plástica virou abrigo seguro para filhotes de tiê-preto durante o resgate de fauna.",
      topicos: [
        "Ninho realocado em caráter de emergência",
        "Peneira plástica: resistente, ventilada e sem acúmulo de umidade",
        "Filhotes saudáveis e alimentados pelos pais"
      ],
      autor: "Claiton Machado",
      funcao: "Resgatista de fauna",
      projeto: "NEO PBA VDI 1B",
      fotos: [
        {
          arquivo: "fotos/ninho-tie-1.jpg",
          legenda: "Filhotes de tiê-preto no segundo dia após a realocação do ninho, saudáveis e bem cuidados em ninho provisório feito com peneira plástica.",
          ajuste: "inteira"
        },
        { arquivo: "fotos/ninho-tie-2.jpg", foco: "55% 50%" }
      ],
      texto: `
Durante as atividades de afugentamento e resgate de fauna, um ninho de tiê-preto (*Tachyphonus coronatus*) precisou ser realocado em caráter de emergência.

Para garantir a sobrevivência dos filhotes, foi utilizada uma solução simples, prática e muito eficiente: uma peneira plástica, de tamanho compatível ao ninho.

A estrutura é resistente, fácil de fixar na vegetação e, por ter tela no fundo, evita o acúmulo de umidade e permite a ventilação do ninho. A fixação foi feita de forma firme em um corte em tronco de árvore caída, garantindo segurança para os filhotes e apoio para o pouso dos pais.

No segundo dia após a realocação, os filhotes estavam saudáveis, seguros e continuaram a ser alimentados pelos pais.

Antigamente eram usadas caixinhas de madeira ou coco cortado ao meio, que têm a vantagem de serem biodegradáveis, mas são mais pesados e difíceis de transportar. A peneira é um recurso prático e barato. Como gera resíduo, é importante retornar à área após a saída dos filhotes para recolhê-la.

Mais um exemplo de como criatividade, cuidado e trabalho em equipe fazem a diferença na proteção da fauna.
`
    },
    {
      slug: "reuniao-ima-neoenergia-jucaras-por-ai",
      titulo: "Caruso conduz reunião estratégica com IMA e Neoenergia e destaca resultados expressivos do projeto Juçaras por Aí",
      resumo: "Avanços das compensações ambientais e resultados de uma referência em conservação da Mata Atlântica em Santa Catarina.",
      topicos: [
        "47,5 ha para plantio de nativas e 410,5 ha para enriquecimento florestal",
        "Mais de 41 mil mudas produzidas e 743 mil sementes processadas",
        "33 oficinas educativas em 7 municípios, com 735 participantes"
      ],
      indicador: { valor: "137,94", texto: "hectares compensados em Mata Atlântica" },
      autor: "Luiz Alexandre Colin Gomes Filho",
      funcao: "Gerente de Projetos e Gestor de HSSE",
      fotos: [
        { arquivo: "fotos/reuniao-ima-1.jpg", legenda: "Reunião técnica com o IMA e a Neoenergia sobre as compensações ambientais e o projeto Juçaras por Aí.", foco: "55% 50%", ajusteCelular: "inteira" },
        { arquivo: "fotos/reuniao-ima-2.jpg", legenda: "Participantes da reunião.", ajuste: "inteira" }
      ],
      texto: `
A Caruso participou de uma importante reunião técnica com o IMA e a Neoenergia para apresentação dos avanços das compensações ambientais e dos resultados alcançados pelo Projeto Juçaras por Aí, iniciativa que vem se consolidando como uma referência em conservação da Mata Atlântica, restauração ecológica e engajamento socioambiental em Santa Catarina.

Ao longo do encontro, a equipe da Caruso exerceu seu papel de articuladora e catalisadora entre órgão ambiental, empreendedor e parceiros do projeto, contribuindo para a construção de alinhamentos estratégicos e para o fortalecimento da confiança entre as instituições envolvidas. A reunião evidenciou a maturidade da governança do projeto e a capacidade de transformar obrigações ambientais em benefícios permanentes para o território.

Um dos principais destaques apresentados foi o atendimento integral da compensação por intervenção em Mata Atlântica, com 137,94 hectares compensados e regularizados por meio de Servidão Florestal aprovada pelo IMA, representando a conclusão de uma das mais relevantes obrigações ambientais associadas ao empreendimento.

Os resultados do Projeto Juçaras por Aí também chamaram atenção pela sua abrangência e efetividade. Até o momento, foram identificados 47,5 hectares destinados ao plantio de espécies nativas, superando significativamente a meta inicial prevista, além de 410,5 hectares destinados ao enriquecimento florestal, demonstrando o potencial de ampliação dos impactos positivos da iniciativa.

Outro marco relevante foi a estruturação do viveiro do Barbacuá, que passou a contar com uma infraestrutura moderna voltada à produção de mudas nativas da Mata Atlântica. O projeto já contabiliza mais de 41 mil mudas produzidas, além de 743 mil sementes processadas, criando bases sólidas para as próximas etapas de restauração ecológica e conservação da palmeira-juçara.

No campo socioambiental, os números reforçam o alcance territorial da iniciativa. Foram realizadas 33 oficinas educativas em sete municípios, envolvendo 735 participantes, resultado que ultrapassou as metas inicialmente estabelecidas e fortaleceu a conexão entre conservação ambiental, educação e desenvolvimento comunitário.

A reunião também foi marcada pelo excelente desempenho da consultora Laísa, cuja condução foi amplamente reconhecida pelos participantes. Com elevada capacidade técnica, domínio dos temas discutidos e habilidade para promover o diálogo entre diferentes instituições, Laísa liderou as apresentações e discussões de forma segura, objetiva e colaborativa, contribuindo decisivamente para o sucesso do encontro e para a percepção positiva dos avanços alcançados pelo projeto.
`
    },
    {
      slug: "coamo-pescadores-babitonga",
      titulo: "Projeto do terminal da COAMO inicia atividades com pescadores artesanais da Baía da Babitonga",
      resumo: "A SEACARUSO iniciou a consulta participativa com pescadores de Itapoá e São Francisco do Sul, prevista pelo IMA.",
      topicos: [
        "Primeiras atividades com pescadores artesanais em 23 de novembro",
        "Levantamento de áreas de pesca, rotas de navegação e locais de desembarque",
        "Critérios de compensação construídos junto com as comunidades"
      ],
      indicador: { valor: "4", texto: "comunidades pesqueiras envolvidas na consulta" },
      autor: "Nathalia Miosso",
      funcao: "Especialista Ambiental",
      fotos: [
        { arquivo: "fotos/coamo-1.jpg", legenda: "Baía da Babitonga ao entardecer.", foco: "50% 52%" },
        { arquivo: "fotos/coamo-2.jpg", legenda: "Conversa na colônia de pescadores de Itapoá, em 23 de novembro.", ajuste: "inteira" },
        { arquivo: "fotos/coamo-3.jpg", legenda: "Equipe da SEACARUSO na colônia de pescadores de Itapoá.", ajuste: "inteira" },
        { arquivo: "fotos/coamo-4.jpg", legenda: "Encontro em Itapoá, em 23 de novembro.", ajuste: "inteira" }
      ],
      texto: `
No dia 23 de novembro, a equipe da SEACARUSO realizou as primeiras atividades com pescadores artesanais no âmbito do projeto do terminal portuário da COAMO, em Itapoá (SC). A ação dá continuidade aos contatos iniciados em outubro com as colônias de pescadores Z01 de Itapoá e Z02 São Francisco do Sul e faz parte da consulta participativa prevista entre as condicionantes ambientais estabelecidas pelo Instituto do Meio Ambiente de Santa Catarina (IMA).

A consulta envolve as comunidades de Pontal e Figueira, em Itapoá, e de Vila da Glória/Praia Bonita e Estaleiro/Frias, em São Francisco do Sul. Nos próximos encontros, estão previstas a apresentação do projeto e a escuta dos pescadores sobre o dia a dia da atividade desenvolvida por eles na baía, incluindo levantamento de informação sobre as áreas de pesca, as rotas de navegação para a atividade pesqueira e os locais de ancoragem e desembarque utilizados por eles. Essas informações ajudarão a construir, junto com as comunidades, os critérios para avaliar as possíveis interferências do empreendimento na pesca artesanal local e definir quando e quais serão as medidas de compensação cabíveis diante das interferências reconhecidas. Uma abordagem bem recente e necessária para empreendimentos que possuem interferência com a pesca artesanal.

O Terminal de Uso Privado (TUP) da COAMO é um projeto portuário planejado às margens da Baía da Babitonga e integra o “Complexo Portuário da Babitonga”. O terminal foi pensado para atividades de exportação de grãos e recebimento de fertilizantes, combustíveis líquidos e gás liquefeito de petróleo (GLP). O projeto não prevê atividade de dragagem e foi desenhado para aproveitar a profundidade natural do canal e conta com a instalação de píeres sobre estacas para atracação, esteiras elevadas que mantêm livre o acesso à faixa de praia e um canal exclusivo para a passagem de pequenas embarcações.

O empreendimento já possui a Licença Ambiental Prévia (LAP), emitida pelo IMA, e a SEACARUSO entra na condução da etapa de diálogo com as comunidades e de elaboração dos estudos e programas ambientais do Plano Básico Ambiental para requerimento da Licença Ambiental de Instalação (LAI).
`
    },
    {
      slug: "giscaruso-gisdaysc-2026",
      titulo: "GISCARUSO marca presença no GISDaySC 2026",
      resumo: "A empresa levou ao encontro da comunidade geotecnológica catarinense, em Florianópolis, ferramentas GIS feitas sob medida para projetos de infraestrutura.",
      topicos: [
        "Palestra sobre ferramentas GIS customizadas, as GISCARUSO Tools",
        "Fluxos automatizados e análises mais precisas em empreendimentos lineares",
        "Parceria de longa data com o GeoLab/UDESC"
      ],
      autor: "Time de MKT",
      video: "https://www.instagram.com/p/DgN4u2UtbJJ/",
      fotos: [
        { arquivo: "fotos/gisday-1.jpg", legenda: "Equipe da GISCARUSO no GISDaySC 2026, no SETUR, em Florianópolis.", foco: "50% 58%" },
        { arquivo: "fotos/gisday-2.jpg", legenda: "Equipe da GISCARUSO no GISDaySC 2026.", ajuste: "inteira" }
      ],
      texto: `
Estar perto da comunidade geotecnológica de Santa Catarina é sempre uma oportunidade de aprendizado mútuo. No último dia 18 de novembro, a GISCARUSO esteve presente no GISDaySC 2026, no SETUR em Florianópolis, representada por nosso gerente Pedro Porath e pelas geógrafas Fernanda Brum Rubim e Thuany da Silva Costa.

Na programação, Fernanda e Thuany conduziram a palestra “GISCARUSO Tools: Customização de Ferramentas GIS para Análise de Empreendimentos Lineares”, demonstrando na prática como o desenvolvimento de soluções personalizadas automatiza fluxos de trabalho, otimiza análises espaciais e traz mais precisão às decisões em projetos de infraestrutura — um resultado que reflete a excelência, o empenho e a sinergia de toda a equipe da GISCARUSO.

Apoiar e participar dessa iniciativa reforça uma parceria de longa data com o GeoLab/UDESC, estreitando os laços entre a pesquisa acadêmica e os desafios do mercado. Nosso agradecimento especial ao GeoLab/UDESC, à Associação Catarinense de Geógrafos (ACG), à APROGEO e à FENAGEO pela realização de um encontro tão relevante para o setor em Santa Catarina.

Seguimos juntos impulsionando a inovação nas geotecnologias!
`
    },
    {
      slug: "seacaruso-seminario-sbn-litoral-catarinense",
      titulo: "SEACARUSO no II Seminário de Soluções Baseadas na Natureza do Litoral Catarinense",
      resumo: "Clarissa Menin levou ao CREA-SC a experiência do Grupo CARUSO em obras de proteção costeira.",
      topicos: [
        "Palestra no Painel 2 do seminário da SEMAE e do CONSEMA",
        "Boas práticas de EVTEA e monitoramento ambiental",
        "Casos de Balneário Camboriú, Itapema, Piçarras e Atafona (RJ)"
      ],
      indicador: { valor: "4", texto: "propostas para a gestão costeira catarinense" },
      autor: "Clarissa Menin",
      funcao: "Diretora Técnica da SEACARUSO",
      fotos: [
        { arquivo: "fotos/seminario-sbn-1.jpg", legenda: "Clarissa Menin apresenta a palestra “Da viabilidade à evidência” no Painel 2 do seminário.", foco: "22% 50%" },
        { arquivo: "fotos/seminario-sbn-2.jpg", legenda: "Público no auditório do CREA-SC, em Florianópolis.", foco: "58% 45%" },
        { arquivo: "fotos/seminario-sbn-3.jpg", legenda: "Clarissa apresenta os dados de campo usados no EVTEA.", foco: "35% 50%" }
      ],
      texto: `
Em 10 de novembro de 2026, a diretora técnica da SEACARUSO, Clarissa Menin, representou o Grupo CARUSO no II Seminário de Ações Estruturais e Não Estruturais no Litoral Catarinense. O evento foi promovido pela SEMAE e pelo CONSEMA, no CREA-SC, em Florianópolis, e reuniu especialistas para discutir o uso de soluções baseadas na natureza na proteção da costa catarinense.

No Painel 2, Clarissa apresentou a palestra “Da viabilidade à evidência: boas práticas de EVTEA e monitoramento ambiental em obras de proteção costeira”. Ela trouxe experiências da equipe em projetos como Balneário Camboriú, Itapema, Piçarras e Atafona (RJ), e deixou quatro propostas para aprimorar a gestão costeira em Santa Catarina.
`
    },
    {
      slug: "transmissao-bahia-pre-leilao-licenciamento",
      titulo: "Da etapa pré-leilão ao licenciamento ambiental: Caruso acompanha o desenvolvimento de empreendimento de transmissão na Bahia",
      resumo: "Depois do estudo pré-leilão, a equipe agora elabora o estudo ambiental que vai subsidiar o licenciamento do Lote 01, conquistado pela Neoenergia.",
      topicos: [
        "Estudo socioambiental pré-leilão para apoiar o planejamento",
        "Neoenergia conquista o Lote 01 do Leilão de Transmissão ANEEL nº 04/2026",
        "Estudo de Médio Impacto Ambiental (EMI) para o licenciamento no INEMA/BA"
      ],
      autor: "Hannah Amaral",
      funcao: "Coordenadora de Projetos",
      fotos: [
        { arquivo: "fotos/transmissao-bahia-1.jpg", legenda: "Imagem ilustrativa de linha de transmissão de energia.", credito: "Muharrem Alper / Pexels", foco: "50% 30%", mostrarCelular: "0% 50%" }
      ],
      texto: `
A atuação da Caruso no setor de transmissão de energia ganhou mais um capítulo com a conquista, pela Neoenergia, do Lote 01 do Leilão de Transmissão ANEEL nº 04/2026, localizado no estado da Bahia.

Nos meses que antecederam o leilão, a equipe da Caruso, sob a gerência do Rodrigo Campos e coordenação da Hannah Amaral, participou da elaboração de um estudo socioambiental pré-leilão, desenvolvido com o objetivo de subsidiar o planejamento do empreendedor. Esse tipo de estudo permite uma avaliação prévia das características ambientais e sociais das regiões de interesse, identificando possíveis interferências, restrições e aspectos que podem influenciar a implantação dos empreendimentos.

Com a conquista do lote pela Neoenergia, os trabalhos avançaram para uma nova etapa. Atualmente, estamos envolvidos no desenvolvimento do Estudo de Médio Impacto Ambiental (EMI), agora sob gerência do João Topan, que subsidiará o processo de licenciamento ambiental do empreendimento junto ao Instituto do Meio Ambiente e Recursos Hídricos da Bahia (INEMA/BA).

A continuidade dessa atuação demonstra a importância dos estudos socioambientais desde as etapas iniciais de planejamento até o licenciamento ambiental, reforçando o papel da consultoria na identificação de desafios, na antecipação de interferências e no suporte ao desenvolvimento de projetos de infraestrutura.

Mais do que acompanhar diferentes etapas de um empreendimento, essa experiência representa a oportunidade de aplicar conhecimento técnico, planejamento e gestão de projetos em processos que contribuem para o desenvolvimento do setor de energia.

Nosso reconhecimento a todos os profissionais envolvidos, pela parceria e dedicação em cada uma dessas etapas!
`
    },
    {
      slug: "sedimentos-erosao-sao-joao-da-barra",
      titulo: "SEACARUSO inicia coleta de sedimentos para estudo sobre erosão costeira em São João da Barra",
      resumo: "A primeira campanha de campo do EVTEA vai subsidiar o projeto de contenção da erosão nas praias de Atafona e do Açu (RJ).",
      topicos: [
        "Primeira etapa da coleta, entre 20 e 25 de novembro",
        "Duas campanhas: uma na estiagem e outra na cheia",
        "Análises integradas à batimetria para entender o balanço de sedimentos"
      ],
      indicador: { valor: "85", texto: "pontos de coleta entre Atafona e o Açu" },
      autor: "Luiza Teixeira",
      funcao: "Especialista Ambiental",
      fotos: [
        { arquivo: "fotos/sedimentos-1.jpg", legenda: "Equipe em campo durante a coleta de sedimentos em São João da Barra (RJ).", ajuste: "inteira" },
        { arquivo: "fotos/sedimentos-2.jpg", legenda: "Coleta de amostra de sedimento com draga a bordo da embarcação.", ajuste: "inteira" }
      ],
      texto: `
Entre 20 e 25 de novembro de 2026, Clara e Michelle, da equipe da SEACARUSO, realizaram a primeira etapa da coleta de sedimentos em São João da Barra (RJ). A atividade integra o Estudo de Viabilidade Técnica, Econômica e Ambiental (EVTEA), que vai subsidiar a elaboração do projeto de contenção da erosão costeira no município.

O estudo prevê a coleta de amostras em 85 pontos distribuídos entre as praias de Atafona e do Açu, duas das áreas mais afetadas pela erosão costeira no município. Desse total, três pontos ficam na região flúvio-estuarina e 82 na região marinha. O cronograma contempla duas campanhas de campo, uma no período de estiagem e outra no período de cheia.

As análises laboratoriais vão determinar a distribuição dos tamanhos dos grãos de areia, a composição mineralógica e os teores de nutrientes, matéria orgânica e carbonato de cálcio. Os resultados serão integrados aos dados batimétricos, que descrevem a profundidade e o relevo submerso. A análise conjunta permitirá identificar zonas de erosão, transporte e deposição, avaliar o balanço de sedimentos na região e compreender a conectividade entre os ambientes fluvial, estuarino e costeiro.
`
    },
    {
      slug: "summit-dragagem-2026-pianc",
      titulo: "SEACARUSO marca presença no Summit Dragagem 2026 e integra grupo de trabalho com a PIANC",
      resumo: "A empresa passou a integrar o grupo que vai discutir, com a PIANC, os Termos de Referência para serviços de dragagem.",
      topicos: [
        "Evento do Grupo Tribuna em Santos (SP), com apoio da PIANC Brasil",
        "Grupo de trabalho sobre os Termos de Referência para dragagem",
        "Homenagem da PIANC-YP Brasil a Clarissa Menin"
      ],
      autor: "Clarissa Menin",
      funcao: "Diretora Técnica da SEACARUSO",
      fotos: [
        { arquivo: "fotos/summit-dragagem-1.jpg", legenda: "Homenageados pela PIANC-YP Brasil no palco do Summit Dragagem 2026, em Santos (SP).", foco: "50% 62%", focoCelular: "50% 46%" },
        { arquivo: "fotos/summit-dragagem-2.jpg", legenda: "Placa de homenagem da PIANC-YP Brasil a Clarissa Menin.", ajuste: "inteira" }
      ],
      texto: `
A SEACARUSO participou, no dia 23 de novembro, do Summit Dragagem 2026, realizado em Santos (SP) pelo Grupo Tribuna, com apoio institucional da PIANC Brasil. O evento reuniu os principais players do mercado de dragagem no país. A empresa foi representada pela Diretora Técnica, Clarissa Brelinger Menin, que passou a integrar o grupo de trabalho que vai discutir, em conjunto com a PIANC, os Termos de Referência (TRs) para serviços de dragagem.

No mesmo evento, Clarissa foi homenageada pela PIANC-YP Brasil (Jovens Profissionais da PIANC), ao lado de outros colegas do grupo. O reconhecimento celebra seu pioneirismo como primeira presidente da organização no Brasil e sua dedicação à consolidação do grupo, que trabalha para aproximar os jovens profissionais do setor de portos e hidrovias e fortalecer a troca de conhecimento técnico.

A participação no Summit reforça o posicionamento da SEACARUSO como referência técnica em oceanografia, engenharia costeira e gestão ambiental portuária. Também amplia o relacionamento da empresa com clientes, draguistas e entidades estratégicas do setor.
`
    },
    {
      slug: "cafe-social",
      quadro: "Café Social",
      aberturaQuadro: true,
      titulo: "Conhecimento compartilhado, olhar ampliado",
      resumo: "Trocas de experiências fortalecem a equipe e ampliam o debate sobre os empreendimentos e as comunidades com quem trabalhamos.",
      topicos: [
        "Conclusão do Programa de Comunicação Social da ISA ENERGIA BRASIL",
        "Capacitação no SINGED Lab Desastres, no IBGE",
        "Racismo institucional e mulheres negras no mundo do trabalho"
      ],
      autor: "Gerly Sánchez",
      funcao: "Gerente do Time Socioeconômico",
      fotos: [
        { arquivo: "fotos/cafe-social-1.jpg", legenda: "Encontro do time socioeconômico, com participantes presentes e on-line.", ajuste: "inteira" }
      ],
      texto: `
Chegamos à segunda edição do Café Social, a coluna mensal em que o time socioeconômico compartilha com toda a CARUSO experiências, aprendizados e reflexões que também dialogam com outras áreas da empresa.

Desta vez, em vez de trazer um tema debatido nos nossos encontros quinzenais, abrimos espaço para outros conteúdos que queremos que a empresa conheça. O primeiro é a conclusão do Programa de Comunicação Social da ISA ENERGIA BRASIL, um projeto conduzido inteiramente pelo time socioeconômico. Foram cinco meses de campo, 56 empreendimentos de transmissão e 292 municípios em dez estados, além de muitas realidades conhecidas de perto ao longo do caminho. O segundo é a participação de Gerly, Andréia e Manuel na capacitação do SINGED Lab Desastres, no IBGE, que atualizou o time sobre as bases e plataformas oficiais que sustentam nossos estudos socioeconômicos.

A coluna também traz um texto de Andréia em alusão ao Dia da Consciência Negra. Nele, ela reflete sobre o racismo institucional e sobre a experiência das mulheres negras no mundo do trabalho, um convite para olharmos com atenção para as nossas próprias práticas e relações.

Pega um café e vem com a gente!
`
    },
    {
      slug: "pcs-isa-ambiental",
      quadro: "Café Social",
      titulo: "PCS ISA AMBIENTAL: 56 empreendimentos, dez estados e um time que fez acontecer",
      resumo: "A CARUSO concluiu as campanhas de Comunicação Social para a ISA ENERGIA BRASIL, um dos contratos mais relevantes do ano.",
      topicos: [
        "Cinco meses de campo, com cerca de 40 profissionais ao mesmo tempo no último mês",
        "Visitas, folders, cartazes e formulários georreferenciados no QField",
        "Comunicação Social como novo nicho de especialização da CARUSO"
      ],
      indicador: { valor: "292", texto: "municípios percorridos em dez estados" },
      autor: "Gerly M. Sánchez",
      funcao: "Gerente de Projetos",
      fotos: [
        { arquivo: "fotos/pcs-isa-1.jpg", legenda: "Entrega de folders a moradores próximos às linhas de transmissão.", foco: "50% 62%" },
        { arquivo: "fotos/pcs-isa-2.jpg", legenda: "Materiais sobre segurança perto das torres e prevenção de queimadas.", foco: "62% 30%" },
        { arquivo: "fotos/pcs-isa-3.jpg", legenda: "Morador com o folder sobre torres e linhas de transmissão.", foco: "58% 50%" },
        { arquivo: "fotos/pcs-isa-4.jpg", legenda: "Moradora recebe os materiais informativos do PCS.", ajuste: "inteira" },
        { arquivo: "fotos/pcs-isa-5.jpg", legenda: "Entrega de materiais em área rural no Espírito Santo.", foco: "60% 85%" }
      ],
      texto: `
A CARUSO concluiu as campanhas de Comunicação Social do projeto ISA AMBIENTAL PCS, desenvolvido para a ISA ENERGIA BRASIL. Foram 56 empreendimentos de transmissão de energia atendidos, entre Linhas de Transmissão e Subestações em operação. O resultado marca um dos contratos mais relevantes do ano para a empresa e mostra a capacidade do nosso time de fazer bem um trabalho grande e complexo.

Ao longo de cinco meses de campo, nossas equipes percorreram empreendimentos em Santa Catarina, Paraná, Rio Grande do Sul, Minas Gerais, Espírito Santo, Tocantins, Piauí, Maranhão, Mato Grosso do Sul e São Paulo, em um total de 292 municípios. O último mês foi o mais exigente: cerca de 40 profissionais trabalharam em campo ao mesmo tempo, espalhados por todo o estado de São Paulo. Manter essa operação coordenada, com qualidade e dentro do prazo, só foi possível graças ao planejamento cuidadoso e ao compromisso de cada pessoa envolvida.

Por trás desse resultado está um time interno dedicado. Eu, Gerly Sánchez, estive à frente da gerência do projeto, inicialmente gerido pela Thais até sua saída. Tauane ficou na coordenação, Roberta trouxe sua experiência como especialista do meio socioeconômico, e o time de GIS, coordenado por Eliezer e com o apoio fundamental de Felipe, deu a base técnica para o planejamento e o registro de todas as atividades. Cada frente teve um papel decisivo, e foi a integração entre elas que transformou um desafio logístico desse porte em uma entrega consistente.

O PCS chegou tanto ao público institucional quanto às comunidades e aos moradores próximos às linhas. As equipes fizeram visitas, entregaram folders e materiais informativos, fixaram cartazes e aplicaram formulários digitais pelo QField, o que garantiu dados organizados e georreferenciados. No contato direto com as comunidades lindeiras, levamos informações sobre a operação dos empreendimentos, os riscos e as restrições das faixas de servidão, a prevenção de queimadas, a conservação dos recursos naturais e os canais oficiais de comunicação e atendimento da ISA Energia. Mas essa troca também nos ensinou muito. Percorrer 292 municípios em dez estados nos permitiu conhecer novas realidades e entender como diferentes pessoas percebem e convivem com uma linha de transmissão. Encontramos contextos socioeconômicos muito diversos, que mostraram de perto as desigualdades do país e o avanço da monocultura Brasil adentro. Mas aguardem: em outra oportunidade, vamos trazer reflexões e discussões sobre essas experiências!

## Um novo nicho para a CARUSO

A conclusão deste projeto mostra que os Programas de Comunicação Social são um campo em que a CARUSO pode se especializar. Hoje contamos com uma equipe preparada, com experiência comprovada em operações de grande escala, domínio de ferramentas de geotecnologia e sensibilidade para dialogar com públicos muito diferentes. Com o setor de transmissão em expansão e as exigências socioambientais cada vez maiores, o PCS se mostra uma oportunidade estratégica de crescimento, e a CARUSO está pronta para ocupar esse espaço com excelência.
`
    },
    {
      slug: "capacitacao-ibge-singed",
      quadro: "Café Social",
      titulo: "Capacitação no IBGE: dados oficiais a serviço de estudos socioeconômicos mais precisos",
      resumo: "O time do meio socioeconômico participou do SINGED Lab Desastres, programa do IBGE sobre o uso de dados na prevenção e mitigação de desastres.",
      topicos: [
        "Portal do IBGE, IBGE Cidades, SIDRA e Panorama do Censo 2022",
        "Grade Estatística: estimativa de população em qualquer área de interesse",
        "Aplicação direta em faixas de servidão e áreas de influência"
      ],
      autor: "Gerly Sánchez",
      funcao: "Gerente do Time Socioeconômico",
      fotos: [
        { arquivo: "fotos/ibge-singed-1.jpg", legenda: "Participantes da capacitação do SINGED Lab Desastres, no IBGE.", ajuste: "inteira" }
      ],
      texto: `
No dia 17/11, Gerly, Andréia e Manuel, do time do meio socioeconômico da CARUSO, participaram de uma capacitação do SINGED Lab Desastres, uma iniciativa do IBGE para qualificar gestores públicos, gestores privados e outros profissionais no uso de informações estatísticas e geoespaciais na prevenção, no monitoramento e na mitigação de desastres. Criado com base na experiência das enchentes de 2024 no Rio Grande do Sul, o programa mostra como o uso estratégico de dados oficiais pode antecipar respostas e reduzir danos. Para o nosso time, foi uma oportunidade de conhecer por dentro as plataformas que já fazem parte da nossa rotina e de descobrir recursos novos para qualificar ainda mais nossas análises.

O curso começou pelo Portal do IBGE, a porta de entrada para todas as pesquisas do instituto. Em seguida, apresentou as três pesquisas centrais do tema desastres: a Pesquisa Especial sobre as Enchentes de 2024 no Rio Grande do Sul (PEERS), as Bases Cartográficas Contínuas e o levantamento de População em Áreas de Risco, feito em parceria com o Cemaden. Também foram apresentadas ferramentas que usamos com frequência na elaboração de diagnósticos socioeconômicos. O IBGE Cidades reúne indicadores, mapas, rankings e históricos de cada município, além de dados de outras instituições, como Datasus, INEP e Banco Central. O SIDRA é um banco de tabelas gratuito e sem cadastro, que dá acesso a resultados do Censo Demográfico, da PNAD Contínua, das pesquisas agrícola e pecuária municipais (PAM e PPM) e do PIB dos Municípios. Já o Panorama do Censo 2022 permite consultar indicadores até o nível do setor censitário, incluindo recortes de favelas e comunidades urbanas e a localização de endereços e estabelecimentos.

Um dos destaques foi a Plataforma Geográfica Interativa (PGI) do Censo 2022, que permite sobrepor camadas de dados demográficos, hidrografia, malha viária, territórios quilombolas e terras indígenas, e exportar os resultados em formatos como shapefile, KML e CSV. Outro foi a Grade Estatística do IBGE, que divide o território em células regulares de 200 m nas áreas urbanas e de 1 km nas áreas rurais, sem depender dos limites municipais ou dos setores censitários. Na prática, isso permite estimar com mais precisão quantas pessoas e domicílios existem dentro de uma área específica, como uma bacia hidrográfica, uma mancha de inundação ou a área de influência de um empreendimento. Um exemplo apresentado foram as enchentes de 2024 em Porto Alegre: cruzando a mancha de inundação com a grade, o IBGE estimou cerca de 149 mil pessoas e 65 mil domicílios atingidos. A capacitação terminou com uma atividade prática no QGIS, cruzando a Grade Estatística com a cartografia de risco geológico do Serviço Geológico do Brasil.

Para o time de socioeconomia, esse conteúdo tem aplicação direta. As bases do IBGE são a principal fonte oficial dos nossos diagnósticos, caracterizações de áreas de influência e programas socioambientais. Saber navegar bem por elas e combiná-las com ferramentas de geoprocessamento dá mais agilidade, consistência e precisão às nossas entregas. A Grade Estatística, por exemplo, abre novas possibilidades para estimar a população em faixas de servidão e áreas de influência de empreendimentos lineares, como linhas de transmissão.

A participação reforça o compromisso do meio socioeconômico da CARUSO em manter o time atualizado e qualificado. Acompanhar a evolução das plataformas oficiais e das ferramentas de análise e tratamento de dados socioeconômicos é parte essencial do nosso trabalho, para entregarmos estudos cada vez mais robustos e alinhados às melhores fontes disponíveis.
`
    },
    {
      slug: "o-trabalho-invisivel-de-pertencer",
      quadro: "Café Social",
      titulo: "O trabalho invisível de pertencer",
      resumo: "Em alusão ao Dia da Consciência Negra: uma reflexão sobre racismo institucional e a experiência das mulheres negras no mundo do trabalho.",
      topicos: [
        "Racismo institucional: critérios neutros, resultados desiguais",
        "De Estrelas além do tempo a Um defeito de cor",
        "Dados por raça e gênero para tornar a desigualdade visível"
      ],
      indicador: { valor: "30,7%", texto: "dos cargos gerenciais ocupados por pessoas negras (2025)" },
      autor: "Andréia Carvalho",
      funcao: "Cientista Social",
      fotos: [
        { arquivo: "fotos/trabalho-invisivel-1.jpg", legenda: "Kehinde, grafite digital inspirado em Um defeito de cor, de Ana Maria Gonçalves.", descricao: "Kehinde (obra inspirada em Um defeito de cor). Grafite digital inspirado na personagem central do romance de Ana Maria Gonçalves, recriando visualmente sua força, ancestralidade e trajetória de liberdade, memória e resistência.", foco: "50% 28%" },
        { arquivo: "fotos/trabalho-invisivel-2.jpg", legenda: "Emife é (2022), de Kika Carvalho. Museu de Arte do Rio (MAR).", descricao: "Emife é (2022). Obra da artista Kika Carvalho, inspirada no romance Um defeito de cor, de Ana Maria Gonçalves, apresentada na exposição homônima no Museu de Arte do Rio (MAR), Rio de Janeiro (RJ).", foco: "50% 40%" },
        { arquivo: "fotos/trabalho-invisivel-3.jpg", legenda: "Mural em homenagem a Antonieta de Barros (2025), de Gugie Cavalcanti, em Florianópolis (SC).", descricao: "Mural em homenagem a Antonieta de Barros (2025). Obra da artista Gugie Cavalcanti, localizada no Edifício Atlas, Centro de Florianópolis, Santa Catarina.", foco: "40% 30%" },
        { arquivo: "fotos/trabalho-invisivel-4.jpg", legenda: "Angela Davis (2019), mural de Panmela Castro em Nova York.", descricao: "Angela Davis (2019). Mural da artista e grafiteira brasileira Panmela Castro, realizado em Manhattan, Nova York (Estados Unidos), em homenagem à filósofa, intelectual e ativista reconhecida internacionalmente por sua atuação na luta antirracista e pela igualdade de gênero.", ajuste: "inteira" }
      ],
      texto: `
Você já olhou ao seu redor, no trabalho, e contou quantas pessoas pretas ou pardas estão com você? Agora olhe para cima: nas chefias e nas mesas onde as decisões são tomadas. Onde estão as pessoas negras na sua instituição? E onde elas não estão?

A resposta não é um acaso. Segundo o IBGE, pessoas pretas ou pardas eram 55,1% da população ocupada em 2025, mas ocupavam 30,7% dos cargos gerenciais. Nas chefias mais bem remuneradas, essa participação caía para 19,6%. Entre pessoas com ensino superior, mulheres pretas ou pardas recebiam, por hora, 52,7% do rendimento dos homens brancos. O diploma, sozinho, não garante a mesma conversão em renda e posição.

Para muitas mulheres negras, atravessar a porta de entrada significa assumir uma segunda jornada, que não consta em nenhum cargo: administrar a forma como serão percebidas. É calcular o tom antes de discordar numa reunião, para não ser lida como agressiva, e revisar duas vezes o relatório que outros entregariam de primeira. É ouvir que foi “firme demais” onde um colega seria elogiado pela assertividade.

O filme *Estrelas além do tempo* (2016), baseado no livro de Margot Lee Shetterly, mostra uma versão histórica desse trabalho invisível. Katherine Johnson, Dorothy Vaughan e Mary Jackson, matemáticas negras decisivas para o programa espacial dos Estados Unidos, enfrentavam banheiros segregados e nomes retirados de relatórios. Dorothy fez, por anos, o trabalho de supervisora sem o cargo nem o salário correspondente. A própria Shetterly observou que elas não estavam escondidas: não eram vistas.

Hoje não há placas nas portas, mas os mecanismos persistem de forma mais sutil: a ideia que só ganha peso quando repetida por outra pessoa, a autoria diluída no trabalho “da equipe”, a exigência de comprovar mais vezes a mesma competência.

No Brasil, essa história tem raízes próprias, e o título de *Um defeito de cor* (2006), de Ana Maria Gonçalves, carrega uma delas. No período colonial, pessoas negras e mestiças precisavam de uma “dispensa do defeito de cor” para ocupar certos cargos públicos e eclesiásticos: a cor era um impedimento registrado em norma. O romance acompanha Kehinde, africana escravizada que, nas ruas de Salvador, trabalha, aprende a ler e compra a própria liberdade. A liberdade, porém, não desfez as hierarquias raciais; elas apenas deixaram de estar escritas.

É o conceito de racismo institucional: normas e critérios aparentemente neutros que produzem resultados desiguais, mesmo sem intenção de discriminar. Lélia Gonzalez (1984) mostrou como raça e gênero fixaram as mulheres negras em três imagens, a mulata, a doméstica e a mãe preta, todas ligadas ao serviço, nenhuma à autoridade. Cida Bento (2022) chama de pacto narcísico da branquitude o acordo tácito pelo qual pessoas brancas se reconhecem umas às outras como aptas a ocupar posições de poder. Sueli Carneiro (2023) chama de epistemicídio a desvalorização dos saberes de pessoas negras; o nome de Katherine apagado dos relatórios é uma imagem precisa desse processo.

Quem pode discordar sem ser considerado difícil? Quem tem seus erros vistos como aprendizado? Quem precisa provar a mesma competência mais vezes? As respostas estão nos padrões que se repetem, não em episódios isolados.

Mulheres negras, porém, não são apenas sujeitos de exclusão. São profissionais, intelectuais, cientistas e lideranças, com direito também à dúvida, ao aprendizado e ao erro. Quem trabalha com diagnósticos sociais conhece uma regra simples: aquilo que não é medido tende a não ser visto. Quando os dados não são desagregados por raça e gênero, a desigualdade some das tabelas e, com ela, a urgência de enfrentá-la. Avançar exige um compromisso contínuo, que vai além das datas simbólicas: critérios claros de avaliação e promoção, dados por raça e gênero, canais seguros de escuta e formação de lideranças.

Volte, então, ao exercício do início. Pertencer não deveria ser um trabalho a mais. Como lembrou Angela Davis, em conferência na UFBA, em Salvador, em 2017: “Quando a mulher negra se movimenta, toda a estrutura da sociedade se movimenta com ela.”
`
    }
  ],

  // Página de aniversariantes do mês (aparece no fim da edição). Data no formato dia/mês.
  aniversariantes: {
    titulo: "Aniversariantes de novembro",
    pessoas: [
      { nome: "Vinícius Eduardo Beuther", data: "13/11", foto: "fotos/aniv-vinicius.jpg" },
      { nome: "Henrique Andrade Tomaz", data: "15/11", foto: "fotos/aniv-henrique.jpg" },
      { nome: "Grazyelle Rocha Pereira", data: "20/11", foto: "fotos/aniv-grazyelle.jpg" },
      { nome: "Hugo Freitas", data: "22/11", foto: "fotos/aniv-hugo.jpg" },
      { nome: "Ana Carolina Acosta", data: "26/11", foto: "fotos/aniv-ana.jpg" },
      { nome: "João Gabriel de Oliveira Topan", data: "27/11", foto: "fotos/aniv-joao.jpg" }
    ]
  },

  // Página "Nossos números" (aparece depois dos aniversariantes).
  // destaque: número principal, com as partes que o compõem (viram a barra dividida).
  // itens: outros números, ao lado.
  numeros: {
    titulo: "Nossos números",
    destaque: {
      valor: "166", texto: "consultores no total",
      partes: [
        { valor: "82", texto: "consultores internos na sede" },
        { valor: "84", texto: "consultores internos em obra" }
      ]
    },
    itens: [
      { valor: "70", texto: "projetos em andamento" }
    ]
  },

  // Página de despedidas (aparece depois de "Nossos números").
  despedidas: {
    titulo: "Despedidas",
    texto: "Agradecemos a cada um pela dedicação e pelas contribuições ao Grupo CARUSO. Desejamos muito sucesso nos próximos caminhos!",
    pessoas: [
      { nome: "Jenaína de Azevedo", foto: "fotos/desp-jenaina.jpg" },
      { nome: "Daniela Wilwert", foto: "fotos/desp-daniela.jpg" },
      { nome: "Francieli Santos", foto: "fotos/desp-francieli.jpg" },
      { nome: "Larissa Macedo", foto: "fotos/desp-larissa.jpg" },
      { nome: "Pamela Keyty", foto: "fotos/desp-pamela.jpg" },
      { nome: "Maria Eduarda Machado", foto: "fotos/desp-mariaeduarda.jpg" },
      { nome: "Luiz Eduardo Matos", foto: "fotos/desp-luiz.jpg" },
      { nome: "João Vitor Bonatto", foto: "fotos/desp-joaovitor.jpg" }
    ]
  },

  // Página "Vendas do mês" (aparece depois das despedidas).
  // cliente: nome do cliente (o "× CARUSO" é colocado automaticamente).
  vendas: {
    titulo: "Vendas do mês",
    itens: [
      { cliente: "AXIA", descricao: "Aditivo para o contrato do L1 (Bloco 1 e Bloco 2) para arqueologia, paleontologia e execução do PBA." },
      { cliente: "NEOENERGIA", descricao: "Contratação de serviço técnico ambiental para execução dos programas ambientais, gestão ambiental e suporte ao atendimento às condicionantes da licença ambiental da Usina Hidrelétrica Itapebi." }
    ]
  },

  // Página de dicas culturais (aparece no fim da edição).
  // Cada indicação abre uma janela com o texto completo.
  dicas: {
    titulo: "Nem tudo é trabalho...",
    autor: "Andréia Carvalho",
    funcao: "Cientista Social",
    introducao: "Neste mês da Consciência Negra, convidamos à reflexão por meio da literatura, da música e do cinema. São obras que nos ajudam a compreender o passado, questionar o presente e imaginar outras possibilidades de futuro.",
    fechamento: "A cultura também é um espaço de transformação. Conhecer outras narrativas, escutar vozes historicamente silenciadas e reconhecer diferentes trajetórias são caminhos fundamentais para a construção de uma sociedade antirracista.",
    itens: [
      {
        tipo: "Para ler",
        titulo: "Um defeito de cor",
        meta: "Ana Maria Gonçalves | 2006",
        capa: "fotos/dica-livro.jpg",
        texto: `Uma das mais importantes obras da literatura brasileira contemporânea para compreender as relações raciais no país, *Um defeito de cor* apresenta a história de Kehinde, uma mulher africana escravizada no Brasil do século XIX. A partir de uma narrativa que entrelaça ficção, memória e pesquisa histórica, Ana Maria Gonçalves reconstrói a formação da sociedade brasileira sob a perspectiva de uma mulher negra. Uma leitura indispensável para compreender nossa história, suas permanências e o protagonismo negro na construção do Brasil.`
      },
      {
        tipo: "Para ouvir",
        titulo: "Do Cóccix até o Pescoço",
        meta: "Elza Soares | 2002",
        capa: "fotos/dica-disco.jpg",
        texto: `Com sua voz inconfundível e sua potência interpretativa, Elza Soares transforma música em instrumento de denúncia social e resistência. O álbum reúne diferentes sonoridades da música brasileira e apresenta a emblemática canção *A Carne*, que expõe a histórica desvalorização das vidas negras. Mais de duas décadas após seu lançamento, a obra permanece necessária e inquietantemente atual.`
      },
      {
        tipo: "Para assistir",
        titulo: "Estrelas Além do Tempo",
        meta: "Direção: Theodore Melfi | 2016",
        capa: "fotos/dica-filme.jpg",
        texto: `Baseado em uma história real, o filme acompanha Katherine Johnson, Dorothy Vaughan e Mary Jackson, três mulheres negras que desempenharam papéis fundamentais no programa espacial norte-americano. Em um ambiente profissional marcado pela segregação racial e pela desigualdade de gênero, elas precisaram enfrentar barreiras institucionais para que suas competências fossem reconhecidas. A obra nos convida a refletir sobre meritocracia, racismo institucional, invisibilidade intelectual e o direito das mulheres negras de ocupar espaços de ciência, conhecimento e poder.`
      }
    ]
  }
});
