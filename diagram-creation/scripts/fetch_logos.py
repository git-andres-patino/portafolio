"""Motor dinámico de resolución y descarga de logos vectoriales (SVG) para diagramas.

Permite solicitar cualquier lista de tecnologías (ej. ["Python", "FastAPI", "Redis", "Kafka", "Claude", "PostgreSQL"])
y busca automáticamente en múltiples CDNs de logos oficiales (Devicon, SimpleIcons, Dashboard-Icons, VectorLogoZone, LobeHub AI).
Si una tecnología interna o propietaria no existe en los CDNs, genera automáticamente un vector SVG estilizado.
"""

import os
import re
import ssl
import urllib.parse
import urllib.request
from typing import Dict, List, Optional, Tuple

# Mapeo de alias comunes a nombres estándar en CDNs
TECH_ALIASES: Dict[str, List[str]] = {
    # GCP
    "gcp": ["googlecloud", "google-cloud", "google_cloud"],
    "google cloud": ["googlecloud", "google-cloud", "google_cloud"],
    "cloud run": ["google-cloud-run", "googlecloud", "google_cloud"],
    "google cloud run": ["google-cloud-run", "googlecloud"],
    "pubsub": ["google-cloud-pubsub", "googlecloud"],
    "pub/sub": ["google-cloud-pubsub", "googlecloud"],
    "cloud pub/sub": ["google-cloud-pubsub", "googlecloud"],
    "bigquery": ["google_bigquery", "google-cloud-bigquery", "googlecloud"],
    "google bigquery": ["google_bigquery", "googlecloud"],
    "google storage": ["google-cloud-storage", "googlecloud"],
    "gcs": ["google-cloud-storage", "googlecloud"],
    "cloud functions": ["google-cloud-functions", "googlecloud"],
    "firestore": ["firebase", "googlecloud"],
    # AI / LLMs
    "claude": ["anthropic", "claude-ai"],
    "anthropic": ["anthropic", "claude"],
    "anthropic claude": ["anthropic", "claude"],
    "openai": ["openai", "chatgpt"],
    "chatgpt": ["openai", "chatgpt"],
    "gemini": ["google-gemini", "google"],
    "google gemini": ["google-gemini", "google"],
    "langchain": ["langchain"],
    "langgraph": ["langchain", "langgraph"],
    "llamaindex": ["llamaindex"],
    "deepseek": ["deepseek"],
    "ollama": ["ollama"],
    "mistral": ["mistral", "mistralai"],
    "huggingface": ["huggingface"],
    # Frameworks & Languages
    "python": ["python", "python-original"],
    "python 3.11": ["python", "python-original"],
    "fastapi": ["fastapi"],
    "flask": ["flask"],
    "django": ["django"],
    "nodejs": ["nodejs", "node"],
    "node.js": ["nodejs", "node"],
    "typescript": ["typescript"],
    "javascript": ["javascript"],
    "go": ["go", "golang"],
    "golang": ["go", "golang"],
    "rust": ["rust"],
    "java": ["java"],
    "c#": ["csharp", "dotnet"],
    ".net": ["dotnet"],
    "react": ["react"],
    "nextjs": ["nextjs", "next"],
    "vue": ["vuejs", "vue"],
    # Databases & Cache
    "redis": ["redis"],
    "redis upstash": ["redis", "upstash"],
    "upstash": ["upstash", "redis"],
    "postgresql": ["postgresql", "postgres"],
    "postgres": ["postgresql"],
    "mysql": ["mysql"],
    "mongodb": ["mongodb", "mongo"],
    "elasticsearch": ["elasticsearch", "elastic"],
    "kafka": ["apachekafka", "kafka"],
    "apache kafka": ["apachekafka", "kafka"],
    "rabbitmq": ["rabbitmq"],
    "snowflake": ["snowflake"],
    "clickhouse": ["clickhouse"],
    "cassandra": ["apachecassandra", "cassandra"],
    # Infrastructure & DevOps
    "docker": ["docker"],
    "kubernetes": ["kubernetes", "k8s"],
    "k8s": ["kubernetes"],
    "terraform": ["terraform"],
    "aws": ["amazonwebservices", "aws"],
    "azure": ["azure"],
    "github": ["github"],
    "github actions": ["githubactions", "github"],
    "gitlab": ["gitlab"],
    "grafana": ["grafana"],
    "prometheus": ["prometheus"],
    "datadog": ["datadog"],
    "nginx": ["nginx"],
    # Communications & APIs
    "whatsapp": ["whatsapp"],
    "whatsapp business": ["whatsapp"],
    "twilio": ["twilio"],
    "slack": ["slack"],
    "telegram": ["telegram"],
    "sendgrid": ["sendgrid"],
    "stripe": ["stripe"],
    "google maps": ["google-maps", "googlemaps"],
}


def _clean_key(name: str) -> str:
    """Normaliza un nombre a formato slug sin caracteres especiales."""
    slug = name.lower().strip()
    slug = re.sub(r"[^a-z0-9_\-\s]", "", slug)
    slug = re.sub(r"\s+", "-", slug)
    return slug


def _get_cdn_candidate_urls(tech_name: str) -> List[str]:
    """Genera lista de URLs candidatas en múltiples CDNs para una tecnología."""
    raw_clean = _clean_key(tech_name)
    candidates = [raw_clean]

    # Agregar candidatos desde alias
    if raw_clean in TECH_ALIASES:
        candidates.extend(TECH_ALIASES[raw_clean])
    else:
        # Búsqueda aproximada en claves de alias
        for alias_key, alias_list in TECH_ALIASES.items():
            if alias_key in raw_clean or raw_clean in alias_key:
                candidates.extend(alias_list)

    # Eliminar duplicados preservando orden
    seen = set()
    unique_candidates = []
    for c in candidates:
        if c not in seen:
            seen.add(c)
            unique_candidates.append(c)

    urls = []
    for c in unique_candidates:
        # Devicon
        urls.append(f"https://raw.githubusercontent.com/devicons/devicon/master/icons/{c}/{c}-original.svg")
        urls.append(f"https://raw.githubusercontent.com/devicons/devicon/master/icons/{c}/{c}-plain.svg")
        # Dashboard-icons (walkxcode)
        urls.append(f"https://raw.githubusercontent.com/walkxcode/dashboard-icons/main/svg/{c}.svg")
        # SimpleIcons
        urls.append(f"https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/{c}.svg")
        # VectorLogoZone
        urls.append(f"https://www.vectorlogo.zone/logos/{c}/{c}-icon.svg")
        urls.append(f"https://www.vectorlogo.zone/logos/{c}/{c}-tile.svg")
        # LobeHub Icons (AI/LLM)
        urls.append(f"https://raw.githubusercontent.com/lobehub/lobe-icons/main/packages/static-svg/icons/{c}.svg")
        urls.append(f"https://raw.githubusercontent.com/lobehub/lobe-icons/main/packages/static-svg/icons/{c}-color.svg")

    return urls


def _generate_fallback_svg(tech_name: str, target_path: str) -> None:
    """Genera un SVG vectorial corporativo y estilizado para herramientas internas/privadas."""
    slug = _clean_key(tech_name)
    words = tech_name.strip().split()
    initials = "".join([w[0].upper() for w in words[:2]]) if words else "AI"
    display_title = tech_name[:12].upper()

    # Generar paleta de color determinística basada en el hash del nombre
    palette_options = [
        ("#0284c7", "#0369a1", "#38bdf8"),  # Azul
        ("#9333ea", "#4f46e5", "#c084fc"),  # Púrpura/Índigo
        ("#059669", "#047857", "#34d399"),  # Esmeralda
        ("#ea580c", "#c2410c", "#fb923c"),  # Naranja
        ("#dc2626", "#991b1b", "#f87171"),  # Rojo
        ("#0891b2", "#0e7490", "#22d3ee"),  # Cyan
    ]
    idx = sum(ord(c) for c in slug) % len(palette_options)
    col1, col2, accent = palette_options[idx]

    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="grad_{slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{col1}" />
      <stop offset="100%" stop-color="{col2}" />
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="22" fill="url(#grad_{slug})" />
  <!-- Inner badge ring -->
  <circle cx="50" cy="42" r="26" fill="none" stroke="{accent}" stroke-width="2.5" opacity="0.6" />
  <circle cx="50" cy="42" r="20" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.8" />
  <!-- Initials -->
  <text x="50" y="49" fill="#ffffff" font-size="18" font-weight="900" font-family="system-ui, -apple-system, sans-serif" text-anchor="middle" letter-spacing="1">{initials}</text>
  <!-- Technology name -->
  <text x="50" y="88" fill="#ffffff" font-size="10" font-weight="bold" font-family="system-ui, -apple-system, sans-serif" text-anchor="middle" letter-spacing="0.5">{display_title}</text>
</svg>"""

    with open(target_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"⚡ Generado SVG vectorial estilizado para: {tech_name} -> {os.path.basename(target_path)}")


def fetch_tech_logo(
    tech_name: str,
    target_dir: str = "docs/diagrams/assets/logos",
    custom_filename: Optional[str] = None,
) -> Tuple[str, str]:
    """Busca y descarga dinámicamente el logo vectorial para cualquier tecnología.

    Retorna una tupla: (nombre_archivo, ruta_completa)
    """
    os.makedirs(target_dir, exist_ok=True)
    slug = custom_filename or f"{_clean_key(tech_name)}.svg"
    if not slug.endswith(".svg"):
        slug += ".svg"

    target_path = os.path.join(target_dir, slug)

    # Si ya existe localmente, reusar
    if os.path.exists(target_path) and os.path.getsize(target_path) > 100:
        return slug, target_path

    # Buscar en CDNs
    candidate_urls = _get_cdn_candidate_urls(tech_name)
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    headers = {"User-Agent": "Mozilla/5.0"}

    downloaded = False
    for url in candidate_urls:
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, context=ctx, timeout=4) as resp:
                if resp.status == 200:
                    content = resp.read()
                    if b"<svg" in content.lower():
                        with open(target_path, "wb") as f:
                            f.write(content)
                        print(f"✓ Logo descargado desde CDN: {tech_name} ({url})")
                        downloaded = True
                        break
        except Exception:
            continue

    # Si no se encontró en ningún CDN, generar SVG estilizado
    if not downloaded:
        _generate_fallback_svg(tech_name, target_path)

    return slug, target_path


def ensure_diagram_logos(
    tech_list: List[str],
    target_dir: str = "docs/diagrams/assets/logos",
) -> Dict[str, str]:
    """Recibe una lista dinámica de tecnologías y asegura que todas tengan su logo vectorial listo.

    Retorna un diccionario {nombre_tecnologia: data_uri_svg}
    """
    os.makedirs(target_dir, exist_ok=True)
    results = {}

    for tech in tech_list:
        slug, path = fetch_tech_logo(tech, target_dir)
        with open(path, "r", encoding="utf-8") as f:
            svg_text = f.read()
        data_uri = "data:image/svg+xml," + urllib.parse.quote(svg_text)
        results[tech] = data_uri

    return results


if __name__ == "__main__":
    import sys

    # Prueba CLI: python fetch_logos.py FastAPI Kafka Redis "Cloud Pub/Sub" "Anthropic Claude" "Dapta Voice"
    args = sys.argv[1:] or ["Python", "FastAPI", "Redis", "Kafka", "Cloud Run", "Claude", "MiServicioInterno"]
    res = ensure_diagram_logos(args)
    print(f"\nResueltos {len(res)} logos dinámicos exitosamente:")
    for k in res.keys():
        print(f" - {k}")
