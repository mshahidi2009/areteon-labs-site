// Areteon Labs v2 — tilework motif library
// Reusable inline-SVG "components", drawn from exact geometry so every foil is symmetric:
//   TrefoilBorder      -> data-motif="cresting"     (repeating trefoil frieze along a border)
//   QuatrefoilCorner   -> data-corners on a tile    (four corner medallions; rotate on hover)
//   Quatrefoil         -> data-motif="quatrefoil"   (icon frame / divider medallion)
//   CinquefoilMedallion-> data-motif="rosette"      (lacy hero watermark / emblem)
//   Frieze divider     -> data-motif="frieze"       (rule · quatrefoil · rule)
//   Lobed arch frame   -> data-motif="arch"         (Moorish trefoil-arch portrait frame)
// DiaperPattern backgrounds live in styles.css as data-URI SVGs (.diaper, .lattice).
(function () {
  const f = (v) => +v.toFixed(2);
  let uid = 0;

  // A foil: n semicircular lobes standing on the sides of a regular n-gon.
  // rot = angle (deg) of the first vertex; lobes sit midway between vertices.
  function foil(cx, cy, R, n, rot) {
    const pts = [];
    for (let k = 0; k < n; k++) {
      const a = ((rot + (360 * k) / n) * Math.PI) / 180;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
    const r = f(R * Math.sin(Math.PI / n));
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let k = 1; k <= n; k++) {
      const p = pts[k % n];
      d += `A${r} ${r} 0 0 1 ${f(p[0])} ${f(p[1])}`;
    }
    return d + "Z";
  }
  const svg = (vb, body, cls = "", extra = "") =>
    `<svg class="${cls}" viewBox="${vb}" ${extra} fill="none" stroke="currentColor" aria-hidden="true" focusable="false">${body}</svg>`;
  const ns = 'vector-effect="non-scaling-stroke"';

  // ---- Quatrefoil (lobes up/right/down/left) ----
  function quatrefoil() {
    return svg(
      "0 0 24 24",
      `<path ${ns} stroke-width="1.7" d="${foil(12, 12, 7.07, 4, -135)}"/>
       <path ${ns} stroke-width="1.4" d="${foil(12, 12, 3.2, 4, -90)}"/>
       <circle ${ns} stroke-width="1" cx="12" cy="12" r="0.9" fill="currentColor"/>`,
      "qf"
    );
  }

  // ---- Cinquefoil rosette ----
  function rosette() {
    let body = "";
    body += `<circle ${ns} cx="100" cy="100" r="97"/><circle ${ns} cx="100" cy="100" r="89"/>`;
    for (let k = 0; k < 24; k++) {
      const a = (k * 15 * Math.PI) / 180;
      body += `<circle ${ns} cx="${f(100 + 93 * Math.cos(a))}" cy="${f(100 + 93 * Math.sin(a))}" r="2.6"/>`;
    }
    body += `<path ${ns} d="${foil(100, 100, 60, 5, -126)}"/>`;
    body += `<path ${ns} d="${foil(100, 100, 30, 5, -90)}"/>`;
    // five small quatrefoils in the outer lobes
    for (let k = 0; k < 5; k++) {
      const a = ((-90 + 72 * k) * Math.PI) / 180;
      body += `<path ${ns} d="${foil(100 + 66 * Math.cos(a), 100 + 66 * Math.sin(a), 9, 4, -135 + (-90 + 72 * k))}"/>`;
    }
    // spokes from the hub to the outer cusps
    for (let k = 0; k < 5; k++) {
      const a = ((-126 + 72 * k) * Math.PI) / 180;
      body += `<line ${ns} x1="${f(100 + 11 * Math.cos(a))}" y1="${f(100 + 11 * Math.sin(a))}" x2="${f(100 + 60 * Math.cos(a))}" y2="${f(100 + 60 * Math.sin(a))}"/>`;
    }
    body += `<circle ${ns} cx="100" cy="100" r="11"/><circle cx="100" cy="100" r="3" fill="currentColor" stroke="none"/>`;
    return svg("0 0 200 200", `<g stroke-width="1.4">${body}</g>`, "rosette");
  }

  // ---- Globe medallion (Strategy Atlas): a globe inside an 8-lobed tile frame ----
  function globe() {
    let body = "";
    body += `<circle ${ns} cx="100" cy="100" r="97"/><circle ${ns} cx="100" cy="100" r="89"/>`;
    for (let k = 0; k < 24; k++) {
      const a = (k * 15 * Math.PI) / 180;
      body += `<circle ${ns} cx="${f(100 + 93 * Math.cos(a))}" cy="${f(100 + 93 * Math.sin(a))}" r="2.6"/>`;
    }
    body += `<path ${ns} d="${foil(100, 100, 66, 8, -112.5)}"/>`;
    // the globe: outline, meridians and curved parallels
    body += `<circle ${ns} cx="100" cy="100" r="56"/>`;
    body += `<ellipse ${ns} cx="100" cy="100" rx="40" ry="56"/><ellipse ${ns} cx="100" cy="100" rx="19" ry="56"/>`;
    body += `<line ${ns} x1="100" y1="44" x2="100" y2="156"/>`;
    [[0, 56], [-26, 49.6], [26, 49.6], [-45, 33.3], [45, 33.3]].forEach(([dy, hw]) => {
      const y = 100 + dy;
      body += `<path ${ns} d="M${f(100 - hw)} ${y}Q100 ${f(y + 7 * (hw / 56))} ${f(100 + hw)} ${y}"/>`;
    });
    // north-star quatrefoil in the top lobe, small studs in the others
    body += `<path ${ns} d="${foil(100, 26, 7, 4, -135)}"/><circle cx="100" cy="26" r="1.6" fill="currentColor" stroke="none"/>`;
    for (let k = 1; k < 8; k++) {
      const a = ((-90 + 45 * k) * Math.PI) / 180;
      body += `<circle cx="${f(100 + 75 * Math.cos(a))}" cy="${f(100 + 75 * Math.sin(a))}" r="2.4" fill="currentColor" stroke="none"/>`;
    }
    return svg("0 0 200 200", `<g stroke-width="1.4">${body}</g>`, "globe");
  }

  // ---- Trefoil cresting (repeating frieze) ----
  function cresting() {
    const id = "tref" + uid++;
    const tre = foil(12, 7.6, 3.9, 3, -150); // one lobe pointing up
    return `<svg class="cresting" width="100%" height="19" aria-hidden="true" focusable="false">
      <defs><pattern id="${id}" width="24" height="19" patternUnits="userSpaceOnUse">
        <path d="${tre}" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <path d="M12 12.4V17.5" stroke="currentColor" stroke-width="1.6"/>
        <path d="M0 11.8L1.8 13.6L0 15.4L-1.8 13.6Z M24 11.8L25.8 13.6L24 15.4L22.2 13.6Z" fill="currentColor"/>
      </pattern></defs>
      <rect width="100%" height="19" fill="url(#${id})"/>
      <line x1="0" x2="100%" y1="18" y2="18" stroke="currentColor" stroke-width="1.6"/>
    </svg>`;
  }

  // ---- Frieze divider ----
  function frieze() {
    return `<span class="frieze-rule"></span>${quatrefoil()}<span class="frieze-rule"></span>`;
  }

  // ---- Trefoil (cusped) arch frame for portraits ----
  function arch(label) {
    const outer = "M0 400V150A60 60 0 0 1 60 90A90 90 0 0 1 240 90A60 60 0 0 1 300 150V400Z";
    const id = "arch" + uid++;
    return `<svg class="arch" viewBox="0 0 300 400" aria-hidden="true" focusable="false">
      <defs><clipPath id="${id}"><path d="${outer}"/></clipPath></defs>
      <path d="${outer}" fill="var(--porcelain)"/>
      <g clip-path="url(#${id})" opacity="0.5">
        <path d="${foil(150, 250, 70, 5, -126)}" fill="none" stroke="var(--ultramarine)" stroke-width="1" stroke-opacity="0.35"/>
      </g>
      <path d="${outer}" fill="none" stroke="var(--cobalt)" stroke-width="1.5"/>
      <path d="${outer}" fill="none" stroke="var(--cobalt)" stroke-width="1" stroke-opacity="0.45" transform="translate(12 14) scale(0.92 0.93)"/>
      <text x="150" y="262" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" letter-spacing="1.5" fill="var(--cobalt)">${label || "FOUNDER PHOTO"}</text>
    </svg>`;
  }

  const builders = { quatrefoil, rosette, globe, cresting, frieze, arch };
  window.Motifs = { foil, ...builders };

  function render(root = document) {
    root.querySelectorAll("[data-motif]").forEach((el) => {
      const b = builders[el.dataset.motif];
      if (b && !el.dataset.rendered) {
        el.innerHTML = b(el.dataset.label);
        el.dataset.rendered = "1";
      }
    });
    root.querySelectorAll("[data-corners]").forEach((el) => {
      if (el.dataset.rendered) return;
      ["tl", "tr", "bl", "br"].forEach((pos) => {
        const s = document.createElement("span");
        s.className = "corner " + pos;
        s.innerHTML = quatrefoil();
        el.appendChild(s);
      });
      el.dataset.rendered = "1";
    });
  }
  window.Motifs.render = render;
})();
