/* =============================================================================
   app.js — Rendu du portfolio
   -----------------------------------------------------------------------------
   Aucune dépendance externe. Le contenu vient de data/profile.js et data/ui.js.
   Le fichier est organisé en trois parties :
     1. Utilitaires (langue, thème, helpers DOM)
     2. Rendu de chaque section
     3. Interactions (navigation, filtres, modale, révélation au défilement)
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 1. ÉTAT & UTILITAIRES -------------------------------------- */

  var LANGS = ["en", "fr"];
  var store = {
    get: function (k, fallback) {
      try { return window.localStorage.getItem(k) || fallback; } catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, v); } catch (e) { /* mode privé : on ignore */ }
    }
  };

  var lang = store.get("portfolio-lang", null);
  if (LANGS.indexOf(lang) === -1) {
    lang = (navigator.language || "en").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";
  }

  var theme = store.get("portfolio-theme", null);
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /** Renvoie la version traduite d'une valeur ({fr,en}) ou la valeur telle quelle. */
  function t(value) {
    if (value === null || value === undefined) return "";
    if (typeof value === "string" || typeof value === "number") return String(value);
    if (value[lang] !== undefined) return value[lang];
    if (value.en !== undefined) return value.en;
    return "";
  }

  /** Crée un élément. attrs accepte class, html, text, et tout attribut HTML. */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === "class") node.className = val;
        else if (key === "text") node.textContent = val;
        else if (key === "html") node.innerHTML = val;
        else node.setAttribute(key, val === true ? "" : val);
      });
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

  function axisById(id) {
    for (var i = 0; i < PROFILE.axes.length; i++) {
      if (PROFILE.axes[i].id === id) return PROFILE.axes[i];
    }
    return null;
  }

  function axisTag(id) {
    var axis = axisById(id);
    if (!axis) return null;
    return el("span", { class: "axis-tag", text: t(axis.short) });
  }

  /** En-tête standard de section. */
  function sectionHead(cfg) {
    var kids = [
      el("span", { class: "mono eyebrow", text: t(cfg.eyebrow) }),
      el("h2", { text: t(cfg.title) })
    ];
    if (cfg.lead) kids.push(el("p", { class: "lead", text: t(cfg.lead) }));
    return el("div", { class: "section-head reveal" }, kids);
  }

  function bulletList(items, extraClass) {
    return el("ul", { class: "bullets " + (extraClass || "") },
      (items || []).map(function (item) { return el("li", { text: t(item) }); }));
  }

  /* ---------- 2. RENDU DES SECTIONS -------------------------------------- */

  function renderHeader() {
    var brand = $("#brand");
    clear(brand);
    brand.appendChild(el("span", { class: "brand__mark", text: PROFILE.meta.initials }));
    brand.appendChild(el("span", { class: "brand__name", text: PROFILE.meta.name }));

    var nav = $("#nav");
    clear(nav);
    Object.keys(UI.nav).forEach(function (key) {
      nav.appendChild(el("a", { href: "#" + key, text: t(UI.nav[key]) }));
    });

    $("#lang-toggle").textContent = lang === "fr" ? "EN" : "FR";
    $("#lang-toggle").setAttribute("aria-label", t(UI.labels.language));
    $("#theme-toggle").setAttribute("aria-label", t(UI.labels.theme));
    $("#nav-toggle").setAttribute("aria-label", t(UI.labels.menu));
  }

  /** Élément signature : les trois axes qui convergent vers une décision. */
  function convergenceSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 420 300");
    svg.setAttribute("class", "convergence");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", t(UI.labels.convergence));

    var rows = [
      { y: 58,  cls: "flow--stat", axis: PROFILE.axes[0], delay: "" },
      { y: 150, cls: "flow--data", axis: PROFILE.axes[1], delay: "draw--2" },
      { y: 242, cls: "flow--mgmt", axis: PROFILE.axes[2], delay: "draw--3" }
    ];

    rows.forEach(function (row) {
      var label = document.createElementNS(ns, "text");
      label.setAttribute("x", "0");
      label.setAttribute("y", String(row.y - 14));
      label.textContent = row.axis.code + " · " + t(row.axis.short);
      svg.appendChild(label);

      var path = document.createElementNS(ns, "path");
      path.setAttribute("d", "M0 " + row.y + " H150 C230 " + row.y + ", 220 150, 290 150");
      path.setAttribute("class", "flow " + row.cls + " draw " + row.delay);
      path.style.setProperty("--len", "420");
      svg.appendChild(path);
    });

    var trunk = document.createElementNS(ns, "path");
    trunk.setAttribute("d", "M290 150 H408");
    trunk.setAttribute("class", "trunk draw draw--trunk");
    trunk.style.setProperty("--len", "130");
    svg.appendChild(trunk);

    var node = document.createElementNS(ns, "circle");
    node.setAttribute("cx", "290"); node.setAttribute("cy", "150"); node.setAttribute("r", "7");
    node.setAttribute("class", "node fade-in-late");
    svg.appendChild(node);

    var out = document.createElementNS(ns, "text");
    out.setAttribute("x", "408"); out.setAttribute("y", "136");
    out.setAttribute("text-anchor", "end");
    out.setAttribute("class", "label-out fade-in-late");
    out.textContent = t(UI.labels.convergence);
    svg.appendChild(out);

    return svg;
  }

  function renderHero() {
    var host = $("#hero");
    clear(host);

    var left = el("div", {}, [
      el("span", { class: "mono hero__eyebrow", text: t(PROFILE.hero.eyebrow) }),
      el("h1", { text: PROFILE.meta.name }),
      el("p", { class: "hero__tagline", text: t(PROFILE.meta.tagline) }),
      el("p", { class: "hero__statement", text: t(PROFILE.hero.statement) }),
      el("p", { class: "hero__support", text: t(PROFILE.hero.support) }),
      el("div", { class: "hero__actions" }, [
        el("a", { class: "btn btn--primary", href: "#journey", text: t(UI.labels.exploreJourney) }),
        el("a", { class: "btn", href: PROFILE.meta.cvUrl, download: true, text: t(UI.labels.downloadCv) }),
        el("a", { class: "btn btn--ghost", href: "#scholarship", text: t(UI.labels.scholarshipCta) })
      ])
    ]);

    var right = el("div", { class: "hero__visual" }, [convergenceSvg()]);

    var audiences = el("div", { class: "audiences reveal" }, [
      el("span", { class: "mono audiences__label", text: t(UI.labels.audienceIntro) })
    ]);
    PROFILE.audiences.forEach(function (a) {
      audiences.appendChild(el("a", { href: a.target }, [
        document.createTextNode(t(a.cta)),
        el("span", { text: "— " + t(a.label) })
      ]));
    });

    host.appendChild(el("div", { class: "wrap" }, [
      el("div", { class: "hero__grid" }, [left, right]),
      audiences
    ]));
  }

  function renderAxes() {
    var host = $("#axes");
    clear(host);
    var grid = el("div", { class: "axis-grid" });
    PROFILE.axes.forEach(function (axis) {
      grid.appendChild(el("article", { class: "axis-card reveal", "data-axis": axis.id }, [
        el("span", { class: "axis-card__code", text: axis.code }),
        el("h3", { text: t(axis.label) }),
        el("p", { class: "axis-card__summary", text: t(axis.summary) }),
        el("p", { class: "axis-card__detail", text: t(axis.detail) })
      ]));
    });
    host.appendChild(el("div", { class: "wrap" }, [sectionHead(UI.sections.axes), grid]));
  }

  function renderAbout() {
    var host = $("#about");
    clear(host);

    var prose = el("div", { class: "about-prose reveal" },
      t(PROFILE.about.paragraphs).map(function (p) { return el("p", { text: p }); }));

    var photo = el("div", { class: "photo-frame" });
    if (PROFILE.meta.photo && PROFILE.meta.photo.indexOf("[") === -1) {
      var img = el("img", { src: PROFILE.meta.photo, alt: PROFILE.meta.name, loading: "lazy" });
      img.onerror = function () { photo.textContent = "[ " + t(UI.labels.photoPlaceholder) + " ]"; };
      photo.appendChild(img);
    } else {
      photo.textContent = "[ " + t(UI.labels.photoPlaceholder) + " ]";
    }

    var facts = el("dl", { class: "facts" });
    PROFILE.about.facts.forEach(function (f) {
      facts.appendChild(el("div", {}, [
        el("dt", { text: t(f.label) }),
        el("dd", { text: t(f.value) })
      ]));
    });

    var side = el("div", { class: "about-side reveal" }, [photo, facts]);

    /* Formation, rattachée à la section « à propos » */
    var eduCards = el("div", { class: "card-grid", style: "margin-top: var(--sp-7)" });
    PROFILE.education.forEach(function (e) {
      eduCards.appendChild(el("article", { class: "card edu-card reveal", "data-axis": e.axis }, [
        el("div", { class: "edu-card__head" }, [axisTag(e.axis), el("span", { class: "edu-card__grade", text: t(e.grade) })]),
        el("h3", { text: t(e.degree) }),
        el("p", { class: "edu-card__school", text: t(e.school) + " · " + t(e.university) }),
        el("span", { class: "mono", style: "color: var(--muted)", text: e.period }),
        bulletList(t(e.highlights))
      ]));
    });

    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.about),
      el("div", { class: "about-grid" }, [prose, side]),
      sectionHead(UI.sections.education),
      eduCards
    ]));
  }

  function renderJourney() {
    var host = $("#journey");
    clear(host);
    var list = el("div", { class: "timeline" });
    PROFILE.journey.forEach(function (item) {
      list.appendChild(el("article", { class: "timeline__item reveal", "data-axis": item.axis }, [
        el("span", { class: "timeline__year", text: item.year }),
        el("h3", { text: t(item.title) }),
        el("span", { class: "timeline__place", text: t(item.place) }),
        el("p", { class: "timeline__text", text: t(item.text) })
      ]));
    });
    host.appendChild(el("div", { class: "wrap" }, [sectionHead(UI.sections.journey), list]));
  }

  function renderExperience() {
    var host = $("#experience");
    clear(host);
    var list = el("div", { class: "exp" });
    PROFILE.experience.forEach(function (x) {
      list.appendChild(el("article", { class: "exp-item reveal", "data-axis": x.axis }, [
        el("div", { class: "exp-item__meta" }, [
          el("span", { class: "exp-item__period", text: t(x.period) }),
          axisTag(x.axis)
        ]),
        el("div", {}, [
          el("h3", { text: t(x.role) }),
          el("p", { class: "exp-item__org", text: t(x.org) }),
          el("p", { class: "exp-item__place", text: t(x.place) }),
          el("p", { class: "exp-item__context", text: t(x.context) }),
          el("h4", { class: "mono", style: "color: var(--muted); margin-bottom: .5rem", text: t(UI.labels.missions) }),
          bulletList(t(x.tasks)),
          el("p", { class: "exp-item__learned", text: t(x.learned) })
        ])
      ]));
    });
    host.appendChild(el("div", { class: "wrap" }, [sectionHead(UI.sections.experience), list]));
  }

  function projectCard(project, index) {
    var card = el("button", {
      class: "card project-card reveal",
      type: "button",
      "data-axis": project.axis,
      "data-project": String(index)
    }, [
      el("div", { class: "project-card__top" }, [axisTag(project.axis), el("span", { class: "project-card__year", text: project.year })]),
      el("h3", { text: t(project.title) }),
      el("p", { class: "project-card__summary", text: t(project.summary) }),
      el("div", { class: "project-card__tools" },
        (project.tools || []).map(function (tool) { return el("span", { class: "tool-pill", text: tool }); })),
      el("span", { class: "project-card__more", text: t(UI.labels.details) + " →" })
    ]);
    return card;
  }

  function renderProjects() {
    var host = $("#projects");
    clear(host);

    var filters = el("div", { class: "filters", role: "group", "aria-label": t(UI.labels.filterAxis) });
    filters.appendChild(el("button", { class: "chip", type: "button", "data-filter": "all", "aria-pressed": "true", text: t(UI.labels.all) }));
    PROFILE.axes.forEach(function (axis) {
      filters.appendChild(el("button", { class: "chip", type: "button", "data-filter": axis.id, "aria-pressed": "false", text: t(axis.short) }));
    });

    var grid = el("div", { class: "card-grid", id: "project-grid" });
    PROFILE.projects.forEach(function (p, i) { grid.appendChild(projectCard(p, i)); });

    host.appendChild(el("div", { class: "wrap" }, [sectionHead(UI.sections.projects), filters, grid]));

    filters.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter]");
      if (!button) return;
      var value = button.getAttribute("data-filter");
      Array.prototype.forEach.call(filters.children, function (chip) {
        chip.setAttribute("aria-pressed", chip === button ? "true" : "false");
      });
      Array.prototype.forEach.call(grid.children, function (card) {
        var show = value === "all" || card.getAttribute("data-axis") === value;
        card.hidden = !show;
      });
    });

    grid.addEventListener("click", function (event) {
      var card = event.target.closest("[data-project]");
      if (card) openProject(PROFILE.projects[Number(card.getAttribute("data-project"))]);
    });
  }

  function openProject(project) {
    var dialog = $("#project-modal");
    var head = $("#modal-head");
    var body = $("#modal-body");
    clear(head); clear(body);
    dialog.setAttribute("data-axis", project.axis);

    head.appendChild(el("div", {}, [
      axisTag(project.axis),
      el("h3", { id: "modal-title", style: "margin-top:.5rem", text: t(project.title) }),
      el("p", { class: "mono", style: "color: var(--muted); margin-top:.35rem", text: t(project.category) + " · " + project.year })
    ]));
    head.appendChild(el("button", { class: "icon-btn", type: "button", "data-close": true, "aria-label": t(UI.labels.close), text: "✕" }));

    var blocks = [
      [UI.labels.problem, project.problem],
      [UI.labels.objective, project.objective],
      [UI.labels.contribution, project.contribution],
      [UI.labels.results, project.results],
      [UI.labels.challenges, project.challenges],
      [UI.labels.learned, project.learned],
      [UI.labels.potentialImpact, project.impact]
    ];
    body.appendChild(el("p", { text: t(project.summary) }));
    blocks.forEach(function (pair) {
      var value = t(pair[1]);
      if (!value) return;
      body.appendChild(el("div", {}, [el("h4", { text: t(pair[0]) }), el("p", { text: value })]));
    });

    if (project.tools && project.tools.length) {
      body.appendChild(el("div", {}, [
        el("h4", { text: t(UI.labels.tools) }),
        el("div", { class: "project-card__tools" }, project.tools.map(function (tool) {
          return el("span", { class: "tool-pill", text: tool });
        }))
      ]));
    }
    if (project.skills) {
      body.appendChild(el("div", {}, [
        el("h4", { text: t(UI.labels.skillsUsed) }),
        el("p", { text: t(project.skills).join(" · ") })
      ]));
    }
    if (project.link) {
      body.appendChild(el("a", { class: "btn", href: project.link, target: "_blank", rel: "noopener", text: t(UI.labels.viewProject) }));
    }

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function renderSkills() {
    var host = $("#skills");
    clear(host);
    var grid = el("div", { class: "card-grid" });

    PROFILE.skills.forEach(function (group) {
      var list = el("ul", { class: "skill-list" });
      group.items.forEach(function (item) {
        var kids = [document.createTextNode(t(item.name))];
        if (item.level && UI.levels[item.level]) {
          kids.push(el("span", { class: "level", text: t(UI.levels[item.level]) }));
        }
        list.appendChild(el("li", {}, kids));
      });
      grid.appendChild(el("article", { class: "card skill-group reveal", "data-axis": group.axis }, [
        axisTag(group.axis),
        el("h3", { style: "margin-top:.6rem", text: t(group.group) }),
        list
      ]));
    });

    var langList = el("ul", { class: "skill-list" });
    PROFILE.languages.forEach(function (l) {
      langList.appendChild(el("li", {}, [
        document.createTextNode(t(l.name)),
        el("span", { class: "level", text: t(l.level) })
      ]));
    });
    grid.appendChild(el("article", { class: "card skill-group reveal", "data-axis": "stat" }, [
      el("h3", { text: t(UI.labels.languages) }),
      langList
    ]));

    host.appendChild(el("div", { class: "wrap" }, [sectionHead(UI.sections.skills), grid]));
  }

  function renderInterests() {
    var host = $("#interests");
    clear(host);

    var academic = el("div", { class: "card-grid" });
    PROFILE.academicInterests.forEach(function (item) {
      academic.appendChild(el("article", { class: "card interest-card reveal", "data-axis": item.axis }, [
        axisTag(item.axis),
        el("h3", { text: t(item.name) }),
        el("p", { text: t(item.why) })
      ]));
    });

    var research = el("ul", { class: "research-list" });
    PROFILE.researchInterests.items.forEach(function (item) {
      research.appendChild(el("li", { class: "reveal", "data-axis": item.axis }, [
        axisTag(item.axis),
        el("q", { text: t(item.q) })
      ]));
    });

    var pubs = PROFILE.researchInterests.publications;
    var pubNode = (pubs && pubs.length)
      ? el("ul", { class: "ach-list", style: "margin-top: var(--sp-4)" }, pubs.map(function (p) {
          return el("li", {}, [el("span", { class: "yr", text: p.year }), el("span", { text: t(p.title) })]);
        }))
      : el("p", { class: "mono", style: "color: var(--muted); margin-top: var(--sp-4)", text: t(UI.labels.noPublications) });

    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.academic),
      academic,
      sectionHead(UI.sections.research),
      el("p", { class: "reveal", style: "color: var(--muted); margin-bottom: var(--sp-4)", text: t(PROFILE.researchInterests.intro) }),
      research,
      pubNode
    ]));
  }

  function renderAchievements() {
    var host = $("#achievements");
    clear(host);

    var list = el("ul", { class: "ach-list reveal" });
    PROFILE.achievements.forEach(function (a) {
      list.appendChild(el("li", { "data-axis": a.axis }, [
        el("span", { class: "yr", text: a.year }),
        el("span", {}, [
          el("strong", { style: "font-weight:500", text: t(a.title) }),
          el("span", { class: "detail", style: "display:block", text: t(a.detail) })
        ]),
        axisTag(a.axis)
      ]));
    });

    var engagement = el("div", { class: "card-grid", style: "margin-top: var(--sp-6)" });
    PROFILE.engagement.forEach(function (e) {
      engagement.appendChild(el("article", { class: "card reveal", "data-axis": e.axis }, [
        axisTag(e.axis),
        el("h3", { style: "margin: .6rem 0 .3rem; font-size: var(--step-1)", text: t(e.title) }),
        el("p", { class: "mono", style: "color: var(--muted)", text: t(e.org) + " · " + e.period }),
        el("p", { style: "margin-top:.6rem; color: var(--ink-soft); font-size:.94rem", text: t(e.text) }),
        el("p", { class: "mono", style: "color: var(--muted)", text: t(e.role) })
      ]));
    });

    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.achievements), list,
      sectionHead(UI.sections.engagement), engagement
    ]));
  }

  function renderScholarship() {
    var host = $("#scholarship");
    clear(host);
    var grid = el("div", { class: "scholar-grid" });
    PROFILE.scholarship.blocks.forEach(function (b) {
      grid.appendChild(el("article", { class: "card scholar-card reveal" }, [
        el("h3", { text: t(b.title) }),
        el("p", { text: t(b.text) })
      ]));
    });
    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.scholarship),
      el("p", { class: "reveal", style: "color: var(--muted); margin-bottom: var(--sp-5); max-width: 60ch", text: t(PROFILE.scholarship.intro) }),
      grid
    ]));
  }

  function renderImpact() {
    var host = $("#impact");
    clear(host);
    var grid = el("div", { class: "impact-grid" });
    PROFILE.impact.pillars.forEach(function (p) {
      grid.appendChild(el("article", { class: "card impact-card reveal", "data-axis": p.axis }, [
        axisTag(p.axis),
        el("h3", { style: "margin-top:.6rem", text: t(p.title) }),
        el("p", { text: t(p.text) })
      ]));
    });
    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.impact),
      el("p", { class: "impact-statement reveal", text: t(PROFILE.impact.statement) }),
      grid
    ]));
  }

  function renderContact() {
    var host = $("#contact");
    clear(host);
    var meta = PROFILE.meta;

    var docs = el("ul", { class: "ach-list doc-list reveal" });
    PROFILE.documents.forEach(function (d) {
      var right;
      if (d.status === "public" && d.url) {
        right = el("a", { class: "btn", href: d.url, download: true, text: t(UI.labels.download) });
      } else {
        right = el("span", { class: "doc-status", text: d.status === "soon" ? t(UI.labels.comingSoon) : t(UI.labels.availableRequest) });
      }
      docs.appendChild(el("li", {}, [el("span", { text: t(d.name) }), right]));
    });

    var contact = el("div", { class: "contact-list reveal" });
    function row(label, value, href) {
      if (!value) return;
      var inner = [el("span", { class: "k", text: t(label) }), el("span", { class: "v", text: value })];
      contact.appendChild(href ? el("a", { href: href }, inner) : el("span", {}, inner));
    }
    row(UI.labels.email, meta.email, "mailto:" + meta.email);
    row({ fr: "LinkedIn", en: "LinkedIn" }, meta.linkedin, meta.linkedin);
    if (meta.github) row({ fr: "GitHub", en: "GitHub" }, meta.github, meta.github);
    if (meta.phone) row({ fr: "Téléphone", en: "Phone" }, meta.phone, "tel:" + meta.phone.replace(/\s/g, ""));
    row(UI.labels.location, t(meta.location), null);

    host.appendChild(el("div", { class: "wrap" }, [
      sectionHead(UI.sections.contact),
      el("div", { class: "contact-grid" }, [
        el("div", {}, [
          contact,
          el("div", { class: "hero__actions reveal", style: "margin-top: var(--sp-5)" }, [
            el("a", { class: "btn btn--primary", href: "mailto:" + meta.email, text: t(UI.labels.email) }),
            el("a", { class: "btn", href: meta.cvUrl, download: true, text: t(UI.labels.downloadCv) })
          ])
        ]),
        el("div", {}, [
          el("h3", { class: "reveal", style: "font-size: var(--step-1); margin-bottom: .5rem", text: t(UI.sections.documents.title) }),
          el("p", { class: "reveal", style: "color: var(--muted); font-size:.9rem; margin-bottom: var(--sp-4)", text: t(UI.sections.documents.lead) }),
          docs
        ])
      ])
    ]));

    $("#footer-name").textContent = meta.name;
    $("#footer-note").textContent = t(UI.footer.note);
    $("#footer-year").textContent = String(new Date().getFullYear());
  }

  /* ---------- 3. INTERACTIONS -------------------------------------------- */

  var revealObserver = null;

  function setupReveal() {
    if (revealObserver) revealObserver.disconnect();
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (n) { n.classList.add("is-visible"); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .06 });
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (n) { revealObserver.observe(n); });
  }

  function setupScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + entry.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    $("#theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
  }

  function applyLang() {
    document.documentElement.setAttribute("lang", lang);
    document.title = PROFILE.meta.name + " — " + t(PROFILE.meta.tagline);
  }

  function renderAll() {
    applyLang();
    renderHeader();
    renderHero();
    renderAxes();
    renderAbout();
    renderJourney();
    renderExperience();
    renderProjects();
    renderSkills();
    renderInterests();
    renderAchievements();
    renderScholarship();
    renderImpact();
    renderContact();
    setupReveal();
    setupScrollSpy();
  }

  function bindGlobals() {
    $("#theme-toggle").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      store.set("portfolio-theme", theme);
      applyTheme();
    });

    $("#lang-toggle").addEventListener("click", function () {
      lang = lang === "fr" ? "en" : "fr";
      store.set("portfolio-lang", lang);
      renderAll();
    });

    var navToggle = $("#nav-toggle");
    var nav = $("#nav");
    function setNav(open) {
      navToggle.setAttribute("aria-expanded", String(open));
      if (window.matchMedia("(max-width: 940px)").matches) nav.hidden = !open;
      else nav.hidden = false;
    }
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setNav(false); });
    window.addEventListener("resize", function () {
      if (!window.matchMedia("(max-width: 940px)").matches) nav.hidden = false;
      else if (navToggle.getAttribute("aria-expanded") !== "true") nav.hidden = true;
    });
    setNav(false);

    var dialog = $("#project-modal");
    dialog.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]") || e.target === dialog) dialog.close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    renderAll();
    bindGlobals();
  });
})();
