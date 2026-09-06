/**
 * Portfolio Data Store: Andrés Patiño — Data Engineer
 * Detailed case studies, production metrics, technical snippets, and stack.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Andrés Patiño",
    title: "Senior Data Engineer",
    specialty: "Data Platforms for AI • Modern Medallion Lakehouses • LLMOps",
    location: "Medellín, Colombia (Remoto)",
    linkedin: "https://www.linkedin.com/in/andres-patino-ca/",
    github: "https://github.com/git-andres-patino",
    email: "andres.patinocas@gmail.com",
    summary: "Ingeniero de Datos especializado en construir arquitecturas analíticas y de IA de alto rendimiento. Experto en almacenamiento columnar con DuckDB y Parquet, validación estricta de esquemas con Pydantic v2, pipelines de evaluación y recuperación vectorial para LLMs, y deduplicación a gran escala mediante teoría de grafos y embeddings semánticos."
  },

  stats: [
    { label: "Latencia DuckDB", value: "22.15ms", subtitle: "p95: 22.74ms (Vector Store)", color: "text-sky-400" },
    { label: "Recall (Hit@5)", value: "84.6%", subtitle: "240 Queries de Examen", color: "text-emerald-400" },
    { label: "Golden Records", value: "83 Únicos", subtitle: "43.3% Redundancia Depurada", color: "text-amber-400" },
    { label: "Arbitraje Récord", value: "$210M COP", subtitle: "28.0% Spread Cross-Portal", color: "text-amber-400" },
    { label: "Idempotencia CI", value: "100%", subtitle: "25/25 Tests (0.99s E2E)", color: "text-teal-400" }
  ],

  projects: [
    {
      id: "istqb-rag",
      repoUrl: "https://github.com/git-andres-patino/istqb-dani",
      badge: "Data Platform for AI & LLMOps",
      badgeColor: "border-sky-500/30 bg-sky-500/10 text-sky-400",
      title: "ISTQB CTFL 4.0 — Data Platform & Automated RAG Evaluation Pipeline",
      shortTitle: "ISTQB RAG Pipeline",
      subtitle: "Pipeline desacoplado para ingesta no estructurada de PDF (79 págs), almacenamiento vectorial OLAP unificado en DuckDB y benchmarking automatizado con Golden Dataset oficial.",
      story: {
        title: "¿Por Qué Nació Este Proyecto? — Génesis y Propósito Real",
        tagline: "De una necesidad humana cercana a una plataforma de datos verídica, sin alucinaciones y con evaluación reproducible.",
        paragraphs: [
          "Este proyecto no nació como un experimento teórico aislado ni como una simple demostración técnica. Nació de una <strong>situación humana y real</strong>: una persona muy cercana necesitaba prepararse y aprobar la exigente certificación oficial <strong>ISTQB Certified Tester Foundation Level (CTFL 4.0)</strong>. Al ponerme en sus zapatos, identifiqué una barrera con la que muchos nos sentimos identificados: la lectura pasiva de un documento técnico denso de 79 páginas suele ser tediosa, lenta y poco eficiente. En medio de tantas páginas conceptuales, es fácil perder el hilo de los detalles finos y los matices indispensables para el examen.",
          "El verdadero aprendizaje y la retención profunda no se logran memorizando páginas en silencio, sino <strong>practicando activamente con preguntas de prueba</strong>. Sin embargo, recurrir a buscadores web o a un chatbot de IA genérico introducía un peligro crítico: <strong>la alucinación y la especulación</strong>. En una certificación formal con estándares rigurosos, una respuesta vaga o lo que la IA 'cree' no sirve e induce a error; se requiere exactitud milimétrica respaldada en los términos y objetivos de aprendizaje (K-levels) oficiales.",
          "La misión de este proyecto fue crear una herramienta que hiciera del estudio algo <strong>ágil, estructurado, placentero y rigurosamente verídico</strong>: un pipeline que toma cada pregunta de examen, busca quirúrgicamente en el documento oficial el fragmento exacto que la responde y explica la razón basándose <strong>estrictamente en la documentación de la certificación</strong>. Cero opiniones inventadas: solo verdad contrastable respaldada en la fuente formal.",
          "Resolver este reto humano sirvió como catalizador para implementar las bases completas de una <strong>plataforma de datos de producción</strong>: ingesta desacoplada de PDFs no estructurados, vector store OLAP in-process en DuckDB, vectorización eficiente en CPU con ONNX (<100MB RAM) y un marco de evaluación automatizado con CI/CD que evalúa la calidad de recuperación contra 240 preguntas oficiales con métricas formales de Information Retrieval."
        ],
        pillars: [
          {
            badge: "Empatía & Necesidad Real",
            title: "Aprendizaje Activo",
            desc: "Nació para ayudar a alguien cercano a superar una certificación clave, reemplazando la lectura pasiva de 79 páginas por práctica activa y dinámica."
          },
          {
            badge: "Cero Alucinación",
            title: "Verdad Contrastable",
            desc: "Búsqueda quirúrgica en el Syllabus oficial. Explicaciones 100% verídicas sustentadas en la documentación formal, no en lo que la IA opina."
          },
          {
            badge: "Data Platform",
            title: "Ingeniería en Producción",
            desc: "DuckDB columnar OLAP con vectores in-line, FastEmbed ONNX local y CI/CD Quality Gates que aseguran cero regresiones de precisión."
          }
        ]
      },
      diagram: {
        svg: "docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.svg",
        png: "docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.drawio.png",
        drawio: "docs/diagrams/istqb_rag_pipeline/istqb_rag_pipeline.drawio",
        caption: "Arquitectura oficial ISTQB CTFL 4.0: 6 carriles desde ingesta dual hasta CI/CD Regression Gate"
      },
      highlights: [
        {
          title: "Vector Store OLAP Unificado",
          desc: "Almacenamiento en tabla única 'knowledge_chunks' con columna 'embedding FLOAT[384]' in-line en DuckDB, eliminando JOINs relacionales y garantizando 100% de idempotencia con ON CONFLICT DO UPDATE."
        },
        {
          title: "Cero Data Leakage",
          desc: "Desacoplamiento estricto: el Syllabus oficial de 79 páginas (extraído con PyPDF) funciona como Corpus de Conocimiento, mientras que 240 preguntas de examen operan exclusivamente como dataset held-out."
        },
        {
          title: "Inferencia Local Optimizada (ONNX)",
          desc: "Vectorización con FastEmbed ONNX (BAAI/bge-small-en-v1.5) en micro-lotes (batch=32), reduciendo el uso de RAM de 2.5GB a menos de 100MB sin requerir GPUs externas."
        },
        {
          title: "Automated Regression Gate",
          desc: "Script ci_gate_check.py en GitHub Actions que bloquea el merge si Hit@5 < 80% o si la latencia p95 supera los 250ms."
        }
      ],
      metrics: [
        { name: "Hit@1 Accuracy (Top-1)", value: "65.8%", target: "≥ 60.0%", status: "pass" },
        { name: "Hit@3 Accuracy (Top-3)", value: "80.0%", target: "≥ 75.0%", status: "pass" },
        { name: "Hit@5 Recall (Top-5)", value: "84.6%", target: "≥ 80.0%", status: "pass" },
        { name: "Mean Reciprocal Rank (MRR)", value: "0.7317", target: "≥ 0.7000", status: "pass" },
        { name: "DuckDB Latencia Media", value: "22.15 ms", target: "< 50.0 ms", status: "pass" },
        { name: "Capítulo 6 Hit@5", value: "100.0%", target: "MRR: 0.9146", status: "pass" }
      ],
      stack: ["Python 3.12", "DuckDB 1.5", "FastEmbed ONNX", "Pydantic v2", "PyTest (12/12)", "Docker", "GitHub Actions"],
      snippets: [
        {
          tab: "DuckDB Upsert Idempotente",
          lang: "sql",
          code: `-- Inserción atómica en tabla única con vector in-line
INSERT INTO knowledge_chunks (
    chunk_id, chapter, lo_code, title, content, keywords, embedding
) VALUES (?, ?, ?, ?, ?, ?, ?)
ON CONFLICT (chunk_id) DO UPDATE SET
    content = excluded.content,
    keywords = excluded.keywords,
    embedding = excluded.embedding;

-- Búsqueda vectorial sin JOINs por similitud coseno
SELECT chunk_id, lo_code, title,
       list_cosine_similarity(embedding, CAST(? AS FLOAT[384])) AS similarity
FROM knowledge_chunks
ORDER BY similarity DESC
LIMIT 5;`
        },
        {
          tab: "Micro-Batched Embeddings",
          lang: "python",
          code: `from fastembed import TextEmbedding

class VectorStore:
    def __init__(self, model_name: str = "BAAI/bge-small-en-v1.5"):
        # Carga ONNX optimizada para CPU
        self.embedding_model = TextEmbedding(model_name=model_name)
    
    def generate_embeddings_batch(self, texts: list[str], batch_size: int = 32):
        """Micro-batching seguro para evitar picos de memoria RAM."""
        embeddings = []
        for i in range(0, len(texts), batch_size):
            chunk = texts[i : i + batch_size]
            generator = self.embedding_model.embed(chunk)
            embeddings.extend([vec.tolist() for vec in generator])
        return embeddings`
        },
        {
          tab: "CI/CD Regression Gate",
          lang: "python",
          code: `def verify_quality_gate(metrics: dict) -> bool:
    """Quality gate ejecutado en GitHub Actions para prevenir degradaciones."""
    hit5 = metrics.get("hit_at_5", 0.0)
    p95 = metrics.get("latency_p95_ms", 999.0)
    
    assert hit5 >= 0.80, f"REGRESIÓN: Hit@5 ({hit5:.2%}) cayó por debajo del 80%"
    assert p95 < 250.0, f"LATENCIA ANÓMALA: p95 ({p95:.1f}ms) superó los 250ms"
    print("✅ Quality Gate Aprobado: 0 regresiones detectadas.")
    return True`
        }
      ]
    },

    {
      id: "real-estate-lakehouse",
      repoUrl: "https://github.com/git-andres-patino/invenio-lakehouse",
      badge: "Modern Medallion Lakehouse & AI Graph",
      badgeColor: "border-amber-500/30 bg-amber-950/40 text-amber-300",
      title: "Invenio — Real Estate Medallion Lakehouse & AI Entity Resolution",
      shortTitle: "Invenio Lakehouse",
      subtitle: "Arquitectura Medallion en DuckDB y Apache Parquet con resolución de entidades asistida por embeddings semánticos y teoría de grafos con guardia de diámetro anti-chaining.",
      story: {
        title: "¿Por Qué Nació Este Proyecto? — Claridad para Invertir en Bienes Raíces",
        tagline: "De la incertidumbre de precios entre portales y sectores a un Lakehouse que descubre el verdadero valor del metro cuadrado.",
        paragraphs: [
          "Invertir en vivienda es una de las decisiones financieras más trascendentales y un campo en el que siempre he tenido un interés genuino. Sin embargo, al analizar el mercado inmobiliario, me enfrenté a una gran incertidumbre: <strong>¿cuál es el precio real del metro cuadrado en un sector determinado? ¿Cómo evolucionan los precios a lo largo del tiempo y entre diferentes épocas? ¿Están las mismas propiedades publicadas en todas las páginas web y a qué precios?</strong>",
          "Al explorar portales como Finca Raíz, Metrocuadrado o Ciencuadras, descubrí un panorama caótico y fragmentado: un mismo apartamento físico suele aparecer publicado en múltiples páginas por diferentes inmobiliarias, pero con descripciones contradictorias, áreas con ligeras variaciones, fotos distintas y, lo más crítico, <strong>brechas de precio masivas de decenas o cientos de millones de pesos para la misma propiedad</strong>. Esta dispersión genera una falsa sensación de sobreoferta y dificulta saber si una oportunidad es una ganga real o un precio inflado.",
          "Con la ayuda de la inteligencia artificial y la ingeniería de datos, me propuse crear un sistema que no dependiera de especulaciones ni de intuición, sino que permitiera <strong>evaluar y comprender a fondo el mercado inmobiliario</strong>: ingestar los datos de múltiples portales, cruzar las propiedades para saber con certeza cuáles están repetidas en todas las páginas, y consolidar un único <strong>Golden Record</strong> por cada inmueble físico.",
          "Este proyecto me sirvió para estructurar las bases de un <strong>Lakehouse Medallion completo en DuckDB y Apache Parquet</strong>, combinando embeddings semánticos con teoría de grafos y guardias de diámetro anti-chaining para resolver entidades sin falsas fusiones. El resultado no solo responde con claridad cómo se comportan los precios por sector, sino que revela marts de arbitraje donde se identificaron diferencias legítimas de hasta <strong>$210.000.000 COP</strong> para un mismo apartamento entre diferentes portales."
        ],
        pillars: [
          {
            badge: "Interés Inversor Real",
            title: "Claridad de Precios & Sectores",
            desc: "Nació de la necesidad de evaluar con certeza los valores reales del metro cuadrado por zona y época para tomar decisiones de inversión fundamentadas."
          },
          {
            badge: "Resolución de Entidades",
            title: "Desduplicación Cross-Portal",
            desc: "Identifica si las propiedades están duplicadas en múltiples portales web y las consolida en un único Golden Record físico (83 inmuebles reales)."
          },
          {
            badge: "Inteligencia & Arbitraje",
            title: "Ahorro & Oportunidades Reales",
            desc: "Descubre discrepancias de hasta $210M COP para un mismo inmueble entre portales, transformando la fragmentación en ventaja analítica."
          }
        ]
      },
      diagram: {
        svg: "docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.svg",
        png: "docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.drawio.png",
        drawio: "docs/diagrams/real_estate_lakehouse/real_estate_lakehouse.drawio",
        caption: "Arquitectura Invenio Medallion: 5 carriles verticales + Carril de Gobernanza, Auditoría y DLQ"
      },
      highlights: [
        {
          title: "Guardia de Diámetro Anti-Chaining",
          desc: "Restricción invariante de cluster en Disjoint-Set que calcula (max(A) - min(A))/max(A) ≤ 0.07, impidiendo la fusión espuria transitiva de propiedades disímiles."
        },
        {
          title: "Candidate Blocking Estratificado O(N)",
          desc: "Poda combinatoria matemática que reduce el espacio de comparación de 1.400.000 pares posibles a <150 candidatos (99.98% de reducción) mediante grid espacial Haversine ≤ 120m y buckets de área (±7%)."
        },
        {
          title: "Scorer Compuesto Multimodal",
          desc: "Puntuación ponderada: S = 0.45·S_text + 0.35·S_area + 0.20·S_geo, combinando similitud densa de embeddings con compatibilidad geométrica."
        },
        {
          title: "Marts de Arbitraje de Mercado",
          desc: "Detección de discrepancias de precio entre portales para un mismo inmueble físico, hallando discrepancias legítimas de hasta $210.000.000 COP (28.0% de spread)."
        }
      ],
      metrics: [
        { name: "Inmuebles Físicos Reales", value: "83 Golden Records", target: "De 120 crudos", status: "pass" },
        { name: "Tasa de Redundancia Depurada", value: "43.3%", target: "Cero sobreconteo", status: "pass" },
        { name: "Ahorro Récord Arbitraje", value: "$210.000.000 COP", target: "28.0% spread", status: "pass" },
        { name: "Oportunidades Subvaloradas", value: "16 Gangas", target: "≥ 20% descuento", status: "pass" },
        { name: "Tiempo E2E Lakehouse", value: "0.99 seg", target: "Ultra-rápido DuckDB", status: "pass" },
        { name: "Test Suite Automatizada", value: "13 / 13 Passed", target: "100% PyTest verde", status: "pass" }
      ],
      stack: ["Python 3.12", "DuckDB 1.5", "Apache Parquet", "FastEmbed ONNX", "Pydantic v2", "Disjoint-Set Graph", "Docker"],
      snippets: [
        {
          tab: "Guardia Anti-Chaining (Grafos)",
          lang: "python",
          code: `class DisjointSetWithDiameterGuard:
    def __init__(self, elements, areas: dict[str, float]):
        self.parent = {e: e for e in elements}
        self.areas = {e: [areas[e]] for e in elements}

    def union(self, a: str, b: str, max_area_dispersion: float = 0.07) -> bool:
        root_a = self.find(a)
        root_b = self.find(b)
        if root_a == root_b:
            return True

        # Invariante: Verificar diámetro antes de fusionar
        combined_areas = self.areas[root_a] + self.areas[root_b]
        min_a, max_a = min(combined_areas), max(combined_areas)
        dispersion = (max_a - min_a) / max_a if max_a > 0 else 0

        if dispersion > max_area_dispersion:
            # Rechazar unión para evitar encadenamiento transitivo espurio
            return False

        self.parent[root_b] = root_a
        self.areas[root_a] = combined_areas
        return True`
        },
        {
          tab: "Haversine & Candidate Blocking",
          lang: "python",
          code: `import math

def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calcula distancia geodésica esférica en metros."""
    R = 6371000.0  # Radio medio de la Tierra en metros
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2)**2
    return 2 * R * math.asin(math.sqrt(a))

def is_spatial_candidate(p1: dict, p2: dict, max_meters: float = 120.0) -> bool:
    if p1.get("lat") and p2.get("lat"):
        return haversine_distance(p1["lat"], p1["lon"], p2["lat"], p2["lon"]) <= max_meters
    # Fallback sin GPS: mismo barrio normalizado y área similar (±7%)
    return p1["barrio"] == p2["barrio"] and abs(p1["area"] - p2["area"]) / max(p1["area"], 1) <= 0.07`
        },
        {
          tab: "Arbitraje Cross-Portal SQL",
          lang: "sql",
          code: `-- Mart dimensional de arbitraje cross-portal en DuckDB
CREATE OR REPLACE TABLE mart_cross_portal_arbitrage AS
WITH portal_stats AS (
    SELECT 
        canonical_property_id,
        barrio,
        area_m2,
        COUNT(DISTINCT fuente) AS num_portales,
        MIN(precio_cop) AS precio_minimo,
        MAX(precio_cop) AS precio_maximo,
        MAX(precio_cop) - MIN(precio_cop) AS spread_cop,
        ROUND((MAX(precio_cop) - MIN(precio_cop)) * 100.0 / MAX(precio_cop), 2) AS spread_pct
    FROM silver_listings
    GROUP BY canonical_property_id, barrio, area_m2
    HAVING num_portales >= 2 AND spread_cop > 0
)
SELECT * FROM portal_stats
ORDER BY spread_cop DESC;`
        }
      ]
    }
  ],

  techStack: [
    {
      category: "Data Platforms & Storage",
      color: "border-sky-500/30 bg-sky-950/20 text-sky-300",
      items: [
        { name: "DuckDB 1.5", desc: "Motor OLAP columnar in-process para análisis vectorial y consultas dimensionales a ultra-alta velocidad." },
        { name: "Apache Parquet", desc: "Almacenamiento abierto con compresión Snappy y particionamiento eficiente." },
        { name: "PostgreSQL & Supabase", desc: "Almacenamiento relacional transaccional y pgvector para índices ANN." },
        { name: "Data Contracts (Pydantic)", desc: "Validación de esquemas tipados en tiempo de ejecución con Dead-Letter Queues." }
      ]
    },
    {
      category: "Data for AI & LLMOps",
      color: "border-amber-500/30 bg-amber-950/20 text-amber-300",
      items: [
        { name: "FastEmbed (ONNX Runtime)", desc: "Inferencia local en CPU con modelos BGE densos sin GPU externa (<100MB RAM)." },
        { name: "IR Benchmarking (Hit@K / MRR)", desc: "Evaluación formal de Information Retrieval sobre datasets held-out de examen." },
        { name: "Entity Resolution (Grafos)", desc: "Algoritmos Disjoint-Set con guardia de diámetro para deduplicación cross-fuente." },
        { name: "Vector Search (Coseno Nativo)", desc: "list_cosine_similarity() parametrizado en DuckDB en <25 ms." }
      ]
    },
    {
      category: "Software Engineering & Testing",
      color: "border-emerald-500/30 bg-emerald-950/20 text-emerald-300",
      items: [
        { name: "Python 3.12", desc: "Tipado estricto, dataclasses, generadores y arquitectura limpia modular." },
        { name: "PyTest & PyTest-Cov", desc: "Suites de pruebas automatizadas (25/25 passed) para contratos, idempotencia y regresión." },
        { name: "CI/CD Quality Gates", desc: "Workflows en GitHub Actions con bloqueos automáticos ante degradaciones métricas." },
        { name: "Docker & Compose", desc: "Contenedores reproducibles para ejecución en cualquier entorno cloud o local." }
      ]
    }
  ]
};
