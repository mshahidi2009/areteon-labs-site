// Areteon Labs v2 — shared header, footer, filters, glaze shimmer
(function () {
  const EMAIL = "hello@strategyatlas.ai"; // forwards to the founder inbox; switch to an Areteon address once that domain is bought
  const page = document.body.dataset.page || "home";
  const links = [
    ["what-we-build", "What we build"],
    ["projects", "Projects"],
    ["research", "Research"],
    ["about", "About"],
  ];
  // Pastel canvas choices: [id, name, swatch colour]
  const BGS = [
    ["alabaster", "Alabaster", "#f4efe6"],
    ["celadon", "Celadon", "#dcebdf"],
    ["sky", "Sky", "#d9e5f4"],
    ["lavender", "Lavender", "#e4dcf0"],
    ["blush", "Blush", "#f4dcd6"],
    ["butter", "Butter", "#f3e8c2"],
  ];
  const currentBg = document.documentElement.dataset.bg || "alabaster";
  const brand = `<span data-motif="quatrefoil"></span><span class="brand-text"><b>ARETEON</b><small>LABS</small></span>`;

  // ---- Header with trefoil cresting ----
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap bar">
      <a class="brand" href="index.html" aria-label="Areteon Labs home">${brand}</a>
      <nav class="nav" id="nav">
        ${links.map(([s, l]) => `<a href="${s}.html"${s === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
        <div class="bg-picker" role="radiogroup" aria-label="Background colour">
          <span class="pick-label">Background</span>
          ${BGS.map(
            ([id, name, hex]) =>
              `<button class="swatch" role="radio" data-bg="${id}" title="${name}" aria-label="${name}" aria-checked="${id === currentBg}">
                <svg viewBox="0 0 24 24"><path d="M6.5 6.5A5.5 5.5 0 0 1 17.5 6.5A5.5 5.5 0 0 1 17.5 17.5A5.5 5.5 0 0 1 6.5 17.5A5.5 5.5 0 0 1 6.5 6.5Z" fill="${hex}" stroke="currentColor" stroke-width="1.4"/></svg>
              </button>`
          ).join("")}
        </div>
      </nav>
      <a class="btn ghost header-cta" href="about.html#contact">Start a project <span class="arrow">↗</span></a>
      <button class="menu-btn" id="menuBtn" aria-label="Open menu">Menu</button>
    </div>
    <div class="header-crest" data-motif="cresting"></div>`;
  document.body.prepend(header);

  // ---- Footer on lapis lattice ----
  const footer = document.createElement("div");
  footer.innerHTML = `
    <div class="footer-crest" data-motif="cresting"></div>
    <footer class="site-footer">
      <div class="wrap">
        <div class="top">
          <div>
            <a class="brand" href="index.html">${brand}</a>
            <p>Tools for human enablement.<br>Clearer decisions, steadier execution.</p>
            <a href="mailto:${EMAIL}">${EMAIL}</a>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>${links.map(([s, l]) => `<li><a href="${s}.html">${l}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><a href="https://www.strategyatlas.ai" target="_blank" rel="noopener">Join the Strategy Atlas beta <span class="arrow">↗</span></a></li>
            </ul>
          </div>
        </div>
        <div class="bottom">
          <span>© ${new Date().getFullYear()} Areteon Labs · Home of Strategy Atlas</span>
          <span class="status">All systems moving</span>
        </div>
      </div>
    </footer>`;
  document.body.append(...footer.children);

  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("nav").classList.toggle("open");
  });

  // ---- Background picker (remembered between visits) ----
  header.querySelectorAll(".swatch").forEach((sw) =>
    sw.addEventListener("click", () => {
      document.documentElement.dataset.bg = sw.dataset.bg;
      localStorage.setItem("ar-bg", sw.dataset.bg);
      header.querySelectorAll(".swatch").forEach((s) => s.setAttribute("aria-checked", s === sw));
    })
  );

  // Draw every motif on the page
  window.Motifs.render();

  // ---- Glaze shimmer follows the pointer on buttons ----
  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest && e.target.closest(".btn");
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--x", e.clientX - r.left + "px");
    b.style.setProperty("--y", e.clientY - r.top + "px");
  });

  // ---- Filters (projects + research) ----
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const target = document.querySelector(group.dataset.filterGroup);
    const items = target.querySelectorAll("[data-tags]");
    const empty = target.querySelector(".empty");
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      group.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
      const f = chip.dataset.filter;
      let shown = 0;
      items.forEach((it) => {
        const match = f === "all" || it.dataset.tags.split(",").includes(f);
        it.classList.toggle("hidden", !match);
        if (match) shown++;
      });
      if (empty) empty.classList.toggle("hidden", shown > 0);
    });
  });
})();
