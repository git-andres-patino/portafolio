/**
 * Portfolio Controller — Andrés Patiño
 * Handles ES/EN language switch, repo filtering, diagram lightbox, and clipboard copy.
 */

(function () {
  const EMAIL = "andres.patinocas@gmail.com";
  let currentLang = "es";
  let currentFilter = "all";

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  window.copyEmail = function () {
    const t = PORTFOLIO_CONTENT[currentLang];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => showToast(t.emailCopied));
    } else {
      const inp = document.createElement("input");
      inp.value = EMAIL;
      document.body.appendChild(inp);
      inp.select();
      document.execCommand("copy");
      inp.remove();
      showToast(t.emailCopied);
    }
  };

  window.openLightbox = function (src, caption) {
    const lb = $("lightbox");
    $("lightbox-img").src = src;
    $("lightbox-img").alt = caption;
    $("lightbox-caption").textContent = caption;
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  window.closeLightbox = function () {
    const lb = $("lightbox");
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.closeLightbox();
  });

  function renderRepos(t) {
    const grid = $("repo-grid");
    const list =
      currentFilter === "all"
        ? t.repos
        : t.repos.filter((r) => r.category === currentFilter);

    grid.innerHTML = list
      .map((r) => {
        const tagsHtml = r.stack.map((s) => `<span class="tag">${s}</span>`).join("");
        const liveBtn = r.liveUrl
          ? `<a class="btn btn--sm btn--primary" href="${r.liveUrl}" target="_blank" rel="noopener noreferrer">${t.btnLive}</a>`
          : "";
        const repoBtn = `<a class="btn btn--sm" href="${r.repoUrl}" target="_blank" rel="noopener noreferrer">${t.btnRepo}</a>`;

        if (r.featured && r.diagram) {
          return `
            <article class="repo-card repo-card--featured">
              <div>
                <div class="repo-card__top">
                  <span class="repo-card__cat">${r.catLabel}</span>
                  <span class="repo-card__lang">${r.lang}</span>
                </div>
                <h3 class="repo-card__title">${r.title}</h3>
                <p class="repo-card__desc">${r.desc}</p>
                <div class="tag-row" style="margin-bottom: 16px;">${tagsHtml}</div>
                <div class="repo-card__links">
                  ${repoBtn}
                  ${liveBtn}
                </div>
              </div>
              <figure class="repo-figure" onclick="openLightbox('${r.diagram}', '${r.diagramCaption.replace(/'/g, "\\'")}')">
                <img src="${r.diagram}" alt="${r.diagramCaption}" loading="lazy" />
                <figcaption>
                  <span>${r.diagramCaption}</span>
                  <span>${t.diagramZoomHint} ↗</span>
                </figcaption>
              </figure>
            </article>
          `;
        }

        return `
          <article class="repo-card">
            <div>
              <div class="repo-card__top">
                <span class="repo-card__cat">${r.catLabel}</span>
                <span class="repo-card__lang">${r.lang}</span>
              </div>
              <h3 class="repo-card__title">${r.title}</h3>
              <p class="repo-card__desc">${r.desc}</p>
            </div>
            <div>
              <div class="tag-row" style="margin-bottom: 14px;">${tagsHtml}</div>
              <div class="repo-card__links">
                ${repoBtn}
                ${liveBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function render() {
    const t = PORTFOLIO_CONTENT[currentLang];
    document.documentElement.lang = currentLang;

    // Masthead
    $("edition-left").textContent = t.editionLeft;
    $("edition-status").textContent = t.editionStatus;
    $("brand-role").textContent = t.roleShort;
    $("nav-links").innerHTML = t.nav
      .map((n) => `<a href="${n.href}">${n.label}</a>`)
      .join("");
    $("nav-copy-btn").textContent = t.copyEmailBtn;

    $("lang-es").classList.toggle("is-active", currentLang === "es");
    $("lang-en").classList.toggle("is-active", currentLang === "en");

    // Hero
    $("hero-kicker").textContent = t.heroKicker;
    $("hero-title").innerHTML = `${t.heroTitleBefore}<span class="accent-word">${t.heroTitleAccent}</span>`;
    $("hero-lede").textContent = t.heroLede;
    $("hero-cta-primary").textContent = t.ctaPrimary;
    $("hero-cv-es").textContent = t.ctaCvEs;
    $("hero-cv-en").textContent = t.ctaCvEn;

    // Ledger
    $("ledger-title").textContent = t.ledgerTitle;
    $("ledger-tag").textContent = t.ledgerTag;
    $("ledger-list").innerHTML = t.ledger
      .map(
        (item) => `
      <li class="ledger__row">
        <span class="ledger__val tabular">${item.value}</span>
        <div class="ledger__desc">
          <strong>${item.title}</strong>
          <span>${item.sub}</span>
        </div>
      </li>`
      )
      .join("");

    // Section 01: Production Systems
    $("sec1-num").textContent = t.sec1Num;
    $("sec1-label").textContent = t.sec1Label;
    $("sec1-title").textContent = t.sec1Title;
    $("sec1-intro").textContent = t.sec1Intro;
    $("systems-list").innerHTML = t.systems
      .map(
        (sys) => `
      <article class="system-entry">
        <div>
          <div class="system-entry__meta">${sys.meta}</div>
          <h3 class="system-entry__title">${sys.title}</h3>
          <p class="system-entry__summary">${sys.summary}</p>
          <ul class="system-entry__bullets">
            ${sys.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <aside class="system-entry__spec">
          <div>
            <div class="spec-block__title">${sys.flowTitle}</div>
            <div class="spec-flow">
              ${sys.flow.map((f) => `<div class="spec-flow__step">${f}</div>`).join("")}
            </div>
          </div>
          <div>
            <div class="spec-block__title">Stack</div>
            <div class="tag-row">
              ${sys.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
            </div>
          </div>
        </aside>
      </article>`
      )
      .join("");

    // Section 02: Open Source Repos
    $("sec2-num").textContent = t.sec2Num;
    $("sec2-label").textContent = t.sec2Label;
    $("sec2-title").textContent = t.sec2Title;
    $("sec2-intro").textContent = t.sec2Intro;

    $("filter-bar").innerHTML = t.filters
      .map(
        (f) => `
      <button type="button" class="filter-btn ${currentFilter === f.id ? "is-active" : ""}" data-filter="${f.id}">
        ${f.label}
      </button>`
      )
      .join("");

    $("filter-bar").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderRepos(PORTFOLIO_CONTENT[currentLang]);
        $("filter-bar")
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.toggle("is-active", b.dataset.filter === currentFilter));
      });
    });

    renderRepos(t);

    // Section 03: Stack
    $("sec3-num").textContent = t.sec3Num;
    $("sec3-label").textContent = t.sec3Label;
    $("sec3-title").textContent = t.sec3Title;
    $("sec3-intro").textContent = t.sec3Intro;
    $("stack-table").innerHTML = t.stackRows
      .map(
        (r) => `
      <div class="spec-table__row">
        <div class="spec-table__key">${r.key}</div>
        <div class="spec-table__val">${r.val}</div>
      </div>`
      )
      .join("");

    // Section 04: Timeline
    $("sec4-num").textContent = t.sec4Num;
    $("sec4-label").textContent = t.sec4Label;
    $("sec4-title").textContent = t.sec4Title;
    $("timeline-list").innerHTML = t.timeline
      .map(
        (item) => `
      <div class="timeline__row">
        <div class="timeline__period tabular">${item.period}</div>
        <div>
          <h3 class="timeline__role">${item.role}</h3>
          <div class="timeline__company">${item.company}</div>
          <p class="timeline__note">${item.note}</p>
        </div>
      </div>`
      )
      .join("");

    // Contact & Colophon
    $("contact-title").textContent = t.contactTitle;
    $("contact-copy").textContent = t.contactCopy;
    $("contact-btn-email").textContent = t.contactBtnEmail;
    $("contact-btn-linkedin").textContent = t.contactBtnLinkedin;
    $("contact-btn-github").textContent = t.contactBtnGithub;
    $("colophon-left").textContent = t.colophonLeft;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("lang-es").addEventListener("click", () => {
      currentLang = "es";
      render();
    });
    $("lang-en").addEventListener("click", () => {
      currentLang = "en";
      render();
    });
    render();
  });
})();
