/**
 * Bilingual Portfolio Data Store — Andrés Patiño
 * Senior Data Engineer & AI Engineer (GCP · BigQuery · Python · LangGraph)
 * Zero fabricated metrics. All numbers verified from real production work & public repos.
 */

const PORTFOLIO_CONTENT = {
  es: {
    editionLeft: "MEDELLÍN, COLOMBIA (UTC-5) · REMOTO / ASYNC",
    editionStatus: "Disponible para roles remotos, part-time o proyectos",
    roleShort: "Data & AI Engineer",
    nav: [
      { href: "#sistemas", label: "Sistemas en producción" },
      { href: "#repos", label: "Repositorios" },
      { href: "#stack", label: "Stack" },
      { href: "#trayectoria", label: "Trayectoria" }
    ],
    copyEmailBtn: "Copiar email",
    emailCopied: "Email copiado: andres.patinocas@gmail.com",
    heroKicker: "Dossier de Ingeniería · Datos & Agentes de IA",
    heroTitleBefore: "Construyo plataformas de datos en la nube y ",
    heroTitleAccent: "agentes de IA en producción",
    heroLede:
      "Ingeniero de Sistemas con 8 años en tecnología y más de 6 en Ingeniería de Datos. Diseño arquitecturas analíticas en GCP desde cero y lidero sistemas multiagente con LangGraph, Gemini y Claude que operan procesos reales por WhatsApp, voz IA y GPS en tiempo real.",
    ctaPrimary: "Ver sistemas y repos",
    ctaCvEs: "CV Español (PDF)",
    ctaCvEn: "Resume English (PDF)",
    ledgerTitle: "Indicadores verificados",
    ledgerTag: "PRODUCCIÓN & OSS",
    ledger: [
      { value: "13", title: "Agentes de IA diseñados", sub: "Sistema multiagente en LangGraph (6 en producción sobre Cloud Run)" },
      { value: "12", title: "Empresas en CDC tiempo real", sub: "Pipeline multi-tenant Firestore → BigQuery con esquemas versionados" },
      { value: "-40%", title: "Reducción en tiempos ETL", sub: "Reestructuración analítica y desacople de monolito en UBITS" },
      { value: "8 años", title: "Experiencia en ingeniería", sub: "6+ años en Data Engineering · 13/13 tests CI en Invenio Lakehouse" }
    ],
    sec1Num: "01",
    sec1Label: "Sistemas en producción",
    sec1Title: "Arquitecturas reales operando en producción",
    sec1Intro:
      "Proyectos de ingeniería de datos e inteligencia artificial construidos para resolver operaciones reales con foco en confiabilidad, trazabilidad y gobernanza.",
    systems: [
      {
        meta: "INNOVBO GROUP · OCT 2025 – ACTUALIDAD · SENIOR DATA ENGINEER",
        title: "Sistema Multiagente de IA para Operación Logística (13 Agentes)",
        summary:
          "Orquestación de punta a punta de una operación de transporte de carga —desde recepción de solicitudes y búsqueda de vehículos hasta llamadas de voz IA a conductores, validación documental, seguimiento GPS y facturación.",
        bullets: [
          "<strong>Orquestación con estado:</strong> LangGraph con Gemini como LLM principal y Claude como fallback; los primeros 6 agentes corren en producción sobre Cloud Run.",
          "<strong>Tool calling nativo multicanal:</strong> agentes conversacionales sobre WhatsApp (Twilio), correo y voz IA con proveedores intercambiables en caliente.",
          "<strong>Antifraude y copiloto operacional:</strong> validación GPS en vivo contra ruta declarada y tablero con copiloto IA con aprobación humana obligatoria para acciones críticas.",
          "<strong>Ingeniería AI-native con guardrails:</strong> estándares AGENTS.md, bases de conocimiento por repo, solo lectura por defecto, dry-run SQL y modo shadow."
        ],
        flowTitle: "Flujo de ejecución",
        flow: [
          "01 · Ingesta WhatsApp / Correo / Voz IA → Tool Calling",
          "02 · Orquestador LangGraph (Gemini + fallback Claude)",
          "03 · Recomendador de vehículo + Validación GPS antifraude",
          "04 · Auditoría de eventos en BigQuery + Copiloto Human-in-the-Loop"
        ],
        stack: ["LangGraph", "Gemini", "Claude", "Python", "Cloud Run", "Twilio", "ElevenLabs", "BigQuery"]
      },
      {
        meta: "INNOVBO GROUP · FEB 2024 – OCT 2025 · ARQUITECTURA DESDE CERO",
        title: "Plataforma CDC Multi-Tenant en Tiempo Real (Firestore → BigQuery)",
        summary:
          "Diseño y construcción desde cero del ecosistema de datos de una compañía sin equipo previo, aislando cargas analíticas de la base operacional para 12 empresas transportadoras.",
        bullets: [
          "<strong>Replicación CDC en tiempo real:</strong> un proyecto Firebase por empresa transportadora y Cloud Functions por colección hacia BigQuery.",
          "<strong>Contratos y despliegues versionados:</strong> esquemas compartidos como fuente única de verdad con despliegues por empresa vía Cloud Build y Terraform.",
          "<strong>Gobernanza multi-tenant:</strong> seudonimización SHA-256 con salt, estándar obligatorio de deduplicación y auditorías de permisos (Service Accounts, BigQuery ACLs)."
        ],
        flowTitle: "Topología de datos",
        flow: [
          "01 · 12 proyectos Firebase (Firestore) → Cloud Functions CDC",
          "02 · Validación de esquema versionado + Deduplicación",
          "03 · Tablas multi-tenant en BigQuery (SHA-256 salted)",
          "04 · Vistas SQL financieras/operativas + Looker + GKE/ArgoCD"
        ],
        stack: ["GCP", "BigQuery", "Firestore", "Cloud Functions", "Cloud Build", "Terraform", "GKE + ArgoCD", "Looker"]
      },
      {
        meta: "UBITS · OCT 2021 – FEB 2024 · DATA ENGINEER",
        title: "Optimización de ETL (-40%) y Desacople de Monolito de Datos",
        summary:
          "Reestructuración de la plataforma analítica corporativa para eliminar fallos en cascada, acelerar cargas críticas y soportar la certificación ISO 9001.",
        bullets: [
          "<strong>Rendimiento:</strong> reducción del 40% en tiempos de carga y procesamiento de los ETLs que alimentaban toda la analítica.",
          "<strong>Resiliencia:</strong> desacople de una solución monolítica de datos, bajando dependencias y downtime en servicios analíticos.",
          "<strong>Seguridad y ML:</strong> políticas de privacidad/protección de datos (ISO 9001), sincronización automática entre bases de datos y modelos ML en producción."
        ],
        flowTitle: "Resultados clave",
        flow: [
          "01 · -40% tiempo de procesamiento ETL corporativo",
          "02 · Arquitectura desacoplada sin fallos en cascada",
          "03 · Controles de seguridad y privacidad para ISO 9001"
        ],
        stack: ["Python", "PySpark", "SQL", "AWS", "ETL/ELT", "Machine Learning", "ISO 9001"]
      }
    ],
    sec2Num: "02",
    sec2Label: "Repositorios públicos",
    sec2Title: "Código abierto y productos propios en GitHub",
    sec2Intro:
      "Repositorios públicos auditados y activos en github.com/git-andres-patino: desde Lakehouse e IA hasta aplicaciones nativas construidas con flujos AI-native.",
    filters: [
      { id: "all", label: "Todos (8)" },
      { id: "data-ai", label: "IA, RAG & Datos (5)" },
      { id: "product", label: "Apps & Producto (3)" }
    ],
    diagramZoomHint: "Clic para ampliar diagrama",
    repos: [
      {
        featured: true,
        category: "data-ai",
        catLabel: "RAG On-Device & IA · Nuevo Repo",
        lang: "SwiftUI · SQLite · Apple Foundation Models",
        name: "memo",
        title: "Memo — Tu RAG Personal On-Device (iOS 26)",
        desc: "App de iPhone para guardar links de YouTube, TikTok, Instagram y web, extraer hallazgos estructurados con su minuto exacto (Gemini + Apify) y consultar todo mediante RAG 100% local en el teléfono usando Apple Foundation Models y SQLite (claves en iOS Keychain, costo $0 COP).",
        repoUrl: "https://github.com/git-andres-patino/memo",
        diagram: "docs/diagrams/memo_rag_architecture.svg",
        diagramCaption: "Arquitectura RAG On-Device (Memo · Gemini + Apify + SQLite + Apple FM)",
        stack: ["RAG On-Device", "Apple Foundation Models", "Gemini", "Apify", "SQLite", "SwiftUI", "iOS Keychain"]
      },
      {
        featured: true,
        category: "data-ai",
        catLabel: "Data Engineering & AI · Repo Insignia",
        lang: "Python · DuckDB · Docker",
        name: "invenio-lakehouse",
        title: "Invenio — Medallion Lakehouse & AI Entity Resolution",
        desc: "Plataforma inmobiliaria multi-portal (Fincaraiz, Metrocuadrado, Properati, Ciencuadras) con arquitectura Medallion (Bronze → Silver → Gold) en DuckDB y Apache Parquet. Ejecuta resolución de entidades con embeddings FastEmbed ONNX (384-d) y teoría de grafos para eliminar duplicados y detectar arbitraje real. Validado con Pydantic v2, Docker y CI Gate (13/13 tests).",
        repoUrl: "https://github.com/git-andres-patino/invenio-lakehouse",
        diagram: "docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.svg",
        diagramCaption: "Arquitectura Medallion + Entity Resolution (Invenio Lakehouse)",
        stack: ["Python 3.12", "DuckDB", "Apache Parquet", "FastEmbed ONNX", "Pydantic v2", "Docker", "GitHub Actions"]
      },
      {
        featured: true,
        category: "data-ai",
        catLabel: "Gemini Multimodal · Demo en vivo",
        lang: "TypeScript · React 19 · Capacitor iOS",
        name: "guardarropa",
        title: "Percha — Guardarropa Inteligente con Gemini Multimodal",
        desc: "App para iPhone y web que cataloga prendas y fotos de cuerpo completo una sola vez con Gemini multimodal en IndexedDB local. Su estilista IA recomienda pintas según clima y ocasión enviando solo texto JSON (nunca reenvía fotos), con topes diarios y circuit breaker tras 3 errores ($0 COP).",
        repoUrl: "https://github.com/git-andres-patino/guardarropa",
        liveUrl: "https://git-andres-patino.github.io/guardarropa/",
        diagram: "docs/diagrams/percha_multimodal_architecture.svg",
        diagramCaption: "Arquitectura Multimodal + Control de Costos (Percha)",
        stack: ["Gemini Multimodal", "React 19", "TypeScript", "Capacitor iOS", "IndexedDB", "Cost Guardrails"]
      },
      {
        featured: false,
        category: "data-ai",
        catLabel: "Google Cloud & GenAI · PWA en vivo",
        lang: "HTML · Python · GitHub Pages",
        name: "genai-leader-estudio",
        title: "GenAI Leader — PWA Neurocognitiva de Estudio",
        desc: "Aplicación web progresiva (iPhone + Mac) para preparar la certificación Google Cloud Generative AI Leader en español, con banco estructurado de 172 preguntas mapeadas a la taxonomía oficial y despliegue continuo en GitHub Pages.",
        repoUrl: "https://github.com/git-andres-patino/genai-leader-estudio",
        liveUrl: "https://git-andres-patino.github.io/genai-leader-estudio/",
        stack: ["GCP GenAI", "PWA", "Python", "JSON Taxonomy", "GitHub Pages"]
      },
      {
        featured: false,
        category: "data-ai",
        catLabel: "App iOS + IA · Demo en vivo",
        lang: "TypeScript · React · Capacitor · Gemini",
        name: "km0",
        title: "Kilómetro Cero (km0) — App de Lugares con Gemini",
        desc: "Aplicación personal para guardar y descubrir lugares (dónde comer, dormir y qué hacer) construida con React, Capacitor iOS y asistente con Gemini. Incluye demo interactiva en vivo y exploración de diseño en modo claro y oscuro.",
        repoUrl: "https://github.com/git-andres-patino/km0",
        liveUrl: "https://git-andres-patino.github.io/km0/",
        stack: ["TypeScript", "React", "Capacitor iOS", "Gemini", "GitHub Pages"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "Producto iOS · Demo en vivo",
        lang: "Swift · SwiftUI",
        name: "cuentia-app",
        title: "Cuentia — App de Finanzas Personales (iOS)",
        desc: "Aplicación nativa para iPhone en SwiftUI que captura avisos bancarios por SMS (Atajos) y correo con deduplicación automática, control de topes, gastos fijos, créditos y patrimonio (datos de ejemplo).",
        repoUrl: "https://github.com/git-andres-patino/cuentia-app",
        liveUrl: "https://git-andres-patino.github.io/cuentia-app/",
        stack: ["Swift", "SwiftUI", "iOS", "Deduplicación", "GitHub Pages"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "Utilidad macOS · Nativo",
        lang: "Swift · macOS 15+",
        name: "mimenu",
        title: "MiMenu — Barra de Menú Nativa para macOS",
        desc: "Herramienta ligera para Apple Silicon que concentra monitor del sistema, gestor de ventanas, Alt-Tab e historial del portapapeles con editor de imágenes en una sola app nativa en Swift.",
        repoUrl: "https://github.com/git-andres-patino/mimenu",
        stack: ["Swift", "macOS", "AppKit", "System Tools"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "Dossier Técnico · Web Estática",
        lang: "HTML · CSS · Vanilla JS",
        name: "portafolio",
        title: "Portafolio Técnico & Arquitectura Editorial",
        desc: "Este mismo sitio: dossier técnico bilingüe (ES/EN) sin dependencias pesadas, diseño editorial de alto contraste, visor interactivo de diagramas SVG y publicación continua en GitHub Pages.",
        repoUrl: "https://github.com/git-andres-patino/portafolio",
        liveUrl: "https://git-andres-patino.github.io/portafolio/",
        stack: ["HTML5", "CSS Tokens", "Vanilla JS", "GitHub Pages"]
      }
    ],
    sec3Num: "03",
    sec3Label: "Stack técnico",
    sec3Title: "Herramientas que opero en producción",
    sec3Intro: "Enfoque pragmático: tecnologías probadas en cargas reales de datos, nube y agentes de IA.",
    stackRows: [
      { key: "IA Generativa & Agentes", val: "LangGraph, LangChain, Gemini, Claude, Native Tool Calling, Agentes Conversacionales (WhatsApp vía Twilio, Correo, Voz IA con ElevenLabs / proveedores intercambiables), Guardrails y evaluación en producción." },
      { key: "Datos & Big Data", val: "Python, PySpark, SQL, BigQuery, DuckDB, Apache Parquet, Pipelines CDC en tiempo real, ETL/ELT, Modelado Medallion, Pydantic v2, Deduplicación y Calidad de Datos." },
      { key: "Cloud & Infraestructura", val: "Google Cloud Platform (BigQuery, Cloud Run, Cloud Functions, Cloud Build, Cloud Tasks, Firestore, GKE), AWS, Terraform, Kubernetes (GKE + ArgoCD), Docker, GitHub Actions." },
      { key: "Bases de Datos & BI", val: "Firestore, MongoDB, Redis, SQL, Looker, Power BI." }
    ],
    sec4Num: "04",
    sec4Label: "Trayectoria",
    sec4Title: "8 años construyendo software, datos e IA",
    timeline: [
      { period: "2024 – Actualidad", role: "Senior Data Engineer", company: "Innovbo Group · Medellín (Remoto)", note: "Arquitectura de datos desde cero (CDC 12 empresas a BigQuery) y liderazgo del sistema multiagente de 13 agentes en LangGraph." },
      { period: "2021 – 2024", role: "Data Engineer (Jr → Mid/Senior)", company: "UBITS · Medellín", note: "Reducción de 40% en tiempos ETL, desacople del monolito de datos, seguridad ISO 9001 y modelos ML en producción." },
      { period: "2020 – 2021", role: "Data Engineer", company: "PREDICTIVA S.A.S. · Medellín", note: "Integración multi-fuente, modelado escalable y tableros analíticos." },
      { period: "2018 – 2020", role: "Analista de Desarrollo y Soluciones", company: "Software Estratégico · Medellín", note: "Ciclo completo de desarrollo, pruebas unitarias y mantenimiento de aplicaciones productivas." },
      { period: "2014 – 2019", role: "Ingeniería de Sistemas", company: "Universidad Católica Luis Amigó · Medellín", note: "Pregrado + certificaciones en Python for Data Science (IBM), Científico de Datos (EAFIT), AWS y SAS." }
    ],
    contactTitle: "¿Buscas un Senior Data & AI Engineer para tu equipo o proyecto?",
    contactCopy:
      "Disponible para roles remotos asíncronos, modalidad part-time o implementación por entregables (agentes de IA en producción, automatización con LangGraph/WhatsApp/Voz y plataformas de datos en GCP/BigQuery).",
    contactBtnEmail: "Copiar andres.patinocas@gmail.com",
    contactBtnLinkedin: "Escribir en LinkedIn ↗",
    contactBtnGithub: "Ver GitHub ↗",
    colophonLeft: "Andrés Patiño · Medellín, Colombia (UTC-5) · Español Nativo · Inglés escrito/async",
    btnRepo: "Ver repositorio ↗",
    btnLive: "Abrir app en vivo ↗"
  },

  en: {
    editionLeft: "MEDELLÍN, COLOMBIA (UTC-5) · REMOTE / ASYNC",
    editionStatus: "Available for remote async, part-time, or project work",
    roleShort: "Data & AI Engineer",
    nav: [
      { href: "#sistemas", label: "Production Systems" },
      { href: "#repos", label: "Repositories" },
      { href: "#stack", label: "Stack" },
      { href: "#trayectoria", label: "Experience" }
    ],
    copyEmailBtn: "Copy email",
    emailCopied: "Copied: andres.patinocas@gmail.com",
    heroKicker: "Engineering Dossier · Data & Production AI Agents",
    heroTitleBefore: "I build cloud data platforms and ",
    heroTitleAccent: "production AI agents",
    heroLede:
      "Systems Engineer with 8 years in technology and 6+ years in Data Engineering. I architect GCP data platforms from scratch and lead production multi-agent systems with LangGraph, Gemini, and Claude across WhatsApp, AI voice, and real-time GPS.",
    ctaPrimary: "Explore systems & repos",
    ctaCvEs: "CV Español (PDF)",
    ctaCvEn: "Resume English (PDF)",
    ledgerTitle: "Verified production ledger",
    ledgerTag: "PRODUCTION & OSS",
    ledger: [
      { value: "13", title: "AI agents architected", sub: "Multi-agent LangGraph system (first 6 running in production on Cloud Run)" },
      { value: "12", title: "Companies on real-time CDC", sub: "Multi-tenant Firestore → BigQuery pipeline with versioned schemas" },
      { value: "-40%", title: "ETL runtime reduction", sub: "Analytics ETL restructuring & monolith decoupling at UBITS" },
      { value: "8 yrs", title: "Engineering experience", sub: "6+ yrs in Data Engineering · 13/13 CI tests in Invenio Lakehouse" }
    ],
    sec1Num: "01",
    sec1Label: "Production Systems",
    sec1Title: "Real architectures running in production",
    sec1Intro:
      "Data engineering and applied AI systems built for real operational workloads with strict governance, traceability, and reliability.",
    systems: [
      {
        meta: "INNOVBO GROUP · OCT 2025 – PRESENT · SENIOR DATA ENGINEER",
        title: "Production Multi-Agent AI System for Freight Operations (13 Agents)",
        summary:
          "End-to-end freight workflow automation—from order intake and vehicle sourcing to AI voice offers for drivers, document validation, live GPS tracking, and billing.",
        bullets: [
          "<strong>Stateful orchestration:</strong> LangGraph with Gemini as primary LLM and Claude as fallback; first 6 agents running in production on Cloud Run.",
          "<strong>Omnichannel native tool calling:</strong> conversational agents across WhatsApp (Twilio), email, and AI voice with hot-swappable voice providers.",
          "<strong>Anti-fraud & ops copilot:</strong> live GPS route validation before service confirmation plus an embedded AI copilot with mandatory human approval for sensitive actions.",
          "<strong>AI-native engineering guardrails:</strong> AGENTS.md standards, per-repo knowledge bases, read-only defaults, SQL dry-runs, and shadow mode testing."
        ],
        flowTitle: "Execution flow",
        flow: [
          "01 · WhatsApp / Email / AI Voice Intake → Native Tool Calling",
          "02 · LangGraph Orchestrator (Gemini + Claude Fallback)",
          "03 · Vehicle Recommender + Live GPS Anti-Fraud Check",
          "04 · BigQuery Event Auditing + Human-in-the-Loop Copilot"
        ],
        stack: ["LangGraph", "Gemini", "Claude", "Python", "Cloud Run", "Twilio", "ElevenLabs", "BigQuery"]
      },
      {
        meta: "INNOVBO GROUP · FEB 2024 – OCT 2025 · GREENFIELD ARCHITECTURE",
        title: "Real-Time Multi-Tenant CDC Platform (Firestore → BigQuery)",
        summary:
          "Designed and built the company's data ecosystem from scratch with no prior data team, isolating analytics from operational databases across 12 carrier companies.",
        bullets: [
          "<strong>Real-time CDC replication:</strong> one Firebase project per carrier client and Cloud Functions per collection streaming into BigQuery.",
          "<strong>Versioned contracts & CI/CD:</strong> shared versioned schemas as the source of truth with per-company deployments via Cloud Build and Terraform.",
          "<strong>Multi-tenant governance:</strong> salted SHA-256 pseudonymization, mandatory deduplication standards, and permission audits (Service Accounts, BigQuery ACLs)."
        ],
        flowTitle: "Data topology",
        flow: [
          "01 · 12 Firebase Projects (Firestore) → Cloud Functions CDC",
          "02 · Versioned Schema Validation + Deduplication",
          "03 · Multi-Tenant BigQuery Tables (Salted SHA-256)",
          "04 · Financial/Ops SQL Views + Looker + GKE/ArgoCD"
        ],
        stack: ["GCP", "BigQuery", "Firestore", "Cloud Functions", "Cloud Build", "Terraform", "GKE + ArgoCD", "Looker"]
      },
      {
        meta: "UBITS · OCT 2021 – FEB 2024 · DATA ENGINEER",
        title: "ETL Optimization (-40%) & Data Monolith Decoupling",
        summary:
          "Restructured company-wide analytics pipelines to eliminate cascading failures, accelerate processing, and support ISO 9001 compliance.",
        bullets: [
          "<strong>Performance:</strong> cut load and processing times by 40% across core analytics ETLs.",
          "<strong>Resilience:</strong> decoupled a monolithic data platform, reducing dependencies and analytics downtime.",
          "<strong>Security & ML:</strong> implemented data privacy/protection policies (ISO 9001), cross-database synchronization, and production ML models."
        ],
        flowTitle: "Key outcomes",
        flow: [
          "01 · -40% core analytics ETL runtime",
          "02 · Decoupled pipelines eliminating cascading failures",
          "03 · Data privacy & security controls for ISO 9001"
        ],
        stack: ["Python", "PySpark", "SQL", "AWS", "ETL/ELT", "Machine Learning", "ISO 9001"]
      }
    ],
    sec2Num: "02",
    sec2Label: "Open Source",
    sec2Title: "Public repositories & products on GitHub",
    sec2Intro:
      "Audited public repositories on github.com/git-andres-patino—spanning Medallion Lakehouses, Google Cloud GenAI tools, and native Apple apps built with AI-native workflows.",
    filters: [
      { id: "all", label: "All (8)" },
      { id: "data-ai", label: "AI, RAG & Data (5)" },
      { id: "product", label: "Apps & Product (3)" }
    ],
    diagramZoomHint: "Click to expand diagram",
    repos: [
      {
        featured: true,
        category: "data-ai",
        catLabel: "On-Device RAG & AI · New Repo",
        lang: "SwiftUI · SQLite · Apple Foundation Models",
        name: "memo",
        title: "Memo — Personal On-Device RAG (iOS 26)",
        desc: "iPhone app to save YouTube, TikTok, Instagram, and web links, extract structured findings with exact timestamps (Gemini + Apify), and query everything via 100% local on-device RAG powered by Apple Foundation Models and SQLite (iOS Keychain secrets, $0 cost).",
        repoUrl: "https://github.com/git-andres-patino/memo",
        diagram: "docs/diagrams/memo_rag_architecture.svg",
        diagramCaption: "On-Device RAG Architecture (Memo · Gemini + Apify + SQLite + Apple FM)",
        stack: ["On-Device RAG", "Apple Foundation Models", "Gemini", "Apify", "SQLite", "SwiftUI", "iOS Keychain"]
      },
      {
        featured: true,
        category: "data-ai",
        catLabel: "Data Engineering & AI · Flagship Repo",
        lang: "Python · DuckDB · Docker",
        name: "invenio-lakehouse",
        title: "Invenio — Medallion Lakehouse & AI Entity Resolution",
        desc: "Multi-portal real estate data platform implementing a Medallion architecture (Bronze → Silver → Gold) on DuckDB & Apache Parquet. Runs AI-assisted Entity Resolution with FastEmbed ONNX (384-d embeddings) and graph diameter constraints to deduplicate listings and detect arbitrage. Validated with Pydantic v2, Docker, and GitHub Actions CI Gate (13/13 tests).",
        repoUrl: "https://github.com/git-andres-patino/invenio-lakehouse",
        diagram: "docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.svg",
        diagramCaption: "Medallion Architecture + Entity Resolution (Invenio Lakehouse)",
        stack: ["Python 3.12", "DuckDB", "Apache Parquet", "FastEmbed ONNX", "Pydantic v2", "Docker", "GitHub Actions"]
      },
      {
        featured: true,
        category: "data-ai",
        catLabel: "Gemini Multimodal · Live Demo",
        lang: "TypeScript · React 19 · Capacitor iOS",
        name: "guardarropa",
        title: "Percha — Smart Wardrobe with Gemini Multimodal",
        desc: "iPhone & web app that catalogs garments and full-body photos once using Gemini multimodal into local IndexedDB. Its AI stylist recommends outfits by weather and occasion sending text-only JSON (never re-sending images), with daily caps and a 3-error circuit breaker ($0 cost).",
        repoUrl: "https://github.com/git-andres-patino/guardarropa",
        liveUrl: "https://git-andres-patino.github.io/guardarropa/",
        diagram: "docs/diagrams/percha_multimodal_architecture.svg",
        diagramCaption: "Multimodal Vision + Cost Guardrails Architecture (Percha)",
        stack: ["Gemini Multimodal", "React 19", "TypeScript", "Capacitor iOS", "IndexedDB", "Cost Guardrails"]
      },
      {
        featured: false,
        category: "data-ai",
        catLabel: "Google Cloud & GenAI · Live PWA",
        lang: "HTML · Python · GitHub Pages",
        name: "genai-leader-estudio",
        title: "GenAI Leader — Neurocognitive Study PWA",
        desc: "Progressive Web App (iPhone + Mac) for Google Cloud Generative AI Leader exam prep in Spanish, featuring 172 structured questions mapped to the official taxonomy and continuous deployment on GitHub Pages.",
        repoUrl: "https://github.com/git-andres-patino/genai-leader-estudio",
        liveUrl: "https://git-andres-patino.github.io/genai-leader-estudio/",
        stack: ["GCP GenAI", "PWA", "Python", "JSON Taxonomy", "GitHub Pages"]
      },
      {
        featured: false,
        category: "data-ai",
        catLabel: "iOS + AI App · Live Demo",
        lang: "TypeScript · React · Capacitor · Gemini",
        name: "km0",
        title: "Kilómetro Cero (km0) — Places App with Gemini",
        desc: "Personal app to save and discover places (eat, stay, explore) built with React, Capacitor iOS, and a Gemini assistant. Includes a live interactive demo and full light/dark design exploration.",
        repoUrl: "https://github.com/git-andres-patino/km0",
        liveUrl: "https://git-andres-patino.github.io/km0/",
        stack: ["TypeScript", "React", "Capacitor iOS", "Gemini", "GitHub Pages"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "iOS Product · Live Preview",
        lang: "Swift · SwiftUI",
        name: "cuentia-app",
        title: "Cuentia — Personal Finance iOS App",
        desc: "Native SwiftUI iPhone app that captures bank purchase alerts via iOS Shortcuts SMS and email with automatic deduplication, budget caps, recurring bills, and net worth tracking (sample data).",
        repoUrl: "https://github.com/git-andres-patino/cuentia-app",
        liveUrl: "https://git-andres-patino.github.io/cuentia-app/",
        stack: ["Swift", "SwiftUI", "iOS", "Deduplication", "GitHub Pages"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "macOS Utility · Native",
        lang: "Swift · macOS 15+",
        name: "mimenu",
        title: "MiMenu — Native macOS Menu Bar Utility",
        desc: "Lightweight Apple Silicon utility combining system monitor, window manager, Alt-Tab switcher, and clipboard history with an image editor in a single native Swift app.",
        repoUrl: "https://github.com/git-andres-patino/mimenu",
        stack: ["Swift", "macOS", "AppKit", "System Tools"]
      },
      {
        featured: false,
        category: "product",
        catLabel: "Technical Dossier · Static Web",
        lang: "HTML · CSS · Vanilla JS",
        name: "portafolio",
        title: "Technical Portfolio & Editorial Architecture",
        desc: "This site: a zero-bloat bilingual (ES/EN) engineering dossier with locked design tokens, interactive SVG architecture viewer, and continuous GitHub Pages deployment.",
        repoUrl: "https://github.com/git-andres-patino/portafolio",
        liveUrl: "https://git-andres-patino.github.io/portafolio/",
        stack: ["HTML5", "CSS Tokens", "Vanilla JS", "GitHub Pages"]
      }
    ],
    sec3Num: "03",
    sec3Label: "Technical Stack",
    sec3Title: "Tools I operate in production",
    sec3Intro: "Pragmatic stack proven across real-time cloud data workloads and multi-agent AI systems.",
    stackRows: [
      { key: "GenAI & Agents", val: "LangGraph, LangChain, Gemini, Claude, Native Tool Calling, Conversational Agents (WhatsApp via Twilio, Email, AI Voice with ElevenLabs / hot-swappable providers), Production Guardrails." },
      { key: "Data & Big Data", val: "Python, PySpark, SQL, BigQuery, DuckDB, Apache Parquet, Real-Time CDC Pipelines, ETL/ELT, Medallion Modeling, Pydantic v2, Deduplication & Data Quality." },
      { key: "Cloud & Infra", val: "Google Cloud Platform (BigQuery, Cloud Run, Cloud Functions, Cloud Build, Cloud Tasks, Firestore, GKE), AWS, Terraform, Kubernetes (GKE + ArgoCD), Docker, GitHub Actions." },
      { key: "Databases & BI", val: "Firestore, MongoDB, Redis, SQL, Looker, Power BI." }
    ],
    sec4Num: "04",
    sec4Label: "Experience",
    sec4Title: "8 years building software, data, and AI",
    timeline: [
      { period: "2024 – Present", role: "Senior Data Engineer", company: "Innovbo Group · Medellín (Remote)", note: "Greenfield data architecture (12-company CDC to BigQuery) and technical lead for a 13-agent LangGraph system." },
      { period: "2021 – 2024", role: "Data Engineer (Jr → Mid/Senior)", company: "UBITS · Medellín", note: "40% ETL runtime reduction, data monolith decoupling, ISO 9001 data security, and production ML models." },
      { period: "2020 – 2021", role: "Data Engineer", company: "PREDICTIVA S.A.S. · Medellín", note: "Multi-source data integration, scalable data modeling, and business dashboards." },
      { period: "2018 – 2020", role: "Software Development & Solutions Analyst", company: "Software Estratégico · Medellín", note: "Full-lifecycle production software delivery, unit testing, and maintenance." },
      { period: "2014 – 2019", role: "B.S. in Systems Engineering", company: "Universidad Católica Luis Amigó · Medellín", note: "Degree + certifications in Python for Data Science (IBM), Data Science (EAFIT), AWS, and SAS." }
    ],
    contactTitle: "Need a Senior Data & AI Engineer for your team or project?",
    contactCopy:
      "Available for remote async roles, part-time engagements, or deliverable-based projects (production AI agents, LangGraph/WhatsApp/Voice automation, and GCP/BigQuery data platforms).",
    contactBtnEmail: "Copy andres.patinocas@gmail.com",
    contactBtnLinkedin: "Message on LinkedIn ↗",
    contactBtnGithub: "View GitHub ↗",
    colophonLeft: "Andrés Patiño · Medellín, Colombia (UTC-5) · Native Spanish · Written/Async English",
    btnRepo: "View repository ↗",
    btnLive: "Open live app ↗"
  }
};
