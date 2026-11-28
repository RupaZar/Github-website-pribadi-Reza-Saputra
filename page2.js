const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#year").textContent = new Date().getFullYear();

// Navigasi mobile
const mt = $("#menu-toggle"), nm = $("#nav-menu");
mt.addEventListener("click", () => {
  const o = nm.classList.toggle("active");
  mt.textContent = o ? "✕" : "☰"; mt.setAttribute("aria-expanded", String(o));
});

// Partisi & Materi
const ORDER = [[1, 1], [1, 2], [2, 1], [2, 2]];
let P = 1, M = 1;
function show(p, m) {
  P = p; M = m;
  $$(".ptab").forEach(b => { const a = +b.dataset.p === p; b.classList.toggle("active", a); b.setAttribute("aria-selected", a); });
  $$(".mtab[data-m]").forEach(b => { const a = +b.dataset.m === m; b.classList.toggle("active", a); b.setAttribute("aria-selected", a); });
  $$(".materi").forEach(a => { a.hidden = !(+a.dataset.p === p && +a.dataset.m === m); });
  const i = ORDER.findIndex(o => o[0] === p && o[1] === m);
  $("#pg-prev").disabled = i === 0; $("#pg-next").disabled = i === ORDER.length - 1;
  history.replaceState(null, "", `#p${p}-m${m}`);
}
$$(".ptab").forEach(b => b.addEventListener("click", () => show(+b.dataset.p, M)));
$$(".mtab[data-m]").forEach(b => b.addEventListener("click", () => show(P, +b.dataset.m)));
const step = d => { const i = ORDER.findIndex(o => o[0] === P && o[1] === M) + d; if (ORDER[i]) { show(...ORDER[i]); $("#notes").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); } };
$("#pg-prev").addEventListener("click", () => step(-1));
$("#pg-next").addEventListener("click", () => step(1));
$("#wide-toggle").addEventListener("click", e => {
  const w = $("#materi-wrap").classList.toggle("wide");
  e.currentTarget.setAttribute("aria-pressed", String(w));
  e.currentTarget.textContent = w ? "↔ Sempitkan" : "↔ Lebarkan";
});
const fromHash = () => { const h = location.hash.match(/^#p([12])-m([12])$/); show(h ? +h[1] : 1, h ? +h[2] : 1); };
addEventListener("hashchange", fromHash); fromHash();

// Awaken Ruin
const rt = $("#ruin-toggle");
function ruin() {
  const on = document.body.classList.toggle("ruin");
  rt.innerHTML = on ? "<span>✕</span> Restore" : "<span>✦</span> Awaken Ruin";
  if (on && !reduce) { document.body.classList.add("shake"); setTimeout(() => document.body.classList.remove("shake"), 600); }
  photoRuin(on); clearTimeout(gl); if (on && !reduce) glitchTick();
}
rt.addEventListener("click", ruin);
$("#nav-ruin").addEventListener("click", ruin);

// Abu yang jatuh (kebalikan bara yang naik)
const c = $("#ash"), g = c.getContext("2d");
let W, H, A = [], last = 0, raf = 0;
const mk = init => ({ x: Math.random() * W, y: init ? Math.random() * H : -8, r: Math.random() * 2 + .6, vy: Math.random() * .5 + .25, vx: (Math.random() - .5) * .3, ph: Math.random() * 6.28 });
function fit() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  A = Array.from({ length: Math.min(90, Math.max(30, Math.floor(W / 14))) }, () => mk(true));
  draw(0);
}
function draw(t) {
  g.clearRect(0, 0, W, H);
  const r = document.body.classList.contains("ruin");
  for (const a of A) {
    if (!reduce) { a.y += a.vy * (r ? 2.2 : 1); a.x += a.vx + Math.sin(t / 1200 + a.ph) * .25; if (a.y > H + 8) Object.assign(a, mk(false)); }
    g.globalAlpha = r ? .75 : .5; g.fillStyle = r && a.r > 1.6 ? "#ff4a55" : "#aeb4c2";
    g.beginPath(); g.arc(a.x, a.y, a.r, 0, 6.283); g.fill();
  }
  g.globalAlpha = 1;
}
function loop(t) { if (t - last > 32) { last = t; draw(t); } raf = requestAnimationFrame(loop); }
addEventListener("resize", fit);
document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!reduce && !raf) raf = requestAnimationFrame(loop); });
fit(); if (!reduce) raf = requestAnimationFrame(loop);

// ===== Foto retak & pecah saat Awaken Ruin =====
const ph = $("#p2-photo"), baseInner = ph.querySelector(".photo-inner"), shardBox = document.createElement("div");
shardBox.className = "shards"; ph.appendChild(shardBox);
let phT = 0, gl = 0;
function buildShards() {
  shardBox.innerHTML = "";
  const COLS = 4, ROWS = 5, w = ph.offsetWidth || 300, R = (a, b) => a + Math.random() * (b - a);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x0 = c / COLS * 100, x1 = (c + 1) / COLS * 100, y0 = r / ROWS * 100, y1 = (r + 1) / ROWS * 100;
    [[[x0, y0], [x1, y0], [x0, y1]], [[x1, y0], [x1, y1], [x0, y1]]].forEach(pts => {
      const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3 - 50, cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3 - 50;
      const s = document.createElement("div"); s.className = "shard";
      s.style.clipPath = `polygon(${pts.map(p => p[0] + "% " + p[1] + "%").join(",")})`;
      s.appendChild(baseInner.cloneNode(true));
      s.style.setProperty("--tx", (cx / 50 * w * R(.4, 1.1) + R(-30, 30)).toFixed(0) + "px");
      s.style.setProperty("--ty", (cy / 50 * w * R(.4, 1.1) + R(10, 120)).toFixed(0) + "px");
      s.style.setProperty("--rot", R(-70, 70).toFixed(0) + "deg");
      s.style.setProperty("--d", R(0, .25).toFixed(2) + "s");
      s.style.setProperty("--j", "-" + R(0, 2.4).toFixed(2) + "s");
      shardBox.appendChild(s);
    });
  }
}
function photoRuin(on) {
  clearTimeout(phT);
  $("#p2-state").textContent = on ? "SHATTERED" : "INTACT";
  if (on) {
    ph.classList.add("cracking");
    phT = setTimeout(() => {
      buildShards(); ph.classList.add("shards-on", "hide-base");
      requestAnimationFrame(() => requestAnimationFrame(() => ph.classList.add("shattered")));
    }, reduce ? 0 : 650);
  } else {
    ph.classList.remove("shattered", "cracking");
    phT = setTimeout(() => ph.classList.remove("shards-on", "hide-base"), 1400);
  }
}

// ===== Glitch acak: potongan teks & garis robekan layar =====
function glitchTick() {
  if (!document.body.classList.contains("ruin")) return;
  const pool = [...$$(".materi:not([hidden]) :is(p,h3,li,blockquote), .p2-hero-text :is(p,h1), .p2-stats strong, .navbar a, .ptab, .mtab")];
  for (let i = 0; i < 1 + Math.floor(Math.random() * 3); i++) {
    const el = pool[Math.floor(Math.random() * pool.length)];
    if (el) { el.classList.add("gl"); setTimeout(() => el.classList.remove("gl"), 90 + Math.random() * 120); }
  }
  const t = document.createElement("div"); t.className = "tear";
  t.style.top = Math.random() * 100 + "vh"; t.style.height = 3 + Math.random() * 40 + "px";
  t.style.transform = `translateX(${(Math.random() - .5) * 60}px)`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 110);
  gl = setTimeout(glitchTick, 220 + Math.random() * 600);
}
