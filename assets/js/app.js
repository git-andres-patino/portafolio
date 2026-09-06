/**
 * Andrés Patiño — Portfolio Application Logic
 * High-craft architectural viewer, responsive telemetry, and interactive code explorer.
 */

// Modal State for Diagram Workbench
const modalState = {
  currentProject: null,
  zoomLevel: 1.0,
  minZoom: 0.4,
  maxZoom: 3.5,
  isDragging: false,
  startX: 0,
  startY: 0,
  translateX: 0,
  translateY: 0,
  currentFormat: 'svg' // 'svg' or 'png'
};

document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderProjects();
  renderTechStack();
  setupEventListeners();
  setupModalControls();
});

// 1. Render Stats Telemetry Ribbon
function renderStats() {
  const container = document.getElementById('hero-stats-container');
  if (!container) return;

  container.innerHTML = `
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-800 text-center py-3">
      ${PORTFOLIO_DATA.stats.map((stat) => `
        <div class="p-3">
          <div class="text-xs font-medium text-slate-400 mb-1 truncate" title="${stat.label}">${stat.label}</div>
          <div class="text-2xl font-bold ${stat.color} font-mono tracking-tight my-0.5 whitespace-nowrap">${stat.value}</div>
          <div class="text-xs text-slate-300 truncate" title="${stat.subtitle}">${stat.subtitle}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// 2. Render Projects Showcase (Flattened, Anti-AI Slop Layout)
function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects.map((project, index) => {
    const isLakehouse = project.id === 'real-estate-lakehouse';
    const accentText = isLakehouse ? 'text-amber-400' : 'text-sky-400';
    const accentBg = isLakehouse ? 'bg-amber-950/40 border-amber-500/30 text-amber-300' : 'bg-sky-950/40 border-sky-500/30 text-sky-300';

    return `
      <article class="mb-24 pb-16 border-b border-slate-800/80 last:border-0" id="project-${project.id}">
        
        <!-- Project Meta Header -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-2.5">
            <span class="text-xs font-mono font-medium text-slate-300 bg-slate-900 px-3 py-1 rounded border border-slate-800">
              Caso de Estudio #${index + 1}
            </span>
            <span class="text-xs font-medium px-3 py-1 rounded border ${accentBg}">
              ${project.badge}
            </span>
          </div>

          ${project.repoUrl ? `
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-xs font-mono transition-colors group" title="Explorar repositorio de código en GitHub">
              <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
              </svg>
              <span>Ver Código en GitHub</span>
              <svg class="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </a>
          ` : ''}
        </div>

        <h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">
          ${project.title}
        </h3>
        <p class="text-base sm:text-lg text-slate-300 mb-8 max-w-4xl leading-relaxed">
          ${project.subtitle}
        </p>

        <!-- Editorial Origin Story ("El Porqué del Proyecto") -->
        ${project.story ? `
          <div class="my-10 border-t border-slate-800/80 pt-8 pb-4">
            <div class="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase mb-1">Génesis & Propósito Real</div>
            <h4 class="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">${project.story.title}</h4>
            <p class="text-sm font-mono text-slate-300 italic mb-5">"${project.story.tagline}"</p>
            
            <div class="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
              ${project.story.paragraphs.map(p => `<p>${p}</p>`).join('')}
            </div>

            <!-- Pillars Breakdown (Flat Specification Grid) -->
            <div class="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6">
              ${project.story.pillars.map(pillar => `
                <div>
                  <div class="text-xs font-mono font-semibold ${accentText} mb-1">${pillar.badge}</div>
                  <div class="text-sm font-bold text-white mb-1">${pillar.title}</div>
                  <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${pillar.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Technical Workbench: Diagram Viewport + Architectural Highlights -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          <!-- Diagram Workbench (Left / 7 cols) -->
          <div class="lg:col-span-7 flex flex-col">
            <div class="border border-slate-800 rounded-xl bg-[#0e131f] overflow-hidden flex flex-col justify-between flex-1 shadow-md">
              
              <!-- Diagram Workbench Header -->
              <div class="flex items-center justify-between px-4 py-3 bg-[#111726] border-b border-slate-800 text-xs text-slate-300">
                <span class="flex items-center gap-2 font-mono font-medium">
                  <svg class="w-4 h-4 ${accentText}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                  </svg>
                  Diagrama Oficial Draw.io
                </span>
                <span class="text-emerald-400 font-medium">100% Vectorial</span>
              </div>

              <!-- Thumbnail Container -->
              <div class="relative p-4 bg-[#07090e] flex items-center justify-center min-h-[280px] cursor-pointer group" onclick="openDiagramModal('${project.id}')">
                <img src="${project.diagram.png}" alt="${project.title}" class="w-full h-auto object-contain max-h-[340px] rounded group-hover:opacity-95 transition-opacity" loading="lazy" />
                
                <!-- Hover Overlay -->
                <div class="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <button class="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold shadow flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                    </svg>
                    Explorar en Pantalla Completa
                  </button>
                </div>
              </div>

              <!-- Diagram Actions Bar -->
              <div class="p-3 bg-[#111726] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span class="text-slate-300 text-xs truncate max-w-[280px]">
                  ${project.diagram.caption}
                </span>
                <div class="flex items-center gap-2">
                  <button onclick="openDiagramModal('${project.id}')" class="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 ${accentText}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                    Visor HD
                  </button>
                  <a href="${project.diagram.drawio}" download class="px-3 py-1.5 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5" title="Descargar XML editable para diagrams.net">
                    <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                    </svg>
                    .drawio
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Architectural Specifications List (Right / 5 cols) -->
          <div class="lg:col-span-5 flex flex-col justify-between">
            <div class="border border-slate-800 rounded-xl bg-[#0e131f] divide-y divide-slate-800/80 overflow-hidden shadow-md">
              <div class="px-4 py-3 bg-[#111726] font-bold text-xs font-mono text-white flex items-center gap-2">
                <span class="w-2 h-2 rounded-full ${isLakehouse ? 'bg-amber-400' : 'bg-sky-400'}"></span>
                Decisiones Clave de Arquitectura
              </div>

              ${project.highlights.map(hl => `
                <div class="p-4">
                  <div class="text-sm font-bold text-white mb-1.5">${hl.title}</div>
                  <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${hl.desc}</p>
                </div>
              `).join('')}

              <div class="p-4 bg-slate-900/40">
                <div class="text-xs font-mono text-slate-400 mb-2 font-medium">Stack Integrado:</div>
                <div class="flex flex-wrap gap-1.5">
                  ${project.stack.map(tech => `
                    <span class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700/60">
                      ${tech}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Metrics Dashboard Telemetry Strip -->
        <div class="my-10 border border-slate-800 rounded-xl bg-[#0e131f] overflow-hidden shadow-md">
          <div class="px-5 py-3 bg-[#111726] border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <span class="font-bold text-white">Métricas Validadas en Benchmark / Producción</span>
            <span class="text-emerald-400 font-medium">100% Idempotente & Verificado</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-slate-800/80 text-center py-4">
            ${project.metrics.map(m => `
              <div class="px-3 py-2">
                <div class="text-xs text-slate-400 mb-1 truncate" title="${m.name}">${m.name}</div>
                <div class="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">${m.value}</div>
                <div class="text-xs text-emerald-400 font-medium mt-1">✓ ${m.target}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Code Snippets Terminal View -->
        <div class="rounded-xl border border-slate-800 bg-[#07090e] overflow-hidden shadow-md">
          <div class="flex items-center justify-between px-4 py-2.5 bg-[#111726] border-b border-slate-800 flex-wrap gap-2">
            <div class="flex items-center gap-2" id="code-tabs-nav-${project.id}">
              <div class="flex items-center gap-1.5 mr-2">
                <span class="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
              </div>
              ${project.snippets.map((snip, sIdx) => `
                <button onclick="switchCodeTab('${project.id}', ${sIdx})" id="tab-btn-${project.id}-${sIdx}" class="px-3 py-1 rounded text-xs font-mono font-medium transition-colors ${sIdx === 0 ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-slate-200'}">
                  ${snip.tab}
                </button>
              `).join('')}
            </div>
            <button onclick="copyCodeSnippet('${project.id}')" class="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700">
              <svg class="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
              <span>Copiar</span>
            </button>
          </div>

          <div class="p-5 overflow-x-auto text-xs font-mono leading-relaxed bg-[#07090e]" id="code-content-${project.id}">
            <pre class="text-slate-200"><code id="code-block-${project.id}">${escapeHtml(project.snippets[0].code)}</code></pre>
          </div>
        </div>

      </article>
    `;
  }).join('');
}

// 3. Render Technical Stack
function renderTechStack() {
  const container = document.getElementById('tech-stack-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.techStack.map(cat => `
    <div class="border border-slate-800 rounded-xl bg-[#0e131f] overflow-hidden shadow-md">
      <div class="px-5 py-3.5 bg-[#111726] border-b border-slate-800">
        <h3 class="text-base font-bold text-white">${cat.category}</h3>
      </div>
      <div class="divide-y divide-slate-800/80 p-1">
        ${cat.items.map(item => `
          <div class="p-4">
            <div class="text-sm font-semibold text-white mb-1">${item.name}</div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${item.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// Tab Switching
function switchCodeTab(projectId, tabIndex) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project || !project.snippets[tabIndex]) return;

  const codeBlock = document.getElementById(`code-block-${projectId}`);
  if (codeBlock) {
    codeBlock.textContent = project.snippets[tabIndex].code;
  }

  project.snippets.forEach((_, idx) => {
    const btn = document.getElementById(`tab-btn-${projectId}-${idx}`);
    if (btn) {
      if (idx === tabIndex) {
        btn.className = 'px-3 py-1 rounded text-xs font-mono font-medium transition-colors bg-slate-800 text-white border border-slate-700';
      } else {
        btn.className = 'px-3 py-1 rounded text-xs font-mono font-medium transition-colors text-slate-400 hover:text-slate-200';
      }
    }
  });
}

// Copy Code Snippet
function copyCodeSnippet(projectId) {
  const codeBlock = document.getElementById(`code-block-${projectId}`);
  if (!codeBlock) return;

  navigator.clipboard.writeText(codeBlock.textContent).then(() => {
    showToast('Código copiado al portapapeles');
  }).catch(() => {
    showToast('Error al copiar');
  });
}

// Copy Email
function copyEmail() {
  const email = PORTFOLIO_DATA.profile.email;
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Email copiado: ${email}`);
  }).catch(() => {
    showToast(`Email: ${email}`);
  });
}

// Global Toast System
function showToast(message) {
  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono shadow-xl toast-slide-up flex items-center gap-2';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
    <span>${escapeHtml(message)}</span>
  `;
  toast.style.display = 'flex';

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    if (toast) toast.style.display = 'none';
  }, 2500);
}

// 4. Modal Zoom & Pan Controls
function openDiagramModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  modalState.currentProject = project;
  modalState.zoomLevel = 1.0;
  modalState.translateX = 0;
  modalState.translateY = 0;
  modalState.currentFormat = 'svg';

  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-subtitle').textContent = project.diagram.caption;
  document.getElementById('modal-drawio-link').href = project.diagram.drawio;
  document.getElementById('modal-png-link').href = project.diagram.png;

  updateModalImageSource();
  applyTransform();

  const modal = document.getElementById('diagram-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeDiagramModal() {
  const modal = document.getElementById('diagram-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function toggleFormat(format) {
  modalState.currentFormat = format;
  const btnSvg = document.getElementById('btn-fmt-svg');
  const btnPng = document.getElementById('btn-fmt-png');

  if (format === 'svg') {
    btnSvg.className = 'px-3 py-1 rounded bg-sky-700 text-white font-semibold text-xs transition-colors';
    btnPng.className = 'px-3 py-1 rounded bg-slate-900 text-slate-300 hover:text-white text-xs transition-colors';
  } else {
    btnPng.className = 'px-3 py-1 rounded bg-sky-700 text-white font-semibold text-xs transition-colors';
    btnSvg.className = 'px-3 py-1 rounded bg-slate-900 text-slate-300 hover:text-white text-xs transition-colors';
  }

  updateModalImageSource();
}

function updateModalImageSource() {
  if (!modalState.currentProject) return;
  const img = document.getElementById('modal-diagram-img');
  const source = modalState.currentFormat === 'svg'
    ? modalState.currentProject.diagram.svg
    : modalState.currentProject.diagram.png;
  img.src = source;
}

function zoomIn() {
  modalState.zoomLevel = Math.min(modalState.maxZoom, modalState.zoomLevel + 0.25);
  applyTransform();
}

function zoomOut() {
  modalState.zoomLevel = Math.max(modalState.minZoom, modalState.zoomLevel - 0.25);
  applyTransform();
}

function resetZoom() {
  modalState.zoomLevel = 1.0;
  modalState.translateX = 0;
  modalState.translateY = 0;
  applyTransform();
}

function applyTransform() {
  const img = document.getElementById('modal-diagram-img');
  const display = document.getElementById('zoom-level-display');
  if (img) {
    img.style.transform = `translate(${modalState.translateX}px, ${modalState.translateY}px) scale(${modalState.zoomLevel})`;
  }
  if (display) {
    display.textContent = `${Math.round(modalState.zoomLevel * 100)}%`;
  }
}

function setupModalControls() {
  const canvas = document.getElementById('modal-canvas');
  if (!canvas) return;

  canvas.addEventListener('mousedown', (e) => {
    modalState.isDragging = true;
    modalState.startX = e.clientX - modalState.translateX;
    modalState.startY = e.clientY - modalState.translateY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!modalState.isDragging) return;
    modalState.translateX = e.clientX - modalState.startX;
    modalState.translateY = e.clientY - modalState.startY;
    applyTransform();
  });

  window.addEventListener('mouseup', () => {
    modalState.isDragging = false;
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.15 : 0.15;
    modalState.zoomLevel = Math.min(modalState.maxZoom, Math.max(modalState.minZoom, modalState.zoomLevel + delta));
    applyTransform();
  }, { passive: false });
}

function setupEventListeners() {
  // ESC key to close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDiagramModal();
    if (e.key === '+' || e.key === '=') zoomIn();
    if (e.key === '-') zoomOut();
    if (e.key === '0') resetZoom();
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

// Utility: HTML Escaper
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
