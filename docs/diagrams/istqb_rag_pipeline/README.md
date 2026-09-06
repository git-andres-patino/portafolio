# 📐 Arquitectura de Datos: ISTQB RAG Ingestion & Automated Benchmark Pipeline

Este directorio contiene la especificación visual y técnica de la arquitectura del **Pipeline RAG y Benchmark Automatizado con Golden Dataset (ISTQB CTFL v4.0)**, desarrollado para el portafolio de Ingeniería de Datos.

---

## 💡 El Porqué del Proyecto (Génesis & Propósito Real)

Este proyecto no surgió como un ejercicio técnico abstracto o un experimento aislado de laboratorio. Nació de una **necesidad humana real y cercana**:
> Una persona muy cercana necesitaba prepararse para presentar y aprobar la rigurosa certificación internacional **ISTQB Certified Tester Foundation Level (CTFL 4.0)**. 

### 1. La Barrera del Estudio Pasivo
Poniéndome en sus zapatos, identifiqué un problema universal en la educación técnica: enfrentarse a un documento oficial denso de 79 páginas mediante lectura pasiva suele ser tedioso, abrumador y poco efectivo. En medio de tantas definiciones formales, es muy fácil perder el hilo y no retener los matices indispensables que evalúa el examen. El verdadero aprendizaje se consolida cuando se **practica activamente con preguntas de prueba**.

### 2. El Riesgo de la IA Genérica (Alucinaciones)
Recurrir a un buscador o a un chatbot convencional planteaba un riesgo crítico: **la alucinación**. Los LLMs comerciales con frecuencia inventan respuestas, generalizan o emiten opiniones. En una certificación técnica oficial, una respuesta aproximada conduce al error: cada pregunta exige definiciones exactas y objetivos de aprendizaje (*K-levels*: K1 Memorizar, K2 Comprender, K3 Aplicar) estipulados de forma estricta por el estándar internacional.

### 3. La Misión: "Grounded Truth" y un Aprendizaje Placentero
El objetivo fue construir una herramienta con IA que hiciera del aprendizaje algo **ágil, interactivo, placentero y rigurosamente verídico**:
- Toma cada pregunta de prueba oficial.
- Busca quirúrgicamente en el Syllabus de 79 páginas el fragmento exacto que la responde.
- Explica el porqué basándose **100% en términos verídicos extraídos de la documentación formal de la certificación**, erradicando cualquier especulación o juicio propio del modelo.

### 4. La Base de Ingeniería de Datos
Resolver esta necesidad humana sirvió para fundamentar una arquitectura completa de **Data Platform para IA / LLMOps**:
- Ingesta y parsing desacoplado de PDFs no estructurados con Pydantic v2.
- Vector Store OLAP in-process en DuckDB con cálculo nativo de similitud coseno sin dependencias de GPUs externas.
- Inferencia densa local con FastEmbed (ONNX Runtime) operando en menos de 100MB de RAM.
- Framework de benchmarking formal con 240 preguntas de examen (*Held-out test set*) y CI/CD Quality Gates que blindan el pipeline contra regresiones.

---

## 🖼️ Vista Previa del Diagrama

![Arquitectura ISTQB RAG Pipeline](istqb_rag_pipeline.drawio.png)

> **Archivos Disponibles:**
> - 📄 **Editable Draw.io:** [`istqb_rag_pipeline.drawio`](./istqb_rag_pipeline.drawio) (compatible con diagrams.net y Draw.io Desktop)
> - 🖼️ **Alta Resolución PNG 2x:** [`istqb_rag_pipeline.drawio.png`](./istqb_rag_pipeline.drawio.png)
> - 📐 **Vectorial SVG:** [`istqb_rag_pipeline.svg`](./istqb_rag_pipeline.svg)
> - 🐍 **Script Generador Reproducible:** [`generate_diagram.py`](./generate_diagram.py)

---

## 🛠️ Stack Tecnológico Integrado

| Tecnología | Rol en la Arquitectura | Justificación Técnica |
|---|---|---|
| **Python 3.12** | Core Orchestrator & ETL | Lenguaje estándar de ingeniería de datos y ML con soporte tipado estricto. |
| **Pydantic v2** | Data Contracts & Validation | Garantiza validación de esquemas sin sobrecoste de CPU antes de vectorizar. |
| **DuckDB 1.5** | Embedded OLAP & Vector DB | Base analítica columnar en archivo único con cálculo nativo de similitud coseno sub-100ms. |
| **FastEmbed (ONNX)** | Inferencia Vectorial Local | Modelo `BAAI/bge-small-en-v1.5` en CPU sin dependencias pesadas de PyTorch ni API keys. |
| **Hugging Face** | Repositorio de Pesos | Hub oficial para tokenizadores y pesos de modelos optimizados en ONNX. |
| **Supabase (pgvector)** | Vector Store Cloud | Destino alternativo cloud con escalabilidad y políticas de seguridad RLS. |
| **Docker** | Contenedorización | Entorno reproducible para despliegue en pipelines de CI/CD. |

---

## 🔄 Carriles de la Arquitectura (Swimlanes)

### 1. Ingesta & Validación de Esquema
- **Fuente:** `istqb_ctfl_40_questions.json` (240 preguntas oficiales con metadatos de syllabus, explicaciones y enlaces a páginas de PDF).
- **Validación:** Modelo `ExamQuestion` en Pydantic v2.
- **Guard de Decisión:** Si hay error de validación, la tupla se redirige a la *Dead Letter Queue*; si es válida (240/240), avanza a la etapa de síntesis.

### 2. Síntesis & Modelado Jerárquico
- **Deduplicación Semántica:** En lugar de segmentar ciegamente por cantidad de caracteres (*sliding window*), los conceptos se unifican por **Objetivo de Aprendizaje (`lo_code`: `FL-x.x.x`)**.
- **Resultado:** **58 KnowledgeChunks canónicos** con cobertura de los 6 capítulos del Syllabus CTFL v4.0 y niveles cognitivos K1 y K2.

### 3. Motor de Inferencia Vectorial
- **Generación:** Embeddings densos de **384 dimensiones** normalizados L2.
- **Resiliencia (Fallback):** Si el motor ONNX encuentra alguna anomalía de entorno, se activa un vectorizador de contingencia determinista por hashing de términos (*Zero-Crash Policy*).

### 4. Almacenamiento OLAP & Vectores (DuckDB)
- **Almacenamiento columnar:** Tablas `knowledge_chunks`, `chunk_embeddings` y `benchmark_runs`.
- **Motor de Búsqueda:** `list_cosine_similarity()` nativo para consultas top-K ordenadas por relevancia semántica.

### 5. Benchmarking Automatizado (LLMOps)
- **Golden Dataset:** Las 240 preguntas se ejecutan como queries de prueba.
- **Métricas:**
  - **Hit@1 (Top-1 Accuracy):** 65.4%
  - **Hit@3 (Top-3 Accuracy):** 80.0%
  - **Hit@5 (Top-5 Recall):** 85.0%
  - **MRR (Mean Reciprocal Rank):** 0.7321
  - **Latencia promedio:** 64.84 ms

### 6. Linaje de Datos & CI/CD Regression Gate
- **Auditoría:** Cada corrida genera un `run_id` inmutable con timestamp y métricas persistidas en base de datos.
- **Reportería:** Exportación de `benchmark_report.md` y `benchmark_report.json`.
- **Quality Gate:** Umbral mínimo de Hit@5 >= 80% y latencia p95 < 250ms para permitir despliegues.

### 7. Carril Inferior de Escalamiento / Dead Letter Queue
- Diseñado para capturar fallos de validación, degradación del modelo o latencias anómalas, alertando a Slack/PagerDuty y aislando los registros para reentrenamiento.

---

## 🚀 Cómo Modificar o Regenerar el Diagrama

Para actualizar el diagrama programáticamente tras cambios en la arquitectura:

```bash
# 1. Asegurar logos vectoriales
python3 .agents/skills/diagram-creation/scripts/fetch_logos.py "Python" "Pydantic" "DuckDB" "FastEmbed" "Hugging Face" "Docker" "Supabase"

# 2. Regenerar archivo XML y exportar PNG/SVG
python3 docs/diagrams/istqb_rag_pipeline/generate_diagram.py
```
