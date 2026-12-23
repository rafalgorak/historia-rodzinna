/* ==========================================================================
   Kronika Rodzinna — Interaktywna aplikacja (Vanilla JS)
   ========================================================================== */

(function () {
  const DATA = window.FAMILY_DATA;
  const PEOPLE = DATA.people;

  const state = {
    view: "kronika",
    branch: "all",
    mode: "all",
    query: "",
    selectedPerson: "marcin_baran",
    chapter: "baranowie",
    scanFilter: "all",
    activeScanId: null,
    activeCanvases: [],
    treeZoom: {}
  };

  /* -------------------- Pomocnicze -------------------- */
  function badge(tag) {
    if (tag === "dok") return '<span class="badge badge-dok">[dok]</span>';
    if (tag === "rodz") return '<span class="badge badge-rodz">[rodz]</span>';
    return '<span class="badge badge-q">[?]</span>';
  }

  function formatInlineBadges(text) {
    return text
      .replace(/\[dok\/rodz\]/g, '<span class="badge badge-dok">[dok]</span> <span class="badge badge-rodz">[rodz]</span>')
      .replace(/\[dok\/q\]/g, '<span class="badge badge-dok">[dok]</span> <span class="badge badge-q">[?]</span>')
      .replace(/\[dok\]/g, '<span class="badge badge-dok">[dok]</span>')
      .replace(/\[rodz\]/g, '<span class="badge badge-rodz">[rodz]</span>')
      .replace(/\[\?\]/g, '<span class="badge badge-q">[?]</span>');
  }

  function graveDot(status) {
    if (status === "confirmed") return '<span class="grave-dot confirmed" title="Potwierdzony grób"></span>';
    if (status === "lead") return '<span class="grave-dot lead" title="Mocny trop cmentarny"></span>';
    return "";
  }

  /* -------------------- Nawigacja -------------------- */
  function setView(viewName, opts = {}) {
    const valid = ["kronika", "drzewo", "opowiesci", "archiwum", "mogily"];
    state.view = valid.includes(viewName) ? viewName : "kronika";

    if (opts.branch) state.branch = opts.branch;
    if (opts.chapter) state.chapter = opts.chapter;

    document.querySelectorAll(".view-panel").forEach(el => {
      el.classList.toggle("active", el.id === "view-" + state.view);
    });
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    if (window.location.hash !== "#" + state.view) {
      history.replaceState(null, "", "#" + state.view);
    }

    if (state.view === "drzewo") {
      renderTree();
    } else if (state.view === "opowiesci") {
      renderChapters();
    } else if (state.view === "archiwum") {
      renderGallery();
    }

    if (!opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* -------------------- Widok 1: Kronika (Start) -------------------- */
  function renderHome() {
    const branchWrap = document.getElementById("home-branches");
    branchWrap.innerHTML = DATA.branchesSummary.map(b => `
      <article class="branch-card">
        <div>
          <div class="branch-meta">${b.kicker}</div>
          <h3>${b.title}</h3>
          <p>${b.summary}</p>
        </div>
        <div>
          <div style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:0.75rem;">${b.stats}</div>
          <div class="branch-footer">
            <button type="button" class="btn btn-primary" onclick="window.App.openBranchTree('${b.id}')">Otwórz w drzewie</button>
            <button type="button" class="btn btn-secondary" onclick="window.App.openChapter('${b.id}')">Czytaj opowieść</button>
          </div>
        </div>
      </article>
    `).join("");

    const tlWrap = document.getElementById("home-timeline");
    tlWrap.innerHTML = DATA.timeline.map(item => `
      <div class="timeline-item">
        <div class="timeline-year">${item.year}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>
    `).join("");
  }

  /* -------------------- Widok 2: Interaktywne Drzewo -------------------- */
  function matchesSearch(p, q) {
    if (!q) return false;
    const hay = [p.name, p.role, p.dates, p.place, p.grave, p.next, ...p.facts.map(f => f.text)].join(" ").toLowerCase();
    return hay.includes(q.toLowerCase());
  }

  function personCard(id, opts = {}) {
    const p = PEOPLE[id];
    if (!p) return "";
    const q = state.query.trim();
    const isMatch = q && matchesSearch(p, q);
    const isSelected = state.selectedPerson === id;

    let dim = false;
    if (q && !isMatch) dim = true;
    else if (state.mode === "direct" && !p.direct) dim = true;
    else if (state.mode === "graves" && p.graveStatus === "unknown") dim = true;
    else if (state.mode === "gaps" && p.tag !== "q" && !p.facts.some(f => f.t === "q")) dim = true;

    const classes = ["node-card"];
    if (opts.compact) classes.push("compact");
    if (dim) classes.push("dim");
    if (isSelected) classes.push("selected");
    else if (isMatch) classes.push("match");
    else if (state.mode === "graves" && p.graveStatus === "confirmed") classes.push("grave-hl");
    else if (state.mode === "gaps" && (p.tag === "q" || p.facts.some(f => f.t === "q"))) classes.push("gap-hl");
    else if (p.direct) classes.push("direct");

    return `
      <button type="button" data-node="${id}" class="${classes.join(" ")}" onclick="window.App.selectPerson('${id}')">
        <div class="node-top">
          <div class="node-name">${p.name}</div>
          <div class="node-flags">${graveDot(p.graveStatus)}${badge(p.tag)}</div>
        </div>
        <div class="node-dates">${p.dates}</div>
        ${p.place ? `<div class="node-place">${p.place}</div>` : ""}
      </button>
    `;
  }

  function scrollerBarHtml(canvasId) {
    return `
      <div class="tree-scroller-bar" data-scroller-for="${canvasId}">
        <div class="scroller-pan-group">
          <button type="button" class="scroll-step-btn" data-scroll-dir="-1" title="Przesuń w lewo" aria-label="Przesuń w lewo">&larr;</button>
          <div class="scroll-range-wrap">
            <span class="scroll-range-label">Przesuń:</span>
            <input type="range" class="tree-scroll-slider" min="0" max="100" value="0" aria-label="Przewijanie poziome drzewa" />
          </div>
          <button type="button" class="scroll-step-btn" data-scroll-center="1" title="Wyśrodkuj drzewo">Środek</button>
          <button type="button" class="scroll-step-btn" data-scroll-dir="1" title="Przesuń w prawo" aria-label="Przesuń w prawo">&rarr;</button>
        </div>
        <div class="scroller-divider" aria-hidden="true"></div>
        <div class="scroller-zoom-group" role="group" aria-label="Powiększenie drzewa">
          <button type="button" class="zoom-btn" data-zoom-delta="-0.1" title="Pomniejsz drzewo (−)" aria-label="Pomniejsz drzewo">&minus;</button>
          <button type="button" class="zoom-readout-btn" data-zoom-reset="1" title="Przywróć 100%">100%</button>
          <button type="button" class="zoom-btn" data-zoom-delta="0.1" title="Powiększ drzewo (+)" aria-label="Powiększ drzewo">+</button>
          <button type="button" class="scroll-step-btn" data-zoom-fit="1" title="Dopasuj całe drzewo do szerokości okna">Dopasuj</button>
        </div>
      </div>
    `;
  }

  function buildBaranowieTree(showSiblings, onlyDirect) {
    const edges = [
      { from: "couple-jan-malgorzata", to: "mateusz_baran", strong: true },
      { from: "jan_gora", to: "marianna_gora", strong: true },
      { from: "piotr_katarzyna_mirek", to: "antoni_mirek", strong: true },
      { from: "bartlomiej_pirog_kuk", to: "maria_pirog_mirek", strong: true },
      { from: "andrzej_rak_barbara_gwizdak", to: "stefan_rak", strong: true },
      { from: "katarzyna_michalska", to: "maria_michalska_rak", strong: true },
      { from: "couple-mateusz-marianna", to: "marianna_baran", strong: true },
      { from: "couple-antoni-maria", to: "stanislaw_mirek", strong: true },
      { from: "couple-stefan-maria", to: "agnieszka_rak", strong: true },
      { from: "marianna_baran", to: "marcin_baran", strong: true },
      { from: "couple-stanislaw-agnieszka", to: "jadwiga_mirek", strong: true },
      ...(showSiblings ? [{ from: "couple-stanislaw-agnieszka", to: "sib_mirkowie", strong: false }] : []),
      { from: "couple-marcin-jadwiga", to: "stanislaw_baran", strong: true },
      ...(!onlyDirect ? [
        { from: "couple-marcin-jadwiga", to: "franciszek_baran", strong: false },
        { from: "couple-marcin-jadwiga", to: "stefania_baran", strong: false },
        { from: "franciszek_baran", to: "irena_baran", strong: false, dashed: true }
      ] : [])
    ];

    return {
      id: "canvas-baranowie",
      edges,
      html: `
        <section class="tree-section-card">
          <div class="tree-section-head">
            <div>
              <h3>1. Baranowie, Górowie, Mirkowie i Rakowie</h3>
              <div class="sub">Chechły / Ropczyce &middot; Zwięczyca (dwór nr 1, domy 56 i 173) &rarr; Warszawa (1947) &rarr; Wąbrzeźno</div>
            </div>
            <span class="sub">5 pokoleń [dok] (od 1768 r.)</span>
          </div>
          ${scrollerBarHtml("canvas-baranowie")}
          <div class="tree-viewport" data-viewport-for="canvas-baranowie">
            <div class="tree-zoom-stage">
              <div id="canvas-baranowie" class="tree-canvas extra-wide">
              <svg class="connector-svg"></svg>
              <div class="tree-rows">
                <div>
                  <div class="gen-label">Pokolenie I · 4×pradziadkowie (XVIII w. – pocz. XIX w., Chechły i Zwięczyca)</div>
                  <div style="display:grid;grid-template-columns:428px repeat(5, minmax(0, 1fr));gap:0.75rem;align-items:start;">
                    <div data-node="couple-jan-malgorzata" class="couple-box-soft grid-2">
                      ${personCard("jan_baran_st", { compact: true })}
                      ${personCard("malgorzata_plezia", { compact: true })}
                    </div>
                    <div>${personCard("jan_gora", { compact: true })}</div>
                    <div>${personCard("piotr_katarzyna_mirek", { compact: true })}</div>
                    <div>${personCard("bartlomiej_pirog_kuk", { compact: true })}</div>
                    <div>${personCard("andrzej_rak_barbara_gwizdak", { compact: true })}</div>
                    <div>${personCard("katarzyna_michalska", { compact: true })}</div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie II · 3×pradziadkowie (Chechły oraz dwór nr 1 i wieś Zwięczyca)</div>
                  <div class="grid-12">
                    <div data-node="couple-mateusz-marianna" class="col-4 couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 09.02.1836 · Chechły</span></div>
                      <div class="grid-2">
                        ${personCard("mateusz_baran", { compact: true })}
                        ${personCard("marianna_gora", { compact: true })}
                      </div>
                    </div>
                    <div data-node="couple-antoni-maria" class="col-4 couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 20.11.1837 · Zwięczyca, dwór nr 1</span></div>
                      <div class="grid-2">
                        ${personCard("antoni_mirek", { compact: true })}
                        ${personCard("maria_pirog_mirek", { compact: true })}
                      </div>
                    </div>
                    <div data-node="couple-stefan-maria" class="col-4 couple-box">
                      <div class="marriage-center"><span class="marriage-tag">2. ślub 20.11.1848 · Zwięczyca nr 56</span></div>
                      <div class="grid-2">
                        ${personCard("stefan_rak", { compact: true })}
                        ${personCard("maria_michalska_rak", { compact: true })}
                      </div>
                    </div>
                  </div>
                  ${showSiblings ? `
                    <div class="prev-marriages-box">
                      <div class="gen-label" style="margin-bottom:0.45rem;">Linia boczna w Pokoleniu II (Chechły, synowie Jana i Małgorzaty)</div>
                      <div style="max-width:440px;">${personCard("sib_baran_1", { compact: true })}</div>
                    </div>
                  ` : ""}
                </div>
                <div>
                  <div class="gen-label">Pokolenie III · Prapradziadkowie (Ropczyce/Rzeszów oraz Mirkowie ze Zwięczycy nr 173)</div>
                  <div class="grid-12">
                    <div class="col-4">${personCard("marianna_baran")}</div>
                    <div data-node="couple-stanislaw-agnieszka" class="col-8 couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 15.10.1866 · Zwięczyca (dom 9 &rarr; 173 · 10 dzieci)</span></div>
                      <div class="grid-2">
                        ${personCard("stanislaw_mirek", { compact: true })}
                        ${personCard("agnieszka_rak", { compact: true })}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie IV · Pradziadkowie (Zwięczyca nr 173)</div>
                  <div class="grid-12">
                    <div data-node="couple-marcin-jadwiga" class="${showSiblings ? "col-8" : "col-8 start-3"} couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 27.11.1900 · Zwięczyca (akt 9)</span></div>
                      <div class="grid-2">
                        ${personCard("marcin_baran")}
                        ${personCard("jadwiga_mirek")}
                      </div>
                    </div>
                    ${showSiblings ? `<div class="col-4">${personCard("sib_mirkowie", { compact: true })}</div>` : ""}
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie V · Dziadkowie (Stanisław Baran × Antonina Jadwiga Wytrykowska) i rodzeństwo</div>
                  ${onlyDirect ? `
                    <div class="grid-12">
                      <div data-node="couple-stanislaw-jadwiga-b" class="col-8 start-3 couple-box">
                        <div class="marriage-center"><span class="marriage-tag">Ślub 20.03.1947 · USC Warszawa</span></div>
                        <div class="grid-2">
                          ${personCard("stanislaw_baran")}
                          ${personCard("jadwiga_w_baran")}
                        </div>
                      </div>
                    </div>
                  ` : `
                    <div class="grid-12">
                      <div class="col-5">
                        <div class="grid-2">
                          ${personCard("franciszek_baran", { compact: true })}
                          ${personCard("stefania_baran", { compact: true })}
                        </div>
                        <div class="hyp-box">
                          <div class="hyp-label">Hipoteza pokrewieństwa [?]</div>
                          ${personCard("irena_baran", { compact: true })}
                        </div>
                      </div>
                      <div data-node="couple-stanislaw-jadwiga-b" class="col-7 couple-box">
                        <div class="marriage-center"><span class="marriage-tag">Ślub 20.03.1947 · USC Warszawa</span></div>
                        <div class="grid-2">
                          ${personCard("stanislaw_baran")}
                          ${personCard("jadwiga_w_baran")}
                        </div>
                      </div>
                    </div>
                  `}
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>
      `
    };
  }

  function buildWytrykowscyTree(showSiblings, showPrev, onlyDirect) {
    const edges = [
      { from: "antoni_teresa_b", to: "jozef_magdalena_z", strong: true },
      { from: "jozef_magdalena_z", to: "karol_zakrzewski", strong: true },
      { from: "antoni_marianna_k", to: "elzbieta_kobrzak", strong: true },
      { from: "piotr_w_marianna_p", to: "adam", strong: true },
      { from: "couple-karol-elzbieta", to: "marianna_z", strong: true },
      { from: "couple-adam-marianna", to: "stanislaw", strong: true },
      { from: "couple-jan-franciszka", to: "wiktoria", strong: true },
      ...(showSiblings ? [
        { from: "couple-adam-marianna", to: "sib_wytrykowscy", strong: false },
        { from: "couple-jan-franciszka", to: "sib_rybakowie", strong: false }
      ] : []),
      ...(onlyDirect ? [
        { from: "couple-stanislaw-wiktoria", to: "jadwiga_w_baran", strong: true }
      ] : [
        { from: "couple-stanislaw-wiktoria", to: "daniel", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "tadeusz", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "mieczyslaw", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "janina", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "stanislaw_1924", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "halina", strong: false },
        { from: "couple-stanislaw-wiktoria", to: "jadwiga_w_baran", strong: true }
      ])
    ];

    return {
      id: "canvas-wytrykowscy",
      edges,
      html: `
        <section class="tree-section-card">
          <div class="tree-section-head">
            <div>
              <h3>2. Wytrykowscy, Zakrzewscy, Kobrzakowie i Rybakowie</h3>
              <div class="sub">Glinianka · Błonie · Pustelnik · Okuniew · Dobre · Kobyłka · Wołomin &rarr; Coventry (UK) / Zwięczyca</div>
            </div>
            <span class="sub">7 pokoleń (od XVIII w.)</span>
          </div>
          ${scrollerBarHtml("canvas-wytrykowscy")}
          <div class="tree-viewport" data-viewport-for="canvas-wytrykowscy">
            <div class="tree-zoom-stage">
              <div id="canvas-wytrykowscy" class="tree-canvas wide">
              <svg class="connector-svg"></svg>
              <div class="tree-rows">
                <div>
                  <div class="gen-label">Pokolenia I–II · 4× i 3×pradziadkowie (Glinianka, Błonie, Pustelnik, Okuniew, Lipinki)</div>
                  <div class="grid-12">
                    <div class="col-4">${personCard("piotr_w_marianna_p", { compact: true })}</div>
                    <div class="col-4" style="display:flex;flex-direction:column;gap:0.75rem;">
                      ${personCard("antoni_teresa_b", { compact: true })}
                      ${personCard("jozef_magdalena_z", { compact: true })}
                    </div>
                    <div class="col-4">${personCard("antoni_marianna_k", { compact: true })}</div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie III · Rodzice Marianny Zakrzewskiej (Kaleń, par. Okuniew)</div>
                  <div class="grid-12">
                    <div data-node="couple-karol-elzbieta" class="col-8 start-5 couple-box-soft">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 1841 (akt 12) · Okuniew</span></div>
                      <div class="grid-2">
                        ${personCard("karol_zakrzewski", { compact: true })}
                        ${personCard("elzbieta_kobrzak", { compact: true })}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie IV · Prapradziadkowie (Wytrykowscy i Rybakowie)</div>
                  <div class="grid-2">
                    <div data-node="couple-adam-marianna" class="couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 30.08.1858 (akt 22) · Okuniew</span></div>
                      <div class="grid-2">
                        ${personCard("adam", { compact: true })}
                        ${personCard("marianna_z", { compact: true })}
                      </div>
                    </div>
                    <div data-node="couple-jan-franciszka" class="couple-box-soft">
                      <div class="marriage-center"><span class="marriage-tag">Rasztów · Lipka · Wołomin</span></div>
                      <div class="grid-2">
                        ${personCard("jan_r", { compact: true })}
                        ${personCard("franciszka_d", { compact: true })}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie V · Pradziadkowie (Wołomin / Kobyłka)</div>
                  <div class="grid-12">
                    ${showSiblings ? `<div class="col-3">${personCard("sib_wytrykowscy", { compact: true })}</div>` : ""}
                    <div data-node="couple-stanislaw-wiktoria" class="${showSiblings ? "col-6" : "col-6 start-4"} couple-box">
                      <div class="marriage-center"><span class="marriage-tag">3. ślub: 31.01.1911 · Kobyłka (akt 17)</span></div>
                      <div class="grid-2">
                        ${personCard("stanislaw")}
                        ${personCard("wiktoria")}
                      </div>
                    </div>
                    ${showSiblings ? `<div class="col-3">${personCard("sib_rybakowie", { compact: true })}</div>` : ""}
                  </div>
                  ${showPrev ? `
                    <div class="prev-marriages-box">
                      <div class="gen-label" style="margin-bottom:0.45rem;">Poprzednie małżeństwa Stanisława Wytrykowskiego (przed 1911 r.)</div>
                      <div class="grid-2">
                        <div class="arrow-row">
                          <div class="flex-1">${personCard("marianna_rak", { compact: true })}</div>
                          <span style="color:var(--ink-muted);font-weight:700;">&rarr;</span>
                          <div class="flex-1">${personCard("aleksander", { compact: true })}</div>
                        </div>
                        <div class="arrow-row">
                          <div class="flex-1">${personCard("julianna_m", { compact: true })}</div>
                          <span style="color:var(--ink-muted);font-weight:700;">&rarr;</span>
                          <div class="flex-1">${personCard("stanislaw_1910", { compact: true })}</div>
                        </div>
                      </div>
                    </div>
                  ` : ""}
                </div>
                <div>
                  <div class="gen-label">Pokolenie VI · Babcia Jadwiga oraz rodzeństwo z Wołomina</div>
                  ${onlyDirect ? `
                    <div style="max-width:340px;margin:0 auto;">${personCard("jadwiga_w_baran")}</div>
                  ` : `
                    <div style="display:flex;flex-direction:column;gap:0.85rem;">
                      <div class="grid-6">
                        ${personCard("daniel", { compact: true })}
                        ${personCard("tadeusz", { compact: true })}
                        ${personCard("mieczyslaw", { compact: true })}
                        ${personCard("janina", { compact: true })}
                        ${personCard("stanislaw_1924", { compact: true })}
                        ${personCard("halina", { compact: true })}
                      </div>
                      <div style="max-width:340px;margin:0 auto;width:100%;">${personCard("jadwiga_w_baran")}</div>
                    </div>
                  `}
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>
      `
    };
  }

  function buildGorakowieTree(showSiblings, showInfants, onlyDirect) {
    const edges = [
      { from: "couple-marcin-marianna", to: "tomasz_gorak", strong: true },
      { from: "couple-walenty-zofia", to: "katarzyna_jucha", strong: true },
      { from: "tomasz_wiecek", to: "jozef_wiecek", strong: true },
      { from: "walenty_fryn", to: "jozefa_fryn", strong: true },
      ...(showSiblings ? [
        { from: "couple-marcin-marianna", to: "sib_gorak_2", strong: false },
        { from: "tomasz_wiecek", to: "feliks_wiecek", strong: false }
      ] : []),
      { from: "couple-tomasz-katarzyna", to: "jan_gorak", strong: true },
      { from: "couple-jozef-jozefa", to: "zofia_wiecek", strong: true },
      ...(!onlyDirect ? [
        { from: "couple-tomasz-katarzyna", to: "julia_gorak", strong: false },
        { from: "couple-tomasz-katarzyna", to: "robert_gorak", strong: false },
        { from: "couple-tomasz-katarzyna", to: "zofia_holon", strong: false },
        ...(showInfants ? [{ from: "couple-tomasz-katarzyna", to: "gorak_infants", strong: false, dashed: true }] : [])
      ] : [])
    ];

    return {
      id: "canvas-gorakowie",
      edges,
      html: `
        <section class="tree-section-card">
          <div class="tree-section-head">
            <div>
              <h3>3. Górakowie, Juchowie, Więckowie i Fryniowie</h3>
              <div class="sub">Sonina nr 134 · Wola Dalsza nr 106 i 129 · Głuchów · Parafia Łańcut-Fara</div>
            </div>
            <span class="sub">4 pokolenia [dok]</span>
          </div>
          ${scrollerBarHtml("canvas-gorakowie")}
          <div class="tree-viewport" data-viewport-for="canvas-gorakowie">
            <div class="tree-zoom-stage">
              <div id="canvas-gorakowie" class="tree-canvas extra-wide">
              <svg class="connector-svg"></svg>
              <div class="tree-rows">
                <div>
                  <div class="gen-label">Pokolenie I · Prapradziadkowie (od 1843 r., Sonina i Wola Dalsza)</div>
                  <div class="grid-12">
                    <div data-node="couple-marcin-marianna" class="col-4 couple-box-soft grid-2">
                      ${personCard("marcin_gorak", { compact: true })}
                      ${personCard("marianna_ptak", { compact: true })}
                    </div>
                    <div data-node="couple-walenty-zofia" class="col-4 couple-box-soft grid-2">
                      ${personCard("walenty_jucha", { compact: true })}
                      ${personCard("zofia_kot", { compact: true })}
                    </div>
                    <div class="col-2">${personCard("tomasz_wiecek", { compact: true })}</div>
                    <div class="col-2">${personCard("walenty_fryn", { compact: true })}</div>
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie II · Pradziadkowie (Sonina 134 oraz Wola Dalsza 129)</div>
                  <div class="grid-12">
                    ${showSiblings ? `<div class="col-2">${personCard("sib_gorak_2", { compact: true })}</div>` : ""}
                    <div data-node="couple-tomasz-katarzyna" class="${showSiblings ? "col-4" : "col-6"} couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 07.02.1893 · Sonina (akt 3)</span></div>
                      <div class="grid-2">
                        ${personCard("tomasz_gorak", { compact: true })}
                        ${personCard("katarzyna_jucha", { compact: true })}
                      </div>
                    </div>
                    <div data-node="couple-jozef-jozefa" class="${showSiblings ? "col-4" : "col-6"} couple-box">
                      <div class="marriage-center"><span class="marriage-tag">Ślub 13.01.1909 · Wola Dalsza</span></div>
                      <div class="grid-2">
                        ${personCard("jozef_wiecek", { compact: true })}
                        ${personCard("jozefa_fryn", { compact: true })}
                      </div>
                    </div>
                    ${showSiblings ? `<div class="col-2">${personCard("feliks_wiecek", { compact: true })}</div>` : ""}
                  </div>
                </div>
                <div>
                  <div class="gen-label">Pokolenie III · Dziadkowie (Jan Górak × Zofia Więcek) i rodzeństwo Jana</div>
                  ${onlyDirect ? `
                    <div class="grid-12">
                      <div data-node="couple-jan-zofia" class="col-6 start-4 couple-box">
                        <div class="marriage-center"><span class="marriage-tag">Ślub 29.04.1937 · Głuchów (akt 3)</span></div>
                        <div class="grid-2">
                          ${personCard("jan_gorak")}
                          ${personCard("zofia_wiecek")}
                        </div>
                      </div>
                    </div>
                  ` : `
                    <div style="display:flex;flex-direction:column;gap:1.15rem;">
                      <div class="${showInfants ? "grid-4" : "grid-3"}">
                        ${personCard("julia_gorak", { compact: true })}
                        ${personCard("robert_gorak", { compact: true })}
                        ${personCard("zofia_holon", { compact: true })}
                        ${showInfants ? personCard("gorak_infants", { compact: true }) : ""}
                      </div>
                      <div class="grid-12">
                        <div data-node="couple-jan-zofia" class="col-6 start-4 couple-box">
                          <div class="marriage-center"><span class="marriage-tag">Ślub 29.04.1937 · Głuchów (akt 3)</span></div>
                          <div class="grid-2">
                            ${personCard("jan_gorak")}
                            ${personCard("zofia_wiecek")}
                          </div>
                        </div>
                      </div>
                    </div>
                  `}
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>
      `
    };
  }

  function buildSitkowieTree() {
    return {
      id: "canvas-sitkowie",
      edges: [{ from: "couple-marian-karolina", to: "wiktor_s", strong: true }],
      html: `
        <section class="tree-section-card">
          <div class="tree-section-head">
            <div>
              <h3>4. Gałąź żony: Sitkowie</h3>
              <div class="sub">Łupków (par. Komańcza) &rarr; Rzeszów (Cmentarz Pobitno)</div>
            </div>
            <span class="sub">2 udokumentowane pokolenia</span>
          </div>
          ${scrollerBarHtml("canvas-sitkowie")}
          <div class="tree-viewport" data-viewport-for="canvas-sitkowie">
            <div class="tree-zoom-stage">
              <div id="canvas-sitkowie" class="tree-canvas narrow">
                <svg class="connector-svg"></svg>
                <div class="tree-rows" style="max-width:560px;margin:0 auto;">
                  <div>
                    <div class="gen-label" style="display:block;text-align:center;">Pradziadkowie (Łupków)</div>
                    <div data-node="couple-marian-karolina" class="couple-box-soft grid-2">
                      ${personCard("marian_s")}
                      ${personCard("karolina_s")}
                    </div>
                  </div>
                  <div>
                    <div class="gen-label" style="display:block;text-align:center;">Dziadkowie (Rzeszów — Cmentarz Pobitno)</div>
                    <div data-node="couple-wiktor-krystyna" class="couple-box grid-2">
                      ${personCard("wiktor_s")}
                      ${personCard("krystyna_s")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `
    };
  }

  function wireTreeScrollers(savedScroll) {
    const MIN_ZOOM = 0.45;
    const MAX_ZOOM = 1.5;

    function clampZoom(z) {
      return Math.round(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z)) * 100) / 100;
    }

    state.scrollerSyncs = [];
    document.querySelectorAll(".tree-viewport").forEach(viewport => {
      const id = viewport.dataset.viewportFor;
      const bar = document.querySelector(`[data-scroller-for="${id}"]`);
      const stage = viewport.querySelector(".tree-zoom-stage");
      const canvas = document.getElementById(id);

      // Drag-to-pan na drzewie
      let isDown = false;
      let startX = 0;
      let startScroll = 0;
      viewport.addEventListener("mousedown", e => {
        if (e.target.closest("button, a, input")) return;
        isDown = true;
        startX = e.pageX;
        startScroll = viewport.scrollLeft;
        viewport.classList.add("dragging");
      });
      window.addEventListener("mouseup", () => {
        if (!isDown) return;
        isDown = false;
        viewport.classList.remove("dragging");
      });
      viewport.addEventListener("mousemove", e => {
        if (!isDown) return;
        e.preventDefault();
        viewport.scrollLeft = startScroll - (e.pageX - startX);
      });

      if (!bar || !stage || !canvas) return;
      const slider = bar.querySelector(".tree-scroll-slider");
      const label = bar.querySelector(".scroll-range-label");
      const leftBtn = bar.querySelector('[data-scroll-dir="-1"]');
      const rightBtn = bar.querySelector('[data-scroll-dir="1"]');
      const centerBtn = bar.querySelector('[data-scroll-center="1"]');
      const zoomOutBtn = bar.querySelector('[data-zoom-delta="-0.1"]');
      const zoomInBtn = bar.querySelector('[data-zoom-delta="0.1"]');
      const zoomResetBtn = bar.querySelector('[data-zoom-reset="1"]');
      const zoomFitBtn = bar.querySelector('[data-zoom-fit="1"]');

      function syncStageDimensions(zoom) {
        const baseW = canvas.offsetWidth;
        const baseH = canvas.offsetHeight;
        if (baseW > 0 && baseH > 0) {
          stage.style.width = `${Math.ceil(baseW * zoom)}px`;
          stage.style.height = `${Math.ceil(baseH * zoom)}px`;
        }
      }

      function syncSliderFromViewport() {
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const canScroll = maxScroll > 4;
        slider.disabled = !canScroll;
        if (leftBtn) leftBtn.disabled = !canScroll;
        if (rightBtn) rightBtn.disabled = !canScroll;
        if (centerBtn) centerBtn.disabled = !canScroll;

        if (!canScroll) {
          slider.value = 0;
          if (label) label.textContent = "Całe drzewo";
        } else {
          slider.max = String(maxScroll);
          slider.value = String(Math.round(viewport.scrollLeft));
          const pct = Math.round((viewport.scrollLeft / maxScroll) * 100);
          if (label) label.textContent = `Przesuń (${pct}%)`;
        }
      }

      function applyZoom(targetZoom, opts = {}) {
        const oldZoom = state.treeZoom[id] || 1;
        const nextZoom = clampZoom(targetZoom);
        const keepCenter = opts.keepCenter !== false && Math.abs(nextZoom - oldZoom) > 0.001;
        const logicalCenterX = keepCenter
          ? (viewport.scrollLeft + viewport.clientWidth / 2) / oldZoom
          : 0;

        state.treeZoom[id] = nextZoom;
        canvas.dataset.zoom = String(nextZoom);
        canvas.style.transform = nextZoom === 1 ? "" : `scale(${nextZoom})`;
        syncStageDimensions(nextZoom);

        if (keepCenter) {
          const maxScrollAfter = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
          viewport.scrollLeft = Math.min(
            maxScrollAfter,
            Math.max(0, Math.round(logicalCenterX * nextZoom - viewport.clientWidth / 2))
          );
        }

        if (zoomResetBtn) zoomResetBtn.textContent = `${Math.round(nextZoom * 100)}%`;
        if (zoomOutBtn) zoomOutBtn.disabled = nextZoom <= MIN_ZOOM + 0.001;
        if (zoomInBtn) zoomInBtn.disabled = nextZoom >= MAX_ZOOM - 0.001;

        syncSliderFromViewport();
      }

      state.scrollerSyncs.push(() => {
        const currentZoom = state.treeZoom[id] || 1;
        syncStageDimensions(currentZoom);
        syncSliderFromViewport();
      });

      slider.addEventListener("input", () => {
        viewport.scrollLeft = Number(slider.value);
      });
      viewport.addEventListener("scroll", syncSliderFromViewport, { passive: true });
      leftBtn.addEventListener("click", () => {
        viewport.scrollBy({ left: -320, behavior: "smooth" });
      });
      rightBtn.addEventListener("click", () => {
        viewport.scrollBy({ left: 320, behavior: "smooth" });
      });
      centerBtn.addEventListener("click", () => {
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollTo({ left: Math.round(maxScroll / 2), behavior: "smooth" });
      });

      if (zoomOutBtn) {
        zoomOutBtn.addEventListener("click", () => {
          applyZoom((state.treeZoom[id] || 1) - 0.1);
        });
      }
      if (zoomInBtn) {
        zoomInBtn.addEventListener("click", () => {
          applyZoom((state.treeZoom[id] || 1) + 0.1);
        });
      }
      if (zoomResetBtn) {
        zoomResetBtn.addEventListener("click", () => {
          applyZoom(1);
        });
      }
      if (zoomFitBtn) {
        zoomFitBtn.addEventListener("click", () => {
          const availW = Math.max(240, viewport.clientWidth - 8);
          const baseW = canvas.offsetWidth || 1140;
          const fitZ = clampZoom(Math.min(1, Math.floor((availW / baseW) * 100) / 100));
          applyZoom(fitZ, { keepCenter: false });
          viewport.scrollLeft = 0;
          syncSliderFromViewport();
        });
      }

      // Ctrl/Cmd + kółko myszy lub gest szczypania na gładziku do zoomu
      viewport.addEventListener("wheel", e => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.1 : -0.1;
        applyZoom((state.treeZoom[id] || 1) + delta);
      }, { passive: false });

      const initialZoom = state.treeZoom[id] || 1;
      applyZoom(initialZoom, { keepCenter: false });
      if (savedScroll && typeof savedScroll[id] === "number") {
        viewport.scrollLeft = savedScroll[id];
      }

      requestAnimationFrame(() => {
        syncStageDimensions(state.treeZoom[id] || 1);
        syncSliderFromViewport();
      });
    });
  }

  function renderPersonDetail() {
    const p = PEOPLE[state.selectedPerson];
    if (!p) return;
    const graveClass = p.graveStatus === "confirmed" ? "confirmed" : p.graveStatus === "lead" ? "lead" : "";
    const html = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="detail-role">${p.role}</span>
          ${badge(p.tag)}
        </div>
        <h3 class="detail-name">${p.name}</h3>
        <p class="detail-sub">${p.dates}${p.place ? " · " + p.place : ""}</p>
      </div>
      <div class="detail-block">
        <h4>Ustalenia źródłowe</h4>
        <ul class="fact-list">
          ${p.facts.map(f => `<li><span>${badge(f.t)}</span><span>${f.text}</span></li>`).join("")}
        </ul>
      </div>
      <div class="detail-block">
        <h4>Mogiła / cmentarz</h4>
        <p class="detail-text ${graveClass}">${p.grave}</p>
      </div>
      <div class="detail-block">
        <h4>Co sprawdzić dalej</h4>
        <p class="detail-text">${p.next}</p>
      </div>
    `;
    document.getElementById("detail-content").innerHTML = html;
    document.getElementById("mobile-person-content").innerHTML = html;
  }

  function drawConnectors() {
    const primary = "#1f3347";
    const muted = "#8a9198";

    state.activeCanvases.forEach(({ id, edges }) => {
      const canvas = document.getElementById(id);
      if (!canvas) return;
      const svg = canvas.querySelector("svg.connector-svg");
      if (!svg) return;

      const zoom = parseFloat(canvas.dataset.zoom || "1") || 1;
      const baseW = canvas.offsetWidth;
      const baseH = canvas.offsetHeight;
      if (baseW === 0) return;

      const cRect = canvas.getBoundingClientRect();
      svg.setAttribute("width", Math.ceil(baseW));
      svg.setAttribute("height", Math.ceil(baseH));
      svg.setAttribute("viewBox", `0 0 ${Math.ceil(baseW)} ${Math.ceil(baseH)}`);

      const parts = [];
      edges.forEach(edge => {
        const fromEl = canvas.querySelector(`[data-node="${edge.from}"]`);
        const toEl = canvas.querySelector(`[data-node="${edge.to}"]`);
        if (!fromEl || !toEl) return;

        const f = fromEl.getBoundingClientRect();
        const t = toEl.getBoundingClientRect();
        const x1 = (f.left + f.width / 2 - cRect.left) / zoom;
        const y1 = (f.bottom - cRect.top) / zoom;
        const x2 = (t.left + t.width / 2 - cRect.left) / zoom;
        const y2 = (t.top - cRect.top) / zoom;

        let d = "";
        if (y2 > y1 + 4) {
          const midY = y1 + (y2 - y1) * 0.52;
          const r = Math.min(8, Math.abs(x2 - x1) / 2, Math.abs(midY - y1), Math.abs(y2 - midY));
          if (Math.abs(x2 - x1) < 2) {
            d = `M ${x1} ${y1} L ${x2} ${y2}`;
          } else {
            const dir = x2 > x1 ? 1 : -1;
            d = `M ${x1} ${y1} L ${x1} ${midY - r} Q ${x1} ${midY} ${x1 + dir * r} ${midY} L ${x2 - dir * r} ${midY} Q ${x2} ${midY} ${x2} ${midY + r} L ${x2} ${y2}`;
          }
        } else {
          const sx = (f.right - cRect.left) / zoom;
          const sy = (f.top + f.height / 2 - cRect.top) / zoom;
          const ex = (t.left - cRect.left) / zoom;
          const ey = (t.top + t.height / 2 - cRect.top) / zoom;
          d = `M ${sx} ${sy} L ${ex} ${ey}`;
        }

        const stroke = edge.strong ? primary : muted;
        const sw = edge.strong ? 2 : 1.4;
        const op = edge.strong ? 0.72 : 0.45;
        const dash = edge.dashed ? 'stroke-dasharray="4 4"' : "";
        const cy = y2 > y1 + 4 ? y2 - 1 : (t.top + t.height / 2 - cRect.top) / zoom;

        parts.push(
          `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-opacity="${op}" stroke-linecap="round" ${dash} />`,
          `<circle cx="${x2}" cy="${cy}" r="${edge.strong ? 3 : 2.4}" fill="${stroke}" fill-opacity="${op}" />`
        );
      });

      svg.innerHTML = parts.join("");
    });
  }

  function renderTree() {
    const savedScroll = {};
    document.querySelectorAll(".tree-viewport").forEach(vp => {
      if (vp.dataset.viewportFor) savedScroll[vp.dataset.viewportFor] = vp.scrollLeft;
    });

    document.querySelectorAll("[data-branch-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.branchTab === state.branch);
    });
    document.querySelectorAll("[data-mode-btn]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.modeBtn === state.mode);
    });

    const onlyDirect = state.mode === "direct";
    const showSiblings = document.getElementById("chk-siblings").checked && !onlyDirect;
    const showPrev = document.getElementById("chk-prev").checked && !onlyDirect;
    const showInfants = document.getElementById("chk-infants").checked && !onlyDirect;

    const sections = [];
    if (state.branch === "all" || state.branch === "baranowie") sections.push(buildBaranowieTree(showSiblings, onlyDirect));
    if (state.branch === "all" || state.branch === "wytrykowscy") sections.push(buildWytrykowscyTree(showSiblings, showPrev, onlyDirect));
    if (state.branch === "all" || state.branch === "gorakowie") sections.push(buildGorakowieTree(showSiblings, showInfants, onlyDirect));
    if (state.branch === "all" || state.branch === "sitkowie") sections.push(buildSitkowieTree());

    state.activeCanvases = sections.map(s => ({ id: s.id, edges: s.edges }));
    document.getElementById("trees-container").innerHTML = sections.map(s => s.html).join("");
    renderPersonDetail();
    wireTreeScrollers(savedScroll);
    requestAnimationFrame(drawConnectors);
  }

  /* -------------------- Widok 3: Opowieści gałęzi -------------------- */
  function renderChapters() {
    const nav = document.getElementById("chapter-nav");
    nav.innerHTML = DATA.chapters.map(c => `
      <button type="button" class="chapter-nav-btn ${c.id === state.chapter ? "active" : ""}" onclick="window.App.selectChapter('${c.id}')">
        <strong>${c.shortTitle}</strong>
        <span>${c.shortSub}</span>
      </button>
    `).join("");

    const ch = DATA.chapters.find(c => c.id === state.chapter) || DATA.chapters[0];
    document.getElementById("chapter-article").innerHTML = `
      <div class="kicker">${ch.kicker}</div>
      <h2>${ch.title}</h2>
      <p class="lead">${ch.lead}</p>
      ${ch.sections.map(s => `
        <div class="chapter-section">
          <h3>${s.heading}</h3>
          ${s.paragraphs.map(p => `<p>${formatInlineBadges(p)}</p>`).join("")}
          ${s.history ? `
            <aside class="history-box">
              <div class="history-kicker">${s.history.kicker || "Tło historyczne"}</div>
              <div class="history-title">${s.history.title}</div>
              ${s.history.paragraphs.map(hp => `<p>${hp}</p>`).join("")}
              ${s.history.facts ? `<ul class="history-facts">${s.history.facts.map(f => `<li><strong>${f.date}</strong> — ${f.text}</li>`).join("")}</ul>` : ""}
            </aside>
          ` : ""}
          ${s.callout ? `<div class="callout sienna">${formatInlineBadges(s.callout)}</div>` : ""}
        </div>
      `).join("")}
      <div style="padding-top:1.25rem;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:0.65rem;">
        <button type="button" class="btn btn-primary" onclick="window.App.openBranchTree('${ch.id}')">Zobacz tę gałąź na drzewie</button>
        <button type="button" class="btn btn-secondary" onclick="window.App.setView('archiwum')">Przejdź do archiwum skanów</button>
      </div>
    `;
  }

  /* -------------------- Widok 4: Archiwum skanów i PDF -------------------- */
  function renderGallery() {
    document.getElementById("docs-row").innerHTML = DATA.documents.map(doc => `
      <div class="doc-card">
        <div>
          <span class="badge badge-rodz" style="margin-bottom:0.45rem;">${doc.tag}</span>
          <h3>${doc.title}</h3>
          <p>${doc.desc}</p>
        </div>
        <div>
          <a class="btn btn-primary" href="${doc.file}" target="_blank" rel="noopener">Otwórz PDF</a>
        </div>
      </div>
    `).join("");

    document.querySelectorAll("[data-scan-filter]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.scanFilter === state.scanFilter);
    });

    const filtered = state.scanFilter === "all"
      ? DATA.scans
      : DATA.scans.filter(s => s.region === state.scanFilter);

    document.getElementById("scans-grid").innerHTML = filtered.map(s => `
      <article class="scan-card" onclick="window.App.openLightbox('${s.id}')">
        <div class="scan-thumb-wrap">
          <img src="assets/thumbs/${s.file}" alt="${s.title}" loading="lazy" />
          <span class="scan-year-chip">${s.year}</span>
        </div>
        <div class="scan-body">
          <div class="scan-region">${s.regionLabel}</div>
          <div class="scan-title">${s.title}</div>
          <div class="scan-summary">${s.summary}</div>
        </div>
      </article>
    `).join("");
  }

  function openLightbox(scanId) {
    const idx = DATA.scans.findIndex(s => s.id === scanId);
    if (idx === -1) return;
    state.activeScanId = scanId;
    const s = DATA.scans[idx];

    const stage = document.getElementById("lightbox-stage");
    stage.classList.remove("zoomed");
    document.getElementById("lightbox-img").src = "assets/skany/" + s.file;
    document.getElementById("lightbox-img").alt = s.title;
    document.getElementById("lightbox-region").textContent = s.regionLabel + " · " + s.year;
    document.getElementById("lightbox-title").textContent = s.title;
    document.getElementById("lightbox-summary").textContent = s.summary;
    document.getElementById("lightbox-details").textContent = s.details;
    document.getElementById("lightbox-download").href = "assets/skany/" + s.file;
    document.getElementById("lightbox-counter").textContent = `${idx + 1} / ${DATA.scans.length}`;
    document.getElementById("lightbox-modal").classList.add("open");
  }

  function stepLightbox(delta) {
    if (!state.activeScanId) return;
    const idx = DATA.scans.findIndex(s => s.id === state.activeScanId);
    const nextIdx = (idx + delta + DATA.scans.length) % DATA.scans.length;
    openLightbox(DATA.scans[nextIdx].id);
  }

  function closeLightbox() {
    state.activeScanId = null;
    document.getElementById("lightbox-modal").classList.remove("open");
  }

  /* -------------------- Widok 5: Mogiły i kwerendy -------------------- */
  function renderGraves() {
    document.getElementById("graves-confirmed").innerHTML = DATA.graves.confirmed.map(g => `
      <li>
        <div class="record-title"><span>${g.name}</span><span class="badge badge-dok">[dok]</span></div>
        <div class="record-desc"><strong>${g.dates}</strong><br>${g.place}</div>
      </li>
    `).join("");

    document.getElementById("graves-leads").innerHTML = DATA.graves.leads.map(g => `
      <li>
        <div class="record-title"><span>${g.name}</span><span class="badge badge-q">trop</span></div>
        <div class="record-desc">${g.place}</div>
      </li>
    `).join("");

    document.getElementById("offline-queue").innerHTML = DATA.offlineQueue.map(q => `
      <li>
        <div class="record-title"><span>${q.inst}</span></div>
        <div class="record-desc">${q.task}</div>
      </li>
    `).join("");
  }

  /* -------------------- API publiczne -------------------- */
  window.App = {
    setView,
    openBranchTree(branchId) {
      setView("drzewo", { branch: branchId });
    },
    openChapter(chapterId) {
      setView("opowiesci", { chapter: chapterId });
    },
    selectChapter(chapterId) {
      state.chapter = chapterId;
      renderChapters();
    },
    setBranch(branchId) {
      state.branch = branchId;
      renderTree();
    },
    setMode(mode) {
      state.mode = mode;
      renderTree();
    },
    onSearch(val) {
      state.query = val;
      renderTree();
    },
    selectPerson(id) {
      state.selectedPerson = id;
      renderTree();
      if (window.innerWidth <= 1024) {
        document.getElementById("mobile-person-modal").classList.add("open");
      }
    },
    closePersonModal() {
      document.getElementById("mobile-person-modal").classList.remove("open");
    },
    setScanFilter(region) {
      state.scanFilter = region;
      renderGallery();
    },
    openLightbox,
    stepLightbox,
    closeLightbox,
    toggleZoom() {
      document.getElementById("lightbox-stage").classList.toggle("zoomed");
    },
    renderTree
  };

  /* -------------------- Inicjalizacja -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHome();
    renderGraves();
    renderChapters();
    renderGallery();

    const initialHash = (window.location.hash || "").replace("#", "");
    setView(initialHash || "kronika", { keepScroll: true });

    window.addEventListener("resize", () => {
      if (state.view === "drzewo") {
        requestAnimationFrame(() => {
          drawConnectors();
          (state.scrollerSyncs || []).forEach(fn => fn());
        });
      }
    });

    window.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeLightbox();
        window.App.closePersonModal();
      } else if (state.activeScanId && e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (state.activeScanId && e.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    });
  });
})();
