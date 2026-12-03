// Contenido del CV en ES / EN / FR. Las fechas se guardan como [año, mes] y se
// formatean al pintar, así cambiar de idioma nunca re-traduce texto ya traducido.
const MONTHS = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
};

const LINKS = {
  github: 'https://github.com/RaulGDMM',
  linkedin: 'https://www.linkedin.com/in/ra%C3%BAl-garc%C3%ADa-de-marina-maroto-38334153',
  hermesRepo: 'https://github.com/RaulGDMM/cocobot-hermes',
  cvRepo: 'https://github.com/RaulGDMM/curriculum-web',
  pages: 'https://raulgdmm.github.io/cocobot-pages/pages/',
  hermesAgent: 'https://github.com/NousResearch/hermes-agent'
};

// Datos comunes (no dependen del idioma)
const EXPERIENCE_META = [
  { id: 'kairos', from: [2021, 12], to: null, stack: ['Playwright', 'Cypress', 'XCUITest', 'Karate', 'K6', 'GitHub Actions', 'LLM agents'] },
  { id: 'sopra', from: [2019, 4], to: [2021, 12], stack: ['Node.js', 'Cucumber', 'Appium', 'Selenium', 'TDD'] },
  { id: 'capitole', from: [2018, 5], to: [2019, 4], stack: ['Java', 'Selenium', 'TestNG', 'Maven'] },
  { id: 'zemsania', from: [2017, 12], to: [2018, 5], stack: ['Java', 'Selenium', 'Cucumber', 'SoapUI', 'TestLink'] },
  { id: 'alten', from: [2017, 4], to: [2017, 12], stack: ['C#', 'Selenium', 'Appium', 'SpecFlow', 'Ionic'] },
  { id: 'steelmood', from: [2016, 8], to: [2017, 3], stack: ['Java', 'Selenium', 'Rest Assured', 'Cucumber'] },
  { id: 'tsystems', from: [2015, 4], to: [2016, 8], stack: ['Silk Central', 'LoadRunner', 'Sonar', 'Jenkins'] }
];

const EARLY_META = [
  { id: 'alalza', from: [2015, 1], to: [2015, 4] },
  { id: 'urende', from: [2006, 8], to: [2012, 2] },
  { id: 'adecom', from: [2006, 1], to: [2006, 4] },
  { id: 'garcia', from: [2003, 6], to: [2005, 12] },
  { id: 'setico', from: [2002, 11], to: [2003, 5] },
  { id: 'lanza', from: [2002, 7], to: [2002, 10] },
  { id: 'icaldia', from: [2002, 4], to: [2002, 7] },
  { id: 'ies', from: [2001, 11], to: [2002, 4] }
];

const PAGES_META = [
  { id: 'quantum', url: LINKS.pages + 'computacion-cuantica/index.html', urlEn: LINKS.pages + 'computacion-cuantica/index-en.html', icon: '⚛️', tags: ['Three.js', 'ES/EN'] },
  { id: 'llms', url: LINKS.pages + 'llms-explained/index.html', icon: '🧠', tags: ['Three.js', 'Interactive'] },
  { id: 'news', url: LINKS.pages + 'ai-news/index.html', icon: '🤖', tags: ['Cron', 'Automation'] },
  { id: 'solar', url: LINKS.pages + 'sistema-solar-3d/index.html', icon: '🪐', tags: ['WebGL', 'JPL J2000'] },
  { id: 'snake', url: 'https://snake3d-mp.rgarciademarina.workers.dev/', icon: '🐍', tags: ['Cloudflare Workers', 'Multiplayer'] },
  { id: 'models', url: LINKS.pages + 'modelos-ia-2026/index.html', icon: '📊', tags: ['Benchmarks', 'LLM'] },
  { id: 'forecast', url: LINKS.pages + 'ia-local-2027-prediccion/index.html', icon: '🔮', tags: ['Hardware', 'Models'] }
];

const VIDEOS = [
  { id: 'xaDnAqtJVM8', key: 'europa' },
  { id: '-xjZmepNbU4', key: 'dogs' }
];

const CONTENT = {
  // ─────────────────────────────── ESPAÑOL ───────────────────────────────
  es: {
    meta: {
      title: 'Raúl García de Marina — Senior QA Automation & AI-Augmented Quality Engineer',
      description: 'Senior QA Automation Engineer con más de 11 años en QA: automatización desde cero en iOS, web, backend y performance, e IA aplicada a la calidad con agentes en producción.'
    },
    nav: { about: 'sobre-mí', experience: 'experiencia', projects: 'proyectos', education: 'formación', contact: 'contacto' },
    hero: {
      kicker: '// Senior QA Automation Engineer · Kairos DS',
      title: 'QA automation con',
      titleHi: 'IA en producción',
      lead: 'Levanto automatización de pruebas desde cero en iOS, web, backend y performance, y pongo la IA a trabajar para el equipo: agentes que preparan, prueban y hacen regresión, visual testing propio sin límites de licencia y CI que solo ejecuta lo que ha cambiado.',
      term: ['qa run --changed-only', '3 agentes IA · visual testing con failsafe IA · Playwright · Karate · XCUITest'],
      status: 'Disponible para nuevo proyecto · 2027',
      cv: 'Descargar CV',
      contact: 'Contactar'
    },
    stats: [
      ['25', 'años en tecnología'],
      ['11+', 'años en QA y automatización'],
      ['5', 'años en Inditex (ACR y One Store)'],
      ['3', 'agentes de IA en producción'],
      ['∞', 'tests visuales sin coste de licencia']
    ],
    about: {
      label: '/sobre-mí',
      title: 'Cómo entiendo la calidad',
      p1: 'Entiendo el QA actual como ingeniería de calidad asistida por IA, sin renunciar a las pruebas manuales. La IA debe complementar y potenciar al equipo: asumir el trabajo repetitivo con buenos guardarraíles, adelantar la detección de fallos y multiplicar la capacidad de entrega.',
      p2: 'Pero no sustituye al criterio, a las capacidades ni a la experiencia real de una persona en el dominio del producto que se está probando. Por eso combino automatización, agentes y exploración manual en el mismo flujo diario.',
      pillars: [
        ['Automatización desde cero', 'Frameworks completos en iOS nativo, web, backend y performance, integrados en CI.'],
        ['IA con guardarraíles', 'Agentes y validación visual con IA donde aportan, con humanos decidiendo los criterios.'],
        ['Coste y velocidad', 'Herramientas propias que eliminan licencias y CI que ejecuta solo lo afectado por cada cambio.']
      ],
      catsTitle: 'Más allá del código',
      cats: 'Vivo con Coco e Isis, mis dos gatos, que me recuerdan cada día el valor de la paciencia, la curiosidad y no complicar lo que es simple. También me encanta explorar lugares históricos y cacharrear con tecnología nueva.'
    },
    exp: {
      label: '/experiencia',
      title: 'Experiencia profesional',
      current: 'Actualidad',
      early: 'Inicios en tecnología (2001 – 2015)',
      showMore: 'Ver trayectoria anterior',
      showLess: 'Ocultar trayectoria anterior',
      items: {
        kairos: {
          role: 'Senior QA Automation Engineer',
          company: 'Kairos DS',
          intro: 'Consultor QA senior. De diciembre de 2021 a diciembre de 2026 asignado a Inditex, en dos proyectos del área retail.',
          clients: [
            {
              name: 'Inditex · One Store',
              period: '2022 – dic 2026',
              bullets: [
                'Participación activa en toma de requisitos, refinamiento y definición de criterios de aceptación en un proyecto de hasta 5 equipos Scrum.',
                'Automatización E2E de la app iOS nativa (XCUITest + Gherkin), pruebas de API con Karate y pruebas de rendimiento con K6.',
                'Migración iOS → web: suite E2E creada desde cero con Playwright.',
                'Sustituí Applitools por una solución propia de visual testing (iOS, Playwright y Cypress) sin coste de licencia ni tope de tests, con una capa de IA como failsafe: cuando la comparación de píxeles no es concluyente, un modelo da el veredicto OK/KO en lugar de romper el test.',
                'Workflows de GitHub Actions que seleccionan y ejecutan solo los tests afectados por el código de cada pull request, ahorrando tiempo y runners.',
                'Tres agentes de IA en producción en la plataforma de IA del cliente: preparación de tareas con comprobación anticipada de datos en entornos, pruebas de backend por historia de usuario y regresión completa de backend.'
              ]
            },
            {
              name: 'Inditex · ACR (Aperturas, Cierres y Reformas)',
              period: 'dic 2021 – 2022',
              bullets: [
                'Pruebas manuales de la aplicación existente y de cada nuevo desarrollo.',
                'Primera automatización del proyecto, desde cero: front iOS nativo con XCUITest y Gherkin, backend con Karate.',
                'Ejecución en CI con GitHub Actions en cada pull request y baterías nocturnas.'
              ]
            }
          ]
        },
        sopra: {
          role: 'Senior Automation QA Engineer', company: 'Sopra Steria · BBVA',
          bullets: [
            'Quality Experience Team (2020–2021): mantenimiento y evolución del framework de pruebas (Node.js, Cucumber, Appium), revisión de pull requests de tests y soporte a los equipos en pruebas e2e.',
            'Do It Yourself Team (2019–2020): QA en equipo Scrum con TDD, automatización con Cucumber y Selenium y planes de prueba.'
          ]
        },
        capitole: {
          role: 'Testing Engineer', company: 'Capitole Consulting · Securitas Direct',
          bullets: ['Creación y mantenimiento del framework de automatización (Java, Selenium, TestNG).', 'Pruebas de integración de sistemas, control de calidad y documentación.']
        },
        zemsania: {
          role: 'Testing Engineer', company: 'Zemsania · Atos (Ministerio de Agricultura)',
          bullets: ['Automatización con Selenium y Cucumber en Java/Maven y pruebas de servicios SOAP con SoapUI.', 'Planes de prueba manuales y automáticos centralizados en TestLink.']
        },
        alten: {
          role: 'QA Engineer', company: 'Alten · Ria Money Transfer',
          bullets: ['Apps híbridas Android/iOS con Ionic y planes de prueba BDD.', 'Automatización con Selenium, Appium y SpecFlow en C#, en la nube con Perfecto Mobile y gestión en TFS.']
        },
        steelmood: {
          role: 'QA Engineer', company: 'Steelmood · Carrefour',
          bullets: ['Automatización funcional del e-commerce con Java, Selenium y Rest Assured, BDD con Cucumber.', 'Integración de las pruebas en la cadena de CI/CD.']
        },
        tsystems: {
          role: 'QA Tester', company: 'T-Systems · Allianz',
          bullets: ['Pruebas funcionales con Silk Central, rendimiento con LoadRunner y calidad de código con Sonar.']
        }
      },
      earlyItems: {
        alalza: ['Técnico de Roaming', 'Alalza · Telefónica Global Solutions'],
        urende: ['Comercial de tecnología', 'Urende'],
        adecom: ['Técnico de hardware (cajeros)', 'Adecom · Getronics'],
        garcia: ['Controlador de almacén automático Siemens', 'J. García Carrión'],
        setico: ['Técnico de mantenimiento (becario)', 'Setico S.L.'],
        lanza: ['Maquetación y web (becario)', 'Diario Lanza'],
        icaldia: ['Técnico de redes y telefonía (prácticas)', 'Icaldia S.L.'],
        ies: ['Técnico de hardware y redes', 'I.E.S. Torreón del Alcázar']
      }
    },
    projects: {
      label: '/proyectos',
      title: 'Lo que construyo fuera del horario',
      intro: 'Mi laboratorio personal: un agente de IA que corre en local sobre mi propio hardware, y algunos ejemplos de lo que he construido con él. Es la misma forma de trabajar que llevo a los equipos: orquestación, medición y criterio.',
      studio: {
        tag: 'IA local · orquestación',
        title: 'Local AI Studio',
        text: 'Guía bilingüe, para personas y para agentes, de cómo montar un estudio de IA 100% local: música, imagen, edición, vídeo, clonación de voz, escalado y LLMs. Catálogo de 40 modelos con VRAM, tiempos y licencias medidos en una RTX 5090 (no teóricos), A/B documentados y un llms.txt + catalog.json para que otro agente pueda instalarlo solo.',
        points: ['Cola única de GPU (broker) para que varios agentes compartan la tarjeta sin OOM', 'Cada modelo por defecto se gana el puesto en baterías A/B con la misma semilla', 'Diseñada para que un agente la lea y monte el stack con OK del usuario'],
        cta: 'Ver la guía',
        videosTitle: 'Producido íntegramente con este stack',
        play: 'Reproducir'
      },
      videos: {
        europa: ['Sonda Europa', 'Cortometraje de ciencia ficción'],
        dogs: ['Perros vs Gatos', 'Videoclip musical 4K 60 fps con lip-sync']
      },
      hermes: {
        tag: 'Agentes · infraestructura',
        title: 'cocobot-hermes',
        text: 'Mi despliegue personalizado de Hermes Agent (Nous Research): un asistente que vive en mi PC con un LLM local servido con llama.cpp, arranque en un clic, broker de ComfyUI para imagen, vídeo y música, voz (Whisper y puentes Wyoming) y tareas programadas. Con él he generado todo lo de esta sección.',
        cta: 'Ver repositorio'
      },
      pagesTitle: 'Webs interactivas y divulgación',
      pages: {
        quantum: ['Computación cuántica', 'Guía accesible con interactivos: moneda cuántica, entrelazamiento, corrección de errores y hype frente a realidad.'],
        llms: ['LLMs explicados', 'Cómo funciona la IA que usas a diario: tokens, transformers, contexto y agentes, con demos interactivas.'],
        news: ['AI News — Cocobot Daily', 'Feed diario de noticias de IA generado y publicado de forma automática por el agente.'],
        solar: ['Sistema Solar 3D a escala real', 'Simulación orbital con efemérides JPL J2000 verificadas, escala dual y banda sonora generada en local.'],
        snake: ['Snake 3D multijugador', 'Juego en Three.js con modo IA y multijugador online hasta 8 jugadores sobre Cloudflare Workers.'],
        models: ['Modelos IA 2026', 'Comparativa de modelos frontier: benchmarks, precios y casos de uso.'],
        forecast: ['IA local 2027', 'Predicción razonada de hardware, modelos y precios para los próximos 12 meses.']
      },
      open: 'Abrir',
      cvTitle: 'Este CV',
      cvText: 'HTML, CSS y JavaScript sin frameworks, trilingüe y con modo claro/oscuro. Código abierto.',
      cvCta: 'Ver código'
    },
    edu: {
      label: '/formación',
      title: 'Formación y certificaciones',
      items: [
        ['2024', 'Máster AI4Devs — IA aplicada al desarrollo de software', 'LIDR'],
        ['2021', 'ISTQB Certified Tester — Foundation Level (CTFL)', 'ISTQB'],
        ['2016', 'Selenium WebDriver con Java', ''],
        ['2015', 'Desarrollo web con Spring MVC/REST, Web Flow y JPA', ''],
        ['2015', 'Catálogo de patrones Java open source', ''],
        ['2014', 'Oracle Certified Professional — Java SE 6 Programmer', 'Oracle'],
        ['2000–2002', 'Grado en Sistemas de Telecomunicación y Computadores', '']
      ],
      skillsTitle: 'Stack técnico',
      skills: [
        ['E2E y UI', ['Playwright', 'Cypress', 'XCUITest', 'Appium', 'Selenium', 'Cucumber / Gherkin']],
        ['API y rendimiento', ['Karate', 'Rest Assured', 'K6', 'JMeter', 'LoadRunner']],
        ['CI/CD y gestión', ['GitHub Actions', 'Jenkins', 'Git', 'Jira', 'TestLink']],
        ['Lenguajes', ['JavaScript', 'Java', 'Python', 'Swift', 'C#']],
        ['IA', ['Agentes LLM', 'MCP', 'Visual testing con IA', 'llama.cpp', 'ComfyUI']]
      ],
      langsTitle: 'Idiomas',
      langs: [['Español', 'nativo'], ['Inglés', 'C1 hablado y escrito · inglés técnico']]
    },
    contact: {
      label: '/contacto',
      title: 'Hablemos',
      text: 'Busco un nuevo proyecto donde aportar automatización sólida y una forma práctica de llevar la IA al día a día del QA.',
      copy: 'Copiar', copied: 'Copiado ✓',
      qr: 'Escanea mi tarjeta de contacto',
      form: { name: 'Nombre', email: 'Email', company: 'Empresa', message: 'Mensaje', send: 'Enviar mensaje', sent: '¡Gracias! Te responderé pronto.', error: 'No se pudo enviar. Escríbeme por email.' }
    },
    footer: 'Hecho a mano, con ayuda de mi agente Cocobot 🐱'
  },

  // ─────────────────────────────── ENGLISH ───────────────────────────────
  en: {
    meta: {
      title: 'Raúl García de Marina — Senior QA Automation & AI-Augmented Quality Engineer',
      description: 'Senior QA Automation Engineer with 11+ years in QA: automation built from scratch for iOS, web, backend and performance, plus AI applied to quality with agents in production.'
    },
    nav: { about: 'about', experience: 'experience', projects: 'projects', education: 'education', contact: 'contact' },
    hero: {
      kicker: '// Senior QA Automation Engineer · Kairos DS',
      title: 'QA automation with',
      titleHi: 'AI in production',
      lead: 'I build test automation from scratch for iOS, web, backend and performance, and I put AI to work for the team: agents that prepare, test and run regressions, an in-house visual testing tool with no licence limits, and CI that only runs what changed.',
      term: ['qa run --changed-only', '3 AI agents · visual testing with AI failsafe · Playwright · Karate · XCUITest'],
      status: 'Available for a new project · 2027',
      cv: 'Download CV',
      contact: 'Get in touch'
    },
    stats: [
      ['25', 'years in tech'],
      ['11+', 'years in QA & automation'],
      ['5', 'years at Inditex (ACR & One Store)'],
      ['3', 'AI agents in production'],
      ['∞', 'visual tests, no licence cost']
    ],
    about: {
      label: '/about',
      title: 'How I see quality',
      p1: 'I see modern QA as AI-assisted quality engineering that still values manual testing. AI should complement and empower the team: take over repetitive work behind good guardrails, catch defects earlier and multiply delivery capacity.',
      p2: 'But it does not replace the judgement, skills and real domain experience of a person who knows the product under test. That is why I combine automation, agents and manual exploration in the same daily workflow.',
      pillars: [
        ['Automation from scratch', 'Complete frameworks for native iOS, web, backend and performance, wired into CI.'],
        ['AI with guardrails', 'Agents and AI visual validation where they add value, with humans setting the criteria.'],
        ['Cost and speed', 'In-house tools that remove licence fees and CI that only runs what each change affects.']
      ],
      catsTitle: 'Beyond the code',
      cats: 'I live with Coco and Isis, my two cats, who remind me every day of the value of patience, curiosity and keeping simple things simple. I also love exploring historic places and tinkering with new tech.'
    },
    exp: {
      label: '/experience',
      title: 'Professional experience',
      current: 'Present',
      early: 'Early career in tech (2001 – 2015)',
      showMore: 'Show earlier career',
      showLess: 'Hide earlier career',
      items: {
        kairos: {
          role: 'Senior QA Automation Engineer',
          company: 'Kairos DS',
          intro: 'Senior QA consultant. From December 2021 to December 2026 assigned to Inditex, on two retail projects.',
          clients: [
            {
              name: 'Inditex · One Store',
              period: '2022 – Dec 2026',
              bullets: [
                'Active role in requirements gathering, refinement and acceptance criteria in a project of up to 5 Scrum teams.',
                'E2E automation for the native iOS app (XCUITest + Gherkin), API tests with Karate and performance tests with K6.',
                'iOS → web migration: E2E suite built from scratch with Playwright.',
                'Replaced Applitools with an in-house visual testing solution (iOS, Playwright and Cypress) with no licence cost and no test cap, plus an AI failsafe layer: when pixel comparison is inconclusive, a model gives an OK/KO verdict instead of breaking the test.',
                'GitHub Actions workflows that select and run only the tests affected by each pull request, saving time and runners.',
                'Three AI agents in production on the client\'s AI platform: task preparation with early test-data checks across environments, backend testing per user story and full backend regression.'
              ]
            },
            {
              name: 'Inditex · ACR (Openings, Closures and Refits)',
              period: 'Dec 2021 – 2022',
              bullets: [
                'Manual testing of the existing app and every new feature.',
                'The project\'s first test automation, built from scratch: native iOS front end with XCUITest and Gherkin, backend with Karate.',
                'CI runs with GitHub Actions on every pull request plus nightly suites.'
              ]
            }
          ]
        },
        sopra: {
          role: 'Senior Automation QA Engineer', company: 'Sopra Steria · BBVA',
          bullets: [
            'Quality Experience Team (2020–2021): maintained and evolved the test framework (Node.js, Cucumber, Appium), reviewed test pull requests and supported teams with e2e tests.',
            'Do It Yourself Team (2019–2020): QA in a Scrum team using TDD, automation with Cucumber and Selenium, and test plans.'
          ]
        },
        capitole: {
          role: 'Testing Engineer', company: 'Capitole Consulting · Securitas Direct',
          bullets: ['Built and maintained the automation framework (Java, Selenium, TestNG).', 'System integration testing, quality control and test documentation.']
        },
        zemsania: {
          role: 'Testing Engineer', company: 'Zemsania · Atos (Ministry of Agriculture)',
          bullets: ['Automation with Selenium and Cucumber in Java/Maven, SOAP service testing with SoapUI.', 'Manual and automated test plans managed in TestLink.']
        },
        alten: {
          role: 'QA Engineer', company: 'Alten · Ria Money Transfer',
          bullets: ['Hybrid Android/iOS apps with Ionic and BDD test plans.', 'Automation with Selenium, Appium and SpecFlow in C#, cloud runs on Perfecto Mobile, managed in TFS.']
        },
        steelmood: {
          role: 'QA Engineer', company: 'Steelmood · Carrefour',
          bullets: ['Functional automation of the e-commerce platform with Java, Selenium and Rest Assured, BDD with Cucumber.', 'Tests integrated into the CI/CD pipeline.']
        },
        tsystems: {
          role: 'QA Tester', company: 'T-Systems · Allianz',
          bullets: ['Functional testing with Silk Central, performance with LoadRunner and code quality with Sonar.']
        }
      },
      earlyItems: {
        alalza: ['Roaming Technician', 'Alalza · Telefónica Global Solutions'],
        urende: ['Technology Sales', 'Urende'],
        adecom: ['Hardware Technician (ATMs)', 'Adecom · Getronics'],
        garcia: ['Siemens Automated Warehouse Operator', 'J. García Carrión'],
        setico: ['Maintenance Technician (intern)', 'Setico S.L.'],
        lanza: ['Layout & Web (intern)', 'Diario Lanza'],
        icaldia: ['Network & Telephony Technician (intern)', 'Icaldia S.L.'],
        ies: ['Hardware & Network Technician', 'I.E.S. Torreón del Alcázar']
      }
    },
    projects: {
      label: '/projects',
      title: 'What I build after hours',
      intro: 'My personal lab: an AI agent running locally on my own hardware, and some examples of what I have built with it. It is the same way of working I bring to teams: orchestration, measurement and judgement.',
      studio: {
        tag: 'Local AI · orchestration',
        title: 'Local AI Studio',
        text: 'A bilingual guide, for humans and for agents, to building a 100% local AI studio: music, images, editing, video, voice cloning, upscaling and LLMs. A 40-model catalogue with VRAM, timings and licences measured on an RTX 5090 (not theoretical), documented A/B tests, and an llms.txt + catalog.json so another agent can set it up on its own.',
        points: ['A single GPU queue (broker) so several agents can share the card without OOM', 'Every default model earns its place in same-seed A/B batteries', 'Built so an agent can read it and install the stack with the user\'s OK'],
        cta: 'Read the guide',
        videosTitle: 'Produced entirely with this stack',
        play: 'Play'
      },
      videos: {
        europa: ['Sonda Europa', 'Sci-fi short film'],
        dogs: ['Dogs vs Cats', '4K 60 fps music video with lip-sync']
      },
      hermes: {
        tag: 'Agents · infrastructure',
        title: 'cocobot-hermes',
        text: 'My customised Hermes Agent (Nous Research) deployment: an assistant living on my PC with a local LLM served by llama.cpp, one-click startup, a ComfyUI broker for image, video and music, voice (Whisper and Wyoming bridges) and scheduled jobs. Everything in this section was made with it.',
        cta: 'View repository'
      },
      pagesTitle: 'Interactive sites and explainers',
      pages: {
        quantum: ['Quantum computing', 'An accessible guide with interactive demos: quantum coin, entanglement, error correction and hype vs reality.'],
        llms: ['LLMs explained', 'How the AI you use every day works: tokens, transformers, context and agents, with interactive demos.'],
        news: ['AI News — Cocobot Daily', 'A daily AI news feed generated and published automatically by the agent.'],
        solar: ['1:1 scale 3D Solar System', 'Orbital simulation with verified JPL J2000 ephemerides, dual scale and a locally generated soundtrack.'],
        snake: ['Multiplayer Snake 3D', 'Three.js game with an AI mode and online multiplayer for up to 8 players on Cloudflare Workers.'],
        models: ['AI models 2026', 'Frontier model comparison: benchmarks, pricing and use cases.'],
        forecast: ['Local AI 2027', 'A reasoned 12-month forecast of hardware, models and prices.']
      },
      open: 'Open',
      cvTitle: 'This CV',
      cvText: 'Framework-free HTML, CSS and JavaScript, trilingual, with light/dark mode. Open source.',
      cvCta: 'View code'
    },
    edu: {
      label: '/education',
      title: 'Education & certifications',
      items: [
        ['2024', 'AI4Devs Master — AI applied to software development', 'LIDR'],
        ['2021', 'ISTQB Certified Tester — Foundation Level (CTFL)', 'ISTQB'],
        ['2016', 'Selenium WebDriver with Java', ''],
        ['2015', 'Web development with Spring MVC/REST, Web Flow and JPA', ''],
        ['2015', 'Java open-source pattern catalogue', ''],
        ['2014', 'Oracle Certified Professional — Java SE 6 Programmer', 'Oracle'],
        ['2000–2002', 'Degree in Telecommunication Systems and Computers', '']
      ],
      skillsTitle: 'Tech stack',
      skills: [
        ['E2E & UI', ['Playwright', 'Cypress', 'XCUITest', 'Appium', 'Selenium', 'Cucumber / Gherkin']],
        ['API & performance', ['Karate', 'Rest Assured', 'K6', 'JMeter', 'LoadRunner']],
        ['CI/CD & management', ['GitHub Actions', 'Jenkins', 'Git', 'Jira', 'TestLink']],
        ['Languages', ['JavaScript', 'Java', 'Python', 'Swift', 'C#']],
        ['AI', ['LLM agents', 'MCP', 'AI visual testing', 'llama.cpp', 'ComfyUI']]
      ],
      langsTitle: 'Languages',
      langs: [['Spanish', 'native'], ['English', 'C1 spoken and written · technical English']]
    },
    contact: {
      label: '/contact',
      title: 'Let\'s talk',
      text: 'I am looking for a new project where I can bring solid automation and a practical way of putting AI to work in everyday QA.',
      copy: 'Copy', copied: 'Copied ✓',
      qr: 'Scan my contact card',
      form: { name: 'Name', email: 'Email', company: 'Company', message: 'Message', send: 'Send message', sent: 'Thanks! I will get back to you soon.', error: 'Could not send. Please email me instead.' }
    },
    footer: 'Handcrafted, with help from my agent Cocobot 🐱'
  },

  // ─────────────────────────────── FRANÇAIS ───────────────────────────────
  fr: {
    meta: {
      title: 'Raúl García de Marina — Senior QA Automation & AI-Augmented Quality Engineer',
      description: 'Ingénieur QA Automation senior avec plus de 11 ans en QA : automatisation créée de zéro pour iOS, web, backend et performance, et IA appliquée à la qualité avec des agents en production.'
    },
    nav: { about: 'à-propos', experience: 'expérience', projects: 'projets', education: 'formation', contact: 'contact' },
    hero: {
      kicker: '// Senior QA Automation Engineer · Kairos DS',
      title: 'L\'automatisation QA avec',
      titleHi: 'l\'IA en production',
      lead: 'Je crée l\'automatisation des tests de zéro pour iOS, web, backend et performance, et je mets l\'IA au service de l\'équipe : des agents qui préparent, testent et lancent les régressions, un outil maison de tests visuels sans limite de licence et une CI qui n\'exécute que ce qui a changé.',
      term: ['qa run --changed-only', '3 agents IA · tests visuels avec failsafe IA · Playwright · Karate · XCUITest'],
      status: 'Disponible pour un nouveau projet · 2027',
      cv: 'Télécharger le CV',
      contact: 'Me contacter'
    },
    stats: [
      ['25', 'ans dans la tech'],
      ['11+', 'ans en QA et automatisation'],
      ['5', 'ans chez Inditex (ACR et One Store)'],
      ['3', 'agents IA en production'],
      ['∞', 'tests visuels sans coût de licence']
    ],
    about: {
      label: '/à-propos',
      title: 'Ma vision de la qualité',
      p1: 'Je conçois la QA actuelle comme une ingénierie de la qualité assistée par l\'IA, sans renoncer aux tests manuels. L\'IA doit compléter et renforcer l\'équipe : prendre en charge le travail répétitif avec de bons garde-fous, détecter les défauts plus tôt et démultiplier la capacité de livraison.',
      p2: 'Mais elle ne remplace ni le jugement, ni les compétences, ni l\'expérience réelle d\'une personne qui connaît le domaine du produit testé. C\'est pourquoi je combine automatisation, agents et exploration manuelle dans le même flux quotidien.',
      pillars: [
        ['Automatisation de zéro', 'Frameworks complets pour iOS natif, web, backend et performance, intégrés à la CI.'],
        ['IA avec garde-fous', 'Agents et validation visuelle par IA là où ils apportent de la valeur, avec des humains qui fixent les critères.'],
        ['Coût et vitesse', 'Outils maison qui suppriment les licences et CI qui n\'exécute que ce que chaque changement affecte.']
      ],
      catsTitle: 'Au-delà du code',
      cats: 'Je vis avec Coco et Isis, mes deux chats, qui me rappellent chaque jour la valeur de la patience, de la curiosité et de la simplicité. J\'aime aussi explorer des lieux historiques et bricoler avec les nouvelles technologies.'
    },
    exp: {
      label: '/expérience',
      title: 'Expérience professionnelle',
      current: 'Aujourd\'hui',
      early: 'Débuts dans la tech (2001 – 2015)',
      showMore: 'Voir le parcours antérieur',
      showLess: 'Masquer le parcours antérieur',
      items: {
        kairos: {
          role: 'Senior QA Automation Engineer',
          company: 'Kairos DS',
          intro: 'Consultant QA senior. De décembre 2021 à décembre 2026, affecté chez Inditex sur deux projets retail.',
          clients: [
            {
              name: 'Inditex · One Store',
              period: '2022 – déc. 2026',
              bullets: [
                'Participation active au recueil des besoins, au raffinement et à la définition des critères d\'acceptation, dans un projet comptant jusqu\'à 5 équipes Scrum.',
                'Automatisation E2E de l\'app iOS native (XCUITest + Gherkin), tests d\'API avec Karate et tests de performance avec K6.',
                'Migration iOS → web : suite E2E créée de zéro avec Playwright.',
                'Remplacement d\'Applitools par une solution maison de tests visuels (iOS, Playwright et Cypress), sans coût de licence ni plafond de tests, avec une couche IA en failsafe : lorsque la comparaison de pixels n\'est pas concluante, un modèle rend un verdict OK/KO au lieu de casser le test.',
                'Workflows GitHub Actions qui sélectionnent et n\'exécutent que les tests concernés par chaque pull request, en économisant temps et runners.',
                'Trois agents IA en production sur la plateforme IA du client : préparation des tâches avec vérification anticipée des données dans les environnements, tests backend par user story et régression backend complète.'
              ]
            },
            {
              name: 'Inditex · ACR (Ouvertures, Fermetures et Rénovations)',
              period: 'déc. 2021 – 2022',
              bullets: [
                'Tests manuels de l\'application existante et de chaque nouveau développement.',
                'Première automatisation du projet, créée de zéro : front iOS natif avec XCUITest et Gherkin, backend avec Karate.',
                'Exécution en CI avec GitHub Actions à chaque pull request et campagnes nocturnes.'
              ]
            }
          ]
        },
        sopra: {
          role: 'Senior Automation QA Engineer', company: 'Sopra Steria · BBVA',
          bullets: [
            'Quality Experience Team (2020–2021) : maintenance et évolution du framework de test (Node.js, Cucumber, Appium), revue des pull requests de tests et support aux équipes sur les tests e2e.',
            'Do It Yourself Team (2019–2020) : QA dans une équipe Scrum en TDD, automatisation avec Cucumber et Selenium, plans de test.'
          ]
        },
        capitole: {
          role: 'Testing Engineer', company: 'Capitole Consulting · Securitas Direct',
          bullets: ['Création et maintenance du framework d\'automatisation (Java, Selenium, TestNG).', 'Tests d\'intégration système, contrôle qualité et documentation des tests.']
        },
        zemsania: {
          role: 'Testing Engineer', company: 'Zemsania · Atos (ministère de l\'Agriculture)',
          bullets: ['Automatisation avec Selenium et Cucumber en Java/Maven, tests de services SOAP avec SoapUI.', 'Plans de test manuels et automatisés centralisés dans TestLink.']
        },
        alten: {
          role: 'QA Engineer', company: 'Alten · Ria Money Transfer',
          bullets: ['Applications hybrides Android/iOS avec Ionic et plans de test BDD.', 'Automatisation avec Selenium, Appium et SpecFlow en C#, exécution cloud sur Perfecto Mobile, gestion dans TFS.']
        },
        steelmood: {
          role: 'QA Engineer', company: 'Steelmood · Carrefour',
          bullets: ['Automatisation fonctionnelle de la plateforme e-commerce avec Java, Selenium et Rest Assured, BDD avec Cucumber.', 'Intégration des tests dans la chaîne CI/CD.']
        },
        tsystems: {
          role: 'QA Tester', company: 'T-Systems · Allianz',
          bullets: ['Tests fonctionnels avec Silk Central, performance avec LoadRunner et qualité du code avec Sonar.']
        }
      },
      earlyItems: {
        alalza: ['Technicien roaming', 'Alalza · Telefónica Global Solutions'],
        urende: ['Commercial en technologie', 'Urende'],
        adecom: ['Technicien hardware (distributeurs)', 'Adecom · Getronics'],
        garcia: ['Opérateur d\'entrepôt automatisé Siemens', 'J. García Carrión'],
        setico: ['Technicien de maintenance (stagiaire)', 'Setico S.L.'],
        lanza: ['Mise en page et web (stagiaire)', 'Diario Lanza'],
        icaldia: ['Technicien réseaux et téléphonie (stage)', 'Icaldia S.L.'],
        ies: ['Technicien hardware et réseaux', 'I.E.S. Torreón del Alcázar']
      }
    },
    projects: {
      label: '/projets',
      title: 'Ce que je construis en dehors du travail',
      intro: 'Mon laboratoire personnel : un agent IA qui tourne en local sur mon propre matériel, et quelques exemples de ce que j\'ai construit avec. C\'est la même façon de travailler que j\'apporte aux équipes : orchestration, mesure et jugement.',
      studio: {
        tag: 'IA locale · orchestration',
        title: 'Local AI Studio',
        text: 'Un guide bilingue, pour les humains et pour les agents, pour monter un studio d\'IA 100 % local : musique, image, retouche, vidéo, clonage de voix, upscaling et LLM. Un catalogue de 40 modèles avec VRAM, temps et licences mesurés sur une RTX 5090 (pas théoriques), des tests A/B documentés, et un llms.txt + catalog.json pour qu\'un autre agent puisse l\'installer seul.',
        points: ['Une file GPU unique (broker) pour que plusieurs agents partagent la carte sans OOM', 'Chaque modèle par défaut gagne sa place lors de batteries A/B à graine identique', 'Conçu pour qu\'un agent le lise et installe la stack avec l\'accord de l\'utilisateur'],
        cta: 'Lire le guide',
        videosTitle: 'Entièrement produit avec cette stack',
        play: 'Lire'
      },
      videos: {
        europa: ['Sonda Europa', 'Court métrage de science-fiction'],
        dogs: ['Chiens contre Chats', 'Clip musical 4K 60 fps avec lip-sync']
      },
      hermes: {
        tag: 'Agents · infrastructure',
        title: 'cocobot-hermes',
        text: 'Mon déploiement personnalisé de Hermes Agent (Nous Research) : un assistant qui vit sur mon PC avec un LLM local servi par llama.cpp, démarrage en un clic, broker ComfyUI pour l\'image, la vidéo et la musique, la voix (Whisper et ponts Wyoming) et des tâches planifiées. Tout ce qui figure dans cette section a été réalisé avec lui.',
        cta: 'Voir le dépôt'
      },
      pagesTitle: 'Sites interactifs et vulgarisation',
      pages: {
        quantum: ['Informatique quantique', 'Un guide accessible avec des démos interactives : pièce quantique, intrication, correction d\'erreurs et battage médiatique contre réalité.'],
        llms: ['Les LLM expliqués', 'Comment fonctionne l\'IA que vous utilisez chaque jour : tokens, transformers, contexte et agents, avec des démos interactives.'],
        news: ['AI News — Cocobot Daily', 'Un fil quotidien d\'actualités IA généré et publié automatiquement par l\'agent.'],
        solar: ['Système solaire 3D à l\'échelle', 'Simulation orbitale avec éphémérides JPL J2000 vérifiées, double échelle et bande-son générée en local.'],
        snake: ['Snake 3D multijoueur', 'Jeu Three.js avec mode IA et multijoueur en ligne jusqu\'à 8 joueurs sur Cloudflare Workers.'],
        models: ['Modèles d\'IA 2026', 'Comparatif des modèles frontier : benchmarks, prix et cas d\'usage.'],
        forecast: ['IA locale 2027', 'Une prévision argumentée à 12 mois sur le matériel, les modèles et les prix.']
      },
      open: 'Ouvrir',
      cvTitle: 'Ce CV',
      cvText: 'HTML, CSS et JavaScript sans framework, trilingue, avec mode clair/sombre. Open source.',
      cvCta: 'Voir le code'
    },
    edu: {
      label: '/formation',
      title: 'Formation et certifications',
      items: [
        ['2024', 'Master AI4Devs — IA appliquée au développement logiciel', 'LIDR'],
        ['2021', 'ISTQB Certified Tester — Foundation Level (CTFL)', 'ISTQB'],
        ['2016', 'Selenium WebDriver avec Java', ''],
        ['2015', 'Développement web avec Spring MVC/REST, Web Flow et JPA', ''],
        ['2015', 'Catalogue de patterns Java open source', ''],
        ['2014', 'Oracle Certified Professional — Java SE 6 Programmer', 'Oracle'],
        ['2000–2002', 'Diplôme en systèmes de télécommunication et ordinateurs', '']
      ],
      skillsTitle: 'Stack technique',
      skills: [
        ['E2E et UI', ['Playwright', 'Cypress', 'XCUITest', 'Appium', 'Selenium', 'Cucumber / Gherkin']],
        ['API et performance', ['Karate', 'Rest Assured', 'K6', 'JMeter', 'LoadRunner']],
        ['CI/CD et gestion', ['GitHub Actions', 'Jenkins', 'Git', 'Jira', 'TestLink']],
        ['Langages', ['JavaScript', 'Java', 'Python', 'Swift', 'C#']],
        ['IA', ['Agents LLM', 'MCP', 'Tests visuels par IA', 'llama.cpp', 'ComfyUI']]
      ],
      langsTitle: 'Langues',
      langs: [['Espagnol', 'langue maternelle'], ['Anglais', 'C1 oral et écrit · anglais technique']]
    },
    contact: {
      label: '/contact',
      title: 'Parlons-en',
      text: 'Je cherche un nouveau projet où apporter une automatisation solide et une façon pragmatique d\'intégrer l\'IA dans la QA au quotidien.',
      copy: 'Copier', copied: 'Copié ✓',
      qr: 'Scannez ma carte de contact',
      form: { name: 'Nom', email: 'Email', company: 'Entreprise', message: 'Message', send: 'Envoyer', sent: 'Merci ! Je vous réponds très vite.', error: 'Envoi impossible. Écrivez-moi par email.' }
    },
    footer: 'Fait main, avec l\'aide de mon agent Cocobot 🐱'
  }
};
