/* ==========================================================================
   Reza Darooei Portfolio — Interactive Engine
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA || {};
  let loadedBlogPosts = Array.isArray(DATA.blogPosts) ? [...DATA.blogPosts] : [];

  // --------------------------------------------------------------------------
  // Lightweight Markdown -> Safe HTML renderer (for Blog & Studio)
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInlineMarkdown(text) {
    let html = escapeHtml(text);
    // Images ![alt](url)
    html = html.replace(
      /!\[([^\]]*)\]\((https?:\/\/[^\s)]+|img\/[^\s)]+)\)/g,
      '<img src="$2" alt="$1" loading="lazy">'
    );
    // Links [text](url)
    html = html.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
    // Inline code
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold & Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return html;
  }

  function renderMarkdown(md) {
    if (!md) return "";
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;

    function closeList() {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (line.startsWith("### ")) {
        closeList();
        out.push(`<h4>${renderInlineMarkdown(line.slice(4))}</h4>`);
      } else if (line.startsWith("## ")) {
        closeList();
        out.push(`<h4>${renderInlineMarkdown(line.slice(3))}</h4>`);
      } else if (line.startsWith("# ")) {
        closeList();
        out.push(`<h4>${renderInlineMarkdown(line.slice(2))}</h4>`);
      } else if (line.startsWith("> ")) {
        closeList();
        out.push(`<div class="article-callout">${renderInlineMarkdown(line.slice(2))}</div>`);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        out.push(`<li>${renderInlineMarkdown(line.slice(2))}</li>`);
      } else {
        closeList();
        out.push(`<p>${renderInlineMarkdown(line)}</p>`);
      }
    }
    closeList();
    return out.join("\n");
  }

  window.renderPortfolioMarkdown = renderMarkdown;

  // --------------------------------------------------------------------------
  // 1. Theme Toggle (Light / Dark with localStorage persistence)
  // --------------------------------------------------------------------------
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("rd-theme", theme);
    if (themeToggle) {
      themeToggle.innerHTML =
        theme === "dark"
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const savedTheme =
    localStorage.getItem("rd-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // --------------------------------------------------------------------------
  // 2. Toast Notifications
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Unable to copy automatically.");
    }
    document.body.removeChild(ta);
  }

  // --------------------------------------------------------------------------
  // 3. Navbar Scroll State, Scroll Progress Bar, Mobile Menu & Scroll-Spy
  // --------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scroll-progress");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinksEl = document.getElementById("nav-links");
  const navAnchors = Array.from(document.querySelectorAll('#nav-links a[href^="#"]'));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 40);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    }

    let currentId = "home";
    for (const sec of observedSections) {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    }
    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (mobileMenuBtn && navLinksEl) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinksEl.classList.toggle("open");
      mobileMenuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    navLinksEl.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksEl.classList.remove("open");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. Interactive Hero Typewriter
  // --------------------------------------------------------------------------
  const typeEl = document.getElementById("hero-typewriter");
  if (typeEl) {
    const words = [
      "Biomedical AI Researcher",
      "Postdoctoral Fellow @ University of Bern",
      "VR & Serious Games Architect",
      "Medical Image Analysis Specialist",
      "Digital Health Entrepreneur"
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = words[wordIdx % words.length];
      if (deleting) {
        charIdx--;
      } else {
        charIdx++;
      }
      typeEl.textContent = current.substring(0, charIdx);

      let delay = deleting ? 38 : 68;
      if (!deleting && charIdx === current.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx++;
        delay = 360;
      }
      setTimeout(tick, delay);
    }
    tick();
  }

  // --------------------------------------------------------------------------
  // 5. Interactive Neural-Mesh Canvas Background (Hero)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("neural-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function resizeCanvas() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(58, Math.max(24, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.4,
        gold: Math.random() > 0.72
      }));
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const heroEl = document.getElementById("home");
    if (heroEl) {
      heroEl.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      heroEl.addEventListener("mouseleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    function drawMesh() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160 && mdist > 0) {
          n.x += (mdx / mdist) * 0.35;
          n.y += (mdy / mdist) * 0.35;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.28;
            ctx.strokeStyle =
              n.gold || m.gold
                ? `rgba(245, 158, 11, ${alpha})`
                : `rgba(96, 165, 250, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.gold ? "rgba(251, 191, 36, 0.85)" : "rgba(147, 197, 253, 0.8)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawMesh);
    }
    drawMesh();
  }

  // --------------------------------------------------------------------------
  // 6. Scroll Reveal & Animated Counters
  // --------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = parseInt(el.dataset.counter, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // --------------------------------------------------------------------------
  // 7. Experience & Education Timeline Filter
  // --------------------------------------------------------------------------
  const timelineBtns = document.querySelectorAll("[data-timeline-filter]");
  const timelineItems = document.querySelectorAll(".timeline-item");

  timelineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.timelineFilter;
      timelineBtns.forEach((b) => b.classList.toggle("active", b === btn));
      timelineItems.forEach((item) => {
        const show = filter === "all" || item.dataset.type === filter;
        item.style.display = show ? "" : "none";
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. Interactive Skills Tabs
  // --------------------------------------------------------------------------
  const skillsGrid = document.getElementById("skills-grid");
  const skillBtns = document.querySelectorAll("[data-skill-cat]");

  function renderSkills(category) {
    if (!skillsGrid || !DATA.skills) return;
    const list = DATA.skills[category] || [];
    skillsGrid.innerHTML = list
      .map(
        (s) => `
        <div class="skill-card">
          <div class="skill-head">
            <span>${s.name}</span>
            <span class="skill-level">${s.level}</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" data-pct="${s.pct}"></div>
          </div>
        </div>
      `
      )
      .join("");

    requestAnimationFrame(() => {
      skillsGrid.querySelectorAll(".skill-fill").forEach((bar) => {
        bar.style.width = bar.dataset.pct + "%";
      });
    });
  }

  skillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderSkills(btn.dataset.skillCat);
    });
  });
  renderSkills("data-science");

  // --------------------------------------------------------------------------
  // 9. Projects Filter + Interactive Detail Modal (with Dates & YouTube)
  // --------------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  const projectFilterBtns = document.querySelectorAll("[data-project-filter]");

  function renderProjects(filter) {
    if (!projectsGrid || !DATA.projects) return;
    const items =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) =>
            Array.isArray(p.categories) ? p.categories.includes(filter) : p.category === filter
          );

    projectsGrid.innerHTML = items
      .map((p) => {
        const media = p.image
          ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy">`
          : `<div class="project-thumb-placeholder">
               <i class="fas ${p.icon || "fa-cube"}"></i>
               <strong>${p.categoryLabel}</strong>
             </div>`;
        const dateBadge = p.date
          ? `<span class="project-date-badge">${escapeHtml(p.date)}</span>`
          : "";
        return `
          <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Open details for ${escapeHtml(p.title)}">
            <div class="project-thumb">
              ${media}
              <span class="project-cat-badge">${p.categoryLabel}</span>
              ${dateBadge}
            </div>
            <div class="project-body">
              <h3>${p.title}</h3>
              <p>${p.shortDesc}</p>
              <div class="project-footer">
                <span>${p.youtubeId ? "Watch Demo" : "Inspect Project"}</span>
                <i class="fas ${p.youtubeId ? "fa-play-circle" : "fa-arrow-right"}"></i>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects(btn.dataset.projectFilter);
    });
  });
  renderProjects("all");

  // --------------------------------------------------------------------------
  // 10. Publications Search, Topic Filter & BibTeX Copy
  // --------------------------------------------------------------------------
  const pubList = document.getElementById("pub-list");
  const pubSearch = document.getElementById("pub-search");
  const pubFilterBtns = document.querySelectorAll("[data-pub-filter]");
  let currentPubFilter = "all";

  function renderPublications() {
    if (!pubList || !DATA.publications) return;
    const q = (pubSearch ? pubSearch.value : "").trim().toLowerCase();
    const filtered = DATA.publications.filter((p) => {
      const matchTopic = currentPubFilter === "all" || p.topic === currentPubFilter;
      const haystack = `${p.title} ${p.venue} ${p.year} ${p.authors}`.toLowerCase();
      return matchTopic && (!q || haystack.includes(q));
    });

    if (!filtered.length) {
      pubList.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:2rem 0;">No publications match your search.</p>`;
      return;
    }

    pubList.innerHTML = filtered
      .map(
        (p, idx) => `
        <article class="pub-card">
          <div class="pub-top">
            <span class="pub-year">${p.year}</span>
            <span class="pub-venue">${p.venue}</span>
          </div>
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${p.authors}</p>
          <div class="pub-actions">
            <a class="pub-btn" href="${p.url}" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-external-link-alt"></i> ${p.linkLabel}
            </a>
            <button type="button" class="pub-btn" data-copy-bibtex="${idx}" data-bib-title="${p.title.replace(/"/g, "&quot;")}">
              <i class="fas fa-quote-right"></i> Copy BibTeX
            </button>
          </div>
        </article>
      `
      )
      .join("");

    pubList.querySelectorAll("[data-copy-bibtex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const title = btn.dataset.bibTitle;
        const paper = DATA.publications.find((x) => x.title === title);
        if (paper) {
          copyText(paper.bibtex, "BibTeX citation copied!");
          btn.classList.add("copied");
          btn.innerHTML = '<i class="fas fa-check"></i> Copied';
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.innerHTML = '<i class="fas fa-quote-right"></i> Copy BibTeX';
          }, 1800);
        }
      });
    });
  }

  pubFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPubFilter = btn.dataset.pubFilter;
      pubFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderPublications();
    });
  });

  if (pubSearch) {
    pubSearch.addEventListener("input", renderPublications);
  }
  renderPublications();

  // --------------------------------------------------------------------------
  // 11. Dynamic Blog Loader (posts/posts.json) + Filters + Reader Modal
  // --------------------------------------------------------------------------
  const blogGrid = document.getElementById("blog-grid");
  const blogSearch = document.getElementById("blog-search");
  const blogFiltersWrap = document.getElementById("blog-filters");
  let currentBlogFilter = "all";

  function rebuildBlogFilters() {
    if (!blogFiltersWrap) return;
    const cats = Array.from(
      new Set(loadedBlogPosts.map((p) => p.category).filter(Boolean))
    );
    const buttons = [
      `<button type="button" class="filter-btn ${currentBlogFilter === "all" ? "active" : ""}" data-blog-filter="all">All Articles (${loadedBlogPosts.length})</button>`,
      ...cats.map(
        (c) =>
          `<button type="button" class="filter-btn ${currentBlogFilter === c ? "active" : ""}" data-blog-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
      )
    ];
    blogFiltersWrap.innerHTML = buttons.join("");
    blogFiltersWrap.querySelectorAll("[data-blog-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBlogFilter = btn.dataset.blogFilter;
        blogFiltersWrap
          .querySelectorAll("[data-blog-filter]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderBlog();
      });
    });
  }

  function renderBlog() {
    if (!blogGrid) return;
    const q = (blogSearch ? blogSearch.value : "").trim().toLowerCase();
    const filtered = loadedBlogPosts.filter((post) => {
      const matchCat =
        currentBlogFilter === "all" || post.category === currentBlogFilter;
      const tags = Array.isArray(post.tags) ? post.tags.join(" ") : "";
      const haystack = `${post.title} ${post.excerpt} ${tags}`.toLowerCase();
      return matchCat && (!q || haystack.includes(q));
    });

    if (!filtered.length) {
      blogGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:2rem 0;">No articles match your filter.</p>`;
      return;
    }

    blogGrid.innerHTML = filtered
      .map(
        (post) => `
        <article class="blog-card" data-post-id="${escapeHtml(post.id)}" tabindex="0" role="button" aria-label="Read article: ${escapeHtml(post.title)}">
          <div class="blog-meta">
            <span class="blog-cat">${escapeHtml(post.category || "Article")}</span>
            <span><i class="far fa-calendar-alt"></i> ${escapeHtml(post.date || "")}</span>
            <span><i class="far fa-clock"></i> ${escapeHtml(post.readTime || "4 min read")}</span>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p class="blog-excerpt">${escapeHtml(post.excerpt || "")}</p>
          <div class="timeline-tags" style="margin-bottom: 1rem;">
            ${(post.tags || []).map((t) => `<span class="mini-tag">#${escapeHtml(t)}</span>`).join("")}
          </div>
          <span class="blog-read-more">Read Article <i class="fas fa-arrow-right"></i></span>
        </article>
      `
      )
      .join("");
  }

  async function initBlog() {
    try {
      const res = await fetch("posts/posts.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json.length) {
          loadedBlogPosts = json;
        }
      }
    } catch (_) {
      // Fallback to DATA.blogPosts (e.g. local file:// preview)
    }
    rebuildBlogFilters();
    renderBlog();

    if (window.location.hash.startsWith("#blog-")) {
      const slug = window.location.hash.replace("#blog-", "");
      setTimeout(() => openPostById(slug), 250);
    }
  }

  if (blogSearch) {
    blogSearch.addEventListener("input", renderBlog);
  }
  initBlog();

  // --------------------------------------------------------------------------
  // 12. Shared Modal Controller (Projects & Blog Articles)
  // --------------------------------------------------------------------------
  const modalBackdrop = document.getElementById("universal-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  function openModal(title, htmlContent) {
    if (!modalBackdrop) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    modalBody.innerHTML = "";
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function openProjectById(id) {
    const p = (DATA.projects || []).find((x) => x.id === id);
    if (!p) return;
    const mediaHtml = p.youtubeId
      ? `<div class="video-embed">
           <iframe src="https://www.youtube.com/embed/${p.youtubeId}" title="${escapeHtml(p.title)}" allowfullscreen></iframe>
         </div>`
      : p.image
      ? `<img src="${p.image}" alt="${escapeHtml(p.title)}" style="width:100%;border-radius:12px;margin-bottom:1.25rem;max-height:360px;object-fit:cover;">`
      : "";

    openModal(
      p.title,
      `
      ${mediaHtml}
      <div class="blog-meta" style="margin-bottom:0.85rem;">
        <span class="blog-cat">${escapeHtml(p.categoryLabel)}</span>
        ${p.date ? `<span><i class="far fa-calendar-alt"></i> ${escapeHtml(p.date)}</span>` : ""}
      </div>
      <div class="timeline-tags" style="margin-bottom:1rem;">
        ${(p.tags || []).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <p style="color:var(--text-secondary);font-size:0.98rem;margin-bottom:1.5rem;">${escapeHtml(p.fullDesc)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
        <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">
          <i class="fas fa-external-link-alt"></i> ${escapeHtml(p.linkLabel)}
        </a>
        ${
          p.secondaryLink
            ? `<a href="${p.secondaryLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                 <i class="fab fa-youtube" style="color:#ef4444;"></i> ${escapeHtml(p.secondaryLinkLabel || "Watch Video")}
               </a>`
            : ""
        }
      </div>
      `
    );
  }

  function openPostById(id) {
    const post = loadedBlogPosts.find((x) => x.id === id);
    if (!post) return;
    const contentHtml = post.markdown ? renderMarkdown(post.markdown) : (post.body || "");
    openModal(
      post.title,
      `
      <div class="blog-meta" style="margin-bottom:1.2rem;">
        <span class="blog-cat">${escapeHtml(post.category || "Article")}</span>
        <span><i class="far fa-calendar-alt"></i> ${escapeHtml(post.date || "")}</span>
        <span><i class="far fa-clock"></i> ${escapeHtml(post.readTime || "4 min read")}</span>
      </div>
      <div class="article-body">${contentHtml}</div>
      <div style="margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
        <div class="timeline-tags" style="margin:0;">
          ${(post.tags || []).map((t) => `<span class="mini-tag">#${escapeHtml(t)}</span>`).join("")}
        </div>
        <button type="button" class="pub-btn" id="share-post-btn">
          <i class="fas fa-share-alt"></i> Copy Link
        </button>
      </div>
      `
    );

    const shareBtn = document.getElementById("share-post-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const url = window.location.origin + window.location.pathname + "#blog-" + post.id;
        copyText(url, "Article link copied!");
      });
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectById(card.dataset.projectId);
    });
    projectsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectById(card.dataset.projectId);
        }
      }
    });
  }

  if (blogGrid) {
    blogGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-post-id]");
      if (card) openPostById(card.dataset.postId);
    });
    blogGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-post-id]");
        if (card) {
          e.preventDefault();
          openPostById(card.dataset.postId);
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 13. AI Chat Prompt Quick-Copy Chips & Contact Utilities
  // --------------------------------------------------------------------------
  document.querySelectorAll("[data-copy-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copyPrompt, "Prompt copied — paste it into the AI chat below!");
    });
  });

  document.querySelectorAll("[data-copy-value]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copyValue, btn.dataset.copyLabel || "Copied to clipboard!");
    });
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name").value.trim();
      const email = document.getElementById("c-email").value.trim();
      const subject = document.getElementById("c-subject").value.trim() || "Website Inquiry";
      const message = document.getElementById("c-message").value.trim();

      const body = `Hi Reza,\n\n${message}\n\nBest regards,\n${name}\n${email}`;
      const mailto = `mailto:reza.darooei@unibe.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast("Opening your email client with your message...");
    });
  }
})();
