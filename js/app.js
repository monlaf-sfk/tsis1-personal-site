(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "rk-lang";
  var C = window.CONTENT;

  /* ---------- helpers ---------- */
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function fill(id, items, render) {
    var root = document.getElementById(id);
    if (!root) return;
    root.textContent = "";
    items.forEach(function (it, i) {
      var node = render(it, i);
      node.classList.add("reveal");
      node.style.setProperty("--i", i);
      root.appendChild(node);
    });
  }
  function storageGet() { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } }
  function storageSet(v) { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* private mode: ignore */ } }

  /* ---------- language detection ---------- */
  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    var saved = storageGet();
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (nav === "kk") return "kk";
    if (nav === "ru") return "ru";
    return "en";
  }

  /* ---------- rendering ---------- */
  function render(lang) {
    var t = C[lang] || C.en;

    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        var v = get(t, p[1]);
        if (typeof v === "string") n.setAttribute(p[0], v);
      });
    });

    fill("stats", t.stats, function (s) {
      var w = el("div", "stat");
      var dt = el("dt", "stat-n mono", s.n);
      var dd = el("dd", "stat-l", s.l);
      w.appendChild(dt); w.appendChild(dd);
      return w;
    });

    fill("edu-list", t.education, function (e) {
      var li = el("li", "edu-item");
      li.appendChild(el("span", "edu-period mono", e.period));
      var body = el("div");
      body.appendChild(el("h3", "edu-title", e.title));
      body.appendChild(el("p", "edu-detail", e.detail));
      li.appendChild(body);
      return li;
    });

    fill("course-list", t.courses, function (c) {
      var li = el("li", "card");
      li.appendChild(el("span", "card-code mono", c.code));
      li.appendChild(el("h3", "card-title", c.name));
      li.appendChild(el("p", "card-text", c.text));
      return li;
    });

    fill("flow-list", t.flow.nodes, function (n, i) {
      var li = el("li", "flow-node");
      li.style.setProperty("--d", i);
      li.appendChild(el("span", "flow-idx mono", String(i + 1).padStart(2, "0")));
      li.appendChild(el("strong", "flow-name", n.t));
      li.appendChild(el("span", "flow-desc", n.d));
      if (i < t.flow.nodes.length - 1) {
        var w = el("span", "flow-wire");
        w.setAttribute("aria-hidden", "true");
        for (var k = 0; k < 3; k++) { var dot = el("i"); dot.style.setProperty("--k", k); w.appendChild(dot); }
        li.appendChild(w);
      }
      return li;
    });

    fill("work-list", t.work, function (w) {
      var li = el("li", "job");
      var head = el("div", "job-head");
      head.appendChild(el("span", "job-period mono", w.period));
      var h = el("h3", "job-title");
      h.appendChild(document.createTextNode(w.role + " "));
      h.appendChild(el("span", "job-at", "@ " + w.org));
      head.appendChild(h);
      head.appendChild(el("p", "job-tag mono", w.tag));
      li.appendChild(head);
      var ul = el("ul", "job-points");
      w.points.forEach(function (p) { ul.appendChild(el("li", null, p)); });
      li.appendChild(ul);
      return li;
    });

    fill("project-list", t.projects, function (p, i) {
      var li = el("li", "project");
      li.appendChild(el("span", "project-idx mono", String(i + 1).padStart(2, "0") + " / " + p.year));
      li.appendChild(el("h3", "project-name", p.name));
      li.appendChild(el("p", "project-text", p.text));
      var tags = el("ul", "tags");
      tags.setAttribute("aria-label", t.ui.tags);
      p.tags.forEach(function (tg) { tags.appendChild(el("li", "tag mono", tg)); });
      li.appendChild(tags);
      return li;
    });

    var item = function (a) {
      var li = el("li", "ach-item");
      li.appendChild(el("span", "ach-when mono", a.when));
      li.appendChild(el("span", "ach-text", a.text));
      return li;
    };
    fill("ach-list", t.achList, item);
    fill("extra-list", t.extraList, item);

    fill("interest-list", t.interestList, function (it) {
      var li = el("li", "interest");
      var ic = el("span", "interest-icon mono", it.icon);
      ic.setAttribute("aria-hidden", "true");
      li.appendChild(ic);
      li.appendChild(el("h3", "interest-name", it.name));
      li.appendChild(el("p", "interest-text", it.text));
      return li;
    });

    fill("plan-list", t.planList, function (p) {
      var li = el("li", "plan");
      li.appendChild(el("span", "plan-when mono", p.when));
      li.appendChild(el("p", "plan-text", p.text));
      return li;
    });

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    observeReveals();
  }

  function setMeta(sel, v) {
    var m = document.querySelector(sel);
    if (m) m.setAttribute("content", v);
  }

  function setLang(lang, push) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    if (push) {
      storageSet(lang);
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    render(lang);
    currentLang = lang;
    document.dispatchEvent(new CustomEvent("rk:lang", { detail: { lang: lang, user: !!push } }));
  }
  var currentLang = "en";
  window.RK = {
    setLang: function (l) { setLang(l, true); },
    getLang: function () { return currentLang; },
    t: function () { return C[currentLang] || C.en; }
  };

  /* ---------- scroll reveal ---------- */
  var io = null;
  function observeReveals() {
    var nodes = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- live Almaty clock ---------- */
  function tick() {
    var c = document.getElementById("clock");
    if (!c) return;
    try {
      c.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Almaty", hour: "2-digit", minute: "2-digit"
      }).format(new Date()) + " ALA";
    } catch (e) { c.textContent = ""; }
  }

  /* ---------- email (assembled at runtime to avoid scraping) ---------- */
  function wireMail() {
    var a = document.getElementById("mail-link");
    if (!a) return;
    var u = ["rassul", "kerimzhanov"].join(""), d = ["gmail", "com"].join(".");
    a.href = "mailto:" + u + "@" + d;
  }

  /* ---------- mobile menu ---------- */
  function wireMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      document.body.classList.toggle("menu-open", !open);
      setInert(!open);
      if (!open) { var first = nav.querySelector("a"); if (first) setTimeout(function () { first.focus(); }, 50); }
    });
    function setInert(on) {
      ["main", ".footer"].forEach(function (sel) {
        var n = document.querySelector(sel);
        if (n) { if (on) n.setAttribute("inert", ""); else n.removeAttribute("inert"); }
      });
    }
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        btn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
        setInert(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        btn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
        setInert(false);
        btn.focus();
      }
    });
  }

  /* ---------- cursor dot (fine pointers only) ---------- */
  function wireCursor() {
    var dot = document.querySelector(".cursor-dot");
    if (!dot || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var x = 0, y = 0, cx = 0, cy = 0, shown = false;
    document.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; cx = x; cy = y; dot.classList.add("on"); loop(); }
      dot.classList.toggle("big", !!e.target.closest("a,button"));
    });
    function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      dot.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    }
  }

  /* ---------- active nav link ---------- */
  function wireActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = links[e.target.id];
        if (a && e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obs.observe(s);
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    if (!C) return;
    setLang(detectLang(), false);
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
    });
    wireMail(); wireMenu(); wireCursor(); wireActiveNav();
    tick(); setInterval(tick, 15000);
    document.documentElement.classList.add("ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
