// Language toggle. English lives in index.html and is always the default;
// Portuguese strings below replace the elements marked with data-i18n="<key>".
// To edit a translation, find the key on the element in index.html.
(function () {
  var PT = {
  "t001": "Pular para o conteúdo",
  "t002": "Experiência",
  "t003": "Pesquisa",
  "t004": "Código",
  "t005": "Sobre",
  "t006": "Contato",
  "t007": "Desenvolvedor Backend Sênior · Campo Grande/MS · Brasil · UTC-4 · Remoto",
  "t008": "Construo microsserviços Java e as integrações que os conectam.",
  "t009": "5+ anos de desenvolvimento com Java, além de 6+ anos de pesquisa em algoritmos e otimização. Desenvolvo APIs REST, microsserviços e integrações para sistemas corporativos de grande porte em seguros, telefonia e setor público, com Spring Boot, Quarkus, AWS e Kafka, e investigo problemas em produção até a causa raiz. Também sou Doutor em Ciência da Computação, com pesquisa em algoritmos e grafos.",
  "t010": "Enviar e-mail",
  "t011": "Grafo de De Bruijn com quatro nós, 00, 01, 10 e 11, ligados por oito arestas direcionadas",
  "t012": "Um grafo de De Bruijn, a estrutura no centro da minha pesquisa de doutorado.",
  "t013": "Experiência",
  "t014": "Desenvolvedor de Software Sênior <span>T.O. Brasil · Rio de Janeiro/RJ · Remoto</span>",
  "t015": "mai 2025 até o momento",
  "t016": "Alocado na Prudential do Brasil, desenvolvendo e evoluindo APIs RESTful e microsserviços em Java (Spring Boot) e Python para integrações com parceiros de seguros.",
  "t017": "<strong>Desafio:</strong> Falhas recorrentes no processamento de propostas, apólices e arrecadações da XP Seguradora, que sempre exigiam reprocessamento manual. <strong>Solução:</strong> Investigação de causa raiz com logs no Splunk e debug local, que revelou um cache que descartava eventos Kafka subsequentes da mesma proposta, mesmo quando traziam status diferentes que exigiam tratamentos distintos. Refatoração completa do serviço para tratar cada cenário e rastreabilidade ponta a ponta com <code>transactionId</code> propagado por toda a transação. <strong>Resultado:</strong> Eventos legítimos deixaram de ser ignorados, reduzindo os reprocessamentos manuais, e qualquer requisição passou a ser rastreável do início ao fim nos logs.",
  "t018": "<strong>Desafio:</strong> Integrar a cotação de seguro de vida do Itaú Seguros sem acoplar as regras exclusivas do parceiro aos serviços internos. <strong>Solução:</strong> Implementação do zero de uma arquitetura em camadas: adapter-base genérico (cotação com campos amplos), adapter-dedicado com as regras exclusivas do Itaú e uma camada de aggregation que orquestra os serviços internos (acúmulo de risco, geração do PDF da cotação etc.), únicos com acesso ao banco. <strong>Resultado:</strong> Fluxo de cotação isolado por parceiro, com base genérica reutilizável para a entrada de novos parceiros.",
  "t019": "Desenvolvimento do notificador assíncrono com o Itaú: o adapter-dedicado recebe o evento e enfileira no SQS, e o notificador consulta a proposta completa no Itaú, atualiza a proposta internamente e devolve o status de sucesso ou erro ao parceiro.",
  "t020": "Apoio à liderança técnica, suporte ao time em decisões sobre microsserviços Java e cobertura técnica na ausência do Tech Leader.",
  "t021": "Uso de Claude com MCP, incluindo criação de skills e rules para código Java/Spring Boot, integração com repositórios e Jira e análise de logs.",
  "t022": "Desenvolvedor de Software Pleno <span>Inovvati Tecnologia · Campo Grande/MS · Híbrido</span>",
  "t023": "dez 2024 a mai 2025",
  "t024": "Alocado no Detran-MS, atuando em sistemas corporativos integrados a plataformas legadas e em iniciativas de acessibilidade.",
  "t025": "<strong>Desafio:</strong> Tornar as provas acessíveis a alunos que precisam ouvir as questões durante a avaliação. <strong>Solução:</strong> Participação na PoC do “Ledor de Prova”, com Text-to-Speech da OpenAI e JavaScript, desenvolvendo a página que simula uma prova com leitura das questões em voz naturalizada. <strong>Resultado:</strong> PoC apresentada e demonstrada ao time de gestão do Detran-MS.",
  "t026": "Manutenção e evolução, em Java EE, do sistema usado pelos operadores para gerenciar as etapas da emissão da CNH, com integração a sistemas legados em mainframe e uso intensivo de SQL nativo.",
  "t027": "Criação e manutenção de relatórios operacionais e analíticos com Eclipse BIRT.",
  "t028": "Java EE · SQL · JavaScript · OpenAI TTS · Eclipse BIRT · Integração com mainframe",
  "t029": "Desenvolvedor de Software Sênior, antes Pleno <span>Canopus · Porto Alegre/RS · Remoto</span>",
  "t030": "out 2021 a nov 2024",
  "t031": "Alocado na Akross, cliente Claro, desenvolvendo microsserviços Java (Spring Boot e Quarkus) para soluções de contratação de ofertas da Claro. Pleno a partir de out 2021 e Sênior a partir de nov 2023.",
  "t032": "Integração dos microsserviços com DynamoDB, S3, SQS, SNS, Step Functions e EventBridge.",
  "t033": "<strong>Desafio:</strong> O time de operações precisava reprocessar manualmente as mensagens acumuladas nas filas DLQ. <strong>Solução:</strong> PoC em Go de um serviço que monitora as filas e dispara o reprocessamento automático ao atingir um limite de mensagens. <strong>Resultado:</strong> Homologado pelo time e adotado como reprocessador oficial de DLQs, eliminando o reprocessamento manual.",
  "t034": "Implementação em Quarkus de um serviço de cobrança via SMS, que verifica no banco se o SMS já foi enviado, checa pendências e valida a janela permitida antes de enviar. A escolha do Quarkus serviu também para avaliar o desempenho do framework.",
  "t035": "Implementação experimental da arquitetura hexagonal (Ports &amp; Adapters), funções serverless (AWS Lambda) em Python e CI/CD com Bitbucket Pipelines.",
  "t036": "Pesquisador em Ciência da Computação, Doutorado e Mestrado <span>UFMS · Programa de Pós-Graduação em Ciência da Computação · Campo Grande/MS</span>",
  "t037": "jan 2018 a ago 2024",
  "t038": "Pesquisa em algoritmos e heurísticas para teoria dos grafos e bioinformática, com três publicações em conferências internacionais, uma publicação em preprint e estágio em docência em Algoritmos e Programação I e II. Veja os artigos em <a href=\"#research\">Pesquisa</a>.",
  "t039": "Doutorado <span>jan 2020 a ago 2024</span>",
  "t040": "<strong>Desafio:</strong> Mapear sequências de DNA em grafos de De Bruijn, em que os algoritmos exatos estouravam memória ou passavam de 24 horas de execução. <strong>Solução:</strong> Prova da equivalência entre grafos de De Bruijn e grafos de sequência simples, que permitiu implementar algoritmos exatos da literatura, e criação de 4 heurísticas. Estudo de uma variante NP-completa (mudanças no grafo), com a reformulação do problema e implementação de um algoritmo exato polinomial (BMTC, com emparelhamento bipartido e algoritmo húngaro). <strong>Resultado:</strong> Heurísticas que não estouram memória, com acurácia competitiva com BGREAT e BrownieAligner, validadas com dados reais do NCBI e publicadas no ICCSA 2023.",
  "t041": "Mestrado <span>jan 2018 a fev 2020</span>",
  "t042": "<strong>Desafio:</strong> Encontrar trechos de DNA específicos de um grupo de sequências, que funcionam como assinaturas para diferenciar grupos, tolerando até k diferenças (distância de Hamming), com solução exata de alto custo computacional. <strong>Solução:</strong> Heurísticas que calculam só parte da matriz de comparação e paralelização do processamento em cluster com MPI (C++). <strong>Resultado:</strong> Redução do custo da solução exata, com resultados publicados no BSB 2018 e no IEEE BIBE 2019.",
  "t043": "C++ · MPI · Python · Algoritmos · Heurísticas · Teoria dos grafos · Bioinformática · Escrita científica",
  "t044": "Experiências anteriores e atividades acadêmicas, 2011 a 2017",
  "t045": "Acadêmicas",
  "t046": "Monitor, FACOM-UFMS, set a dez 2017",
  "t047": "Voluntário em Linguagens Formais e Autômatos: auxílio aos alunos com listas de exercícios e teoria, e apoio ao professor em aulas e avaliações.",
  "t048": "Voluntário na organização de evento, FACOM-UFMS, set a dez 2017",
  "t049": "Logística, programação e divulgação do V Ciclo de Palestras.",
  "t050": "Monitor voluntário, DESTACOM, FACOM-UFMS, jan a dez 2015",
  "t051": "Ensino de lógica de programação para alunos de escolas públicas e privadas com Computação Desplugada e introdução a Python.",
  "t052": "Bolsista, PET Sistemas, UFMS, nov 2014 a dez 2017",
  "t053": "Pesquisa sobre registro de software no Brasil, monitoria em Algoritmos e Programação e Programação Orientada a Objetos I, Redmine em Ubuntu Server, e instalação e manutenção do Rocks Cluster (Hadoop).",
  "t054": "Profissionais",
  "t055": "Estagiário, LEDES, mai a set 2016",
  "t056": "Desenvolvimento web com o framework Titan, baseado em XML.",
  "t057": "Bitsis, ago 2013 a ago 2014",
  "t058": "Estagiário no desenvolvimento de novas aplicações a partir de ago 2013 e Desenvolvedor de Software Júnior a partir de dez 2013. Desenvolvimento e manutenção de sistemas corporativos em .NET e SQL Server, e relatórios com Crystal Reports para demandas da Fiat Enzo.",
  "t059": "Grupo Plaenge, dez 2012 a jul 2013",
  "t060": "Estagiário em suporte técnico: atendimento a usuários, manutenção de computadores e resolução de problemas de rede.",
  "t061": "Viação Cruzeiro do Sul, fev a dez 2012",
  "t062": "Jovem aprendiz em suporte técnico: manutenção de computadores, atendimento aos funcionários e apoio às rotinas de TI e infraestrutura.",
  "t063": "Coca-Cola FEMSA, fev 2011 a jan 2012",
  "t064": "Jovem aprendiz em recursos humanos pelo SENAI-MS, cadastrando funcionários nos serviços de benefícios.",
  "t065": "Baixe meu CV: <a href=\"assets/curriculo_lucas_english.pdf\" download=\"Lucas_Rocha_CV_EN.pdf\" hreflang=\"en\">inglês</a> e <a href=\"assets/curriculo_lucas_carinhanha.pdf\" download=\"Lucas_Rocha_CV_PT.pdf\" hreflang=\"pt-BR\">português</a>",
  "t066": "Ferramentas",
  "t067": "Java, Spring Boot, Quarkus, Java EE, APIs REST, microsserviços, Gradle",
  "t068": "Arquitetura",
  "t069": "Microsserviços, APIs REST, Arquitetura Hexagonal, mensageria assíncrona, observabilidade, integração de sistemas, desenho de soluções",
  "t070": "Cloud e operações",
  "t071": "Dados e mensageria",
  "t072": "Linguagens de programação",
  "t073": "Desenvolvimento assistido por IA",
  "t074": "Claude Code, integrações MCP, Cursor, skills e rules próprias para Java e Spring Boot, análise de logs e incidentes com IA",
  "t075": "Pesquisa",
  "t076": "Algoritmos, heurísticas, otimização, teoria dos grafos, bioinformática, computação paralela com MPI",
  "t077": "Pesquisa",
  "t078": "Mestrado e Doutorado na UFMS em problemas de sequências em bioinformática, desenvolvendo algoritmos e executando experimentos computacionais em C++ e Python.",
  "pub-lead": "Como autor principal",
  "pub-coauthor": "Como coautor",
  "pub-etc-title": "Algoritmo para Alinhamento de Sequências em Grafos de Sequências com Economia de Espaço",
  "pub-etc": "Resumo estendido, XI Encontro de Teoria da Computação (ETC), Gramado/RS. Autora principal: Thayná A. Gimenez. Reduz o uso de memória do alinhamento em troca de um fator logarítmico no tempo.",
  "t079": "Preprint no bioRxiv. Reformula o problema para que um algoritmo polinomial possa ser aplicado.",
  "t080": "23ª International Conference on Computational Science and its Applications (ICCSA), Springer. <a class=\"quiet\" href=\"https://www.biorxiv.org/content/10.1101/2023.02.05.527069v3\">Preprint</a>",
  "t081": "19ª IEEE International Conference on Bioinformatics and Bioengineering (BIBE), Atenas, Grécia.",
  "t082": "Artigo curto, 11º Simpósio Brasileiro de Bioinformática (BSB), Niterói, Brasil.",
  "t083": "Código",
  "t084": "Software de pesquisa",
  "t085": "Trabalho de doutorado sobre mapeamento de sequências em grafos de De Bruijn: um algoritmo exato com quatro heurísticas, além de um algoritmo exato polinomial para mudanças no grafo.",
  "t086": "Trabalho de mestrado sobre o Problema da Seleção das Subcadeias Específicas, usado para encontrar marcadores genéticos: dois algoritmos exatos, duas heurísticas e uma versão paralela com MPI.",
  "t087": "Agrupamento de DNA sem alinhamento com mean shift, criado para comparação com o projeto irmão, <em>PyKmClust</em>.",
  "t088": "O mesmo problema de agrupamento resolvido com k-means sobre vetores de frequência de k-mers.",
  "rs-demo": "Ver simulação →",
  "rs-code": "Código-fonte",
  "rs-thesis": "Tese (PDF)",
  "rs-dissertation": "Dissertação (PDF)",
  "t089": "Projetos de estudo, feitos durante cursos",
  "t090": "<a href=\"https://github.com/LucasBarbosaRocha/hexagonal\">hexagonal</a> API de cadastro de clientes com Arquitetura Hexagonal, Spring Boot, MongoDB e Kafka",
  "t091": "<a href=\"https://github.com/LucasBarbosaRocha/apache-kafka\">apache-kafka</a> Produtores e consumidores de String e JSON com Spring Boot, usando grupos de consumidores e partições",
  "t092": "<a href=\"https://github.com/LucasBarbosaRocha/Quarkus-social\">Quarkus-social</a> API de rede social com Quarkus, em que só seguidores leem os posts",
  "t093": "<a href=\"https://github.com/LucasBarbosaRocha/parking\">parking</a> API de estacionamento com Spring Boot, MySQL e JWT: perfis de acesso, entrada, saída e cálculo do valor",
  "t094": "<a href=\"https://github.com/LucasBarbosaRocha/dev-book-api\">dev-book-api</a> e <a href=\"https://github.com/LucasBarbosaRocha/dev-book-application-web\">aplicação web</a> Rede social em Go: API REST com PostgreSQL e cliente web",
  "t095": "Formação",
  "t096": "Doutorado em Ciência da Computação, UFMS <span>2020 a 2024</span>",
  "t097": "Abordagens para o Problema de Mapeamento de Sequências em Grafos de De Bruijn. Bolsa CAPES, 2020 a 2021. Orientadores: Francisco Eloi Soares de Araújo e Said Sadique Adi.",
  "t098": "Mestrado em Ciência da Computação, UFMS <span>2018 a 2020</span>",
  "t099": "Abordagens para o Problema de Seleção de Substrings Específicas usando Distância de Hamming. Bolsa CAPES, 2018 a 2019. Mesmos orientadores.",
  "t100": "Bacharelado em Sistemas de Informação, UFMS <span>2014 a 2018</span>",
  "t101": "O problema da seleção de primers específicos usando distância de Hamming. Bolsa PET, desafios de programação e Maratona de Programação SBC 2017.",
  "t102": "Análise e Desenvolvimento de Sistemas, Uniderp <span>2012 a 2013</span>",
  "t103": "Não concluído. Participação na maratona de programação.",
  "t104": "Técnico em Informática, E.E. Waldemir Barros da Silva <span>2008 a 2011</span>",
  "t105": "Integrado ao ensino médio. Participação na Olimpíada Brasileira de Informática.",
  "t106": "Certificações",
  "t107": "Anthropic, jun 2026",
  "t108": "Arquitetura Hexagonal, Apache Kafka, APIs REST com Spring Boot, Quarkus, Golang",
  "t109": "Competições de programação",
  "t110": "Maratona de Programação ICPC, 2017. Maratona de Programação Paralela SBC, 2019.",
  "t111": "Idiomas",
  "t112": "Inglês: intermediário, Duolingo 129 (jun 2026). Francês: básico, Duolingo 14 (out 2026).",
  "t113": "Sobre mim",
  "t114": "Eu transformo tereré em código.",
  "t115": "Fora do trabalho, amo animais e sou aspirante a violoncelista amador.",
  "t116": "Contato",
  "a001": "Seções",
  "a002": "Lucas sentado em casa, segurando um cachorrinho marrom no colo",
  "a003": "Lucas ao ar livre junto a uma cerca de fazenda, de óculos escuros, segurando um copo de tereré",
  "a004": "Dois cachorros sentados no piso, um pequeno de colete estampado e um grande de moletom azul-marinho",
  "a005": "Lucas de terno ao lado da esposa, de vestido longo verde",
  "a006": "Próxima foto",
  "a007": "Lucas em pé em casa, ao lado do seu violoncelo no estojo aberto"
};

  var META = {
    en: {
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
      toggle: 'PT',
      toggleLang: 'pt-BR',
      toggleLabel: 'Ver em português'
    },
    pt: {
      title: 'Desenvolvedor Sênior',
      description: 'Desenvolvedor backend sênior com Java, Spring Boot, Quarkus, AWS e Apache Kafka. Doutor em Ciência da Computação.',
      toggle: 'EN',
      toggleLang: 'en',
      toggleLabel: 'View in English'
    }
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var original = nodes.map(function (el) { return el.innerHTML; });

  var attrs = ['alt', 'aria-label'];
  var attrNodes = [];
  attrs.forEach(function (name) {
    document.querySelectorAll('[data-i18n-' + name + ']').forEach(function (el) {
      attrNodes.push({ el: el, name: name, key: el.getAttribute('data-i18n-' + name), en: el.getAttribute(name) });
    });
  });

  var button = document.getElementById('lang-toggle');
  var current = 'en';

  function apply(lang) {
    var pt = lang === 'pt';
    nodes.forEach(function (el, i) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = pt && PT[key] ? PT[key] : original[i];
    });
    attrNodes.forEach(function (a) {
      a.el.setAttribute(a.name, pt && PT[a.key] ? PT[a.key] : a.en);
    });
    var m = META[lang];
    document.documentElement.lang = pt ? 'pt-BR' : 'en';
    document.title = m.title;
    document.querySelector('meta[name="description"]').content = m.description;
    button.textContent = m.toggle;
    button.setAttribute('lang', m.toggleLang);
    button.setAttribute('aria-label', m.toggleLabel);
    // the demos read ?lang=pt, so they open in the same language as this page
    document.querySelectorAll('a[data-demo]').forEach(function (a) {
      a.href = a.href.split('?')[0] + (pt ? '?lang=pt' : '?lang=en');
    });
    current = lang;
  }

  button.addEventListener('click', function () {
    apply(current === 'en' ? 'pt' : 'en');
  });
})();
