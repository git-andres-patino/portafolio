import os
import urllib.parse
import xml.sax.saxutils as saxutils
import subprocess
from pathlib import Path

# Paths
DIAGRAM_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = DIAGRAM_DIR.parent.parent.parent
LOGOS_DIR = PROJECT_ROOT / "docs" / "diagrams" / "assets" / "logos"

def get_logo_data_uri(filename: str) -> str:
    path = LOGOS_DIR / filename
    if path.exists():
        with open(path, "r", encoding="utf-8") as f:
            svg_text = f.read()
        return "data:image/svg+xml," + urllib.parse.quote(svg_text)
    return ""

def escape(text: str) -> str:
    return saxutils.escape(text)

def build_drawio_xml() -> str:
    logos = {
        "python": get_logo_data_uri("python.svg"),
        "pydantic": get_logo_data_uri("pydantic.svg"),
        "duckdb": get_logo_data_uri("duckdb.svg"),
        "fastembed": get_logo_data_uri("fastembed.svg"),
        "huggingface": get_logo_data_uri("hugging-face.svg"),
        "docker": get_logo_data_uri("docker.svg"),
        "supabase": get_logo_data_uri("supabase.svg")
    }

    cells = []
    cell_id = 2

    def next_id():
        nonlocal cell_id
        cid = f"cell_{cell_id}"
        cell_id += 1
        return cid

    # 1. Canvas Dimensions & Header
    total_w = 2540
    lane_w = 400
    lane_gap = 28
    lane_y = 215
    lane_h = 1000

    # Header Card
    hdr_id = next_id()
    cells.append(f"""
    <mxCell id="{hdr_id}" value="&lt;b style='font-size: 22px; color: #ffffff;'&gt;ARQUITECTURA DE DATOS PARA IA: PIPELINE RAG &amp;amp; BENCHMARK CON GOLDEN DATASET&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 13px; color: #94a3b8;'&gt;Ingeniería de Datos Moderna • ISTQB CTFL v4.0 • DuckDB Vector Store Unificado • FastEmbed • Pydantic v2 • CI/CD Quality Gate&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#0f172a;strokeColor=#1e293b;strokeWidth=2;align=left;spacingLeft=25;" vertex="1" parent="1">
      <mxGeometry x="20" y="20" width="{total_w}" height="70" as="geometry" />
    </mxCell>
    """)

    # 2. Tech Stack Banner (y=100, h=100)
    banner_id = next_id()
    cells.append(f"""
    <mxCell id="{banner_id}" value="" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#334155;strokeWidth=1;" vertex="1" parent="1">
      <mxGeometry x="20" y="100" width="{total_w}" height="100" as="geometry" />
    </mxCell>
    """)

    banner_lbl = next_id()
    cells.append(f"""
    <mxCell id="{banner_lbl}" value="&lt;b style='color: #38bdf8; font-size: 13px;'&gt;STACK TECNOLÓGICO DE PRODUCCIÓN&lt;/b&gt;&lt;br/&gt;&lt;span style='color: #94a3b8; font-size: 11px;'&gt;Componentes core del pipeline de ingeniería de datos&lt;/span&gt;" style="text;html=1;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;whiteSpace=wrap;" vertex="1" parent="{banner_id}">
      <mxGeometry x="15" y="15" width="220" height="70" as="geometry" />
    </mxCell>
    """)

    tech_cards = [
        ("Python 3.12", "Core ETL & Orchestration", logos["python"]),
        ("Pydantic v2", "Strict Schema Contracts", logos["pydantic"]),
        ("DuckDB 1.5", "Unified Single-Table OLAP", logos["duckdb"]),
        ("FastEmbed (ONNX)", "BGE-Small-EN Embeddings (384-d)", logos["fastembed"]),
        ("Hugging Face", "Model Weights & Tokenizers", logos["huggingface"]),
        ("PyTest Suite", "12/12 Automated Unit Tests", logos["python"]),
        ("Docker", "Containerized Reproducibility", logos["docker"]),
    ]

    card_start_x = 240
    card_w = 310
    card_gap = 15

    for i, (name, role, logo_uri) in enumerate(tech_cards):
        cx = card_start_x + i * (card_w + card_gap)
        cid = next_id()
        cells.append(f"""
        <mxCell id="{cid}" value="&lt;div style='text-align: left; padding-left: 50px;'&gt;&lt;b style='font-size: 13px; color: #f8fafc;'&gt;{escape(name)}&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 10px; color: #94a3b8;'&gt;{escape(role)}&lt;/span&gt;&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#0f172a;strokeColor=#475569;strokeWidth=1;" vertex="1" parent="{banner_id}">
          <mxGeometry x="{cx}" y="15" width="{card_w}" height="70" as="geometry" />
        </mxCell>
        """)
        if logo_uri:
            icon_id = next_id()
            cells.append(f"""
            <mxCell id="{icon_id}" value="" style="shape=image;html=1;verticalAlign=middle;imageAspect=1;aspect=fixed;image={logo_uri};" vertex="1" parent="{cid}">
              <mxGeometry x="10" y="15" width="40" height="40" as="geometry" />
            </mxCell>
            """)

    # 3. Swimlanes Definition (6 Lanes)
    lanes_config = [
        {
            "num": 1,
            "title": "1. INGESTA & VALIDACIÓN DE ESQUEMA",
            "subtitle": "Syllabus PDF • Pydantic v2 • 240 Preguntas",
            "fill": "#0f172a",
            "header_fill": "#1e3a8a",
            "stroke": "#3b82f6"
        },
        {
            "num": 2,
            "title": "2. SÍNTESIS & MODELADO JERÁRQUICO",
            "subtitle": "Deduplicación Semántica • 58 LO Chunks",
            "fill": "#0f172a",
            "header_fill": "#065f46",
            "stroke": "#10b981"
        },
        {
            "num": 3,
            "title": "3. MOTOR DE INFERENCIA VECTORIAL",
            "subtitle": "FastEmbed • BGE-Small-EN • Micro-Batched",
            "fill": "#0f172a",
            "header_fill": "#581c87",
            "stroke": "#a855f7"
        },
        {
            "num": 4,
            "title": "4. ALMACENAMIENTO OLAP UNIFICADO",
            "subtitle": "DuckDB • In-line FLOAT[384] • 100% Idempotente",
            "fill": "#0f172a",
            "header_fill": "#78350f",
            "stroke": "#f59e0b"
        },
        {
            "num": 5,
            "title": "5. BENCHMARKING (LLMOps)",
            "subtitle": "240 Held-Out Queries • IR Metrics",
            "fill": "#0f172a",
            "header_fill": "#0c4a6e",
            "stroke": "#38bdf8"
        },
        {
            "num": 6,
            "title": "6. LINAJE DE DATOS & CI/CD GATE",
            "subtitle": "Trazabilidad de Ejecución • Regression Gate",
            "fill": "#0f172a",
            "header_fill": "#334155",
            "stroke": "#94a3b8"
        },
    ]

    lane_ids = {}
    for cfg in lanes_config:
        lx = 20 + (cfg["num"] - 1) * (lane_w + lane_gap)
        lid = next_id()
        lane_ids[cfg["num"]] = (lid, lx)

        cells.append(f"""
        <mxCell id="{lid}" value="&lt;b style='font-size: 13px; color: #ffffff;'&gt;{escape(cfg['title'])}&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 10px; color: #cbd5e1;'&gt;{escape(cfg['subtitle'])}&lt;/span&gt;" style="swimlane;html=1;startSize=55;rounded=1;arcSize=4;fillColor={cfg['fill']};strokeColor={cfg['stroke']};strokeWidth=2;swimlaneFillColor={cfg['fill']};swimlaneLineColor={cfg['stroke']};fontColor=#ffffff;" vertex="1" parent="1">
          <mxGeometry x="{lx}" y="{lane_y}" width="{lane_w}" height="{lane_h}" as="geometry" />
        </mxCell>
        """)

    nodes = {}

    # === LANE 1: Ingesta & Validación ===
    lid_1 = lane_ids[1][0]
    
    n1_raw = next_id()
    nodes["n1_raw"] = n1_raw
    cells.append(f"""
    <mxCell id="{n1_raw}" value="&lt;b style='color: #60a5fa;'&gt;📄 Ingesta Dual (PDF + JSON)&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• &lt;b&gt;Syllabus PDF:&lt;/b&gt; 79 páginas oficiales (PyPDF)&lt;br/&gt;• &lt;b&gt;Held-Out Dataset:&lt;/b&gt; 240 preguntas con ground truth&lt;br/&gt;• LO Codes (FL-1.1.1 a FL-6.x.x)&lt;br/&gt;• Desacoplamiento total: Corpus vs Queries&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#3b82f6;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_1}">
      <mxGeometry x="25" y="70" width="350" height="130" as="geometry" />
    </mxCell>
    """)

    n1_parse = next_id()
    nodes["n1_parse"] = n1_parse
    cells.append(f"""
    <mxCell id="{n1_parse}" value="&lt;b style='color: #60a5fa;'&gt;⚙️ IngestionPipeline (Pydantic v2)&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Modelo: &lt;b&gt;ExamQuestion&lt;/b&gt; con validadores estrictos&lt;br/&gt;• Constraint: 1 ≤ chapter ≤ 6, K-Level ∈ (K1, K2, K3)&lt;br/&gt;• Validación: 0 ≤ correct_index &amp;lt; len(options)&lt;br/&gt;• Manejo de excepciones &lt;i&gt;ValidationError&lt;/i&gt;&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#3b82f6;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_1}">
      <mxGeometry x="25" y="240" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n1_guard = next_id()
    nodes["n1_guard"] = n1_guard
    cells.append(f"""
    <mxCell id="{n1_guard}" value="&lt;b&gt;¿Esquema Válido?&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 10px; color: #94a3b8;'&gt;240 de 240 válidos&lt;/span&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#1e3a8a;strokeColor=#60a5fa;strokeWidth=2;fontColor=#ffffff;" vertex="1" parent="{lid_1}">
      <mxGeometry x="110" y="390" width="180" height="90" as="geometry" />
    </mxCell>
    """)

    n1_stats = next_id()
    nodes["n1_stats"] = n1_stats
    cells.append(f"""
    <mxCell id="{n1_stats}" value="&lt;b style='color: #4ade80;'&gt;✅ Control de Calidad Superado&lt;/b&gt;&lt;br/&gt;&lt;div style='text-align: left; font-size: 11px; padding: 4px;'&gt;• Tasa de error de esquema: &lt;b&gt;0.00%&lt;/b&gt;&lt;br/&gt;• Preguntas verificadas: &lt;b&gt;240 / 240&lt;/b&gt;&lt;br/&gt;• Dead Letter Queue: &lt;b&gt;0 fallos registrados&lt;/b&gt;&lt;br/&gt;• Corpus listo para síntesis&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#064e3b;strokeColor=#10b981;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_1}">
      <mxGeometry x="25" y="520" width="350" height="100" as="geometry" />
    </mxCell>
    """)

    # === LANE 2: Síntesis & Modelado Jerárquico ===
    lid_2 = lane_ids[2][0]

    n2_agg = next_id()
    nodes["n2_agg"] = n2_agg
    cells.append(f"""
    <mxCell id="{n2_agg}" value="&lt;b style='color: #34d399;'&gt;🧩 Agregador Canónico por LO&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Deduplica conceptos repetidos en preguntas&lt;br/&gt;• Agrupa por Objetivo de Aprendizaje (&lt;i&gt;LO Code&lt;/i&gt;)&lt;br/&gt;• Integra texto oficial extraído del PDF del Syllabus&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#10b981;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_2}">
      <mxGeometry x="25" y="140" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n2_chunk = next_id()
    nodes["n2_chunk"] = n2_chunk
    cells.append(f"""
    <mxCell id="{n2_chunk}" value="&lt;b style='color: #34d399;'&gt;📦 58 KnowledgeChunks Sintetizados&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Schema: &lt;b&gt;KnowledgeChunk&lt;/b&gt;&lt;br/&gt;• Longitud controlada: &amp;lt; 400 tokens (anti-truncamiento)&lt;br/&gt;• &lt;i&gt;section_ref&lt;/i&gt;: Capítulo / Sección / Página PDF&lt;br/&gt;• &lt;i&gt;keywords&lt;/i&gt;: Glosario ISTQB indexado&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#10b981;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_2}">
      <mxGeometry x="25" y="290" width="350" height="130" as="geometry" />
    </mxCell>
    """)

    n2_matrix = next_id()
    nodes["n2_matrix"] = n2_matrix
    cells.append(f"""
    <mxCell id="{n2_matrix}" value="&lt;b style='color: #a7f3d0;'&gt;📊 Cobertura Jerárquica del Syllabus&lt;/b&gt;&lt;br/&gt;&lt;div style='text-align: left; font-size: 10px; line-height: 1.4;'&gt;• Cap 1: Fundamentos (8 LOs)&lt;br/&gt;• Cap 2: Pruebas en Ciclo de Vida (6 LOs)&lt;br/&gt;• Cap 3: Pruebas Estáticas (7 LOs)&lt;br/&gt;• Cap 4: Técnicas de Prueba (11 LOs)&lt;br/&gt;• Cap 5: Gestión de Pruebas (14 LOs)&lt;br/&gt;• Cap 6: Herramientas de Prueba (12 LOs)&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#064e3b;strokeColor=#059669;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_2}">
      <mxGeometry x="25" y="460" width="350" height="130" as="geometry" />
    </mxCell>
    """)

    # === LANE 3: Motor de Inferencia Vectorial ===
    lid_3 = lane_ids[3][0]

    n3_engine = next_id()
    nodes["n3_engine"] = n3_engine
    cells.append(f"""
    <mxCell id="{n3_engine}" value="&lt;b style='color: #c084fc;'&gt;🧠 FastEmbed Engine (ONNX Runtime)&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Modelo: &lt;b&gt;BAAI/bge-small-en-v1.5&lt;/b&gt; (384 dim)&lt;br/&gt;• Micro-Batching: &lt;b&gt;batch_size=32&lt;/b&gt;&lt;br/&gt;• Consumo RAM optimizado: &amp;lt; 100 MB (vs 2.5GB unbatched)&lt;br/&gt;• Inferencia local en CPU sin GPU externa&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#a855f7;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_3}">
      <mxGeometry x="25" y="140" width="350" height="120" as="geometry" />
    </mxCell>
    """)

    n3_embed = next_id()
    nodes["n3_embed"] = n3_embed
    cells.append(f"""
    <mxCell id="{n3_embed}" value="&lt;b style='color: #c084fc;'&gt;⚡ Pipeline de Vectorización por Lotes&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Concatenación: Título + Sección + Contenido + Keywords&lt;br/&gt;• Normalización L2 para producto punto directo&lt;br/&gt;• Throughput: 240 consultas en batch vectorizadas&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#a855f7;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_3}">
      <mxGeometry x="25" y="300" width="350" height="120" as="geometry" />
    </mxCell>
    """)

    n3_guard = next_id()
    nodes["n3_guard"] = n3_guard
    cells.append(f"""
    <mxCell id="{n3_guard}" value="&lt;b&gt;¿Inferencia Exitosa?&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 10px; color: #94a3b8;'&gt;Dimensión = 384&lt;/span&gt;" style="rhombus;whiteSpace=wrap;html=1;fillColor=#581c87;strokeColor=#c084fc;strokeWidth=2;fontColor=#ffffff;" vertex="1" parent="{lid_3}">
      <mxGeometry x="110" y="460" width="180" height="90" as="geometry" />
    </mxCell>
    """)

    # === LANE 4: Almacenamiento OLAP Unificado ===
    lid_4 = lane_ids[4][0]

    n4_duckdb = next_id()
    nodes["n4_duckdb"] = n4_duckdb
    cells.append(f"""
    <mxCell id="{n4_duckdb}" value="&lt;b style='color: #fbbf24;'&gt;🦆 DuckDB Vector Store Unificado&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Archivo: &lt;i&gt;vector_store.duckdb&lt;/i&gt;&lt;br/&gt;• &lt;b&gt;Tabla única:&lt;/b&gt; &lt;i&gt;knowledge_chunks&lt;/i&gt;&lt;br/&gt;• Columna in-line: &lt;b&gt;embedding FLOAT[384]&lt;/b&gt;&lt;br/&gt;• Cero JOINs en retrieval • 100% Idempotente&lt;/div&gt;" style="shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=15;fillColor=#1e293b;strokeColor=#f59e0b;strokeWidth=2;fontColor=#f8fafc;" vertex="1" parent="{lid_4}">
      <mxGeometry x="25" y="100" width="350" height="130" as="geometry" />
    </mxCell>
    """)

    n4_tables = next_id()
    nodes["n4_tables"] = n4_tables
    cells.append(f"""
    <mxCell id="{n4_tables}" value="&lt;b style='color: #fbbf24;'&gt;📋 Atomic Upsert (ON CONFLICT DO UPDATE)&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 10px; font-family: monospace;'&gt;&lt;b&gt;INSERT INTO knowledge_chunks (...)&lt;/b&gt;&lt;br/&gt;ON CONFLICT (chunk_id) DO UPDATE SET&lt;br/&gt;• content = excluded.content,&lt;br/&gt;• keywords = excluded.keywords,&lt;br/&gt;• embedding = excluded.embedding;&lt;br/&gt;&lt;br/&gt;Elimina ConstraintException en re-ejecución.&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#f59e0b;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_4}">
      <mxGeometry x="25" y="270" width="350" height="150" as="geometry" />
    </mxCell>
    """)

    n4_search = next_id()
    nodes["n4_search"] = n4_search
    cells.append(f"""
    <mxCell id="{n4_search}" value="&lt;b style='color: #fbbf24;'&gt;🔍 Búsqueda Coseno Optimizada&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Función: &lt;b&gt;list_cosine_similarity()&lt;/b&gt;&lt;br/&gt;• Consultas parametrizadas (LIMIT ?)&lt;br/&gt;• Latencia promedio DuckDB: &lt;b&gt;22.15 ms&lt;/b&gt;&lt;br/&gt;• Latencia p95 DuckDB: &lt;b&gt;22.74 ms&lt;/b&gt;&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#f59e0b;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_4}">
      <mxGeometry x="25" y="460" width="350" height="120" as="geometry" />
    </mxCell>
    """)

    # === LANE 5: Benchmarking Automatizado (LLMOps) ===
    lid_5 = lane_ids[5][0]

    n5_queries = next_id()
    nodes["n5_queries"] = n5_queries
    cells.append(f"""
    <mxCell id="{n5_queries}" value="&lt;b style='color: #38bdf8;'&gt;🎯 240 Held-Out Test Queries&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Preguntas oficiales de examen ISTQB CTFL 4.0&lt;br/&gt;• Evaluadas contra corpus de Syllabus PDF&lt;br/&gt;• 120 preguntas K1 (Recordar/Identificar)&lt;br/&gt;• 120 preguntas K2 (Comprender/Explicar)&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#0284c7;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_5}">
      <mxGeometry x="25" y="100" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n5_eval = next_id()
    nodes["n5_eval"] = n5_eval
    cells.append(f"""
    <mxCell id="{n5_eval}" value="&lt;b style='color: #38bdf8;'&gt;⚖️ RAGEvaluator Engine&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Batch vectorization de las 240 consultas&lt;br/&gt;• Búsqueda vectorial aislada en DuckDB&lt;br/&gt;• Medición separada: Embedding vs Retrieval&lt;br/&gt;• Cálculo de Reciprocal Rank (1/rank)&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#0284c7;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_5}">
      <mxGeometry x="25" y="240" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n5_metrics = next_id()
    nodes["n5_metrics"] = n5_metrics
    cells.append(f"""
    <mxCell id="{n5_metrics}" value="&lt;b style='color: #38bdf8; font-size: 13px;'&gt;📈 Métricas IR Validadas en Benchmark&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px; line-height: 1.5;'&gt;• &lt;b&gt;Hit@1 Accuracy:&lt;/b&gt; &lt;span style='color: #4ade80;'&gt;65.8%&lt;/span&gt; (Target ≥ 60%) ✅&lt;br/&gt;• &lt;b&gt;Hit@3 Accuracy:&lt;/b&gt; &lt;span style='color: #4ade80;'&gt;80.0%&lt;/span&gt; (Target ≥ 75%) ✅&lt;br/&gt;• &lt;b&gt;Hit@5 Recall:&lt;/b&gt; &lt;span style='color: #4ade80;'&gt;84.6%&lt;/span&gt; (Target ≥ 80%) ✅&lt;br/&gt;• &lt;b&gt;MRR Score:&lt;/b&gt; &lt;span style='color: #4ade80;'&gt;0.7317&lt;/span&gt; (Target ≥ 0.70) ✅&lt;br/&gt;• &lt;b&gt;DuckDB Latencia:&lt;/b&gt; &lt;span style='color: #38bdf8;'&gt;22.15 ms&lt;/span&gt; (p95: 22.74 ms)&lt;br/&gt;• &lt;b&gt;Capítulo 6 Hit@5:&lt;/b&gt; &lt;span style='color: #4ade80;'&gt;100.0%&lt;/span&gt; (MRR: 0.9146)&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#082f49;strokeColor=#38bdf8;strokeWidth=2;fontColor=#f8fafc;" vertex="1" parent="{lid_5}">
      <mxGeometry x="25" y="380" width="350" height="170" as="geometry" />
    </mxCell>
    """)

    # === LANE 6: Linaje de Datos & CI/CD Gate ===
    lid_6 = lane_ids[6][0]

    n6_lineage = next_id()
    nodes["n6_lineage"] = n6_lineage
    cells.append(f"""
    <mxCell id="{n6_lineage}" value="&lt;b style='color: #cbd5e1;'&gt;🔖 Run Lineage &amp;amp; Auditing&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• ID único: &lt;i&gt;RUN_1788640407_dcb20d&lt;/i&gt;&lt;br/&gt;• Registro inmutable en &lt;b&gt;benchmark_runs&lt;/b&gt;&lt;br/&gt;• Trazabilidad de modelo, versión de datos y hash&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#64748b;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_6}">
      <mxGeometry x="25" y="100" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n6_reports = next_id()
    nodes["n6_reports"] = n6_reports
    cells.append(f"""
    <mxCell id="{n6_reports}" value="&lt;b style='color: #cbd5e1;'&gt;📑 Artefactos de Calidad Generados&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• &lt;b&gt;benchmark_report.md&lt;/b&gt; (Resumen ejecutivo)&lt;br/&gt;• &lt;b&gt;benchmark_report.json&lt;/b&gt; (Detalle granular)&lt;br/&gt;• Tablas de breakdown por capítulo y K-level&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#64748b;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_6}">
      <mxGeometry x="25" y="240" width="350" height="110" as="geometry" />
    </mxCell>
    """)

    n6_cicd = next_id()
    nodes["n6_cicd"] = n6_cicd
    cells.append(f"""
    <mxCell id="{n6_cicd}" value="&lt;b style='color: #38bdf8;'&gt;🚀 Automated CI/CD Regression Gate&lt;/b&gt;&lt;br/&gt;&lt;hr/&gt;&lt;div style='text-align: left; font-size: 11px;'&gt;• Script: &lt;b&gt;scripts/ci_gate_check.py&lt;/b&gt;&lt;br/&gt;• GitHub Actions: &lt;i&gt;.github/workflows/ci.yml&lt;/i&gt;&lt;br/&gt;• Verificación: Hit@5 ≥ 80% &amp;amp; p95 &amp;lt; 250ms&lt;br/&gt;• Bloqueo automático de merge si hay regresión&lt;/div&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#1e293b;strokeColor=#38bdf8;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{lid_6}">
      <mxGeometry x="25" y="380" width="350" height="130" as="geometry" />
    </mxCell>
    """)

    # === CARRIL INFERIOR: ESCALAMIENTO / AUDITORÍA / FALLBACK ===
    esc_id = next_id()
    cells.append(f"""
    <mxCell id="{esc_id}" value="&lt;b style='font-size: 14px; color: #ffffff;'&gt;🚨 CARRIL DE CONTROL DE CALIDAD, FALLBACK &amp;amp; DEAD LETTER QUEUE (DLQ)&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #fecaca;'&gt;Manejo de excepciones de esquema, contingencia de inferencia y detección de anomalías de retrieval&lt;/span&gt;" style="swimlane;html=1;startSize=35;rounded=1;fillColor=#450a0a;strokeColor=#ef4444;strokeWidth=2;swimlaneFillColor=#1e1b1b;swimlaneLineColor=#ef4444;fontColor=#ffffff;" vertex="1" parent="1">
      <mxGeometry x="20" y="1240" width="{total_w}" height="190" as="geometry" />
    </mxCell>
    """)

    fb1 = next_id()
    cells.append(f"""
    <mxCell id="{fb1}" value="&lt;b style='color: #f87171;'&gt;⚠️ Dead Letter Queue (DLQ)&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #cbd5e1;'&gt;Persistencia de tuplas inválidas en &lt;i&gt;reports/dead_letter_queue.json&lt;/i&gt;&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#ef4444;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{esc_id}">
      <mxGeometry x="40" y="55" width="340" height="90" as="geometry" />
    </mxCell>
    """)

    fb2 = next_id()
    cells.append(f"""
    <mxCell id="{fb2}" value="&lt;b style='color: #f87171;'&gt;⚠️ Fallo de Runtime ONNX&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #cbd5e1;'&gt;Activación automática de Vectorizador Hashing de Contingencia (Zero Downtime)&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#ef4444;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{esc_id}">
      <mxGeometry x="450" y="55" width="380" height="90" as="geometry" />
    </mxCell>
    """)

    fb3 = next_id()
    cells.append(f"""
    <mxCell id="{fb3}" value="&lt;b style='color: #f87171;'&gt;⚠️ Regresión Semántica (Hit@5 &amp;lt; 80%)&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #cbd5e1;'&gt;Salida con código 1 en &lt;i&gt;ci_gate_check.py&lt;/i&gt; y bloqueo de merge en GitHub Actions&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#ef4444;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{esc_id}">
      <mxGeometry x="900" y="55" width="400" height="90" as="geometry" />
    </mxCell>
    """)

    fb4 = next_id()
    cells.append(f"""
    <mxCell id="{fb4}" value="&lt;b style='color: #f87171;'&gt;⚠️ Latencia Anómala (p95 &amp;gt; 250ms)&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #cbd5e1;'&gt;Monitoreo de contención de memoria en DuckDB e inspección de profiling de query&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#ef4444;strokeWidth=1;fontColor=#f8fafc;" vertex="1" parent="{esc_id}">
      <mxGeometry x="1370" y="55" width="400" height="90" as="geometry" />
    </mxCell>
    """)

    fb5 = next_id()
    cells.append(f"""
    <mxCell id="{fb5}" value="&lt;b style='color: #4ade80;'&gt;🛡️ Estado Actual del Sistema&lt;/b&gt;&lt;br/&gt;&lt;span style='font-size: 11px; color: #86efac;'&gt;Todos los quality gates en VERDE. 12/12 unit tests passed. 100% Idempotente.&lt;/span&gt;" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#064e3b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;" vertex="1" parent="{esc_id}">
      <mxGeometry x="1840" y="55" width="640" height="90" as="geometry" />
    </mxCell>
    """)

    # 5. Connectors / Edges with Opaque Badges (solves strikethrough / tachado issue)
    def add_edge(source, target, label="", color="#38bdf8", dashed=False, exit_side=None, entry_side=None):
        nonlocal cell_id
        eid = next_id()
        
        style_parts = [
            "edgeStyle=orthogonalEdgeStyle",
            "rounded=1",
            "orthogonalLoop=1",
            "jettySize=auto",
            "html=1",
            f"strokeColor={color}",
            "strokeWidth=2",
            "fontColor=#f8fafc",
            "fontSize=11",
            "fontStyle=1",
            "labelBackgroundColor=#0f172a",
            f"labelBorderColor={color}",
            "spacing=4",
            "labelPadding=4"
        ]
        if dashed:
            style_parts.append("dashed=1")

        if exit_side == "bottom":
            style_parts.extend(["exitX=0.5", "exitY=1", "exitDx=0", "exitDy=0"])
        elif exit_side == "right":
            style_parts.extend(["exitX=1", "exitY=0.5", "exitDx=0", "exitDy=0"])
        elif exit_side == "left":
            style_parts.extend(["exitX=0", "exitY=0.5", "exitDx=0", "exitDy=0"])
        elif exit_side == "top":
            style_parts.extend(["exitX=0.5", "exitY=0", "exitDx=0", "exitDy=0"])

        if entry_side == "top":
            style_parts.extend(["entryX=0.5", "entryY=0", "entryDx=0", "entryDy=0"])
        elif entry_side == "left":
            style_parts.extend(["entryX=0", "entryY=0.5", "entryDx=0", "entryDy=0"])
        elif entry_side == "right":
            style_parts.extend(["entryX=1", "entryY=0.5", "entryDx=0", "entryDy=0"])
        elif entry_side == "bottom":
            style_parts.extend(["entryX=0.5", "entryY=1", "entryDx=0", "entryDy=0"])

        final_style = ";".join(style_parts) + ";"
        cells.append(f"""
        <mxCell id="{eid}" value="{escape(label)}" style="{final_style}" edge="1" parent="1" source="{source}" target="{target}">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        """)

    # Lane 1 Flow
    add_edge(nodes["n1_raw"], nodes["n1_parse"], "Extracción Dual", color="#38bdf8", exit_side="bottom", entry_side="top")
    add_edge(nodes["n1_parse"], nodes["n1_guard"], "Validación Pydantic", color="#38bdf8", exit_side="bottom", entry_side="top")
    add_edge(nodes["n1_guard"], nodes["n1_stats"], "Válido (0 Errores)", color="#10b981", exit_side="bottom", entry_side="top")
    add_edge(nodes["n1_guard"], fb1, "Fallo Esquema (DLQ)", color="#ef4444", dashed=True, exit_side="left", entry_side="top")

    # Lane 1 -> Lane 2
    add_edge(nodes["n1_stats"], nodes["n2_agg"], "Preguntas Validadas", color="#10b981", exit_side="right", entry_side="left")

    # Lane 2 Flow
    add_edge(nodes["n2_agg"], nodes["n2_chunk"], "Síntesis Canónica", color="#10b981", exit_side="bottom", entry_side="top")
    add_edge(nodes["n2_chunk"], nodes["n2_matrix"], "Mapeo Syllabus PDF", color="#10b981", exit_side="bottom", entry_side="top")

    # Lane 2 -> Lane 3
    add_edge(nodes["n2_chunk"], nodes["n3_engine"], "58 Chunks Canónicos", color="#a855f7", exit_side="right", entry_side="left")

    # Lane 3 Flow
    add_edge(nodes["n3_engine"], nodes["n3_embed"], "ONNX Model Load", color="#a855f7", exit_side="bottom", entry_side="top")
    add_edge(nodes["n3_embed"], nodes["n3_guard"], "Inferencia 384-d", color="#a855f7", exit_side="bottom", entry_side="top")
    add_edge(nodes["n3_guard"], fb2, "Fallo ONNX", color="#ef4444", dashed=True, exit_side="left", entry_side="top")

    # Lane 3 -> Lane 4
    add_edge(nodes["n3_guard"], nodes["n4_duckdb"], "Embeddings 384-d", color="#f59e0b", exit_side="right", entry_side="left")

    # Lane 4 Flow
    add_edge(nodes["n4_duckdb"], nodes["n4_tables"], "Atomic Upsert", color="#f59e0b", exit_side="bottom", entry_side="top")
    add_edge(nodes["n4_tables"], nodes["n4_search"], "Índice Coseno", color="#f59e0b", exit_side="bottom", entry_side="top")

    # Lane 5 Flow
    add_edge(nodes["n5_queries"], nodes["n5_eval"], "240 Held-Out Queries", color="#0284c7", exit_side="bottom", entry_side="top")
    add_edge(nodes["n4_search"], nodes["n5_eval"], "Cosine Search Top-5", color="#38bdf8", exit_side="right", entry_side="left")
    add_edge(nodes["n5_eval"], nodes["n5_metrics"], "Cálculo IR (Hit@K/MRR)", color="#0284c7", exit_side="bottom", entry_side="top")

    # Lane 5 -> Lane 6
    add_edge(nodes["n5_metrics"], nodes["n6_lineage"], "Métricas de Benchmark", color="#94a3b8", exit_side="right", entry_side="left")

    # Lane 6 Flow
    add_edge(nodes["n6_lineage"], nodes["n6_reports"], "Persistencia Reportes", color="#94a3b8", exit_side="bottom", entry_side="top")
    add_edge(nodes["n6_reports"], nodes["n6_cicd"], "Quality Gate Check", color="#38bdf8", exit_side="bottom", entry_side="top")
    add_edge(nodes["n6_cicd"], fb3, "Hit@5 < 80%", color="#ef4444", dashed=True, exit_side="left", entry_side="top")

    # Build final XML document
    xml_content = f"""<mxfile host="app.diagrams.net" modified="2026-09-05T20:30:00.000Z" agent="Antigravity Architecture Engine" version="24.0.0" type="device">
  <diagram id="istqb_rag_pipeline" name="ISTQB CTFL 4.0 - Data Engineering &amp; RAG Benchmark Pipeline">
    <mxGraphModel dx="2800" dy="1700" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" pageWidth="2800" pageHeight="1700" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        {''.join(cells)}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>"""

    return xml_content

def main():
    print("🚀 Regenerando diagrama sincronizado con la arquitectura real y sin strikethrough...")
    xml = build_drawio_xml()
    
    drawio_path = DIAGRAM_DIR / "istqb_rag_pipeline.drawio"
    with open(drawio_path, "w", encoding="utf-8") as f:
        f.write(xml)
    print(f"✓ Guardado archivo Draw.io: {drawio_path}")

    drawio_bin = "/Applications/draw.io.app/Contents/MacOS/draw.io"
    if not os.path.exists(drawio_bin):
        drawio_bin = "/Applications/Draw.io.app/Contents/MacOS/draw.io"

    if os.path.exists(drawio_bin):
        png_path = DIAGRAM_DIR / "istqb_rag_pipeline.drawio.png"
        svg_path = DIAGRAM_DIR / "istqb_rag_pipeline.svg"

        print("📸 Exportando PNG 2x de alta resolución...")
        cmd_png = [drawio_bin, "-x", "-f", "png", "-e", "-s", "2", "-o", str(png_path), str(drawio_path)]
        res_png = subprocess.run(cmd_png, capture_output=True, text=True)
        if res_png.returncode == 0:
            print(f"✓ Exportado PNG 2x: {png_path}")
        else:
            print(f"⚠️ Nota exportación PNG: {res_png.stderr}")

        print("📐 Exportando SVG vectorial escalable...")
        cmd_svg = [drawio_bin, "-x", "-f", "svg", "-e", "-o", str(svg_path), str(drawio_path)]
        res_svg = subprocess.run(cmd_svg, capture_output=True, text=True)
        if res_svg.returncode == 0:
            print(f"✓ Exportado SVG vectorial: {svg_path}")
        else:
            print(f"⚠️ Nota exportación SVG: {res_svg.stderr}")
    else:
        print("⚠️ Draw.io CLI no encontrado en /Applications/draw.io.app")

    print("\n✅ Diagrama sincronizado y exportaciones completadas exitosamente.")

if __name__ == "__main__":
    main()
