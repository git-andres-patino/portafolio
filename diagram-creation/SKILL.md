---
name: diagram-creation
description: Use when the user requests designing, creating, modifying, or exporting architecture diagrams, agent workflow charts, data pipeline maps, decision flows, or system interaction diagrams in Draw.io or SVG.
---

# Diagram Creation (Draw.io & Architecture Flows)

## Overview

Esta skill define el estándar y flujo de trabajo interactivo para diseñar, estructurar y renderizar diagramas profesionales de arquitectura, grafos de agentes y flujos de datos en formato editable **Draw.io (`.drawio`)**, exportables a **PNG 2x** y **SVG vectorial**.

Incluye un **motor dinámico de resolución y descarga de logos** que interpreta automáticamente cualquier tecnología requerida para el diagrama y descarga/genera sus vectores SVG sobre la marcha.

---

## 1. Protocolo Obligatorio de Clarificación (Preguntas al Usuario)

Antes de generar el código del diagrama o escribir XML, el agente **DEBE** preguntar al usuario sus preferencias mediante la herramienta `ask_question` (o diálogo interactivo directo si no está disponible):

### Preguntas a Realizar:
1. **¿Deseas incluir logos oficiales de arquitectura y tecnologías?**
   - *(Recomendado)* **Con logos vectoriales oficiales:** Incluye banner superior con las tecnologías del stack (Python, FastAPI, LangGraph, GCP, BigQuery, Redis, Docker, WhatsApp, Twilio, Satrack, etc.) e iconos vectoriales en los nodos clave.
   - **Diagrama limpio estándar:** Sin logos de marcas, usando paleta de colores y tipografía corporativa.

2. **¿Qué nivel de detalle requieres para el diagrama?**
   - *(Recomendado para lógica de agentes/servicios)* **Detallado:** Incluye todas las reglas de negocio, fórmulas matemáticas, guards de decisión, endpoints REST, tablas/vistas de BigQuery, variables de estado, loops y carril de escalamiento.
   - **Alto Nivel / Ejecutivo:** Macro-componentes, carriles principales y flujo conceptual general sin saturación de texto técnico.

---

## 2. Motor Dinámico de Logos (`fetch_logos.py`)

No se usan listas rígidas ni hardcodeadas. El script [`skills/diagram-creation/scripts/fetch_logos.py`](file:///Users/andrespatino/Documents/repos/analitycs-loggiapp-agents/skills/diagram-creation/scripts/fetch_logos.py) permite solicitar **cualquier lista de tecnologías** y resuelve automáticamente sus vectores SVG mediante un pipeline en cascada:

```
[Lista Dinámica de Tecnologías]
             │
             ▼
[Normalizador de Alias e Inteligencia Semántica]
 (ej: "Cloud Pub/Sub" -> "google-cloud-pubsub", "Claude" -> "anthropic")
             │
             ▼
[Búsqueda en Cascada en CDNs Oficiales]
 (Devicon ➔ Dashboard-Icons ➔ SimpleIcons ➔ VectorLogoZone ➔ LobeHub AI)
             │
   ┌─────────┴─────────┐
   ▼                   ▼
[Descarga SVG]   [No encontrado en CDNs]
                       ▼
                 [Generación Automática de SVG]
                 (Vector corporativo con degradado,
                  anillos y tipografía de iniciales)
             │
             ▼
[Caché Local en docs/diagrams/assets/logos/]
```

### Uso Directo en Python (`generate_diagram.py`):
```python
from skills.diagram_creation.scripts.fetch_logos import ensure_diagram_logos

# Lista dinámica de tecnologías específicas para este diagrama
tech_needed = [
    "Python 3.11",
    "FastAPI",
    "LangGraph",
    "Google Cloud Run",
    "Cloud Pub/Sub",
    "Anthropic Claude",
    "Google BigQuery",
    "Redis Upstash",
    "WhatsApp Business",
    "Twilio",
    "Docker",
]

# Descarga/resuelve dinámicamente y retorna { "FastAPI": "data:image/svg+xml,...", ... }
logos_dict = ensure_diagram_logos(tech_needed)
```

### Ejecución CLI On-Demand:
```bash
python3 skills/diagram-creation/scripts/fetch_logos.py "FastAPI" "Kafka" "PostgreSQL" "Claude" "MiServicioPropio"
```

---

## 3. Inserción de Logos en Draw.io (Técnica URL-Encoded SVG)

Para que los logos e iconos se rendericen con **calidad vectorial 100% nítida** tanto en el editor web de Draw.io como en la exportación headless por terminal (CLI Electron), se deben incrustar como **SVGs URL-encoded** en el atributo `image` del estilo mxCell:

```python
import os
import urllib.parse

LOGOS_DIR = "docs/diagrams/assets/logos"


def get_logo_data_uri(filename: str) -> str:
    path = os.path.join(LOGOS_DIR, filename)
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            svg_text = f.read()
        return "data:image/svg+xml," + urllib.parse.quote(svg_text)
    return ""
```

### Estilo de Celda con Icono en Draw.io:
```xml
<!-- Nodo icono hijo dentro de una tarjeta de tecnología o bloque de proceso -->
<mxCell id="icon_1" value="" style="shape=image;html=1;verticalAlign=middle;imageAspect=1;aspect=fixed;image=data:image/svg+xml,...;" vertex="1" parent="card_parent_id">
  <mxGeometry x="8" y="7" width="40" height="40" as="geometry" />
</mxCell>
```

---

## 4. Estructura Estándar del Diagrama de Agentes

Un diagrama completo consta de los siguientes bloques visuales:

1. **Header Principal (y=20, h=70):** Título corporativo, subtítulo explicativo y resumen del flujo.
2. **Barra de Arquitectura / Stack Oficial (y=100, h=100):** Contenedor horizontal con tarjetas individuales para cada tecnología del stack (con su logo SVG y rol funcional).
3. **Carriles Verticales (Swimlanes, y=215, w=400, gap=28, h=1000):**
   - Lane 1: Ingesta, triggers y validaciones de entrada.
   - Lane 2: Concurrencia, scoring o procesamiento inicial.
   - Lane 3: Integraciones externas o canales de salida.
   - Lane 4: Manejo de respuestas, callbacks y timeouts.
   - Lane 5: Aceptación, persistencia y disparos hacia el siguiente agente.
   - Lane 6: Modo broadcast, telemetría y auditoría en BigQuery.
4. **Carril de Escalamiento / Fallback (y=1250, w=2540, h=200):**
   - Swimlane inferior de color rojo (`#991b1b`) que recibe los fallos de todos los guards y condiciones de calle sin salida hacia Operaciones/SAC.

---

## 5. Pipeline Automatizado de Generación y Exportación

Cada diagrama debe construirse mediante un script reproducible en Python (`generate_diagram.py`) que genere el XML y luego ejecute las herramientas de exportación:

```bash
# 1. Resolver y descargar logos dinámicos
python3 skills/diagram-creation/scripts/fetch_logos.py

# 2. Generar XML nativo de Draw.io
python3 docs/diagrams/<flow_name>/generate_diagram.py

# 3. Exportar PNG de alta resolución (2x) con XML incrustado (-e)
/Applications/draw.io.app/Contents/MacOS/draw.io -x -f png -e -s 2 \
  -o docs/diagrams/<flow_name>/diagrama.drawio.png \
  docs/diagrams/<flow_name>/diagrama.drawio

# 4. Reparar el chunk IEND de PNG generado por draw.io CLI
python3 ~/.gemini/config/skills/drawio-skill/scripts/repair_png.py \
  docs/diagrams/<flow_name>/diagrama.drawio.png

# 5. Exportar SVG vectorial
/Applications/draw.io.app/Contents/MacOS/draw.io -x -f svg -e \
  -o docs/diagrams/<flow_name>/diagrama.svg \
  docs/diagrams/<flow_name>/diagrama.drawio
```

---

## 6. Entregables Obligatorios por Diagrama

Cada carpeta de diagrama en `docs/diagrams/<flow_folder>/` debe contener:
1. `generate_diagram.py`: Script generador en Python.
2. `<nombre_flujo>.drawio`: Archivo XML nativo editable en diagrams.net.
3. `<nombre_flujo>.drawio.png`: Imagen PNG 2x para visualización rápida.
4. `<nombre_flujo>.svg`: Gráfico vectorial escalable.
5. `README.md`: Documentación técnica completa con tablas de fuentes de datos, reglas de negocio por etapa, guards de decisión y fórmulas de scoring.
