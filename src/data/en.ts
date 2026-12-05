import type { Content } from './types';
import { REF_URLS as R, THESIS_PDF } from './site';

/** English page (/). Every fact comes from the master content; keep pt.ts in step. */
export const en: Content = {
  lang: 'en',
  htmlLang: 'en',
  path: '/',
  title: 'Felipi Adenildo Soares Sousa · Computer Engineer',
  description:
    'Felipi Adenildo Soares Sousa, computer engineer from the University of São Paulo. Software, data and AI, and project management from requirements to delivery.',
  ui: {
    skip: 'Skip to content',
    role: 'Computer Engineer',
    about: 'About',
    sections: 'Sections',
    profile: 'Profile',
    themeToggle: 'Switch between light and dark theme',
    otherLang: { label: 'Português', href: '/pt/', hreflang: 'pt-BR' },
    copyEmail: 'Copy e-mail address',
    viewPhoto: 'View photo larger',
    closePhoto: 'Close',
    photoAlt: 'Felipi Adenildo Soares Sousa',
    photoLargeAlt: 'Felipi Adenildo Soares Sousa at his graduation, in front of the EESC USP sign',
    seeTerms: 'See all 14 terms',
    allPosts: 'All posts on the blog',
    result: 'Result:',
    tools: 'Tools',
    updated: 'Updated Dec 2026',
  },
  bioHtml:
    "I'm a <strong>computer engineer</strong> from the University of São Paulo. I work in software, data and AI, and I manage projects from requirements to delivery.",
  place: 'São Carlos, Brazil',
  school: 'University of São Paulo',
  contacts: { email: 'Email', cv: 'Résumé (PDF)', linkedin: 'LinkedIn', github: 'GitHub', blog: 'Blog' },
  nav: [
    { id: 'experience', label: 'Experience' },
    { id: 'research', label: 'Research' },
    { id: 'education', label: 'Education' },
    { id: 'service', label: 'Service' },
    { id: 'skills', label: 'Skills & awards' },
    { id: 'writing', label: 'Writing' },
  ],
  headings: {
    experience: 'Experience',
    research: 'Research and projects',
    education: 'Education',
    service: 'Service and student government',
    skills: 'Skills',
    languages: 'Languages',
    awards: 'Awards',
    writing: 'Writing',
  },
  aboutHtml: [
    'I studied Computer Engineering at USP São Carlos. During the program I spent three years at <a href="#exp-btg">BTG Pactual</a>, automating work for the middle office. ' +
      'My main project replaced the manual follow-up of contract signatures, hundreds of documents a day, with a tracker built on APIs and AWS.',
    'Over time I took on projects of my own and helped select and mentor new interns. ' +
      'I then spent six months at <a href="#exp-hvar">HVAR Consulting</a>, building backend and data pipelines on GCP for an AI product for call centers.',
    'On campus, I helped found <a href="#gatos">Gatos do C2</a>, a group that cares for the cat colony. ' +
      "That work became <a href=\"#tcc\">my thesis</a>, a computer vision pipeline to make the colony's management more ethical and efficient. " +
      'I also served <a href="#service">14 terms</a> as an elected student representative.',
    "I'm now doing an MBA in Software Engineering at USP/Esalq.",
  ],
  jobs: [
    {
      id: 'exp-hvar',
      title: 'Data Intern (Big Data) · HVAR Consulting',
      where: 'Remote',
      when: 'Apr – Sep 2024',
      points: [
        "Built ETL/ELT pipelines in Python on GCP (BigQuery, Cloud Storage, Cloud Functions and Cloud Run) for the call center's service data.",
        'Designed the database model and built backend modules in Python for an AI product for call center management.',
      ],
      tools: ['Python', 'GCP', 'BigQuery', 'ETL/ELT', 'Data modeling'],
    },
    {
      id: 'exp-btg',
      title: 'BTG Pactual',
      where: 'Automation team · projects for several areas, mainly the middle office · São Paulo · three roles',
      when: 'Jul 2020 – Nov 2023',
      roles: [
        {
          title: 'Banking Assistant (Software Automation)',
          where: 'Hybrid',
          when: 'Nov 2022 – Nov 2023',
          points: [
            'Built and maintained automation pipelines in Python, JavaScript and AWS (EC2, S3, RDS, Lambda).',
            'Integrated the Clicksign and DocuSign APIs to generate, execute and record client documents.',
            'Led the digitization and automation of client onboarding for FIS Privatbank, the Luxembourg bank BTG Pactual was acquiring.',
            "As the bank's technical contact in English, coordinated cloud document flows and explained technical decisions to non-technical stakeholders across time zones.",
            'Worked across stacks: TypeScript front ends, Python and Node.js services, cloud containers, relational and NoSQL databases.',
            'Led a project organizing tax and accounting records, integrated with SAP and government systems.',
            'Documented the projects and helped select and supervise new interns.',
          ],
          tools: ['Python', 'JavaScript', 'TypeScript', 'AWS', 'Clicksign', 'DocuSign', 'SQL', 'NoSQL'],
        },
        {
          title: 'Intern',
          where: 'Remote',
          when: 'Jan 2021 – Nov 2022',
          points: [
            'Led the build of a real-time signature tracker in Python, integrated with the Clicksign API and with a web dashboard.',
            'The tracker replaced manual follow-up of thousands of documents a month and removed about 3 to 5 hours of daily tracking.',
            'Coordinated automation projects across areas of the bank, with direct responsibility for deliveries.',
            'Gathered requirements with operations, presented systems to managers and department heads, trained users and negotiated priorities across teams.',
            'Organized middle-office and formalization data in Power BI; the dashboards were used by several departments and their managers.',
            'Took part in a modernization that moved legacy systems to AWS, React, Python, SQL and NoSQL. It merged more than five workflows into one system used by several areas.',
          ],
          tools: ['Python', 'Clicksign API', 'Power BI', 'AWS', 'React', 'SQL'],
        },
        {
          title: 'Summer Intern',
          where: 'Remote',
          when: 'Jul – Aug 2020',
          points: [
            "Wrote VBA, SQL Server and Python scripts to automate the Insurance team's tasks.",
            'Fixed and migrated SQL Server-linked Excel/VBA spreadsheets with errors and audit gaps, reconciling the data.',
            'Produced management reports on the insurance and reinsurance portfolio of a group company.',
          ],
          tools: ['VBA', 'SQL Server', 'Python', 'Excel'],
        },
      ],
    },
  ],
  projects: [
    {
      id: 'tcc',
      title: 'Undergraduate thesis',
      org: 'USP · advisor: Prof. Matheus Machado dos Santos',
      when: '2026',
      cover: 'thesis',
      highlight: true,
      work: {
        label:
          'Study and Design of a Computer Vision System for Monitoring and Supporting the Management of the USP São Carlos Cat Colony',
        href: THESIS_PDF,
      },
      desc:
        'Specifies the capture hardware for the feeding points and a four-stage pipeline: ingestion, wildlife detection, species classification and individual re-identification. ' +
        'Uses MegaDetector, SpeciesNet, MegaDescriptor and PetFace, with human review of uncertain cases. ' +
        "People are blurred to comply with LGPD, Brazil's data protection law. Evaluated on public datasets (Felidae, PetFace, Kaggle Cats).",
      result: 'a design study showing the system is feasible, pending validation with data collected on campus.',
      links: [
        { label: 'PDF (Portuguese)', href: THESIS_PDF },
        { label: 'Code (felinet)', href: 'https://github.com/felipiadenildo/felinet' },
      ],
      tools: ['Python', 'PyTorch'],
    },
    {
      id: 'gatos',
      title: 'Gatos do C2',
      org: 'Founding member and volunteer · USP São Carlos extension project',
      when: 'Jul 2022 – now',
      cover: 'gatos',
      desc:
        'A group of students and staff that became an extension project for the ethical management of the campus cat colony. ' +
        'We use trap-neuter-return with the NGO Amigos Salvando Amigos and local caregivers.',
      result:
        "ongoing trap-neuter-return, vaccination, rescues, adoptions and awareness work, and the group's formalization as a USP extension project.",
      facts: ['50+ animals neutered or adopted', 'USP extension project', 'Led to my thesis'],
      links: [
        { label: 'Instagram', href: 'https://www.instagram.com/gatosdoc2/' },
        {
          label: 'Talk at Projeto Pequeno Cidadão',
          href: 'https://saocarlos.usp.br/palestra-conscientiza-alunos-do-projeto-pequeno-cidadao-sobre-respeito-e-bem-estar-animal/',
        },
      ],
      tools: [],
    },
    {
      id: 'pub',
      title: 'Undergraduate research, Virtual Memory Project',
      org: 'PUB scholarship, ICMC-USP · advisor: Prof. Elisa Yumi Nakagawa',
      when: 'Sep 2020 – Sep 2021',
      cover: 'memoria',
      desc:
        "A free web system, kept by ICMC since 2003, that catalogs Brazilian historical collections, such as the institute's museums.",
      result:
        'I took part in its engineering and development and learned to work in a codebase that many students had built over the years.',
      links: [
        { label: 'The system', href: 'https://mff.icmc.usp.br/historia' },
        { label: 'GitHub', href: 'https://github.com/memoriavirtual' },
      ],
      tools: [],
    },
    {
      id: 'law',
      title: 'Law firm website',
      org: 'Freelance',
      when: '',
      cover: 'law',
      desc: 'Landing page for a social security law firm, including the domain, SEO and maintenance.',
      result: 'live at julianarangel.adv.br.',
      links: [
        { label: 'julianarangel.adv.br', href: 'https://julianarangel.adv.br' },
        { label: 'Code', href: 'https://github.com/felipiadenildo/site-advogada-juliana' },
      ],
      tools: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    },
  ],
  covers: {
    thesis: {
      kicker: 'THESIS · 2026',
      figure: '4',
      caption: ['stages, from camera', 'to the individual cat'],
      steps: ['Capture', 'Detect', 'Species', 'Re-identify'],
      label: 'Four-stage pipeline: capture, detect, classify the species, re-identify the cat',
    },
    gatos: {
      kicker: 'EXTENSION',
      figure: '50+',
      caption: ['cats neutered', 'or adopted'],
      steps: ['Trap', 'Neuter', 'Return'],
      label: 'Trap, neuter, return cycle; more than 50 cats neutered or adopted',
    },
    memoria: {
      kicker: 'RESEARCH',
      figure: 'Java',
      caption: ['web catalog of', 'historical collections'],
      steps: ['Item', 'Institution', 'Media', 'Descriptors'],
      label: 'Data model sketch: each heritage item links to its institution, media and descriptors',
    },
    law: {
      kicker: 'FREELANCE',
      figure: 'Live',
      caption: ['julianarangel.adv.br:', 'domain, SEO, upkeep'],
      steps: [],
      label: 'Sketch of the law firm landing page, live at julianarangel.adv.br',
    },
  },
  studies: [
    {
      title: 'MBA in Software Engineering',
      org: 'USP/Esalq · online, in progress',
      when: 'Oct 2026 – 2028',
      noteHtml: 'Graduate certificate in cloud and DevOps, data and applied AI, and software architecture.',
    },
    {
      title: 'B.S. in Computer Engineering',
      org: 'University of São Paulo, EESC and ICMC · São Carlos',
      when: 'Feb 2019 – Jul 2026',
      noteHtml: 'Thesis in computer vision, advised by Prof. Matheus Machado dos Santos (<a href="#tcc">see Research</a>).',
    },
    {
      title: 'Nautical Sciences, one semester',
      org: 'Merchant Marine Officer Training School (EFOMM) · Belém',
      when: 'Jan – Jun 2018',
    },
    {
      title: 'Mechanical Engineering, one semester',
      org: 'Federal University of Piauí (UFPI) · Teresina',
      when: 'Jul – Dec 2015',
    },
  ],
  service: [
    {
      title: 'Elected student representative, 14 terms',
      org: 'USP · EESC, ICMC and São Carlos campus',
      when: '2019 – 2023',
      desc: 'Full or alternate member of six voting boards that decide course rules, budget and infrastructure, including the Congregation and the Undergraduate Committee.',
      terms: [
        'Oct 2022 – Oct 2023 · National and International Cooperation Committee (CCNInt), ICMC · full member',
        'Apr 2022 – Apr 2023 · Computer Engineering Course Coordination Committee (CoC), EESC/ICMC · alternate',
        'Apr 2022 – Apr 2023 · Undergraduate Committee (CG), ICMC · full member',
        'Apr 2022 – Apr 2023 · Computer Engineering Course Coordination Committee (CoC), ICMC · alternate',
        'Oct 2021 – Oct 2022 · Congregation, EESC · alternate',
        'Apr 2021 – Apr 2022 · Undergraduate Committee (CG), EESC · alternate',
        'Mar 2021 – Mar 2022 · Campus Academic Planning Committee (CPACad), USP São Carlos · alternate',
        'Mar 2021 – Mar 2022 · Computer Engineering Course Coordination Committee (CoC), EESC/ICMC · full member',
        'Mar 2021 – Mar 2022 · Undergraduate Committee (CG), ICMC · full member',
        'Mar 2021 – Mar 2022 · Computer Engineering Course Coordination Committee (CoC), ICMC · full member',
        'Oct 2020 – Oct 2021 · Congregation, EESC · alternate',
        'Mar 2020 – Mar 2021 · Library Committee, ICMC · full member',
        'Sep 2019 – Sep 2020 · Undergraduate Committee (CG), ICMC · alternate',
        'Sep 2019 – Sep 2020 · Congregation, ICMC · alternate',
      ],
    },
    {
      title: 'Organizing team, Computer Engineering Week (SEnC)',
      org: 'EESC/ICMC',
      when: '2023',
      desc: 'Brought companies in for talks and recruiting, including BTG Pactual, then my employer, with its managers and as a sponsor. This opened internships for students in the program.',
    },
    {
      title: 'Events Director, SAEComp',
      org: 'Computer Engineering student association',
      when: '2021',
      desc: 'As Events Director, I coordinated student get-togethers, meetups, talks and presentations. Member in 2020 and 2022.',
    },
    {
      title: 'Student coordinator, ICMC 50th Anniversary Committee',
      org: 'ICMC-USP',
      when: '2020 – 2021',
      desc: "Represented students on the executive committee for the institute's 50th anniversary.",
    },
    {
      title: 'Communications team, Projeto Semente',
      org: 'USP São Carlos',
      when: 'Apr – Dec 2020',
      descHtml:
        '<a class="ext" href="https://prefeitura.sc.usp.br/projeto-traz-criancas-e-adolescentes-para-a-vida-universitaria/" target="_blank" rel="noopener">USP São Carlos initiative</a> teaching technology to children and teenagers in vulnerable communities.',
    },
    {
      title: 'Math, Physics and Chemistry tutor',
      org: 'Teresina',
      when: '2017 – 2018',
      desc: 'Tutor at the Objetivo Teresina prep school (2017) and private tutor (2018).',
    },
  ],
  skills: [
    ['Programming', 'Python, SQL, TypeScript, JavaScript, VBA, Java, C/C++, Bash'],
    [
      'Data and BI',
      'ETL/ELT pipelines, BigQuery, SQL Server, Power BI (DAX, Power Query), SQL (CTEs, window functions, stored procedures, indexes), data modeling, pandas, advanced Excel, PostgreSQL, MongoDB, DynamoDB',
    ],
    [
      'Cloud and DevOps',
      'AWS (EC2, S3, RDS, Lambda), GCP (BigQuery, Cloud Storage, Cloud Functions, Cloud Run), Git, Linux, Docker, Azure, Kubernetes',
    ],
    ['Backend and frontend', 'React, Next.js, Node.js, REST APIs, Flask, NestJS, Spring Boot, Angular, HTML/CSS'],
    [
      'AI',
      'PyTorch, computer vision (detection, re-identification), OpenCV, LLM APIs and prompt engineering, Claude Code, GitHub Copilot',
    ],
    ['Testing and tools', 'Pytest, Jest, Jira, Confluence'],
    ['Embedded', 'C, embedded Linux, microcontrollers (in coursework)'],
  ],
  languages: [
    ['Portuguese', 'native'],
    ['English', 'fluent'],
    ['Spanish', 'B1'],
    ['Mandarin', 'basic; 30-hour course, Macau University of Science and Technology, 2022'],
    ['Japanese', 'basic'],
  ],
  awards: [
    ['International Mathematics Competition for University Students (IMC), USP team', '2021'],
    ['Brazilian Mathematical Olympiad, university level: qualified for the second round', '2019'],
    ['Piauí State Chemistry Olympiad: silver medal', '2017'],
    ['Brazilian Physics Olympiad, final year of high school: honorable mention', '2015'],
  ],
  posts: [
    { slug: 'mba-course-map', title: 'MBA in Software Engineering: a map of the course', when: 'Nov 2026', alt: 'Cover of the post about the MBA course map' },
    { slug: 'trpc-backend', title: 'Building a task manager in Next.js with a typed backend in tRPC', when: 'Nov 2026', alt: 'Cover of the post about tRPC' },
    { slug: 'where-each-page-renders', title: 'Building a task manager in Next.js to see where each page renders', when: 'Nov 2026', alt: 'Cover of the post about rendering modes' },
  ],
  refs: [
    ['International Mathematics Competition for University Students (IMC)', R.imc],
    ['Macau University of Science and Technology', R.must],
    ['Brazilian Mathematical Olympiad', R.obm],
    ['University of São Paulo', R.usp],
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
