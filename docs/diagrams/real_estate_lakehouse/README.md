# Diagrama de Arquitectura | Invenio Real Estate Medallion Lakehouse

Este directorio contiene la arquitectura visual oficial de **Invenio**, el Lakehouse Medallion para inteligencia inmobiliaria y resolución de entidades asistida por Inteligencia Artificial y teoría de grafos.

---

## 💡 El Porqué del Proyecto (Génesis, Interés Inversor & Propósito Real)

Invertir en el sector inmobiliario es una de las decisiones financieras más importantes y un área en la que siempre he tenido un **interés personal genuino**. Sin embargo, al analizar el mercado, surge una duda profunda y recurrente:

> **¿Cómo están realmente los precios de la vivienda según el sector y según la época? ¿Están las mismas propiedades publicadas en todas las páginas web y a qué precios?**

### 1. La Incertidumbre de Precios & Fragmentación de Portales
Al buscar vivienda o evaluar inversiones en portales colombianos (Finca Raíz, Metrocuadrado, Ciencuadras, Properati), se hace evidente un fenómeno frustrante:
- La misma propiedad física aparece publicada simultáneamente en múltiples páginas por diferentes agencias inmobiliarias.
- Cada publicación tiene ligeras variaciones en el área ($m^2$), fotos distintas, descripciones con texto libre discordante y georreferenciación imprecisa.
- **Lo más crítico:** Existen **brechas de precio masivas de decenas o cientos de millones de pesos** para el mismo inmueble exacto. Esta dispersión genera una falsa ilusión de sobreoferta y dificulta saber con certeza cuál es el valor real de mercado.

### 2. De la Duda a la Solución con IA y Data Engineering
En lugar de depender de suposiciones o navegar manualmente cientos de anuncios, decidí construir una herramienta con ayuda de la inteligencia artificial y la ingeniería de datos para:
- Ingestar y contrastar de manera automatizada las publicaciones de las diferentes plataformas.
- Responder con datos verídicos si las propiedades están repetidas entre portales y detectar la tasa real de duplicidad (identificando un **43.3% de sobreconteo artificial**).
- Consolidar cada inmueble físico en un único **Golden Record** canónico mediante teoría de grafos (Disjoint-Set) con guardia de diámetro invariante.

### 3. Del Análisis a la Ventaja: Arbitraje y Ahorro Real
Resolver esta duda permitió estructurar un **Lakehouse Medallion completo en DuckDB y Apache Parquet**:
- **83 Inmuebles Físicos Únicos** descubiertos a partir de 120 publicaciones crudas multi-fuente.
- **Marts de Arbitraje Cross-Portal:** Detección de discrepancias de precio legítimas de hasta **$210.000.000 COP** (spread del 28.0%) para el mismo apartamento publicado en diferentes portales, transformando la fragmentación del mercado en una ventaja analítica concreta para la toma de decisiones de inversión.

---

## Artefactos Disponibles

| Archivo | Formato | Propósito |
| :--- | :--- | :--- |
| [`real_estate_lakehouse.drawio`](real_estate_lakehouse.drawio) | XML Nativo Draw.io | Archivo fuente 100% editable en [diagrams.net](https://app.diagrams.net) con stack oficial y badges opacos |
| [`real_estate_lakehouse.drawio.png`](real_estate_lakehouse.drawio.png) | PNG 2x (Alta Resolución) | Render optimizado sin solapamientos para visualización rápida en navegadores y GitHub |
| [`real_estate_lakehouse.svg`](real_estate_lakehouse.svg) | Gráfico Vectorial SVG | Render vectorial nítido con logos de arquitectura embebidos y tipografía nítida |
| [`generate_diagram.py`](generate_diagram.py) | Python Script | Generador reproducible del XML, rombos de decisión y exportador automático CLI |

---

## Vista Previa de la Arquitectura

![Arquitectura Invenio Real Estate Lakehouse](real_estate_lakehouse.drawio.png)

---

## Descripción de los Carriles (Swimlanes)

### Carril 1: Ingesta Multi-Portal & Fuentes de Datos
- **Portales Integrados:** Fincaraiz, Metrocuadrado, Properati y Ciencuadras.
- **Extractor Asíncrono:** Arquitectura basada en micro-scrapers desacoplados con manejo aislado de excepciones (`try/except`), garantizando que la caída o bloqueo temporal de un portal no interrumpa la ingesta de los demás.
- **Dataset Crudo Sabaneta:** 120 publicaciones multi-fuente en Sabaneta (Antioquia) persistidas en `data/raw/sabaneta_muestra_combinada.json` con inconsistencias de formato, texto libre y disparidad en geolocalización.
- **Diagnóstico de Sesgo de Mercado:** Identificación previa de un **43.3% de sobreconteo** y distorsión artificial de medianas por duplicidad de publicaciones entre inmobiliarias.

### Carril 2: Capa Bronze (Raw Storage & Data Contracts)
- **Contratos de Datos Estrictos:** Modelado con **Pydantic v2** (`BronzeListingInput`) con parsing numérico sanitizado de precios y áreas.
- **Quality Gate de Esquema:** Rombo de validación determinista que verifica 120 de 120 registros válidos (0% de error).
- **Dead-Letter Queue (DLQ):** Aislamiento estructurado de tuplas corruptas hacia `reports/bronze_dead_letter_queue.json` preservando la traza completa del error sin corromper el almacenamiento.
- **Almacenamiento Columnar Idempotente:** Tabla `bronze_raw_listings` en DuckDB con clave primaria hash SHA-256 (`listing_id`), inserción idempotente (`INSERT OR REPLACE`) y exportación a Apache Parquet (`bronze_raw_listings.parquet`).

### Carril 3: Capa Silver (Enriquecimiento & Candidate Blocking)
- **Normalizador Geoespacial de Barrios:** Diccionario semántico y expresiones regulares insensibles a acentos para estandarizar 19 barrios en Sabaneta (Cañaveralejo, San Isidro, Las Lomitas, San Remo, etc.).
- **Data Quality & Bounds:** Filtros analíticos ($50M \le \text{precio} \le 2.000M$ COP, $10\text{ m}^2 \le \text{área} \le 1.000\text{ m}^2$) y cálculo derivado de `precio_por_m2`.
- **Candidate Blocking Estratificado O(N):**
  - Poda cuadrática de complejidad: reduce el espacio de comparación de $1.400.000$ pares posibles a **menos de $150$ candidatos de alta probabilidad** (reducción del 99.98%).
  - Inmuebles con GPS: Grid espacial y distancia geodésica **Haversine** $\le 120\text{ metros}$.
  - Inmuebles sin GPS: Coincidencia de barrio normalizado y bucket de área ($\pm 7\%$).

### Carril 4: Capa Silver AI (Entity Resolution & Clustering)
- **Embeddings Semánticos:** Vectorización local con **FastEmbed ONNX** (`BAAI/bge-small-en-v1.5`, 384 dimensiones) en micro-batches de 32 elementos para cero consumo excesivo de memoria RAM (<100 MB).
- **Scorer Compuesto Multimodal:**
  $$S = 0.45 \cdot S_{\text{text}} + 0.35 \cdot S_{\text{area}} + 0.20 \cdot S_{\text{geo}}$$
- **Guardia de Diámetro Anti-Chaining:** Validación estricta que impide el encadenamiento transitivo espurio si la dispersión de área del cluster supera el $7\%$ ($\Delta\text{Área} \le 7\%$).
- **Graph Clustering (Union-Find):** Estructura **Disjoint-Set** con compresión de caminos para agrupar anuncios duplicados y asignar un `canonical_property_id` inmutable (`PROP-XXXXXXXXXX`).
- **Persistencia Silver:** Generación de tablas DuckDB `silver_listings` (120 anuncios limpios) y `silver_properties` (**83 Golden Records** de inmuebles físicos únicos, depurando con éxito un **43.3% de redundancia**).

### Carril 5: Capa Gold (Marts Analíticos & Arbitraje)
- **`mart_market_prices_by_neighborhood`:** Métricas robustas de mercado (Mediana real, P25, P75, IQR) calculadas exclusivamente sobre los 83 Golden Records, eliminando el sesgo por duplicidad.
- **`mart_undervalued_deals`:** Detección algorítmica de **16 oportunidades subvaloradas** con precio/m² inferior en al menos un 20% respecto a la mediana de su barrio.
- **`mart_cross_portal_arbitrage`:** Detección de **4 propiedades físicas con discrepancia de precio** entre portales, alcanzando un ahorro récord legítimo de **$210.000.000 COP (28.0% de spread)**.
- **CI/CD Quality Gate & Telemetría:** Validación automatizada en GitHub Actions (`lakehouse/ci_gate_check.py`) con **13/13 tests pasados en PyTest** y tiempo de ejecución E2E de **0.99 segundos**.

---

### Carril Inferior: Gobernanza de Datos, Contingencia & DLQ
- **Dead Letter Queue (DLQ):** Persistencia en `reports/bronze_dead_letter_queue.json` con captura de excepciones de Pydantic v2.
- **Guardia Anti-Chaining Activa:** Bloqueo y desacoplamiento automático de clusters sobredimensionados ante saltos transitivos.
- **Monitoreo de Calidad:** Alertas de bounds fuera de mercado en precios o metrajes.
- **Quality Gate CI/CD:** Freno de despliegue si la redundancia sale del rango [40%, 46%] o si el tiempo E2E supera los 2.0s.
- **Estado Actual Verificado:** 100% verde en producción, 13/13 tests unitarios superados, 100% idempotente en DuckDB y Apache Parquet.

---

## Cómo Regenerar el Diagrama

```bash
python3 docs/diagrams/real_estate_lakehouse/generate_diagram.py
```
El script compila el XML nativo editable y exporta automáticamente el PNG 2x y el SVG vectorial escalable.
