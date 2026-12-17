(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const STORAGE_LANG = "portfolio_lang";
  const STORAGE_THEME = "portfolio_theme";

  const PILLAR_ICONS = {
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
  };

  function safeGetStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {}
  }

  let currentLang = safeGetStorage(STORAGE_LANG) || "fr";
  if (currentLang !== "fr" && currentLang !== "en") currentLang = "fr";

  let currentTheme = safeGetStorage(STORAGE_THEME) || "dark";
  if (currentTheme !== "dark" && currentTheme !== "light") currentTheme = "dark";

  let activeModalProject = null;
  let activeModalTab = "overview";
  let modalTriggerEl = null;
  let lightboxTriggerEl = null;
  let lightboxImages = [];
  let lightboxIndex = 0;
  let touchStartX = null;

  const selectedShotByProject = Object.create(null);

  let typingTimer = null;
  let copyEmailTimer = null;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const t = (val) => {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[currentLang] ?? val.fr ?? val.en ?? "";
  };

  const ui = (key) => data.ui[currentLang]?.[key] ?? data.ui.fr?.[key] ?? key;

  function announce(message) {
    const statusEl = document.getElementById("a11y-status");
    if (!statusEl) return;
    statusEl.textContent = "";
    window.requestAnimationFrame(() => {
      statusEl.textContent = message;
    });
  }

  function updateThemeButtonAria() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const label = ui(currentTheme === "dark" ? "aria.themeLight" : "aria.themeDark");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(currentTheme === "light"));
  }

  function updateLangButtonAria() {
    const btn = document.getElementById("lang-toggle");
    if (!btn) return;
    const label = ui(currentLang === "fr" ? "aria.langToEn" : "aria.langToFr");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function updateMenuButtonAria() {
    const mobileMenu = document.getElementById("mobile-menu");
    const menuToggle = document.getElementById("menu-toggle");
    if (!mobileMenu || !menuToggle) return;
    const isOpen = !mobileMenu.hidden;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", ui(isOpen ? "aria.menuClose" : "aria.menuOpen"));
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    safeSetStorage(STORAGE_THEME, theme);
    updateThemeButtonAria();
  }

  function startTypingLoop() {
    if (typingTimer) clearTimeout(typingTimer);
    const el = document.getElementById("typing-role");
    const srEl = document.getElementById("typing-sr-roles");
    const roles = data.profile.roles?.[currentLang] || [];
    if (srEl) srEl.textContent = roles.join(", ");
    if (!el || !roles.length) return;

    if (prefersReducedMotion()) {
      el.textContent = roles[0];
      return;
    }

    roleIndex = 0;
    charIndex = 0;
    isDeleting = false;
    tickTyping();
  }

  function tickTyping() {
    if (document.hidden) {
      typingTimer = setTimeout(tickTyping, 1200);
      return;
    }
    const el = document.getElementById("typing-role");
    const roles = data.profile.roles?.[currentLang] || [];
    if (!el || !roles.length) return;

    const target = roles[roleIndex % roles.length];
    if (!isDeleting) {
      charIndex++;
      el.textContent = target.slice(0, charIndex);
      if (charIndex >= target.length) {
        isDeleting = true;
        typingTimer = setTimeout(tickTyping, 2400);
        return;
      }
      typingTimer = setTimeout(tickTyping, 46);
    } else {
      charIndex--;
      el.textContent = target.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingTimer = setTimeout(tickTyping, 320);
        return;
      }
      typingTimer = setTimeout(tickTyping, 25);
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    safeSetStorage(STORAGE_LANG, lang);

    document.querySelectorAll(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = ui(el.dataset.i18n);
    });

    // Traduction des attributs ARIA / labels dynamiques
    updateThemeButtonAria();
    updateLangButtonAria();
    updateMenuButtonAria();
    document.getElementById("modal-close").setAttribute("aria-label", ui("aria.close"));
    document.getElementById("modal-tabs").setAttribute("aria-label", ui("aria.modalTabs"));
    document.getElementById("lightbox").setAttribute("aria-label", ui("aria.lightbox"));
    document.getElementById("lightbox-close").setAttribute("aria-label", ui("aria.close"));
    document.getElementById("lightbox-prev").setAttribute("aria-label", ui("aria.prev"));
    document.getElementById("lightbox-next").setAttribute("aria-label", ui("aria.next"));

    renderProfile();
    renderProjects();
    renderPillars();
    renderSkills();
    renderAbout();
    renderContact();
    startTypingLoop();

    if (activeModalProject && !document.getElementById("case-modal").hidden) {
      renderModal(activeModalProject, activeModalTab, false, true);
    }
    if (!document.getElementById("lightbox").hidden) {
      updateLightbox(false);
    }
  }

  function renderCvButtonHtml(activeClass = "btn-secondary", showPendingFallback = true) {
    const cvUrl = data.profile.cvUrl;
    if (cvUrl) {
      return `<a href="${escapeAttr(cvUrl)}" class="btn ${activeClass}" download target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg>
        <span>${escapeHtml(ui("btn.cvDownload"))}</span>
      </a>`;
    }
    if (!showPendingFallback) return "";
    return `<button type="button" class="btn btn-ghost is-pending" disabled title="${escapeAttr(ui("btn.cvSoon"))}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <span>${escapeHtml(ui("btn.cvSoon"))}</span>
    </button>`;
  }

  function renderProfile() {
    const p = data.profile;
    document.getElementById("brand-initials").textContent = p.initials;
    document.getElementById("brand-name").textContent = p.name;
    document.getElementById("emblem-code").textContent = `<${p.initials}/>`;
    document.getElementById("orbit-core-initials").textContent = p.initials;
    document.title = currentLang === "fr"
      ? `${p.name} — Développeur junior .NET, web & automatisation`
      : `${p.name} — Junior .NET, Web & Automation Developer`;

    document.getElementById("hero-hello").textContent = t(p.helloPrefix);

    document.getElementById("hero-availability").textContent = t(p.availability);

    const titleEl = document.getElementById("hero-title");
    const titleParts = p.heroTitle?.[currentLang] || p.heroTitle?.fr;
    if (titleParts && typeof titleParts === "object") {
      titleEl.textContent = "";
      titleEl.appendChild(document.createTextNode(titleParts.prefix || ""));
      const accentSpan = document.createElement("span");
      accentSpan.className = "gradient-text";
      accentSpan.textContent = titleParts.accent || "";
      titleEl.appendChild(accentSpan);
      titleEl.appendChild(document.createTextNode(titleParts.suffix || ""));
    }

    document.getElementById("hero-subtitle").textContent = t(p.heroSubtitle);

    const heroCvSlot = document.getElementById("hero-cv-slot");
    const heroCvHtml = renderCvButtonHtml("btn-secondary", false);
    heroCvSlot.innerHTML = heroCvHtml;
    heroCvSlot.hidden = !heroCvHtml;

    const ghBtn = document.getElementById("hero-github");
    if (p.githubUrl) {
      ghBtn.href = p.githubUrl;
      ghBtn.hidden = false;
    } else {
      ghBtn.hidden = true;
    }

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${p.name} — Portfolio.`;
  }

  function renderProjects() {
    const stack = document.getElementById("projects-grid");
    stack.innerHTML = "";
    let visualIdx = 0;

    data.projects.forEach((proj, projIndex) => {
      const projName = t(proj.name);

      if (proj.status === "upcoming" && !proj.caseStudy) {
        const upcomingStack = Array.isArray(proj.stack)
          ? proj.stack
          : (proj.stack?.[currentLang] || proj.stack?.fr || []);
        const strip = document.createElement("article");
        strip.className = "upcoming-strip";
        strip.innerHTML = `
          <div class="upcoming-strip-main">
            <div class="badge-row" style="margin-bottom:0.2rem">
              <span class="badge badge-dev">${escapeHtml(proj.version ? t(proj.version) : ui("project.upcomingLabel"))}</span>
              <span class="badge badge-muted">${escapeHtml(proj.year || "")}</span>
            </div>
            <h3 class="upcoming-strip-title">${escapeHtml(projName)}</h3>
            ${proj.why ? `<div class="project-why"><strong>${escapeHtml(ui("card.why"))}</strong><p>${escapeHtml(t(proj.why))}</p></div>` : ""}
            <p class="upcoming-strip-desc">${escapeHtml(t(proj.summary))}</p>
          </div>
          <div class="stack-tags" style="margin-bottom:0">
            ${upcomingStack.map((s) => `<span class="tag">${escapeHtml(t(s))}</span>`).join("")}
          </div>`;
        stack.appendChild(strip);
        return;
      }

      const isUpcoming = proj.status === "upcoming";
      const shots = proj.screenshots || [];
      const hasVisual = shots.length > 0;
      const isReversed = hasVisual && visualIdx % 2 === 1;
      visualIdx++;

      const activeIdx = Math.min(selectedShotByProject[proj.id] || 0, Math.max(0, shots.length - 1));
      const row = document.createElement("article");
      row.className = `feature-project${isReversed ? " reversed" : ""}${!hasVisual ? " no-visual" : ""}`;

      const activeShot = shots[activeIdx];
      const activeSrc = activeShot?.src || "";
      const activeCap = activeShot ? t(activeShot.caption) : projName;
      const stackItems = Array.isArray(proj.stack)
        ? proj.stack
        : (proj.stack?.[currentLang] || proj.stack?.fr || []);

      const isLcpImg = projIndex === 0;
      const mainImgAttrs = isLcpImg
        ? 'fetchpriority="high" decoding="async"'
        : 'loading="lazy" decoding="async"';

      row.innerHTML = `
        <div class="feature-content">
          <span class="feature-eyebrow">${escapeHtml(ui(isUpcoming ? "project.upcomingEyebrow" : "project.featuredLabel"))}</span>
          <div class="badge-row">
            <span class="badge ${isUpcoming ? "badge-dev" : "badge-green"}">${escapeHtml(t(proj.version))}</span>
            <span class="badge badge-muted">${escapeHtml(proj.year)}</span>
          </div>
          <h3 class="feature-title">${escapeHtml(projName)}</h3>

          ${
            proj.why
              ? `<div class="project-why"><strong>${escapeHtml(ui("card.why"))}</strong><p>${escapeHtml(t(proj.why))}</p></div>`
              : ""
          }
          <div class="feature-glass-box">
            <p>${escapeHtml(t(proj.summary))}</p>
            ${
              proj.kpis?.length
                ? `<div class="project-kpis">
                    ${proj.kpis
                      .map(
                        (k) => `
                      <div class="kpi-mini">
                        <strong>${escapeHtml(t(k.value))}</strong>
                        <span>${escapeHtml(t(k.label))}</span>
                      </div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
            ${
              proj.highlights?.[currentLang]?.length
                ? `<details class="project-details">
                    <summary>${escapeHtml(ui("card.highlights"))} (${proj.highlights[currentLang].length})</summary>
                    <ul class="project-highlights">
                      ${proj.highlights[currentLang].map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                    </ul>
                  </details>`
                : ""
            }
          </div>

          <div class="stack-tags">
            ${stackItems.map((s) => `<span class="tag">${escapeHtml(t(s))}</span>`).join("")}
          </div>

          <div class="project-actions">
            ${proj.caseStudy ? `<button type="button" class="btn btn-primary js-open-case">${escapeHtml(ui("btn.caseStudy"))}</button>` : ""}
            ${shots.length ? `<button type="button" class="btn btn-secondary js-open-gallery">${escapeHtml(ui("btn.gallery"))} (${shots.length})</button>` : ""}
            ${proj.demoUrl ? `<a class="btn btn-secondary" href="${escapeAttr(proj.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui("btn.demo"))}</a>` : proj.demoSoon ? `<button type="button" class="btn btn-secondary is-pending" disabled>${escapeHtml(ui("btn.demoSoon"))}</button>` : ""}
            ${proj.repoUrl ? `<a class="btn btn-ghost" href="${escapeAttr(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui("btn.source"))}</a>` : ""}
          </div>
        </div>
        ${
          hasVisual
            ? `<div class="feature-visual">
          <div class="visual-frame">
            <button type="button" class="visual-img-btn js-zoom-main" aria-label="${escapeAttr(`${ui("aria.zoomImage")} ${activeCap}`)}">
              <img class="project-main-img" src="${escapeAttr(activeSrc)}" alt="" data-index="${activeIdx}" ${mainImgAttrs} />
            </button>
            <div class="visual-caption-bar">
              <span class="js-caption-text" title="${escapeAttr(activeCap)}">${escapeHtml(activeCap)}</span>
              <span class="caption-hint"><span class="js-shot-counter">${activeIdx + 1}/${shots.length}</span> · ${escapeHtml(ui("caption.zoomHint"))} ↗</span>
            </div>
            ${
              shots.length > 1
                ? `<div class="project-thumbs" data-count="${shots.length}">
                    ${shots
                      .map(
                        (s, sIdx) => `
                      <button type="button" class="project-thumb ${sIdx === activeIdx ? "active" : ""}" data-idx="${sIdx}" aria-pressed="${sIdx === activeIdx}" aria-label="${escapeAttr(`${ui("aria.selectThumb")} ${sIdx + 1}/${shots.length} : ${t(s.caption)}`)}">
                        <img src="${escapeAttr(s.src)}" alt="" loading="lazy" decoding="async" />
                      </button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </div>`
            : ""
        }`;

      const mainImg = row.querySelector(".project-main-img");
      const zoomBtn = row.querySelector(".js-zoom-main");
      const captionEl = row.querySelector(".js-caption-text");
      const counterEl = row.querySelector(".js-shot-counter");
      const thumbBtns = row.querySelectorAll(".project-thumb");

      if (mainImg) {
        mainImg.addEventListener("error", () => {
          mainImg.alt = activeCap;
        });
      }

      thumbBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const sIdx = Number(btn.dataset.idx);
          selectedShotByProject[proj.id] = sIdx;
          const cap = t(shots[sIdx].caption);
          mainImg.src = shots[sIdx].src;
          mainImg.dataset.index = String(sIdx);
          zoomBtn.setAttribute("aria-label", `${ui("aria.zoomImage")} ${cap}`);
          if (captionEl) {
            captionEl.textContent = cap;
            captionEl.title = cap;
          }
          if (counterEl) {
            counterEl.textContent = `${sIdx + 1}/${shots.length}`;
          }
          thumbBtns.forEach((b) => {
            const isSel = b === btn;
            b.classList.toggle("active", isSel);
            b.setAttribute("aria-pressed", String(isSel));
          });
        });
      });

      if (zoomBtn && shots.length) {
        zoomBtn.addEventListener("click", () => {
          openLightbox(shots, Number(mainImg.dataset.index || 0));
        });
      }

      row.querySelector(".js-open-case")?.addEventListener("click", () => openModal(proj, "overview"));
      row.querySelector(".js-open-gallery")?.addEventListener("click", () => openModal(proj, "gallery"));

      stack.appendChild(row);
    });
  }

  function renderPillars() {
    const el = document.getElementById("pillars-grid");
    el.innerHTML = data.pillars
      .map((item) => {
        const iconSvg = PILLAR_ICONS[item.icon] || escapeHtml(item.icon || "");
        return `
      <article class="pillar-card">
        <div class="pillar-icon" aria-hidden="true">${iconSvg}</div>
        <div>
          <span class="pillar-num">${escapeHtml(item.num || "")}</span>
          <h3>${escapeHtml(t(item.title))}</h3>
          <p>${escapeHtml(t(item.desc))}</p>
        </div>
      </article>`;
      })
      .join("");
  }

  function renderSkills() {
    const orbitEl = document.getElementById("orbit-badges");
    orbitEl.innerHTML = (data.orbitBadges || [])
      .map((b) => `<span class="orbit-pill"><span class="orbit-dot" aria-hidden="true"></span>${escapeHtml(t(b))}</span>`)
      .join("");

    const el = document.getElementById("skills-grid");
    el.innerHTML = data.skills
      .map(
        (grp) => `
      <article class="skill-group">
        <h3>${escapeHtml(t(grp.category))}</h3>
        <div class="skill-list">
          ${grp.items.map((item) => `<span class="tag">${escapeHtml(t(item))}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderAbout() {
    const ab = data.about;
    if (!ab) return;
    document.getElementById("about-bio").textContent = t(ab.bio);
    document.getElementById("about-meta").innerHTML = (ab.meta || [])
      .map(
        (m) => `
      <div class="about-meta-row">
        <span>${escapeHtml(t(m.label))}</span>
        <strong>${escapeHtml(t(m.value))}</strong>
      </div>`
      )
      .join("");
    document.getElementById("about-cv-slot").innerHTML = renderCvButtonHtml("btn-primary", true);

    const timelineHtml = (items) => (items || [])
      .map(
        (item) => `
      <li class="timeline-item">
        <span class="timeline-period">${escapeHtml(t(item.period))}</span>
        <h4>${escapeHtml(t(item.title))}</h4>
        <p>${escapeHtml(t(item.desc))}</p>
      </li>`
      )
      .join("");
    document.getElementById("diplomas-list").innerHTML = timelineHtml(ab.diplomas);
    document.getElementById("timeline-list").innerHTML = timelineHtml(ab.timeline);
  }

  function renderContact() {
    const p = data.profile;
    const copyBtn = document.getElementById("copy-email-btn");
    copyBtn.classList.remove("is-copied");
    document.getElementById("copy-email-label").textContent = ui("btn.copyEmail");

    const emailLink = document.getElementById("contact-email-text");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    const linksEl = document.getElementById("contact-links");
    const links = [];
    if (p.githubUrl) links.push({ label: "GitHub ↗", href: p.githubUrl });
    if (p.linkedinUrl) links.push({ label: "LinkedIn ↗", href: p.linkedinUrl });
    links.push({ label: "Email ↗", href: `mailto:${p.email}` });

    linksEl.innerHTML = links
      .map((l) => `<a class="btn btn-secondary" href="${escapeAttr(l.href)}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(l.label)}</a>`)
      .join("");
  }

  // Modal Case Study & Background Inertness
  function syncOverlayState() {
    const modalOpen = !document.getElementById("case-modal").hidden;
    const lbOpen = !document.getElementById("lightbox").hidden;
    const anyOpen = modalOpen || lbOpen;
    document.body.style.overflow = anyOpen ? "hidden" : "";
    ["site-header", "main-content", "site-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.inert = anyOpen;
    });
  }

  function trapFocus(container, event) {
    if (event.key !== "Tab") return;
    const focusables = Array.from(
      container.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openModal(project, tab = "overview") {
    modalTriggerEl = document.activeElement;
    activeModalProject = project;
    activeModalTab = tab;
    renderModal(project, tab, false, true);
    document.getElementById("case-modal").hidden = false;
    syncOverlayState();
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    document.getElementById("case-modal").hidden = true;
    syncOverlayState();
    if (modalTriggerEl && typeof modalTriggerEl.focus === "function") modalTriggerEl.focus();
  }

  function renderModal(project, tab, focusActiveTab = false, rebuildTabs = false) {
    const cs = project.caseStudy || {};
    const shots = project.screenshots || [];
    const tabs = [];
    if (cs.problem || cs.solution) tabs.push({ id: "overview", label: ui("tab.overview") });
    if (cs.architecture) tabs.push({ id: "architecture", label: ui("tab.architecture") });
    if (cs.security) tabs.push({ id: "security", label: ui("tab.security") });
    if (shots.length) tabs.push({ id: "gallery", label: `${ui("tab.gallery")} (${shots.length})` });

    if (!tabs.some((tb) => tb.id === tab) && tabs.length) tab = tabs[0].id;
    activeModalTab = tab;

    document.getElementById("modal-badges").innerHTML = `
      <span class="badge ${project.status === "upcoming" ? "badge-dev" : "badge-green"}">${escapeHtml(t(project.version))}</span>
      ${project.status === "upcoming" ? `<span class="badge badge-muted">${escapeHtml(ui("project.upcomingLabel"))}</span>` : ""}
      <span class="badge badge-muted">${escapeHtml(project.year)}</span>`;
    document.getElementById("modal-title").textContent = t(project.name);
    document.getElementById("modal-tagline").textContent = t(project.tagline);

    const tabsEl = document.getElementById("modal-tabs");
    const needsBuild = rebuildTabs || tabsEl.dataset.projectId !== project.id || !tabsEl.children.length;

    if (needsBuild) {
      tabsEl.dataset.projectId = project.id;
      tabsEl.innerHTML = tabs
        .map(
          (tb) =>
            `<button type="button" id="tab-${tb.id}" class="tab-btn ${tb.id === tab ? "active" : ""}" data-tab="${tb.id}" role="tab" aria-controls="modal-body" aria-selected="${tb.id === tab}" tabindex="${tb.id === tab ? "0" : "-1"}">${escapeHtml(tb.label)}</button>`
        )
        .join("");

      const tabBtns = Array.from(tabsEl.querySelectorAll(".tab-btn"));
      tabBtns.forEach((btn, idx) => {
        btn.addEventListener("click", () => renderModal(project, btn.dataset.tab, true, false));
        btn.addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length;
            renderModal(project, tabBtns[nextIdx].dataset.tab, true, false);
          } else if (e.key === "Home") {
            e.preventDefault();
            renderModal(project, tabBtns[0].dataset.tab, true, false);
          } else if (e.key === "End") {
            e.preventDefault();
            renderModal(project, tabBtns[tabBtns.length - 1].dataset.tab, true, false);
          }
        });
      });
    } else {
      tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
        const isSel = btn.dataset.tab === tab;
        btn.classList.toggle("active", isSel);
        btn.setAttribute("aria-selected", String(isSel));
        btn.setAttribute("tabindex", isSel ? "0" : "-1");
      });
    }

    if (focusActiveTab) {
      tabsEl.querySelector(`#tab-${tab}`)?.focus();
    }

    const bodyEl = document.getElementById("modal-body");
    bodyEl.setAttribute("aria-labelledby", `tab-${tab}`);
    bodyEl.scrollTop = 0;

    if (tab === "overview") {
      bodyEl.innerHTML = `
        <div class="case-block">
          <h4>${currentLang === "fr" ? "Le problème" : "The problem"}</h4>
          <p>${escapeHtml(t(cs.problem))}</p>
        </div>
        <div class="case-block">
          <h4>${currentLang === "fr" ? "La solution conçue" : "The engineered solution"}</h4>
          <p>${escapeHtml(t(cs.solution))}</p>
        </div>
        <div class="case-block">
          <h4>${currentLang === "fr" ? "Points forts" : "Key highlights"}</h4>
          <ul class="case-list">
            ${(project.highlights?.[currentLang] || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>`;
    } else if (tab === "architecture") {
      bodyEl.innerHTML = `
        <div class="case-block">
          <h4>${currentLang === "fr" ? "Choix d'architecture & performance" : "Architecture & performance decisions"}</h4>
          <ul class="case-list">
            ${(cs.architecture?.[currentLang] || []).map((line) => `<li>${formatInlineCode(line)}</li>`).join("")}
          </ul>
        </div>`;
    } else if (tab === "security") {
      bodyEl.innerHTML = `
        <div class="case-block">
          <h4>${currentLang === "fr" ? "Sécurité, durcissement & tests automatisés" : "Security hardening & automated testing"}</h4>
          <ul class="case-list">
            ${(cs.security?.[currentLang] || []).map((line) => `<li>${formatInlineCode(line)}</li>`).join("")}
          </ul>
        </div>`;
    } else if (tab === "gallery") {
      bodyEl.innerHTML = `
        <div class="gallery-grid">
          ${shots
            .map(
              (s, idx) => `
            <figure class="gallery-item">
              <button type="button" class="gallery-btn" data-idx="${idx}" aria-label="${escapeAttr(`${ui("aria.zoomImage")} ${t(s.caption)}`)}">
                <img src="${escapeAttr(s.src)}" alt="" loading="lazy" decoding="async" />
              </button>
              <figcaption>${escapeHtml(t(s.caption))}</figcaption>
            </figure>`
            )
            .join("")}
        </div>`;

      bodyEl.querySelectorAll(".gallery-btn").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(shots, Number(btn.dataset.idx)));
      });
    }
  }

  // Lightbox
  function openLightbox(images, index) {
    lightboxTriggerEl = document.activeElement;
    lightboxImages = images;
    lightboxIndex = index;
    updateLightbox(true);
    document.getElementById("lightbox").hidden = false;
    syncOverlayState();
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
    syncOverlayState();
    if (lightboxTriggerEl && typeof lightboxTriggerEl.focus === "function") {
      lightboxTriggerEl.focus();
    }
  }

  function updateLightbox(shouldAnnounce = true) {
    const item = lightboxImages[lightboxIndex];
    if (!item) return;
    const cap = t(item.caption);
    const label = `${lightboxIndex + 1} / ${lightboxImages.length} — ${cap}`;
    const imgEl = document.getElementById("lightbox-img");
    imgEl.src = item.src;
    imgEl.alt = cap;
    document.getElementById("lightbox-caption").textContent = label;
    if (shouldAnnounce) announce(label);
  }

  function stepLightbox(delta) {
    if (!lightboxImages.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
    updateLightbox(true);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replaceAll("'", "&#39;");
  }

  function formatInlineCode(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  // Scroll-Spy navigation active state
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll("#nav-links a[data-section]"));
    if (!navLinks.length || typeof IntersectionObserver === "undefined") return;

    const setActive = (id) => {
      navLinks.forEach((a) => {
        const match = a.dataset.section === id;
        a.classList.toggle("active", match);
        if (match) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
    };

    const sections = ["projects", "approach", "skills", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 180) setActive("top");
      },
      { passive: true }
    );
  }

  // Mobile Menu
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!mobileMenu.hidden) {
      mobileMenu.hidden = true;
      updateMenuButtonAria();
    }
  }

  menuToggle.addEventListener("click", () => {
    mobileMenu.hidden = !mobileMenu.hidden;
    updateMenuButtonAria();
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMobileMenu);
  });
  document.addEventListener("click", (e) => {
    if (!mobileMenu.hidden && siteHeader && !siteHeader.contains(e.target)) {
      closeMobileMenu();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMobileMenu();
  });

  // Smooth scroll to top + focus management
  document.querySelectorAll(".js-scroll-top, .brand").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
  });

  // Global controls
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLang(currentLang === "fr" ? "en" : "fr");
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = data.profile.email;
    const btn = document.getElementById("copy-email-btn");
    const labelEl = document.getElementById("copy-email-label");
    if (copyEmailTimer) clearTimeout(copyEmailTimer);
    try {
      await navigator.clipboard.writeText(email);
      const okMsg = ui("btn.copied");
      labelEl.textContent = okMsg;
      btn.classList.add("is-copied");
      announce(okMsg);
    } catch {
      const failMsg = ui("btn.copyFail");
      labelEl.textContent = failMsg;
      btn.classList.remove("is-copied");
      announce(failMsg);
    }
    copyEmailTimer = setTimeout(() => {
      labelEl.textContent = ui("btn.copyEmail");
      btn.classList.remove("is-copied");
      copyEmailTimer = null;
    }, 2200);
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("case-modal").addEventListener("click", (e) => {
    if (e.target.id === "case-modal") closeModal();
  });

  const lightboxEl = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightboxEl.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  // Swipe tactile gauche/droite dans la Lightbox
  lightboxEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches?.[0]?.clientX ?? null;
    },
    { passive: true }
  );
  lightboxEl.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null) return;
      const dx = (e.changedTouches?.[0]?.clientX ?? touchStartX) - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) >= 48) {
        stepLightbox(dx > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("case-modal");
    if (!lightboxEl.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "Tab") trapFocus(lightboxEl, e);
    } else if (!modal.hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") trapFocus(modal, e);
    } else if (!mobileMenu.hidden && e.key === "Escape") {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  function initScrollReveal() {
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) return;

    const cleanupReveal = (el) => {
      el.classList.remove("reveal", "is-visible");
      el.style.transitionDelay = "";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          el.classList.add("is-visible");

          const delayMs = parseFloat(el.style.transitionDelay) || 0;
          let cleaned = false;
          const finish = () => {
            if (cleaned) return;
            cleaned = true;
            cleanupReveal(el);
          };

          // Une fois l'apparition terminée, on rend la case à son CSS d'origine
          el.addEventListener("transitionend", function nettoyer(e) {
            if (e.target !== el || e.propertyName !== "transform") return;
            el.removeEventListener("transitionend", nettoyer);
            finish();
          });

          // Filet de sécurité si transitionend ne se déclenche pas (onglet inactif, ancre rapide…)
          window.setTimeout(finish, 900 + delayMs);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    document
      .querySelectorAll(
        ".feature-project, .upcoming-strip, .pillar-card, .skill-group, .timeline-item, .contact-card"
      )
      .forEach((el, i) => {
        el.classList.add("reveal");
        el.style.transitionDelay = `${(i % 4) * 90}ms`;
        observer.observe(el);
      });
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
  initScrollSpy();
  initScrollReveal();
})();
