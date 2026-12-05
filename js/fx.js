/* Visual effects and the interactive terminal.
   Depends on app.js (window.RK, "rk:lang" event) and content.js. */
(function () {
  "use strict";

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  var THEME_KEY = "rk-theme";
  var firstLang = true;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function T() { return window.RK ? window.RK.t() : window.CONTENT.en; }

  /* ================= text scramble on language switch ================= */
  var GLYPHS = {
    kk: "АӘБВГҒДЕЁЖЗИЙКҚЛМНҢОӨПРСТУҰҮФХҺЦЧШЩЪЫІЬЭЮЯ",
    ru: "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ",
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  };
  function scramble(el, lang) {
    var target = el.textContent;
    if (!target || target.length > 60) return;
    var pool = GLYPHS[lang] || GLYPHS.en;
    var frame = 0, total = 18 + Math.min(target.length, 20);
    if (el._scr) cancelAnimationFrame(el._scr);
    (function step() {
      var out = "";
      for (var i = 0; i < target.length; i++) {
        var ch = target[i];
        var settle = (i / target.length) * total * 0.7 + 6;
        if (ch === " " || frame >= settle) out += ch;
        else out += pool[(Math.random() * pool.length) | 0];
      }
      el.textContent = out;
      if (frame++ < total) el._scr = requestAnimationFrame(step);
      else el.textContent = target;
    })();
  }

  /* ================= count-up for hero numbers ================= */
  function countUp(dt) {
    var final = dt.textContent;
    var nums = final.match(/\d+(\.\d+)?/g);
    if (!nums) return;
    var start = null, dur = 1400;
    function fmt(p) {
      var k = 0;
      return final.replace(/\d+(\.\d+)?/g, function (m) {
        var target = parseFloat(nums[k++]);
        var dec = (m.split(".")[1] || "").length;
        return (target * p).toFixed(dec);
      });
    }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 4);
      dt.textContent = p < 1 ? fmt(e) : final;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function wireStats() {
    var stats = document.getElementById("stats");
    if (!stats || reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          stats.querySelectorAll(".stat-n").forEach(countUp);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(stats);
  }

  document.addEventListener("rk:lang", function (e) {
    if (firstLang) { firstLang = false; return; }
    if (reduce) return;
    document.querySelectorAll(".sec-head h2, .kicker, .nav a, .contact-big").forEach(function (el) {
      scramble(el, e.detail.lang);
    });
    document.querySelectorAll(".stat-n").forEach(countUp);
  });

  /* ================= theme ================= */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-btn");
    if (btn) btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#12110e" : "#f2ede3");
    document.dispatchEvent(new Event("rk:theme"));
  }
  function currentTheme() { return document.documentElement.getAttribute("data-theme") || "light"; }
  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    store(THEME_KEY, next);
    if (document.startViewTransition && !reduce) document.startViewTransition(function () { applyTheme(next); });
    else applyTheme(next);
    return next;
  }
  var savedTheme = store(THEME_KEY);
  applyTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  /* ================= scroll progress ================= */
  function wireProgress() {
    var bar = document.querySelector(".progress");
    if (!bar) return;
    var ticking = false;
    function upd() {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* ================= hero 3D globe: arcs from Almaty to the world ================= */
  function wireGlobe() {
    var cv = document.getElementById("globe");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), box = cv.parentElement;
    var W, H, R, cx, cy, dpr, pts = [], arcs = [], visible = true, running = false;
    var rotY = -1.2, rotX = -0.35, vy = 0.0022, targetX = -0.35, drag = null;
    var N = 520, FOV = 900;
    function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
    function ll(lat, lon) {
      var la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
      return [Math.cos(la) * Math.sin(lo), -Math.sin(la), Math.cos(la) * Math.cos(lo)];
    }
    var ALA = ll(43.24, 76.89);
    // fibonacci sphere
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    // destinations: real-ish cities served by the product
    var cities = [[40.7, -74], [51.5, -0.1], [52.5, 13.4], [48.9, 2.35], [35.7, 139.7], [-33.9, 151.2], [37.8, -122.4],
                  [25.2, 55.3], [1.35, 103.8], [-23.5, -46.6], [19.4, -99.1], [41, 28.9], [43.7, -79.4], [59.3, 18.1], [28.6, 77.2]];
    cities.forEach(function (c, k) { arcs.push({ to: ll(c[0], c[1]), t: Math.random(), speed: 0.004 + Math.random() * 0.004, delay: k * 0.07 }); });

    function slerp(a, b, t) {
      var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], om = Math.acos(Math.max(-1, Math.min(1, d))), so = Math.sin(om) || 1;
      var k1 = Math.sin((1 - t) * om) / so, k2 = Math.sin(t * om) / so, lift = 1 + Math.sin(Math.PI * t) * 0.28 * (om / Math.PI + 0.4);
      return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
    }
    function rot(p) {
      var cy_ = Math.cos(rotY), sy = Math.sin(rotY), cx_ = Math.cos(rotX), sx = Math.sin(rotX);
      var x = p[0] * cy_ + p[2] * sy, z = -p[0] * sy + p[2] * cy_;
      var y = p[1] * cx_ - z * sx; z = p[1] * sx + z * cx_;
      return [x, y, z];
    }
    function proj(p) {
      var q = rot(p), s = FOV / (FOV - q[2] * R);
      return { x: cx + q[0] * R * s, y: cy + q[1] * R * s, z: q[2], s: s };
    }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = box.clientWidth; H = box.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.42; cx = W / 2; cy = H / 2;
    }
    function frame() {
      if (!visible) { running = false; return; }
      var ink = css("--ink"), sig = css("--signal");
      ctx.clearRect(0, 0, W, H);
      if (!drag) { rotY += vy; rotX += (targetX - rotX) * 0.04; }
      // sphere dots
      ctx.fillStyle = ink;
      for (var i = 0; i < pts.length; i++) {
        var p = proj(pts[i]);
        var a = p.z > 0 ? 0.12 + p.z * 0.5 : 0.05;
        ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(p.x, p.y, (p.z > 0 ? 1.5 : 1) * p.s, 0, 6.283); ctx.fill();
      }
      // arcs + packets
      ctx.lineWidth = 1.2;
      arcs.forEach(function (arc) {
        ctx.strokeStyle = sig;
        ctx.beginPath();
        for (var k = 0; k <= 40; k++) {
          var q = proj(slerp(ALA, arc.to, k / 40));
          ctx.globalAlpha = q.z > -0.15 ? 0.35 : 0.07;
          if (k === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
        if (!reduce) arc.t += arc.speed;
        if (arc.t > 1.15) arc.t = -arc.delay;
        for (var tr = 0; tr < 6; tr++) {
          var tt = arc.t - tr * 0.02;
          if (tt < 0 || tt > 1) continue;
          var pk = proj(slerp(ALA, arc.to, tt));
          ctx.globalAlpha = (pk.z > -0.15 ? 1 : 0.2) * (1 - tr / 6);
          ctx.fillStyle = sig;
          ctx.beginPath(); ctx.arc(pk.x, pk.y, (2.6 - tr * 0.3) * pk.s, 0, 6.283); ctx.fill();
        }
        var end = proj(arc.to);
        if (end.z > 0) { ctx.globalAlpha = 0.8; ctx.fillStyle = sig; ctx.beginPath(); ctx.arc(end.x, end.y, 2.2, 0, 6.283); ctx.fill(); }
      });
      // Almaty beacon
      var al = proj(ALA), pulse = (performance.now() / 1400) % 1;
      if (al.z > -0.2) {
        ctx.globalAlpha = 1; ctx.fillStyle = sig;
        ctx.beginPath(); ctx.arc(al.x, al.y, 4.5, 0, 6.283); ctx.fill();
        ctx.globalAlpha = 1 - pulse; ctx.strokeStyle = sig; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(al.x, al.y, 4 + pulse * 22, 0, 6.283); ctx.stroke();
        ctx.globalAlpha = 0.9; ctx.fillStyle = ink; ctx.font = "600 11px 'JetBrains Mono', monospace";
        var label = "ALMATY 43.24°N 76.89°E", lw = ctx.measureText(label).width;
        ctx.fillText(label, al.x + 10 + lw > W - 4 ? al.x - 10 - lw : al.x + 10, al.y - 10);
      }
      ctx.globalAlpha = 1;
      if (reduce) { running = false; return; }
      requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
    // interaction: mouse tilt + drag to spin (pointer events = mouse and touch)
    box.addEventListener("pointermove", function (e) {
      var r = cv.getBoundingClientRect();
      if (drag) {
        rotY = drag.ry + (e.clientX - drag.x) * 0.008;
        rotX = Math.max(-1.2, Math.min(1.2, drag.rx + (e.clientY - drag.y) * 0.006));
        start();
      } else if (fine) {
        targetX = -0.35 + ((e.clientY - r.top) / r.height - 0.5) * 0.5;
      }
    });
    cv.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; cv.setPointerCapture(e.pointerId); cv.classList.add("grabbing"); });
    function endDrag() { if (drag) { targetX = rotX; drag = null; cv.classList.remove("grabbing"); } }
    cv.addEventListener("pointerup", endDrag); cv.addEventListener("pointercancel", endDrag);
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(box);
    addEventListener("resize", function () { size(); start(); });
    document.addEventListener("rk:theme", start);
    size(); start();
  }

  /* ================= 3D tilt cards ================= */
  function wireTilt() {
    if (reduce || !fine) return;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".project, .card");
      document.querySelectorAll(".tilting").forEach(function (c) { if (c !== card) { c.classList.remove("tilting"); c.style.transform = ""; } });
      if (!card) return;
      var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("tilting");
      card.style.transform = "perspective(900px) rotateX(" + (-py * 9) + "deg) rotateY(" + (px * 11) + "deg) translateZ(0)";
      card.style.setProperty("--mx", (px + 0.5) * 100 + "%");
      card.style.setProperty("--my", (py + 0.5) * 100 + "%");
    });
  }

  /* ================= mini-game: be the AI agent ================= */
  function wireGame() {
    var root = document.getElementById("game");
    if (!root) return;
    var board = document.getElementById("g-board"), overlay = document.getElementById("g-overlay");
    var startBtn = document.getElementById("g-start"), result = document.getElementById("g-result");
    var elSaved = document.getElementById("g-saved"), elLost = document.getElementById("g-lost"), elTime = document.getElementById("g-time");
    var SUBS = [
      ["StreamBox", 12.99, "▶"], ["FitClub+", 24.99, "♥"], ["CloudDrive", 9.99, "☁"], ["MusicNow", 10.99, "♪"],
      ["NewsDaily", 7.99, "≡"], ["PhotoPro", 14.99, "◐"], ["LinguaGo", 12.99, "文"], ["GameVault", 16.99, "◆"],
      ["VPN Shield", 11.99, "⛨"], ["MealKit", 19.99, "✿"], ["AI Writer", 20.00, "✎"], ["Meditate", 8.99, "☾"]
    ];
    var SLOTS = 9, saved, lost, timeLeft, playing = false, spawnT, clockT, ended = false;
    var money = function (v) { return "$" + v.toFixed(2).replace(/\.00$/, ""); };
    function hud() { elSaved.textContent = money(saved); elLost.textContent = money(lost); elTime.textContent = timeLeft; }
    function freeSlots() { return [].filter.call(board.children, function (c) { return !c.firstChild; }); }
    function build() {
      board.textContent = "";
      for (var i = 0; i < SLOTS; i++) { var d = document.createElement("div"); d.className = "g-slot"; board.appendChild(d); }
    }
    function spawn() {
      if (!playing) return;
      var free = freeSlots();
      if (free.length) {
        var slot = free[(Math.random() * free.length) | 0], sub = SUBS[(Math.random() * SUBS.length) | 0];
        var used = Math.random() < 0.33, t = T().game;
        var life = Math.max(1500, 2900 - (30 - timeLeft) * 45);
        var b = document.createElement("button");
        b.type = "button";
        b.className = "g-card " + (used ? "g-used" : "g-unused");
        b.style.setProperty("--life", life + "ms");
        b.setAttribute("aria-label", t.cancel + ": " + sub[0] + ", " + money(sub[1]) + t.perMonth + ", " + (used ? t.used : t.unused));
        var ic = document.createElement("span"); ic.className = "g-ic"; ic.textContent = sub[2]; ic.setAttribute("aria-hidden", "true");
        var nm = document.createElement("span"); nm.className = "g-name"; nm.textContent = sub[0];
        var pr = document.createElement("span"); pr.className = "g-price mono"; pr.textContent = money(sub[1]) + t.perMonth;
        var tg = document.createElement("span"); tg.className = "g-tag mono"; tg.textContent = used ? t.used : t.unused;
        var bar = document.createElement("span"); bar.className = "g-bar"; bar.setAttribute("aria-hidden", "true");
        [ic, nm, pr, tg, bar].forEach(function (n) { b.appendChild(n); });
        var done = false;
        var expire = setTimeout(function () {
          if (done || !playing) return; done = true;
          if (!used) { lost += sub[1]; float(slot, "−" + money(sub[1]), "bad"); hud(); }
          b.remove();
        }, life);
        b.addEventListener("click", function () {
          if (done || !playing) return; done = true; clearTimeout(expire);
          if (used) { lost += sub[1]; float(slot, "−" + money(sub[1]), "bad"); root.classList.remove("shake"); void root.offsetWidth; root.classList.add("shake"); }
          else { saved += sub[1]; float(slot, "+" + money(sub[1]), "good"); }
          hud(); b.remove();
        });
        slot.appendChild(b);
      }
      spawnT = setTimeout(spawn, Math.max(380, 800 - (30 - timeLeft) * 14));
    }
    function float(slot, text, kind) {
      var f = document.createElement("span");
      f.className = "g-float mono " + kind; f.textContent = text; f.setAttribute("aria-hidden", "true");
      slot.appendChild(f);
      setTimeout(function () { f.remove(); }, 900);
    }
    function showResult() {
      var t = T().game;
      result.textContent = t.result.replace("{saved}", money(saved)).replace("{lost}", money(lost));
      startBtn.textContent = t.again;
    }
    function end() {
      playing = false; ended = true;
      document.body.classList.remove("game-playing");
      clearTimeout(spawnT); clearInterval(clockT);
      [].forEach.call(board.querySelectorAll(".g-card"), function (c) { c.remove(); });
      showResult();
      overlay.hidden = false;
      startBtn.focus();
    }
    function start() {
      saved = 0; lost = 0; timeLeft = 30; playing = true; ended = false;
      document.body.classList.add("game-playing");
      build(); hud();
      overlay.hidden = true;
      spawn();
      clockT = setInterval(function () { timeLeft--; hud(); if (timeLeft <= 0) end(); }, 1000);
      var first = board.querySelector(".g-card"); if (first) first.focus();
    }
    startBtn.addEventListener("click", start);
    document.addEventListener("rk:lang", function () {
      if (ended) showResult();
      else if (!playing) { startBtn.textContent = T().game.start; result.textContent = ""; }
    });
    // pause-free: stop when the board scrolls fully out of view
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (!es[0].isIntersecting && playing) end(); }).observe(root);
    build();
  }

  /* ================= magnetic buttons ================= */
  function wireMagnets() {
    if (reduce || !fine) return;
    document.querySelectorAll(".btn, .links a").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        b.style.translate = x + "px " + y + "px";
      });
      b.addEventListener("mouseleave", function () { b.style.translate = ""; });
    });
  }

  /* ================= terminal (⌘K) ================= */
  var term, out, input, lastFocus, history = [], hIdx = 0;
  var SECTIONS = ["about", "education", "learning", "work", "projects", "achievements", "interests", "plans", "contact"];

  function line(text, cls) {
    var p = document.createElement("p");
    p.className = "t-line" + (cls ? " " + cls : "");
    p.textContent = text;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }
  function openTerm() {
    if (!term) return;
    lastFocus = document.activeElement;
    term.hidden = false;
    store("rk-term-seen", "1");
    var tz = document.getElementById("term-teaser"); if (tz) tz.hidden = true;
    document.body.classList.add("term-open");
    if (!out.childElementCount) { line(T().term.welcome, "t-dim"); line(T().term.hint, "t-dim"); }
    setTimeout(function () { input.focus(); }, 30);
  }
  function closeTerm() {
    if (!term || term.hidden) return;
    term.hidden = true;
    document.body.classList.remove("term-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function goto(id) {
    closeTerm();
    var el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  }

  function run(raw) {
    var t = T(), cmd = raw.trim().toLowerCase(), parts = cmd.split(/\s+/), c = parts[0], arg = parts[1];
    line("$ " + raw, "t-cmd");
    if (!c) return;
    switch (c) {
      case "help": t.term.help.forEach(function (h) { line(h); }); break;
      case "whoami": line(t.meta.title); line(t.hero.kicker, "t-dim"); break;
      case "about": line(t.about.p1); break;
      case "education": t.education.forEach(function (e) { line(e.period + "  " + e.title); line("  " + e.detail, "t-dim"); }); break;
      case "work": t.work.forEach(function (w) { line(w.period + "  " + w.role + " @ " + w.org); }); break;
      case "projects": t.projects.forEach(function (p, i) { line(String(i + 1).padStart(2, "0") + "  " + p.name + " — " + p.text); }); break;
      case "skills": line("Python · FastAPI · SQLAlchemy · PostgreSQL · Redis · RabbitMQ · Celery"); line("AWS · GCP · Kubernetes · Docker · Terraform · Helm · ArgoCD", "t-dim"); line("OpenAI · Claude · Gemini · Whisper · C++", "t-dim"); break;
      case "contact": line("LinkedIn  linkedin.com/in/rasul"); line("GitHub    github.com/monlaf-sfk"); line("Email     rassulkerimzhanov [at] gmail [dot] com"); break;
      case "lang":
        if (["kk", "ru", "en"].indexOf(arg) === -1) { line(t.term.langUsage, "t-err"); break; }
        window.RK.setLang(arg); line(T().term.langSet + " " + arg.toUpperCase(), "t-ok"); break;
      case "theme": var th = toggleTheme(); line(t.term.themeSet + " " + th, "t-ok"); break;
      case "goto": case "cd":
        if (SECTIONS.indexOf(arg) === -1) { line(t.term.gotoUsage + " " + SECTIONS.join(" | "), "t-err"); break; }
        goto(arg); break;
      case "date": line(new Date().toLocaleString(window.RK.getLang() === "en" ? "en-GB" : window.RK.getLang() === "ru" ? "ru-RU" : "kk-KZ", { timeZone: "Asia/Almaty" }) + " (Almaty)"); break;
      case "sudo": line(t.term.sudo, "t-err"); break;
      case "ls": line(SECTIONS.join("  ")); break;
      case "clear": out.textContent = ""; break;
      case "exit": case "quit": closeTerm(); break;
      default: line(t.term.unknown.replace("{cmd}", c), "t-err");
    }
  }

  function wireTerm() {
    term = document.getElementById("terminal");
    if (!term) return;
    out = document.getElementById("t-out");
    input = document.getElementById("t-in");
    document.querySelectorAll("[data-open-term]").forEach(function (b) { b.addEventListener("click", openTerm); });
    term.addEventListener("click", function (e) { if (e.target === term || e.target.hasAttribute("data-close-term")) closeTerm(); });
    document.getElementById("t-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.slice(0, 120);
      if (v.trim()) { history.push(v); hIdx = history.length; }
      input.value = "";
      run(v);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && history.length) { hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; e.preventDefault(); }
      if (e.key === "ArrowDown" && history.length) { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; e.preventDefault(); }
      if (e.key === "Tab") {
        e.preventDefault();
        var cmds = ["help", "whoami", "about", "education", "work", "projects", "skills", "contact", "lang", "theme", "goto", "date", "ls", "clear", "exit"];
        var m = cmds.filter(function (c) { return c.indexOf(input.value.trim()) === 0; });
        if (m.length === 1) input.value = m[0] + " ";
      }
    });
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); term.hidden ? openTerm() : closeTerm(); }
      else if (e.key === "Escape") closeTerm();
      else if (e.key === "/" && term.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openTerm(); }
    });
    // keep focus inside the dialog
    term.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || e.target === input) return;
      var f = term.querySelectorAll("button, input");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    });
  }

  function wireTeaser() {
    var tz = document.getElementById("term-teaser"), fab = document.querySelector(".term-fab");
    if (!tz || !fab) return;
    setTimeout(function () { fab.classList.add("in"); }, 1800);
    if (store("rk-term-seen")) return;
    setTimeout(function () {
      if (!term || !term.hidden || store("rk-term-seen")) return;
      tz.textContent = T().ui.teaser;
      tz.hidden = false;
      setTimeout(function () { tz.hidden = true; }, 7000);
    }, 7000);
    tz.addEventListener("click", openTerm);
  }

  function boot() {
    var tb = document.getElementById("theme-btn");
    if (tb) tb.addEventListener("click", toggleTheme);
    applyTheme(currentTheme());
    wireStats(); wireProgress(); wireGlobe(); wireTilt(); wireMagnets(); wireTerm(); wireTeaser(); wireGame();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
