const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile navigation
const menuToggle = $("#menu-toggle");
const navMenu = $("#nav-menu");
menuToggle.addEventListener("click", () => {
  const opened = navMenu.classList.toggle("active");
  menuToggle.textContent = opened ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label", opened ? "Tutup navigasi" : "Buka navigasi");
});
$$(".nav-menu a").forEach(link => link.addEventListener("click", () => {
  navMenu.classList.remove("active");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Scroll reveal
const revealElements = $$(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// Flip memory cards
$$(".memory-card").forEach(card => card.addEventListener("click", () => {
  const flipped = card.classList.toggle("flipped");
  card.setAttribute("aria-pressed", String(flipped));
}));

// Profile tilt
const profileCard = $("#profile-card");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (canHover && !reduceMotion) {
  profileCard.addEventListener("pointermove", event => {
    const rect = profileCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    profileCard.style.transform = `rotateX(${(0.5-y)*14}deg) rotateY(${(x-0.5)*14}deg)`;
  });
  profileCard.addEventListener("pointerleave", () => {
    profileCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

// Flame mode
const flameToggle = $("#flame-toggle");
flameToggle.addEventListener("click", () => {
  const active = document.body.classList.toggle("flame-mode");
  flameToggle.innerHTML = active ? "<span>✦</span> Calm Mode" : "<span>✧</span> Awaken Flame";
  showToast(active ? "Flame awakened. Let your story shine!" : "The flames rest. Your journey continues.");
  if (active) burstStars();
});

// Secret messages
const secretStar = $("#secret-star");
const toast = $("#toast");
const toastMessage = $("#toast-message");
$("#toast-close").addEventListener("click", () => toast.classList.remove("show"));
const secretMessages = [
  "Every journey begins with a single step. ✦",
  "Even the smallest progress deserves to be celebrated.",
  "Your story is still being written. Keep going!",
  "A new dawn always brings a new possibility.",
  "You are more than the challenges you face. ✧"
];
let lastSecret = -1;
function showToast(message) {
  toast.classList.remove("heir");
  $(".toast-symbol").textContent = "✧";
  toastMessage.textContent = message;
  toast.classList.add("show");
}

// Back to top
const backToTop = $("#back-to-top");
window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 450));
backToTop.addEventListener("click", () => window.scrollTo({
  top: 0, behavior: reduceMotion ? "auto" : "smooth"
}));

// Active navigation
const sections = $$("main section[id]");
const navigationLinks = $$(".nav-menu a[href^='#']");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navigationLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach(section => sectionObserver.observe(section));
}

// Animated starfield
const canvas = $("#starfield");
const ctx = canvas.getContext("2d");
let stars = [], width = 0, height = 0, animationId = null, lastFrame = 0;
const mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const amount = Math.min(110, Math.max(35, Math.floor(width / 12)));
  stars = Array.from({ length: amount }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    size: Math.random() * 1.8 + 0.4, speed: Math.random() * 0.22 + 0.04,
    phase: Math.random() * Math.PI * 2
  }));
  drawStars();
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, width, height);
  const flame = document.body.classList.contains("flame-mode");
  stars.forEach(star => {
    if (!reduceMotion) {
      star.y -= star.speed;
      if (star.y < -4) { star.y = height + 4; star.x = Math.random() * width; }
    }
    const twinkle = reduceMotion ? 0.7 : 0.45 + Math.sin(time * 0.0015 + star.phase) * 0.3;
    const dx = mouse.x - star.x, dy = mouse.y - star.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    let radius = star.size;
    if (distance < 100) radius += (1 - distance / 100) * 2;
    ctx.beginPath();
    ctx.arc(star.x, star.y, radius, 0, Math.PI * 2);
    ctx.globalAlpha = Math.min(1, twinkle + (flame ? 0.2 : 0));
    ctx.fillStyle = flame ? "#ffe7a2" : (star.size > 1.4 ? "#8ecae6" : "#e7cb8d");
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (mouse.x >= 0 && mouse.y >= 0) {
    stars.forEach(star => {
      const dx = mouse.x - star.x, dy = mouse.y - star.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 115) {
        ctx.beginPath(); ctx.moveTo(star.x, star.y); ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = flame ? "rgba(255,231,162,.18)" : "rgba(142,202,230,.16)";
        ctx.lineWidth = 0.7; ctx.stroke();
      }
    });
  }
  ctx.globalAlpha = 1;
}
function animateStars(time) {
  animationId = null;
  if (time - lastFrame < 32) { animationId = requestAnimationFrame(animateStars); return; }
  lastFrame = time;
  drawStars(time);
  animationId = requestAnimationFrame(animateStars);
}
function startStarfield() {
  if (reduceMotion || document.hidden) { drawStars(); return; }
  if (animationId === null) animationId = requestAnimationFrame(animateStars);
}
function stopStarfield() {
  if (animationId !== null) { cancelAnimationFrame(animationId); animationId = null; }
}
window.addEventListener("pointermove", event => { mouse.x = event.clientX; mouse.y = event.clientY; });
window.addEventListener("pointerleave", () => { mouse.x = -1000; mouse.y = -1000; });
window.addEventListener("resize", resizeCanvas);
document.addEventListener("visibilitychange", () => document.hidden ? stopStarfield() : startStarfield());

// Star burst
function burstStars() {
  if (reduceMotion) return;
  const originX = window.innerWidth * 0.5, originY = window.innerHeight * 0.45;
  for (let i = 0; i < 22; i++) {
    const star = document.createElement("span");
    star.textContent = Math.random() > 0.5 ? "✦" : "✧";
    star.setAttribute("aria-hidden", "true");
    const angle = Math.random() * Math.PI * 2, distance = 60 + Math.random() * 150;
    const endX = Math.cos(angle) * distance, endY = Math.sin(angle) * distance;
    star.style.position = "fixed"; star.style.left = `${originX}px`; star.style.top = `${originY}px`;
    star.style.zIndex = "120"; star.style.pointerEvents = "none";
    star.style.color = Math.random() > 0.5 ? "#e7cb8d" : "#8ecae6";
    star.style.fontSize = `${12 + Math.random() * 15}px`;
    document.body.appendChild(star);
    const animation = star.animate([
      { transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)", opacity: 1 },
      { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(1) rotate(160deg)`, opacity: 0 }
    ], { duration: 650 + Math.random() * 450, easing: "cubic-bezier(.15,.65,.3,1)" });
    animation.onfinish = () => star.remove();
  }
}

$("#year").textContent = new Date().getFullYear();
resizeCanvas();
startStarfield();

// ===== Chrysos Heirs gallery + music player + GSAP =====
(() => {
  const grid = $("#heirs-grid"), player = $("#player"), audio = new Audio();
  const playBtn = $("#p-play"), seek = $("#p-seek");
  let cur = -1;
  audio.preload = "none";
  grid.innerHTML = HEIRS.map((h, i) => `<article class="heir-card" style="--c:${h.color}"><button class="heir-body" type="button" data-i="${i}" aria-label="Putar lagu ${h.name}"><span class="heir-no">${String(i + 1).padStart(2, "0")}</span>${h.art ? `<img class="heir-art" src="${h.art}" alt="" loading="lazy" onerror="this.remove()">` : ""}<span class="heir-vname" aria-hidden="true">${h.name.split(" · ")[0]}</span><span class="heir-sigil">${h.sigil}</span><span class="heir-play" aria-hidden="true">▶</span><strong>${h.name}</strong><span class="heir-core">${h.core}</span><span class="heir-track">♪ ${h.title}</span><span class="heir-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button><button class="heir-info" type="button" data-i="${i}" aria-label="Detail ${h.name}">DETAIL ↗</button></article>`).join("");
  const cards = [...grid.querySelectorAll(".heir-body")];

  function play(i) {
    i = (i + HEIRS.length) % HEIRS.length;
    if (i === cur) { audio.paused ? audio.play() : audio.pause(); return; }
    cur = i;
    const h = HEIRS[i];
    audio.src = h.src;
    audio.play().catch(() => {});
    $("#player-title").textContent = h.title;
    $("#player-sub").textContent = `${h.name} · ${h.core}`;
    player.style.setProperty("--c", h.color);
    player.classList.add("show");
    cards.forEach((c, k) => c.classList.toggle("active", k === i));
    const cd = cards[i].parentElement, vis = grid.scrollLeft;
    if (cd.offsetLeft < vis || cd.offsetLeft + cd.offsetWidth > vis + grid.clientWidth) grid.scrollTo({ left: cd.offsetLeft - 4, behavior: "smooth" });
  }
  window.playHeir = play;
  const sync = () => {
    playBtn.textContent = audio.paused ? "▶" : "❚❚";
    cards.forEach((c, k) => c.classList.toggle("playing", k === cur && !audio.paused));
  };
  cards.forEach(c => c.addEventListener("click", () => play(+c.dataset.i)));
  $("#p-prev").addEventListener("click", () => play(cur - 1));
  $("#p-next").addEventListener("click", () => play(cur + 1));
  playBtn.addEventListener("click", () => cur < 0 ? play(0) : play(cur));
  audio.addEventListener("play", sync);
  audio.addEventListener("pause", sync);
  audio.addEventListener("ended", () => play(cur + 1));
  audio.addEventListener("error", () => { showToast(`File audio belum ada: ${HEIRS[cur].src}`); sync(); });
  audio.addEventListener("timeupdate", () => { seek.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0; });
  seek.addEventListener("input", () => { if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration; });

  // GSAP (dimuat dari CDN; situs tetap jalan kalau gagal dimuat)
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero-content > *", { y: 28, autoAlpha: 0, duration: .8, stagger: .09, ease: "power3.out" });
    grid.classList.add("pre");
    const allCards = [...grid.querySelectorAll(".heir-card")];
    const revealHeirs = () => {
      const vis = allCards.filter(c => c.offsetLeft + c.offsetWidth > grid.scrollLeft + 4 && c.offsetLeft < grid.scrollLeft + grid.clientWidth - 4);
      grid.classList.remove("pre");
      vis.forEach((c, i) => gsap.fromTo(c,
        { y: 30 + Math.random() * 16, rotate: (Math.random() - .5) * 2.2, autoAlpha: 0 },
        { y: 0, rotate: 0, autoAlpha: 1, duration: .95 + Math.random() * .3, delay: i * .12 + Math.random() * .08, ease: "expo.out", clearProps: "transform,opacity,visibility" }));
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => ScrollTrigger.create({ trigger: grid, start: "top 85%", once: true, onEnter: revealHeirs }));
    flameToggle.addEventListener("click", () => gsap.fromTo(".profile-card",
      { boxShadow: "0 0 0 rgba(255,220,103,0)" },
      { boxShadow: "0 0 80px rgba(255,220,103,.6)", duration: .6, yoyo: true, repeat: 1, ease: "power2.out", clearProps: "boxShadow" }));
  }
})();

// ===== Efek visual Phainon: bara api emas (Coreflame) =====
(() => {
  if (reduceMotion) return;
  const c = document.createElement("canvas");
  c.id = "embers"; c.setAttribute("aria-hidden", "true"); document.body.appendChild(c);
  const g = c.getContext("2d");
  let W, H, P = [], running = false;
  const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  fit(); addEventListener("resize", fit);
  const spawn = (x, y, n, big) => {
    for (let i = 0; i < n && P.length < 320; i++)
      P.push({ x, y, vx: (Math.random() - .5) * (big ? 2 : .8), vy: -(Math.random() * 1.6 + .4), r: Math.random() * 2.2 + .8, life: 1, d: Math.random() * .012 + .008 });
  };
  const flame = () => document.body.classList.contains("flame-mode");
  function loop() {
    g.clearRect(0, 0, W, H);
    if (flame() && Math.random() < .5) spawn(Math.random() * W, H + 6, 1, true);
    P = P.filter(p => p.life > 0);
    g.shadowBlur = 10; g.shadowColor = "#ffb347";
    for (const p of P) {
      p.x += p.vx + Math.sin(p.y * .03) * .4; p.y += p.vy; p.life -= p.d;
      g.globalAlpha = Math.max(p.life, 0);
      g.fillStyle = p.life > .5 ? "#ffe7a2" : "#ff9a3c";
      g.beginPath(); g.arc(p.x, p.y, p.r * p.life + .3, 0, 6.283); g.fill();
    }
    g.globalAlpha = 1;
    if (P.length || flame()) requestAnimationFrame(loop); else running = false;
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches)
    addEventListener("pointermove", e => { if (Math.random() < .3) { spawn(e.clientX, e.clientY, 1); kick(); } });
  $("#flame-toggle").addEventListener("click", () => setTimeout(kick, 0));
  window.emberBurst = (x, y) => { spawn(x, y, 20, true); kick(); };
})();

// ===== Halaman detail per Heir =====
(() => {
  const m = $("#heir-modal"), panel = m.querySelector(".hm-panel");
  const D = typeof HEIR_DETAILS !== "undefined" ? HEIR_DETAILS : {};
  let idx = 0, lastFocus = null;
  const anim = !!window.gsap && !reduceMotion;
  function open(i) {
    idx = (i + HEIRS.length) % HEIRS.length;
    const h = HEIRS[idx], d = D[h.name] || {};
    m.style.setProperty("--c", h.color);
    $("#hm-sigil").textContent = h.sigil;
    $("#hm-no").textContent = `HEIR ${String(idx + 1).padStart(2, "0")} / 12`;
    $("#hm-name").textContent = h.name;
    $("#hm-epithet").textContent = d.epithet || "Julukan belum diisi";
    $("#hm-core").textContent = h.core.toUpperCase();
    $("#hm-desc").textContent = d.desc || "Belum ada deskripsi. Isi di heirs.js pada bagian HEIR_DETAILS.";
    $("#hm-track").textContent = `♪ ${h.title}`;
    if (m.hidden) {
      lastFocus = document.activeElement;
      m.hidden = false; document.body.style.overflow = "hidden";
      m.querySelector(".hm-close").focus();
      if (anim) gsap.fromTo(panel, { y: 40, scale: .92, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .5, ease: "back.out(1.6)" });
      if (window.emberBurst) emberBurst(innerWidth / 2, innerHeight / 2);
    } else if (anim) {
      gsap.fromTo(panel.querySelectorAll(".hm-sigil,h3,.hm-epithet,.hm-desc"), { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .06, duration: .4 });
    }
  }
  function close() {
    m.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("#heirs-grid").addEventListener("click", e => {
    const b = e.target.closest(".heir-info");
    if (b) open(+b.dataset.i);
  });
  m.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", close));
  $("#hm-prev").addEventListener("click", () => open(idx - 1));
  $("#hm-next").addEventListener("click", () => open(idx + 1));
  $("#hm-play").addEventListener("click", () => window.playHeir(idx));
  addEventListener("keydown", e => {
    if (m.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open(idx - 1);
    if (e.key === "ArrowRight") open(idx + 1);
  });
})();

// ===== Galeri Heirs memanjang (geser / drag / panah) =====
(() => {
  const g = $("#heirs-grid"), prev = $("#hs-prev"), next = $("#hs-next"), fill = $("#hs-fill");
  const upd = () => {
    fill.style.width = ((g.scrollLeft + g.clientWidth) / g.scrollWidth * 100) + "%";
    prev.disabled = g.scrollLeft < 4;
    next.disabled = g.scrollLeft > g.scrollWidth - g.clientWidth - 4;
  };
  const page = dir => g.scrollBy({ left: dir * (g.clientWidth + 16), behavior: reduceMotion ? "auto" : "smooth" });
  prev.addEventListener("click", () => page(-1));
  next.addEventListener("click", () => page(1));
  g.addEventListener("scroll", upd, { passive: true });
  addEventListener("resize", upd); upd();
  let down = false, moved = false, sx = 0, sl = 0;
  g.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = g.scrollLeft;
  });
  addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { moved = true; g.classList.add("dragging"); }
    if (moved) g.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => { down = false; g.classList.remove("dragging"); });
  g.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
})();

// ===== AWAKEN FLAME: api menjalar dari tombol, bergerak tidak beraturan =====
(() => {
  if (reduceMotion) return;
  const fc = document.createElement("canvas"); fc.id = "firewall"; fc.setAttribute("aria-hidden", "true");
  const vig = document.createElement("div"); vig.id = "fire-vignette";
  const cf = document.createElement("div"); cf.className = "card-fire";
  document.body.append(fc, vig); $(".hero-visual").prepend(cf);
  const g = fc.getContext("2d"), turb = $("#heat-turb"), dmap = $("#heat-map");
  let W, H, on = false, k = 0, raf = 0, spread = 0, ox = .5;
  const fit = () => { W = fc.width = Math.ceil(innerWidth / 3); H = fc.height = Math.ceil(innerHeight * .3 / 3); };
  fit(); addEventListener("resize", fit);
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const vn = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
  const LAYERS = [["rgba(170,28,10,.55)", 1, .95, 1], ["rgba(255,105,20,.6)", 1.4, .72, 2], ["rgba(255,205,90,.62)", 2, .45, 3]];
  function draw(ms) {
    const t = ms / 1000;
    g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    for (const [col, sp, hh, sd] of LAYERS) {
      const gr = g.createLinearGradient(0, H, 0, H * (1 - hh));
      gr.addColorStop(0, col); gr.addColorStop(1, "rgba(255,150,40,0)");
      g.fillStyle = gr; g.beginPath(); g.moveTo(0, H);
      const gust = .7 + .6 * vn(t * .6 + sd * 7);
      for (let x = 0; x <= W; x += 3) {
        const d = Math.abs(x / W - ox), e = Math.min(1, Math.max(0, (spread * 1.5 - d) / .3));
        const n = vn(x * .03 + t * sp * 1.6 + sd * 11) * .55 + vn(x * .1 - t * sp * 2.8 + sd * 5) * .33 + vn(x * .33 + t * sp * 6 + sd) * .12;
        g.lineTo(x, H * (1 - Math.min(1, hh * e * (.12 + n * 1.15) * gust)));
      }
      g.lineTo(W, H); g.closePath(); g.fill();
    }
  }
  function loop(ms) {
    k = on ? k + (1 - k) * .05 + .002 : k - .03; k = Math.min(1, Math.max(0, k));
    if (on && spread < 1.6) spread += .016;
    const fl = .78 + .22 * vn(ms / 85);
    fc.style.opacity = k * .85;
    vig.style.opacity = k * fl;
    cf.style.opacity = k * (.75 + .25 * vn(ms / 120 + 4));
    cf.style.transform = `scale(${1 + .07 * (vn(ms / 160) - .5) + .04 * (vn(ms / 55 + 9) - .5)})`;
    dmap.setAttribute("scale", (4 * k).toFixed(1));
    turb.setAttribute("baseFrequency", `0.012 ${(.05 + .02 * vn(ms / 500)).toFixed(3)}`);
    if (k > 0) draw(ms);
    if (on || k > 0) raf = requestAnimationFrame(loop); else { raf = 0; g.clearRect(0, 0, W, H); }
  }
  function ignite(btn) {
    if (!window.gsap) return;
    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    ox = cx / innerWidth; spread = 0;
    gsap.fromTo(btn, { scale: 1 }, { keyframes: [{ scale: .93, duration: .12 }, { scale: 1.06, duration: .2, ease: "power2.out" }, { scale: 1, duration: .5, ease: "elastic.out(1,.45)" }] });
    const bloom = document.createElement("div"); bloom.className = "ignite-flash";
    bloom.style.background = `radial-gradient(circle at ${cx}px ${cy}px,rgba(255,225,150,.85),rgba(255,120,30,.35) 14%,transparent 38%)`;
    document.body.appendChild(bloom);
    gsap.fromTo(bloom, { opacity: 0 }, { keyframes: [{ opacity: .9, duration: .16, ease: "power2.out" }, { opacity: 0, duration: 1.1, ease: "power2.in" }], onComplete: () => bloom.remove() });
    gsap.fromTo("main", { x: 0, y: 0 }, { keyframes: [{ x: -4, y: 1 }, { x: 3.5, y: -1 }, { x: -2.5, y: .5 }, { x: 1.5, y: 0 }, { x: -.6 }, { x: 0, y: 0 }], duration: .55, delay: .14, ease: "sine.inOut", clearProps: "x,y" });
    gsap.fromTo(".hero h1 .gold-text", { filter: "brightness(3) saturate(1.5)" }, { filter: "brightness(1) saturate(1)", duration: 1.8, delay: .2, ease: "power2.out", clearProps: "filter" });
    if (window.emberBurst) [60, 260, 520].forEach(d => setTimeout(() => emberBurst(cx + (Math.random() - .5) * 120, cy), d));
  }
  flameToggle.addEventListener("click", () => {
    on = document.body.classList.contains("flame-mode");
    if (on) ignite(flameToggle);
    if (!raf) raf = requestAnimationFrame(loop);
  });
})();

// ===== Animasi tambahan GSAP =====
(() => {
  if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
  const bar = document.createElement("div"); bar.id = "scroll-bar"; document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { scrub: .3, start: 0, end: "max" } });
  gsap.to(".hero-visual", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  ScrollTrigger.batch(".section-heading h2", {
    start: "top 88%", once: true,
    onEnter: els => gsap.fromTo(els, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: .9, stagger: .1, ease: "power3.out", clearProps: "clipPath" })
  });
})();

// ===== Foto profil: baru dimuat & ditampilkan saat Awaken Flame ditekan =====
flameToggle.addEventListener("click", () => {
  const photo = $(".art-photo");
  if (photo && !photo.getAttribute("src") && photo.dataset.src) photo.src = photo.dataset.src;
});

// ===== Bintang rahasia: quote & efek berbeda untuk tiap Chrysos Heir =====
(() => {
  const Q = typeof HEIR_QUOTES !== "undefined" ? HEIR_QUOTES : {};
  const R = (a, b) => a + Math.random() * (b - a), pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const T = (x, y, s = 1, r = 0, o = 1) => ({ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${s}) rotate(${r}deg)`, opacity: o });
  function spark(ch, color, size, x, y, frames, dur, easing = "ease-out", delay = 0) {
    const el = document.createElement("span");
    el.textContent = ch; el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, { position: "fixed", left: x + "px", top: y + "px", zIndex: 120, pointerEvents: "none", color, fontSize: size + "px", textShadow: `0 0 12px ${color}` });
    document.body.appendChild(el);
    el.animate(frames, { duration: dur, easing, delay, fill: "both" }).onfinish = () => el.remove();
  }
  const FX = {
    rise: (h, o) => { for (let i = 0; i < 22; i++) { const x = R(-80, 80); spark(pick(["✦", "✧"]), h.color, R(12, 26), o.x, o.y, [T(0, 0, .3, 0, 1), T(x * .5, -R(120, 240), 1, R(-30, 30), .9), T(x, -R(300, 470), .3, R(-60, 60), 0)], R(1100, 1700), "cubic-bezier(.2,.6,.3,1)", R(0, 250)); } },
    blast: (h, o) => { spark("○", h.color, 40, o.x, o.y, [T(0, 0, .2, 0, 1), T(0, 0, 9, 0, 0)], 700);
      for (let i = 0; i < 28; i++) { const a = R(0, 6.28), d = R(120, 330); spark("✹", h.color, R(12, 24), o.x, o.y, [T(0, 0, .3, 0, 1), T(Math.cos(a) * d, Math.sin(a) * d, 1, R(-200, 200), 0)], R(500, 900), "cubic-bezier(.1,.8,.2,1)"); } },
    spiral: (h, o) => { for (let i = 0; i < 30; i++) { const a = i * .55, d = 20 + i * 9; spark("✧", h.color, R(12, 22), o.x, o.y, [T(0, 0, .2, 0, 0), T(Math.cos(a) * d, Math.sin(a) * d, 1, i * 25, 1), T(Math.cos(a + 1) * (d + 40), Math.sin(a + 1) * (d + 40), .4, i * 40, 0)], 1500, "ease-out", i * 35); } },
    confetti: (h, o) => { for (let i = 0; i < 30; i++) { const x = R(-160, 160); spark(pick(["♥", "✦", "●", "✧"]), pick([h.color, "#fff", "#ffd1ec"]), R(10, 22), o.x, o.y, [T(0, 0, .4, 0, 1), T(x * .6, -R(140, 260), 1, R(-120, 120), 1), T(x, R(200, 420), .8, R(-300, 300), 0)], R(1400, 2000), "cubic-bezier(.3,.6,.5,1)"); } },
    drift: (h, o) => { for (let i = 0; i < 16; i++) { const x = R(-60, 60), y0 = -R(40, 140); spark(pick(["☾", "✿", "✧"]), h.color, R(14, 26), o.x, o.y + y0, [T(0, 0, .5, 0, 0), T(x - 30, 90, 1, 30, .9), T(x + 30, 200, .9, -30, .8), T(x - 40, 320, .7, 40, 0)], R(2200, 3200), "ease-in-out", R(0, 500)); } },
    scan: (h, o) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; for (let n = 0; n < 3; n++) spark(pick(["▪", "✚"]), h.color, 12 + n * 3, o.x, o.y, [T(0, 0, 1, 0, 1), T(Math.cos(a) * (140 + n * 70), Math.sin(a) * (140 + n * 70), 1, 0, 0)], 700 + n * 150, "steps(7)"); } },
    glitch: (h, o) => { for (let i = 0; i < 16; i++) { const x = R(40, innerWidth - 40), y = R(60, innerHeight - 60); spark(pick(["✸", "▮", "✧"]), pick([h.color, "#3ff"]), R(14, 30), x, y, [{ opacity: 0 }, { opacity: 1, transform: "translate(-50%,-50%)" }, { opacity: 0 }, { opacity: 1, transform: "translate(-30%,-60%) skewX(20deg)" }, { opacity: 0 }], R(400, 800), "steps(1)", R(0, 500)); } },
    crown: (h, o) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; spark("❈", h.color, 22, o.x, o.y, [T(0, 0, .2, 0, 0), T(Math.cos(a) * 150, Math.sin(a) * 150, 1, 90, 1), T(Math.cos(a) * 170, Math.sin(a) * 170, 1, 180, 0)], 1600, "ease-out", i * 40); }
      spark("♛", h.color, 34, o.x, o.y - 170, [T(0, 40, .3, 0, 0), T(0, 0, 1, 0, 1), T(0, -20, 1, 0, 0)], 1800, "ease-out", 300); },
    bubbles: (h, o) => { for (let i = 0; i < 18; i++) { const x = R(-70, 70), w = R(14, 34); spark("○", h.color, R(10, 30), o.x, o.y, [T(0, 0, .4, 0, 0), T(x + w, -120, 1, 0, .9), T(x - w, -260, 1.1, 0, .8), T(x + w, -420, 1.2, 0, 0)], R(1800, 2800), "ease-in-out", R(0, 600)); } },
    meteor: (h, o) => { for (let i = 0; i < 12; i++) { const x = R(innerWidth * .3, innerWidth), s = o.y * 0; spark("✷", h.color, R(14, 26), x, -20, [T(0, 0, 1, 0, 0), T(-60, 60, 1, 0, 1), T(-innerWidth * .6, innerHeight * .8, .5, 0, 0)], R(900, 1400), "cubic-bezier(.4,0,.8,.6)", i * 110 + s); } },
    quake: (h, o) => { const m = $("main"); if (m) m.animate([{ translate: "0 0" }, { translate: "-4px 3px" }, { translate: "4px -3px" }, { translate: "0 0" }], { duration: 160, iterations: 3 });
      for (let i = 0; i < 18; i++) { const x = R(-140, 140); spark(pick(["⚝", "◆", "▲"]), h.color, R(12, 24), o.x, o.y, [T(0, 0, .5, 0, 1), T(x * .5, -R(60, 150), 1, R(-90, 90), 1), T(x, R(120, 240), 1, R(-200, 200), 1), T(x * 1.05, R(90, 200), 1, R(-220, 220), 1), T(x * 1.1, R(130, 240), 1, R(-240, 240), 0)], R(1100, 1500), "ease-in"); } },
    float: (h, o) => { for (let i = 0; i < 16; i++) { const x = R(-90, 90); spark(pick(["❋", "✧"]), h.color, R(12, 24), o.x, o.y, [T(0, 0, .3, 0, 0), T(x - 20, -100, 1, -20, .9), T(x + 25, -220, 1, 25, .8), T(x - 15, -340, .8, -15, 0)], R(2200, 3200), "ease-in-out", R(0, 500)); } }
  };
  const star = $("#secret-star");
  let last = -1;
  star.addEventListener("click", () => {
    let i;
    do { i = Math.floor(Math.random() * HEIRS.length); } while (HEIRS.length > 1 && i === last);
    last = i;
    const h = HEIRS[i], q = Q[h.name] || { fx: "rise", q: "Setiap langkah ke depan adalah bagian dari ceritamu." };
    // toast berwarna sesuai Heir
    const from = document.createElement("small"); from.className = "toast-from"; from.textContent = h.name.toUpperCase();
    toastMessage.textContent = ""; toastMessage.append(from, document.createTextNode(q.q));
    toast.style.setProperty("--tc", h.color);
    $(".toast-symbol").textContent = h.sigil;
    toast.classList.add("heir", "show");
    // bintang ikut berganti warna
    star.style.color = h.color; star.style.borderColor = h.color; star.style.boxShadow = `0 0 22px ${h.color}66`;
    if (!reduceMotion) { const r = star.getBoundingClientRect(); (FX[q.fx] || FX.rise)(h, { x: r.left + r.width / 2, y: r.top + r.height / 2 }); }
  });
})();
