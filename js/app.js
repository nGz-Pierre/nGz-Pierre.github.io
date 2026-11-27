(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const STORAGE_LANG = "portfolio_lang";
  const STORAGE_THEME = "portfolio_theme";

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

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    safeSetStorage(STORAGE_THEME, theme);
  }

  function startTypingLoop() {
    if (typingTimer) clearTimeout(typingTimer);
    const el = document.getElementById("typing-role");
    const roles = data.profile.roles?.[currentLang] || [];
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
    const el = document.getElementById("typing-role");
    const roles = data.profile.roles?.[currentLang] || [];
    if (!el || !roles.length) return;

    const target = roles[roleIndex % roles.length];
    if (!isDeleting) {
      charIndex++;
      el.textContent = target.slice(0, charIndex);
      if (charIndex >= target.length) {
        isDeleting = true;
        typingTimer = setTimeout(tickTyping, 2200);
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
    document.getElementById("theme-toggle").setAttribute("aria-label", ui("aria.theme"));
    document.getElementById("theme-toggle").setAttribute("title", ui("aria.theme"));
    document.getElementById("menu-toggle").setAttribute("aria-label", ui("aria.menu"));
    document.getElementById("modal-close").setAttribute("aria-label", ui("aria.close"));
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
      renderModal(activeModalProject, activeModalTab);
    }
  }

  function renderCvButtonHtml(activeClass = "btn-secondary") {
    const cvUrl = data.profile.cvUrl;
    if (cvUrl) {
      return `<a href="${escapeAttr(cvUrl)}" class="btn ${activeClass}" download target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg>
        <span>${escapeHtml(ui("btn.cvDownload"))}</span>
      </a>`;
    }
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
      ? `${p.name} — Développeur Logiciel & Applications`
      : `${p.name} — Software & Application Developer`;

    document.getElementById("hero-hello").innerHTML = t(p.hello);
    document.getElementById("hero-availability").textContent = t(p.availability);
    document.getElementById("hero-title").innerHTML = t(p.heroTitle);
    document.getElementById("hero-subtitle").textContent = t(p.heroSubtitle);
    document.getElementById("hero-cv-slot").innerHTML = renderCvButtonHtml("btn-secondary");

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
    let shippedIdx = 0;

    data.projects.forEach((proj) => {
      const projName = t(proj.name);

      if (proj.status === "upcoming") {
        const upcomingStack = Array.isArray(proj.stack)
          ? proj.stack
          : (proj.stack?.[currentLang] || proj.stack?.fr || []);
        const strip = document.createElement("article");
        strip.className = "upcoming-strip";
        strip.innerHTML = `
          <div class="upcoming-strip-main">
            <div class="badge-row" style="margin-bottom:0.2rem">
              <span class="badge">${escapeHtml(ui("project.upcomingLabel"))}</span>
              <span class="badge badge-muted">${escapeHtml(proj.year || "")}</span>
            </div>
            <h3 class="upcoming-strip-title">${escapeHtml(projName)}</h3>
            <p class="upcoming-strip-desc">${escapeHtml(t(proj.summary))}</p>
          </div>
          <div class="stack-tags" style="margin-bottom:0">
            ${upcomingStack.map((s) => `<span class="tag">${escapeHtml(t(s))}</span>`).join("")}
          </div>`;
        stack.appendChild(strip);
        return;
      }

      const isReversed = shippedIdx % 2 === 1;
      shippedIdx++;
      const row = document.createElement("article");
      row.className = `feature-project${isReversed ? " reversed" : ""}`;

      const shots = proj.screenshots || [];
      const firstSrc = shots[0]?.src || "";
      const firstCap = shots[0] ? t(shots[0].caption) : projName;

      row.innerHTML = `
        <div class="feature-content">
          <span class="feature-eyebrow">${escapeHtml(ui("project.featuredLabel"))}</span>
          <div class="badge-row">
            <span class="badge badge-green">${escapeHtml(proj.version)}</span>
            <span class="badge">${escapeHtml(proj.year)}</span>
          </div>
          <h3 class="feature-title">${escapeHtml(projName)}</h3>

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
            <ul class="project-highlights">
              ${(proj.highlights?.[currentLang] || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>

          <div class="stack-tags">
            ${(proj.stack || []).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
          </div>

          <div class="project-actions">
            ${proj.caseStudy ? `<button type="button" class="btn btn-primary js-open-case">${escapeHtml(ui("btn.caseStudy"))}</button>` : ""}
            ${shots.length ? `<button type="button" class="btn btn-secondary js-open-gallery">${escapeHtml(ui("btn.gallery"))} (${shots.length})</button>` : ""}
            ${proj.repoUrl ? `<a class="btn btn-ghost" href="${escapeAttr(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui("btn.source"))}</a>` : ""}
          </div>
        </div>

        <div class="feature-visual">
          <div class="visual-frame">
            <button type="button" class="visual-img-btn js-zoom-main" aria-label="${escapeAttr(firstCap)}">
              <img class="project-main-img" src="${escapeAttr(firstSrc)}" alt="${escapeAttr(firstCap)}" data-index="0" />
            </button>
            <div class="visual-caption-bar">
              <span class="js-caption-text" title="${escapeAttr(firstCap)}">${escapeHtml(firstCap)}</span>
              <span class="caption-hint">${escapeHtml(ui("caption.zoomHint"))} ↗</span>
            </div>
            ${
              shots.length > 1
                ? `<div class="project-thumbs">
                    ${shots
                      .map(
                        (s, sIdx) => `
                      <button type="button" class="project-thumb ${sIdx === 0 ? "active" : ""}" data-idx="${sIdx}" aria-label="${escapeAttr(t(s.caption))}">
                        <img src="${escapeAttr(s.src)}" alt="${escapeAttr(t(s.caption))}" loading="lazy" />
                      </button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </div>`;

      const mainImg = row.querySelector(".project-main-img");
      const zoomBtn = row.querySelector(".js-zoom-main");
      const captionEl = row.querySelector(".js-caption-text");
      const thumbBtns = row.querySelectorAll(".project-thumb");

      thumbBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const sIdx = Number(btn.dataset.idx);
          const cap = t(shots[sIdx].caption);
          mainImg.src = shots[sIdx].src;
          mainImg.alt = cap;
          mainImg.dataset.index = String(sIdx);
          zoomBtn.setAttribute("aria-label", cap);
          if (captionEl) {
            captionEl.textContent = cap;
            captionEl.title = cap;
          }
          thumbBtns.forEach((b) => b.classList.toggle("active", b === btn));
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
      .map(
        (item) => `
      <article class="pillar-card">
        <div class="pillar-icon" aria-hidden="true">${item.icon}</div>
        <div>
          <span class="pillar-num">${escapeHtml(item.num || "")}</span>
          <h3>${escapeHtml(t(item.title))}</h3>
          <p>${escapeHtml(t(item.desc))}</p>
        </div>
      </article>`
      )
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
    document.getElementById("about-cv-slot").innerHTML = renderCvButtonHtml("btn-primary");

    document.getElementById("timeline-list").innerHTML = (ab.timeline || [])
      .map(
        (item) => `
      <li class="timeline-item">
        <span class="timeline-period">${escapeHtml(t(item.period))}</span>
        <h4>${escapeHtml(t(item.title))}</h4>
        <p>${escapeHtml(t(item.desc))}</p>
      </li>`
      )
      .join("");
  }

  function renderContact() {
    const p = data.profile;
    document.getElementById("copy-email-label").textContent = ui("btn.copyEmail");
    document.getElementById("contact-email-text").textContent = p.email;

    const linksEl = document.getElementById("contact-links");
    const links = [];
    if (p.githubUrl) links.push({ label: "GitHub ↗", href: p.githubUrl });
    if (p.linkedinUrl) links.push({ label: "LinkedIn ↗", href: p.linkedinUrl });
    links.push({ label: "Email ↗", href: `mailto:${p.email}` });

    linksEl.innerHTML = links
      .map((l) => `<a class="btn btn-secondary" href="${escapeAttr(l.href)}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(l.label)}</a>`)
      .join("");
  }

  // Modal Case Study
  function syncBodyScroll() {
    const modalOpen = !document.getElementById("case-modal").hidden;
    const lbOpen = !document.getElementById("lightbox").hidden;
    document.body.style.overflow = modalOpen || lbOpen ? "hidden" : "";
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
    renderModal(project, tab);
    document.getElementById("case-modal").hidden = false;
    syncBodyScroll();
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    document.getElementById("case-modal").hidden = true;
    syncBodyScroll();
    if (modalTriggerEl && typeof modalTriggerEl.focus === "function") modalTriggerEl.focus();
  }

  function renderModal(project, tab, focusActiveTab = false) {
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
      <span class="badge badge-green">${escapeHtml(project.version)}</span>
      <span class="badge">${escapeHtml(project.year)}</span>`;
    document.getElementById("modal-title").textContent = t(project.name);
    document.getElementById("modal-tagline").textContent = t(project.tagline);

    const tabsEl = document.getElementById("modal-tabs");
    tabsEl.innerHTML = tabs
      .map(
        (tb) =>
          `<button type="button" id="tab-${tb.id}" class="tab-btn ${tb.id === tab ? "active" : ""}" data-tab="${tb.id}" role="tab" aria-selected="${tb.id === tab}" tabindex="${tb.id === tab ? "0" : "-1"}">${escapeHtml(tb.label)}</button>`
      )
      .join("");

    const tabBtns = Array.from(tabsEl.querySelectorAll(".tab-btn"));
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => renderModal(project, btn.dataset.tab));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length;
          renderModal(project, tabBtns[nextIdx].dataset.tab, true);
        }
      });
    });

    if (focusActiveTab) {
      tabsEl.querySelector(`#tab-${tab}`)?.focus();
    }

    const bodyEl = document.getElementById("modal-body");
    bodyEl.setAttribute("aria-labelledby", `tab-${tab}`);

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
              <button type="button" class="gallery-btn" data-idx="${idx}" aria-label="${escapeAttr(t(s.caption))}">
                <img src="${escapeAttr(s.src)}" alt="${escapeAttr(t(s.caption))}" loading="lazy" />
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
    updateLightbox();
    document.getElementById("lightbox").hidden = false;
    syncBodyScroll();
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
    syncBodyScroll();
    if (lightboxTriggerEl && typeof lightboxTriggerEl.focus === "function") {
      lightboxTriggerEl.focus();
    }
  }

  function updateLightbox() {
    const item = lightboxImages[lightboxIndex];
    if (!item) return;
    document.getElementById("lightbox-img").src = item.src;
    document.getElementById("lightbox-img").alt = t(item.caption);
    document.getElementById("lightbox-caption").textContent = `${lightboxIndex + 1} / ${lightboxImages.length} — ${t(item.caption)}`;
  }

  function stepLightbox(delta) {
    if (!lightboxImages.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
    updateLightbox();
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

  // Mobile Menu
  const siteHeader = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!mobileMenu.hidden) {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  menuToggle.addEventListener("click", () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    menuToggle.setAttribute("aria-expanded", String(opening));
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

  // Smooth scroll to top
  document.querySelectorAll(".js-scroll-top, .brand").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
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
    const labelEl = document.getElementById("copy-email-label");
    if (copyEmailTimer) clearTimeout(copyEmailTimer);
    try {
      await navigator.clipboard.writeText(email);
      labelEl.textContent = ui("btn.copied");
    } catch {
      labelEl.textContent = ui("btn.copyFail");
    }
    copyEmailTimer = setTimeout(() => {
      labelEl.textContent = ui("btn.copyEmail");
      copyEmailTimer = null;
    }, 2200);
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("case-modal").addEventListener("click", (e) => {
    if (e.target.id === "case-modal") closeModal();
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    const modal = document.getElementById("case-modal");
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "Tab") trapFocus(lb, e);
    } else if (!modal.hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") trapFocus(modal, e);
    } else if (!mobileMenu.hidden && e.key === "Escape") {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  applyTheme(currentTheme);
  applyLang(currentLang);
})();
