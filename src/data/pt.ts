import type { Content } from './types';
import { REF_URLS as R, THESIS_PDF } from './site';

/** Página em português (/pt/). Mesmos fatos de en.ts; textos-base no master (em português). */
export const pt: Content = {
  lang: 'pt',
  htmlLang: 'pt-BR',
  path: '/pt/',
  title: 'Felipi Adenildo Soares Sousa · Engenheiro de Computação',
  description:
    'Felipi Adenildo Soares Sousa, engenheiro de computação pela Universidade de São Paulo. Software, dados e IA, e gestão de projetos dos requisitos à entrega.',
  ui: {
    skip: 'Pular para o conteúdo',
    role: 'Engenheiro de Computação',
    about: 'Sobre',
    sections: 'Seções',
    profile: 'Perfil',
    themeToggle: 'Alternar entre tema claro e escuro',
    otherLang: { label: 'English', href: '/', hreflang: 'en' },
    copyEmail: 'Copiar endereço de e-mail',
    viewPhoto: 'Ver foto maior',
    closePhoto: 'Fechar',
    photoAlt: 'Felipi Adenildo Soares Sousa',
    photoLargeAlt: 'Felipi Adenildo Soares Sousa na formatura, em frente ao letreiro da EESC USP',
    seeTerms: 'Ver os 14 mandatos',
    allPosts: 'Todos os posts no blog',
    result: 'Resultado:',
    tools: 'Ferramentas',
    updated: 'Atualizado em dez 2026',
  },
  bioHtml:
    'Sou <strong>engenheiro de computação</strong> pela Universidade de São Paulo. Trabalho com software, dados e IA e gerencio projetos dos requisitos à entrega.',
  place: 'São Carlos, Brasil',
  school: 'Universidade de São Paulo',
  contacts: { email: 'E-mail', cv: 'Currículo (PDF)', linkedin: 'LinkedIn', github: 'GitHub', blog: 'Blog' },
  nav: [
    { id: 'experience', label: 'Experiência' },
    { id: 'research', label: 'Pesquisa' },
    { id: 'education', label: 'Formação' },
    { id: 'service', label: 'Atividades' },
    { id: 'skills', label: 'Competências' },
    { id: 'writing', label: 'Textos' },
  ],
  headings: {
    experience: 'Experiência',
    research: 'Pesquisa e projetos',
    education: 'Formação',
    service: 'Representação estudantil e atividades',
    skills: 'Competências',
    languages: 'Idiomas',
    awards: 'Prêmios',
    writing: 'Textos',
  },
  aboutHtml: [
    'Cursei Engenharia de Computação na USP São Carlos. Durante a graduação, passei três anos no <a href="#exp-btg">BTG Pactual</a>, automatizando o trabalho do middle office. ' +
      'Meu principal projeto substituiu o acompanhamento manual de assinaturas de contratos, centenas de documentos por dia, por um rastreador construído com APIs e AWS.',
    'Com o tempo, assumi projetos próprios e ajudei a selecionar e acompanhar novos estagiários. ' +
      'Depois passei seis meses na <a href="#exp-hvar">HVAR Consulting</a>, construindo backend e pipelines de dados em GCP para um produto de IA voltado a call centers.',
    'No campus, ajudei a fundar o <a href="#gatos">Gatos do C2</a>, grupo que cuida da colônia de gatos. ' +
      'Esse trabalho virou o <a href="#tcc">meu TCC</a>, um pipeline de visão computacional para tornar o manejo da colônia mais ético e eficiente. ' +
      'Também fui representante discente eleito em <a href="#service">14 mandatos</a>.',
    'Hoje faço o MBA em Engenharia de Software da USP/Esalq.',
  ],
  jobs: [
    {
      id: 'exp-hvar',
      title: 'Estagiário de Dados (Big Data) · HVAR Consulting',
      where: 'Remoto',
      when: 'abr – set 2024',
      points: [
        'Construí pipelines ETL/ELT em Python no GCP (BigQuery, Cloud Storage, Cloud Functions e Cloud Run) para os dados de atendimento do call center.',
        'Fiz a modelagem do banco de dados e desenvolvi módulos de backend em Python para um produto de IA de gestão de call centers.',
      ],
      tools: ['Python', 'GCP', 'BigQuery', 'ETL/ELT', 'Modelagem de dados'],
    },
    {
      id: 'exp-btg',
      title: 'BTG Pactual',
      where: 'Time de automação · projetos para várias áreas, principalmente o middle office · São Paulo · três cargos',
      when: 'jul 2020 – nov 2023',
      roles: [
        {
          title: 'Assistente Bancário (Automação de Software)',
          where: 'Híbrido',
          when: 'nov 2022 – nov 2023',
          points: [
            'Desenvolvi e mantive pipelines de automação em Python, JavaScript e AWS (EC2, S3, RDS, Lambda).',
            'Integrei as APIs da Clicksign e da DocuSign para gerar, formalizar e registrar documentos de clientes.',
            'Liderei a digitalização e a automação do onboarding de clientes do FIS Privatbank, banco de Luxemburgo que o BTG Pactual estava adquirindo.',
            'Como contato técnico, em inglês, coordenei fluxos de documentos em nuvem e expliquei decisões técnicas a quem não era da área, em outro fuso.',
            'Atuei em stacks diferentes: front-ends em TypeScript, serviços em Python e Node.js, contêineres em nuvem, bancos relacionais e NoSQL.',
            'Liderei um projeto de organização de documentos fiscais e contábeis, integrado ao SAP e a sistemas do governo.',
            'Documentei os projetos e ajudei a selecionar e acompanhar novos estagiários.',
          ],
          tools: ['Python', 'JavaScript', 'TypeScript', 'AWS', 'Clicksign', 'DocuSign', 'SQL', 'NoSQL'],
        },
        {
          title: 'Estagiário',
          where: 'Remoto',
          when: 'jan 2021 – nov 2022',
          points: [
            'Liderei a construção de um rastreador de assinaturas em tempo real, em Python, integrado à API da Clicksign e a um dashboard web.',
            'O rastreador substituiu o acompanhamento manual de milhares de documentos por mês e eliminou cerca de 3 a 5 horas diárias de controle.',
            'Coordenei projetos de automação entre áreas do banco, com responsabilidade direta pelas entregas.',
            'Levantei requisitos com a operação, apresentei sistemas a gestores e heads, treinei usuários e negociei prioridades entre as áreas.',
            'Organizei em Power BI os dados do middle office e da formalização; os painéis eram usados por várias áreas e seus gestores.',
            'Participei de uma modernização que levou sistemas legados para AWS, React, Python, SQL e NoSQL. Ela uniu mais de cinco fluxos em um sistema usado por várias áreas.',
          ],
          tools: ['Python', 'Clicksign API', 'Power BI', 'AWS', 'React', 'SQL'],
        },
        {
          title: 'Estagiário de Verão',
          where: 'Remoto',
          when: 'jul – ago 2020',
          points: [
            'Escrevi scripts em VBA, SQL Server e Python para automatizar tarefas do time de Seguros.',
            'Corrigi e migrei planilhas de Excel/VBA ligadas ao SQL Server que tinham erros e furos de auditoria, conciliando os dados.',
            'Gerei relatórios gerenciais da carteira de seguros e resseguros de uma empresa do grupo.',
          ],
          tools: ['VBA', 'SQL Server', 'Python', 'Excel'],
        },
      ],
    },
  ],
  projects: [
    {
      id: 'tcc',
      title: 'Trabalho de conclusão de curso',
      org: 'USP · orientador: Prof. Matheus Machado dos Santos',
      when: '2026',
      cover: 'thesis',
      highlight: true,
      work: {
        label:
          'Estudo e Concepção de um Sistema de Monitoramento e Apoio ao Manejo por Visão Computacional para a Colônia de Gatos da USP São Carlos',
        href: THESIS_PDF,
      },
      desc:
        'Especifica o hardware de captura dos pontos de alimentação e um pipeline em quatro fases: ingestão, detecção de fauna, classificação de espécie e reidentificação individual. ' +
        'Usa MegaDetector, SpeciesNet, MegaDescriptor e PetFace, com revisão humana dos casos incertos. ' +
        'Pessoas são borradas para cumprir a LGPD. Avaliado em bases públicas (Felidae, PetFace, Kaggle Cats).',
      result: 'um estudo de concepção que mostra que o sistema é viável, condicionado à validação com dados coletados no campus.',
      links: [
        { label: 'PDF', href: THESIS_PDF },
        { label: 'Código (felinet)', href: 'https://github.com/felipiadenildo/felinet' },
      ],
      tools: ['Python', 'PyTorch'],
    },
    {
      id: 'gatos',
      title: 'Gatos do C2',
      org: 'Membro fundador e voluntário · projeto de extensão da USP São Carlos',
      when: 'jul 2022 – hoje',
      cover: 'gatos',
      desc:
        'Um grupo de alunos e funcionários que virou projeto de extensão para o manejo ético da colônia de gatos do campus. ' +
        'Usamos o método captura, esterilização e devolução (CED), com a ONG Amigos Salvando Amigos e protetores da cidade.',
      result:
        'ações contínuas de castração, vacinação, resgate, adoção e conscientização, e a formalização do grupo como projeto de extensão da USP.',
      facts: ['50+ animais castrados ou adotados', 'Projeto de extensão da USP', 'Virou meu TCC'],
      links: [
        { label: 'Instagram', href: 'https://www.instagram.com/gatosdoc2/' },
        {
          label: 'Palestra no Projeto Pequeno Cidadão',
          href: 'https://saocarlos.usp.br/palestra-conscientiza-alunos-do-projeto-pequeno-cidadao-sobre-respeito-e-bem-estar-animal/',
        },
      ],
      tools: [],
    },
    {
      id: 'pub',
      title: 'Iniciação científica, Projeto Memória Virtual',
      org: 'Bolsa PUB, ICMC-USP · orientadora: Profa. Elisa Yumi Nakagawa',
      when: 'set 2020 – set 2021',
      cover: 'memoria',
      desc:
        'Um sistema web livre, mantido pelo ICMC desde 2003, que cataloga acervos históricos brasileiros, como os museus do próprio instituto.',
      result:
        'participei da engenharia e do desenvolvimento do sistema e aprendi a trabalhar num código que muitos alunos construíram ao longo dos anos.',
      links: [
        { label: 'O sistema', href: 'https://mff.icmc.usp.br/historia' },
        { label: 'GitHub', href: 'https://github.com/memoriavirtual' },
      ],
      tools: [],
    },
    {
      id: 'law',
      title: 'Site de escritório de advocacia',
      org: 'Freelance',
      when: '',
      cover: 'law',
      desc: 'Landing page de um escritório de direito previdenciário, incluindo domínio, SEO e manutenção.',
      result: 'no ar em julianarangel.adv.br.',
      links: [
        { label: 'julianarangel.adv.br', href: 'https://julianarangel.adv.br' },
        { label: 'Código', href: 'https://github.com/felipiadenildo/site-advogada-juliana' },
      ],
      tools: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    },
  ],
  covers: {
    thesis: {
      kicker: 'TCC · 2026',
      figure: '4',
      caption: ['fases, da câmera', 'ao gato individual'],
      steps: ['Captura', 'Detecção', 'Espécie', 'Reidentificação'],
      label: 'Pipeline em quatro fases: captura, detecção, classificação da espécie e reidentificação do gato',
    },
    gatos: {
      kicker: 'EXTENSÃO',
      figure: '50+',
      caption: ['gatos castrados', 'ou adotados'],
      steps: ['Captura', 'Castração', 'Devolução'],
      label: 'Ciclo de captura, castração e devolução; mais de 50 gatos castrados ou adotados',
    },
    memoria: {
      kicker: 'PESQUISA',
      figure: 'Java',
      caption: ['catálogo web de', 'acervos históricos'],
      steps: ['Item', 'Instituição', 'Mídia', 'Descritores'],
      label: 'Esboço do modelo de dados: cada bem patrimonial ligado à instituição, às mídias e aos descritores',
    },
    law: {
      kicker: 'FREELANCE',
      figure: 'No ar',
      caption: ['julianarangel.adv.br:', 'domínio, SEO, manutenção'],
      steps: [],
      label: 'Esboço da landing page do escritório, no ar em julianarangel.adv.br',
    },
  },
  studies: [
    {
      title: 'MBA em Engenharia de Software',
      org: 'USP/Esalq · online, em andamento',
      when: 'out 2026 – 2028',
      noteHtml: 'Especialização em cloud e DevOps, dados e IA aplicada, e arquitetura de software.',
    },
    {
      title: 'Bacharelado em Engenharia de Computação',
      org: 'Universidade de São Paulo, EESC e ICMC · São Carlos',
      when: 'fev 2019 – jul 2026',
      noteHtml: 'TCC em visão computacional, orientado pelo Prof. Matheus Machado dos Santos (<a href="#tcc">ver Pesquisa</a>).',
    },
    {
      title: 'Ciências Náuticas, um semestre',
      org: 'Escola de Formação de Oficiais da Marinha Mercante (EFOMM) · Belém',
      when: 'jan – jun 2018',
    },
    {
      title: 'Engenharia Mecânica, um semestre',
      org: 'Universidade Federal do Piauí (UFPI) · Teresina',
      when: 'jul – dez 2015',
    },
  ],
  service: [
    {
      title: 'Representante discente eleito, 14 mandatos',
      org: 'USP · EESC, ICMC e campus de São Carlos',
      when: '2019 – 2023',
      desc: 'Titular ou suplente em seis colegiados com voto, que decidem regras de curso, orçamento e infraestrutura, entre eles a Congregação e a Comissão de Graduação.',
      terms: [
        'out 2022 – out 2023 · Comissão de Cooperação Nacional e Internacional (CCNInt), ICMC · titular',
        'abr 2022 – abr 2023 · Comissão de Coordenação do Curso de Engenharia de Computação (CoC), EESC/ICMC · suplente',
        'abr 2022 – abr 2023 · Comissão de Graduação (CG), ICMC · titular',
        'abr 2022 – abr 2023 · Comissão de Coordenação do Curso de Engenharia de Computação (CoC), ICMC · suplente',
        'out 2021 – out 2022 · Congregação, EESC · suplente',
        'abr 2021 – abr 2022 · Comissão de Graduação (CG), EESC · suplente',
        'mar 2021 – mar 2022 · Comissão de Planejamento Acadêmico do Campus (CPACad), USP São Carlos · suplente',
        'mar 2021 – mar 2022 · Comissão de Coordenação do Curso de Engenharia de Computação (CoC), EESC/ICMC · titular',
        'mar 2021 – mar 2022 · Comissão de Graduação (CG), ICMC · titular',
        'mar 2021 – mar 2022 · Comissão de Coordenação do Curso de Engenharia de Computação (CoC), ICMC · titular',
        'out 2020 – out 2021 · Congregação, EESC · suplente',
        'mar 2020 – mar 2021 · Comissão de Biblioteca, ICMC · titular',
        'set 2019 – set 2020 · Comissão de Graduação (CG), ICMC · suplente',
        'set 2019 – set 2020 · Congregação, ICMC · suplente',
      ],
    },
    {
      title: 'Organização da Semana da Engenharia de Computação (SEnC)',
      org: 'EESC/ICMC',
      when: '2023',
      desc: 'Trouxe empresas para palestras e processos seletivos, entre elas o BTG Pactual, onde eu trabalhava, com gestores e patrocínio. Isso abriu vagas de estágio para alunos do curso.',
    },
    {
      title: 'Diretor de Eventos, SAEComp',
      org: 'Secretaria Acadêmica da Engenharia de Computação',
      when: '2021',
      desc: 'Como diretor de eventos, coordenei confraternizações, encontros de alunos, palestras e apresentações. Membro em 2020 e 2022.',
    },
    {
      title: 'Coordenador discente, Comissão dos 50 anos do ICMC',
      org: 'ICMC-USP',
      when: '2020 – 2021',
      desc: 'Representei os alunos na comissão executiva do aniversário de 50 anos do instituto.',
    },
    {
      title: 'Equipe de comunicação, Projeto Semente',
      org: 'USP São Carlos',
      when: 'abr – dez 2020',
      descHtml:
        '<a class="ext" href="https://prefeitura.sc.usp.br/projeto-traz-criancas-e-adolescentes-para-a-vida-universitaria/" target="_blank" rel="noopener">Iniciativa da USP São Carlos</a> que ensina tecnologia a crianças e jovens de comunidades vulneráveis.',
    },
    {
      title: 'Monitor de Matemática, Física e Química',
      org: 'Teresina',
      when: '2017 – 2018',
      desc: 'Monitor no cursinho Objetivo Teresina (2017) e professor particular (2018).',
    },
  ],
  skills: [
    ['Programação', 'Python, SQL, TypeScript, JavaScript, VBA, Java, C/C++, Bash'],
    [
      'Dados e BI',
      'Pipelines ETL/ELT, BigQuery, SQL Server, Power BI (DAX, Power Query), SQL (CTEs, window functions, stored procedures, índices), modelagem de dados, pandas, Excel avançado, PostgreSQL, MongoDB, DynamoDB',
    ],
    [
      'Cloud e DevOps',
      'AWS (EC2, S3, RDS, Lambda), GCP (BigQuery, Cloud Storage, Cloud Functions, Cloud Run), Git, Linux, Docker, Azure, Kubernetes',
    ],
    ['Backend e frontend', 'React, Next.js, Node.js, APIs REST, Flask, NestJS, Spring Boot, Angular, HTML/CSS'],
    [
      'IA',
      'PyTorch, visão computacional (detecção, reidentificação), OpenCV, APIs de LLM e engenharia de prompt, Claude Code, GitHub Copilot',
    ],
    ['Testes e ferramentas', 'Pytest, Jest, Jira, Confluence'],
    ['Embarcados', 'C, Linux embarcado, microcontroladores (em disciplinas)'],
  ],
  languages: [
    ['Português', 'nativo'],
    ['Inglês', 'fluente'],
    ['Espanhol', 'intermediário (B1)'],
    ['Mandarim', 'básico; curso de 30 horas, Macau University of Science and Technology, 2022'],
    ['Japonês', 'básico'],
  ],
  awards: [
    ['International Mathematics Competition for University Students (IMC), equipe da USP', '2021'],
    ['Olimpíada Brasileira de Matemática, nível universitário: classificado para a 2ª fase', '2019'],
    ['Olimpíada Piauiense de Química: medalha de prata', '2017'],
    ['Olimpíada Brasileira de Física, 3º ano do ensino médio: menção honrosa', '2015'],
  ],
  posts: [
    { slug: 'mba-course-map', title: 'MBA in Software Engineering: a map of the course', when: 'nov 2026', alt: 'Capa do post sobre o mapa do MBA' },
    { slug: 'trpc-backend', title: 'Building a task manager in Next.js with a typed backend in tRPC', when: 'nov 2026', alt: 'Capa do post sobre tRPC' },
    { slug: 'where-each-page-renders', title: 'Building a task manager in Next.js to see where each page renders', when: 'nov 2026', alt: 'Capa do post sobre os modos de renderização' },
  ],
  refs: [
    ['International Mathematics Competition for University Students (IMC)', R.imc],
    ['Macau University of Science and Technology', R.must],
    ['Olimpíada Brasileira de Matemática', R.obm],
    ['Universidade de São Paulo', R.usp],
    ['Amigos Salvando Amigos', R.asa],
    ['HVAR Consulting', R.hvar],
    ['BTG Pactual', R.btg],
    ['Gatos do C2', R.gatos],
    ['USP/Esalq', R.mba],
    ['EFOMM', R.efomm],
    ['EESC', R.eesc],
    ['ICMC', R.icmc],
    ['USP', R.usp],
  ],
};
