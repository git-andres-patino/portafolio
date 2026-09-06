# 🚀 Andrés Patiño — Data Engineer Portfolio

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Andrés%20Patiño-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/andres-patino-ca/)
[![Specialty](https://img.shields.io/badge/Specialty-Data%20Platform%20for%20AI%20%7C%20LLMOps-blueviolet?style=for-the-badge)](#)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![DuckDB](https://img.shields.io/badge/DuckDB-1.5%20OLAP-FFF000?style=for-the-badge&logo=duckdb&logoColor=black)](https://duckdb.org)

Bienvenido a mi portafolio técnico de **Ingeniería de Datos**. Mi enfoque se centra en diseñar e implementar **arquitecturas de datos de alto rendimiento**, pipelines de datos para Inteligencia Artificial (**Data Engineering for AI / LLMOps**), y plataformas analíticas con validación estricta de esquemas, idempotencia y calidad continua.

---

## 🌐 Portafolio Web Interactivo

Puedes visualizar este portafolio de forma interactiva abriendo [`index.html`](index.html) en tu navegador o ejecutando un servidor local:

```bash
# Opción 1: Servidor local con Python
python3 -m http.server 3000

# Opción 2: Con Node.js / npx
npx serve .
```

> **Características de la Web:**
> - 📐 **Visor Universal de Arquitecturas:** Modal interactivo con zoom, pan y descarga en alta definición (SVG / PNG 2x / `.drawio`).
> - ⚡ **Métricas en Producción:** Cuadros de mando interactivos de latencia sub-25ms en DuckDB y deduplicación con 83 Golden Records.
> - 💻 **Explorador de Código:** Snippets de algoritmos clave (Guardia de Diámetro Anti-Chaining, Vector Store unificado).
> - 🚀 **Deploy Ready:** Listo para despliegue instantáneo en Vercel (`vercel.json`) o Netlify.

---

## 🌟 Proyectos Destacados

### 1. 🧪 ISTQB CTFL 4.0 — Data Platform & Automated RAG Evaluation Pipeline

> **Enfoque:** Ingesta de documentos no estructurados (PDF de 79 páginas), síntesis canónica por Objetivos de Aprendizaje (`LO Codes`), almacenamiento vectorial unificado en **DuckDB (OLAP)** y benchmarking automatizado con **Golden Dataset (240 preguntas oficiales)** y Quality Gate en CI/CD.

![Arquitectura ISTQB RAG Pipeline](docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.drawio.png)

#### 💡 El Porqué del Proyecto (Génesis & Propósito Real):
Nació para ayudar a una persona cercana a prepararse y aprobar la rigurosa certificación oficial **ISTQB CTFL 4.0**. Enfrentarse a la lectura pasiva de un syllabus técnico de 79 páginas suele ser abrumador y poco efectivo; el aprendizaje real se consolida practicando con preguntas de examen. Sin embargo, los LLMs genéricos suelen **alucinar** o especular. Este proyecto fue concebido para anclar cada respuesta y justificación **directamente en el documento oficial**, garantizando términos 100% verídicos (*Grounded Truth*) y un estudio ágil y placentero, sirviendo como fundamento para diseñar una plataforma de datos completa para LLMOps.

#### 📐 Entregables de Arquitectura:
- 📄 **Diagrama Editable Draw.io:** [`docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.drawio`](docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.drawio)
- 📐 **Vectorial SVG (Nítido):** [`docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.svg`](docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.svg)
- 🐍 **Script Generador Reproducible:** [`docs/diagrams/istqb_rag_pipeline/generate_diagram.py`](docs/diagrams/istqb_rag_pipeline/generate_diagram.py)

#### 💡 Decisiones Clave de Ingeniería de Datos:
* **Almacenamiento OLAP Unificado:** Una sola tabla en DuckDB con `embedding FLOAT[384]` in-line, eliminando JOINs relacionales y garantizando **100% de idempotencia** mediante `ON CONFLICT (chunk_id) DO UPDATE`.
* **Cero Data Leakage:** Desacoplamiento estricto entre el corpus de conocimiento (extraído del Syllabus oficial mediante `pypdf`) y las 240 preguntas de examen utilizadas exclusivamente como conjunto de evaluación held-out.
* **Micro-Batched Inference (batch=32):** Inferencia ONNX optimizada en CPU con `fastembed`, reduciendo el consumo de RAM de 2.5GB a menos de 100MB sin perder throughput.
* **Dead Letter Queue (DLQ):** Serialización estructurada de tuplas corruptas en `reports/dead_letter_queue.json` con stacktraces de Pydantic v2.
* **Suite de Pruebas Automatizadas (12/12 Passed):** Pruebas con `pytest` que cubren contratos de datos, idempotencia de base de datos, búsqueda vectorial coseno y métricas de Information Retrieval.
* **CI/CD Quality Gate Automatizado:** Script `scripts/ci_gate_check.py` integrado en GitHub Actions que bloquea despliegues si la precisión o la latencia se degradan.

#### 📊 Métricas Obtenidas en Producción (240 Preguntas):
| Métrica | Resultado Real | Umbral CI/CD | Estado |
|---|---|---|---|
| **Hit@1 Accuracy (Top-1)** | **65.8%** | ≥ 60.0% | ✅ PASS |
| **Hit@3 Accuracy (Top-3)** | **80.0%** | ≥ 75.0% | ✅ PASS |
| **Hit@5 Recall (Top-5)** | **84.6%** | ≥ 80.0% | ✅ PASS |
| **Mean Reciprocal Rank (MRR)** | **0.7317** | ≥ 0.7000 | ✅ PASS |
| **DuckDB Latencia de Búsqueda (Media)** | **22.15 ms** | < 50.0 ms | ⚡ ULTRA RÁPIDO |
| **DuckDB Latencia de Búsqueda (p95)** | **22.74 ms** | < 250.0 ms | ⚡ APTO PARA PROD |

> **Hito:** En el **Capítulo 6** (Herramientas de Prueba), el pipeline alcanzó **85.0% Hit@1, 100.0% Hit@5 y 0.9146 MRR**.

---

### 2. 🏢 Invenio — Real Estate Medallion Lakehouse & AI Entity Resolution

> **Enfoque:** Arquitectura moderna de **Lakehouse Medallion (Bronze &rarr; Silver &rarr; Gold)** en **DuckDB & Apache Parquet** con ingesta multi-portal (**Fincaraiz, Metrocuadrado, Properati, Ciencuadras**), **Resolución de Entidades (Entity Resolution)** asistida por embeddings semánticos de IA y teoría de grafos para deduplicación cross-portal, y data marts analíticos de precios reales, arbitraje y detección de oportunidades.

![Arquitectura Invenio Real Estate Lakehouse](docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.drawio.png)

#### 💡 El Porqué del Proyecto (Interés Inversor & Claridad de Mercado):
Nació de un interés personal genuino en la inversión inmobiliaria y de una inquietud constante al analizar el mercado: *¿cómo están realmente los precios de la vivienda según el sector y la época? ¿Están las mismas propiedades repetidas en todas las páginas web y a qué precios?*. Al constatar que un mismo inmueble físico aparecía duplicado en múltiples portales con fotos y descripciones discordantes y brechas de precio de hasta **$210.000.000 COP**, construí un Lakehouse con IA y teoría de grafos para consolidar un único **Golden Record** por propiedad física, despejar el 43.3% de sobreconteo artificial y detectar oportunidades reales de arbitraje.

#### 📐 Entregables de Arquitectura:
- 📄 **Diagrama Editable Draw.io:** [`docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.drawio`](docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.drawio)
- 📐 **Vectorial SVG (Nítido):** [`docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.svg`](docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.svg)
- 🐍 **Script Generador Reproducible:** [`docs/diagrams/real_estate_lakehouse/generate_diagram.py`](docs/diagrams/real_estate_lakehouse/generate_diagram.py)

#### 💡 Decisiones Clave de Ingeniería de Datos:
* **Arquitectura Medallion en DuckDB & Parquet:** Desacoplamiento en tres capas: **Bronze** (almacenamiento columnar crudo e idempotente), **Silver** (anuncios limpios y Golden Records de inmuebles físicos) y **Gold** (marts analíticos dimensionales particionados en Apache Parquet).
* **Candidate Blocking Estratificado O(N):** Poda matemática que reduce el espacio de comparación cuadrático de $1.400.000$ comparaciones a menos de $150$ candidatos de alta probabilidad combinando un grid espacial geodésico (**Fórmula de Haversine** $\le 120\text{ m}$) con coincidencia de barrio normalizado y tolerancia de área ($\pm 7\%$).
* **Resolución Semántica Multimodal (FastEmbed ONNX):** Vectorización densa (384-d) de títulos y atributos con inferencia local en CPU, combinada con un scorer ponderado: $S = 0.45 \cdot S_{\text{text}} + 0.35 \cdot S_{\text{area}} + 0.20 \cdot S_{\text{geo}}$.
* **Graph Clustering con Guardia de Diámetro (Anti-Chaining):** Componentes conexos con compresión de caminos y validación estricta de diámetro ($\Delta\text{Área} \le 7\%$ global) que previene el encadenamiento transitivo, asignando un `canonical_property_id` inmutable (`PROP-XXXXXXXXXX`).
* **Marts de Negocio de Alto Impacto:**
  - `mart_market_prices_by_neighborhood`: Medianas reales y rango intercuartílico (IQR) calculados exclusivamente sobre inmuebles únicos, eliminando el sesgo de duplicidad.
  - `mart_cross_portal_arbitrage`: Detección de brechas de precio para la misma propiedad física entre portales distintos (hallando discrepancias reales de hasta **$210.000.000 COP** / **28.0% de spread**).
  - `mart_undervalued_deals`: Detección automática de 16 gangas con $\ge 20\%$ de descuento respecto a la mediana de su barrio.
* **Suite de Pruebas Automatizadas (13/13 Passed):** Cobertura exhaustiva en `pytest` para contratos Pydantic, cálculo geodésico Haversine, algoritmos de grafos, guardia de diámetro de cluster y lógica de arbitraje.
* **CI Quality Gate Automatizado:** Script `lakehouse/ci_gate_check.py` y workflow en GitHub Actions que validan la tasa de redundancia, contratos y generación de Parquet en menos de **0.99 segundos**.

#### 📊 Métricas Obtenidas en Producción:
| Métrica | Resultado Real | Impacto en Ingeniería de Datos |
|---|---|---|
| **Tiempo de Ejecución E2E** | **0.99 segundos** | Pipeline OLAP de ultra-baja latencia en DuckDB |
| **Ingesta Bronze Validada** | **120 / 120 (0 DLQ)** | 100% conformidad de esquemas Pydantic v2 |
| **Inmuebles Físicos Reales** | **83 propiedades únicas** | Agrupación cross-portal sin encadenamiento espurio |
| **Tasa de Redundancia Depurada** | **43.3% de duplicados** | Erradicación del sesgo por sobreconteo en el mercado |
| **Oportunidades Subvaloradas** | **16 ofertas ($\ge 20\%$ desc.)** | Detección algorítmica de oportunidades bajo mercado |
| **Casos de Arbitraje Cross-Portal**| **4 propiedades con brecha** | **Ahorro récord legítimo: $210.000.000 COP (28.0% spread)** |

---

## 🛠️ Stack Tecnológico

| Dominio | Tecnologías |
|---|---|
| **Lenguajes & Frameworks** | Python 3.12, SQL (PostgreSQL / DuckDB), Pydantic v2, Pandas, AsyncIO |
| **Almacenamiento & OLAP** | DuckDB (Vector Store & OLAP columnar), PostgreSQL, Supabase (`pgvector`), Parquet |
| **Data for AI & LLMOps** | RAG Ingestion Pipelines, FastEmbed / ONNX, BGE Embeddings, Evaluation Benchmarking (Hit@K, MRR) |
| **Testing & Calidad de Datos** | PyTest, PyTest-Cov, Pydantic Data Contracts, Dead Letter Queues, Regression Gates |
| **Infraestructura & DevOps** | Docker, Docker Compose, GitHub Actions CI/CD, Draw.io Programmatic CLI |

---

## 📬 Contacto
- **LinkedIn:** [linkedin.com/in/andres-patino-ca](https://www.linkedin.com/in/andres-patino-ca/)
- **GitHub:** Repositorios reproducibles con código, tests y documentación senior.
