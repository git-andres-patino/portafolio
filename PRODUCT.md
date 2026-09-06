# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML5 semántico, Vanilla JavaScript (ES6+), Tailwind CSS 3.4 (compilado localmente, 100% offline y sin CDNs externos), CSS personalizado (tema Dark Obsidian con glassmorphism), Python `http.server` local y despliegue estático optimizado para Vercel / Netlify.

## Users

- **Audiencia Primaria:** Hiring Managers técnicos, Directores/VPs de Datos, Tech Leads e Ingenieros de Datos Staff que buscan contratar para roles de tiempo completo: **Senior Data Engineer**, **Data Platform Engineer** y **Tech Lead de Datos**.
- **Situación:** Evalúan candidatos en procesos selectivos exigentes donde buscan comprobar habilidades técnicas reales, solidez algorítmica, experiencia en producción y capacidad de resolver problemas de negocio complejos sin depender de "hype" o código de juguete.
- **Objetivo del usuario:** Verificar rápidamente y con rigor técnico la experiencia comprobada de Andrés, examinar diagramas de arquitectura de alta fidelidad, inspeccionar snippets de código reproducibles y evaluar métricas de rendimiento en producción.

## Product Purpose

Demostrar la maestría técnica de Andrés Patiño en el diseño e implementación de plataformas de datos modernas y sistemas para IA (LLMOps, Lakehouses Medallion, motores columnares OLAP y teoría de grafos). El éxito se define cuando un líder técnico o reclutador revisa el portafolio, comprende el valor de los proyectos y toma la decisión inmediata de avanzar a entrevista técnica.

## Positioning

A diferencia de la mayoría de portafolios de ciencia e ingeniería de datos que muestran pipelines genéricos, tutoriales clonados o modelos sin validar, este portafolio exhibe:
1. **Problemas y Motivaciones Reales:** Proyectos originados de necesidades humanas y financieras auténticas (apoyar la certificación formal de una persona cercana eliminando alucinaciones; resolver la dispersión de precios en el mercado inmobiliario).
2. **Grounded Truth & Rendimiento Verificado:** 22.15 ms de latencia en DuckDB, 84.6% de recall en 240 queries oficiales de examen, deduplicación matemática mediante componentes conexos en grafos con guardia de diámetro anti-chaining y detección de $210M COP en arbitraje.
3. **Producción e Idempotencia:** 100% de reproducibilidad, contratos estrictos con Pydantic v2, suites PyTest automatizadas y CI/CD Quality Gates que bloquean regresiones.

## Operating Context

- Visualización en navegadores de escritorio (1440px+) y dispositivos móviles en pantallas de alta resolución.
- Entornos corporativos o técnicos con posibles restricciones de red o proxies (requiere cero dependencias de CDNs externos y autonomía offline).
- Enlace directo desde el perfil de LinkedIn ([linkedin.com/in/andres-patino-ca](https://www.linkedin.com/in/andres-patino-ca/)), CVs en PDF y correspondencia técnica por correo.

## Capabilities and Constraints

- **Capacidades:**
  - Visor interactivo de diagramas de arquitectura con zoom continuo, panning por arrastre y cambio de formato (SVG vectorial / PNG 2x / descarga de `.drawio` editable).
  - Explorador de código con pestañas reactivas y botón de copiado con feedback háptico/toast.
  - Bloques narrativos "El Porqué del Proyecto & Génesis" con pilares estratégicos de diseño.
  - Cuadros de métricas en tiempo real con chips de tolerancia validados contra umbrales CI/CD.
- **Restricciones Técnicas:**
  - Cero dependencias externas bloqueantes: todo el CSS, JS y activos deben residir en local para garantizar disponibilidad ininterrumpida.
  - Los repositorios originales (`/Users/andrespatino/Documents/gemini/ISTQB` e `Inmobiliario`) son inmutables; toda la presentación vive en `portafolio`.

## Brand Commitments

- **Identidad:** Andrés Patiño — Senior Data Engineer.
- **Ubicación:** Medellín, Colombia (Disponible para roles remotos e híbridos).
- **Voz y Tono:** Riguroso, analítico, humilde pero con autoridad técnica, empático y orientado a la ingeniería de producción. Cero humo, cero alucinación.
- **Paleta y Estilo Visual:** Obsidian Dark (`#060911`), acentos cian/sky (`#38bdf8`) para plataformas de IA/RAG y violeta/púrpura (`#c084fc`) para Lakehouses/Grafos, glassmorphism sutil y tipografía técnica de alto contraste.

## Evidence on Hand

- **ISTQB CTFL 4.0 RAG Platform:**
  - Syllabus oficial de 79 páginas y dataset held-out de 240 preguntas oficiales.
  - Suite de 12 pruebas PyTest (`tests/test_vector_store.py`, etc.).
  - Diagrama oficial Draw.io verificado (`docs/diagrams/istqb_rag_pipeline/`).
- **Invenio Real Estate Medallion Lakehouse:**
  - Muestra cruda de 120 publicaciones en Sabaneta de 4 portales (Finca Raíz, Metrocuadrado, Properati, Ciencuadras).
  - 83 Golden Records consolidados con 43.3% de sobreconteo depurado.
  - Suite de 13 pruebas PyTest automatizadas y tiempo de ejecución E2E de 0.99s.
  - Diagrama oficial Draw.io verificado (`docs/diagrams/real_estate_lakehouse/`).
- **Código y Documentación:**
  - Suites reproducibles y READMEs técnicos completos sincronizados en el repositorio.

## Product Principles

1. **Grounded Truth (Cero Especulación):** Todo dato, métrica o afirmación técnica está respaldada por suites de pruebas ejecutables y datasets oficiales; nada se inventa ni se aproxima a ciegas.
2. **Idempotencia y Resiliencia en Producción:** Cada arquitectura resiste re-ejecuciones, fallas de red y previene la corrupción de datos mediante contratos tipados y Dead Letter Queues.
3. **Claridad Inmediata para Líderes Técnicos:** La interfaz prioriza la visualización de la arquitectura, la lógica algorítmica y los números de impacto en menos de 5 segundos de escaneo visual.
4. **Autonomía y Confiabilidad Offline:** La aplicación no se rompe si un CDN externo cae o si la red tiene restricciones de firewall.

## Accessibility & Inclusion

- Contraste tipográfico de alto estándar (mínimo WCAG AA para textos sobre fondos oscuros).
- Semántica HTML5 nativa (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`).
- Sizing explícito en SVGs para prevenir distorsión visual bajo cualquier condición de red o renderizado.
- Botones de control con atributos `aria-label`, soporte para navegación por teclado y cierre de modales con tecla `Esc`.
