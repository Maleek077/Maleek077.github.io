/* Portofolio M. Zaeni Dahlan - main.js (tanpa dependensi) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SITE = window.SITE || {};

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(n, cls) { return '<svg class="icon' + (cls ? " " + cls : "") + '"><use href="#i-' + n + '"/></svg>'; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- tema ---------- */
  var root = document.documentElement;
  $("#theme-toggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    store("theme", next);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", next === "light" ? "#f5f7fb" : "#0a0f1c");
  });

  /* ---------- menu seluler ---------- */
  var menuBtn = $("#menu-btn"), menu = $("#mobile-menu");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- hash lama -> bagian baru ---------- */
  var legacy = { "#academic": "#education", "#work-experience": "#experience", "#academic-project": "#projects", "#drawings": "#gallery" };
  if (legacy[location.hash]) { history.replaceState(null, "", legacy[location.hash]); var tg = $(legacy[location.hash] || ""); if (tg) tg.scrollIntoView(); }

  /* ---------- progress bar, tombol atas, parallax (satu rAF) ---------- */
  var bar = $("#progress"), top = $("#to-top"), bg = $("[data-parallax]"), ticking = false;
  function onScroll() {
    var y = window.scrollY || 0, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(y / h, 1) : 0) + ")";
    top.classList.toggle("is-visible", y > 600);
    if (bg && !reduce && y < window.innerHeight * 1.2) bg.style.transform = "translate3d(0," + (y * 0.18).toFixed(1) + "px,0)";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- navigasi aktif ---------- */
  var links = $$(".nav__links a, .mobile-menu a");
  var sections = $$("main section[id]");
  function setActive(id) {
    links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + id); });
  }
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- animasi muncul saat scroll ---------- */
  function initReveal() {
    var els = $$(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- teks mengetik ---------- */
  var typed = $("#typed");
  if (typed && !reduce) {
    var roles = []; try { roles = JSON.parse(typed.getAttribute("data-roles")); } catch (e) {}
    if (roles.length > 1) {
      var ri = 0, ci = roles[0].length, del = true;
      setTimeout(function tick() {
        var word = roles[ri];
        if (del) { ci--; } else { ci++; }
        typed.textContent = word.slice(0, ci);
        var wait = del ? 38 : 70;
        if (!del && ci === word.length) { del = true; wait = 1800; }
        else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 350; }
        setTimeout(tick, wait);
      }, 2600);
    }
  }
  if (typed) typed.classList.add("typed");

  /* ---------- dialog util ---------- */
  function openDialog(d) { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); document.body.style.overflow = "hidden"; }
  function closeDialog(d) { if (d.open) { if (typeof d.close === "function") d.close(); else d.removeAttribute("open"); } }
  $$("dialog").forEach(function (d) {
    d.addEventListener("close", function () { document.body.style.overflow = ""; if (d._opener) { d._opener.focus(); d._opener = null; } });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-close]")) closeDialog(d); });
  });

  /* ---------- filter (dipakai proyek & galeri) ---------- */
  function buildFilters(box, cats, onChange) {
    var html = '<button type="button" class="filter" data-f="all" aria-pressed="true">Semua</button>';
    Object.keys(cats).forEach(function (k) { html += '<button type="button" class="filter" data-f="' + k + '" aria-pressed="false">' + esc(cats[k]) + "</button>"; });
    box.innerHTML = html;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".filter"); if (!b) return;
      $$(".filter", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onChange(b.getAttribute("data-f"));
    });
  }

  /* ---------- proyek ---------- */
  var P = window.PROJECTS || [], C = window.CATEGORIES || {};
  var pGrid = $("#project-grid");
  function projectCard(p, i) {
    var thumb = p.thumb
      ? '<div class="project__thumb"><img src="' + esc(p.thumb) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async" width="760" height="470"></div>'
      : '<div class="project__thumb project__thumb--ph">' + icon("image") + "<span>Dokumentasi akan ditambahkan</span></div>";
    var tags = p.cats.map(function (c) { return '<span class="chip">' + esc(C[c] || c) + "</span>"; }).join("");
    return '<button type="button" class="card card--hover project reveal" data-id="' + p.id + '" data-cats="' + p.cats.join(" ") + '" style="--d:' + ((i % 3) * 0.07).toFixed(2) + 's" aria-label="Lihat detail: ' + esc(p.title) + '">' +
      thumb + '<div class="project__body"><div class="project__meta"><div class="tags">' + tags + '</div><span class="project__year">' + esc(p.year) + "</span></div>" +
      "<h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + '</p><div class="project__foot"><span class="project__more">View Details ' + icon("arrow-right") + "</span></div></div></button>";
  }
  function renderProjects(f) {
    var list = P.filter(function (p) { return f === "all" || p.cats.indexOf(f) > -1; });
    pGrid.innerHTML = list.map(projectCard).join("");
    initReveal();
  }
  var usedCats = {}; P.forEach(function (p) { p.cats.forEach(function (c) { usedCats[c] = C[c] || c; }); });
  buildFilters($("#project-filters"), usedCats, renderProjects);
  renderProjects("all");

  var pd = $("#project-dialog");
  pGrid.addEventListener("click", function (e) {
    var card = e.target.closest(".project"); if (!card) return;
    var p = P.filter(function (x) { return x.id === card.getAttribute("data-id"); })[0]; if (!p) return;
    $("#pd-img").innerHTML = p.img
      ? '<img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" decoding="async">'
      : '<div class="doc-slot" style="border:0;width:100%;min-height:150px">' + icon("image") + "<span>Dokumentasi proyek ini akan ditambahkan</span></div>";
    var sw = p.software && p.software.length ? p.software.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join(" ") : '<span class="chip chip--muted">Tidak memakai perangkat lunak khusus</span>';
    $("#pd-body").innerHTML =
      '<div class="tags">' + p.cats.map(function (c) { return '<span class="chip">' + esc(C[c] || c) + "</span>"; }).join("") + "</div>" +
      '<h3 id="pd-title">' + esc(p.title) + "</h3>" +
      '<div class="modal__facts"><div class="fact"><small>Tahun</small><span>' + esc(p.year) + '</span></div><div class="fact"><small>Konteks</small><span>' + esc(p.course) + "</span></div></div>" +
      "<p>" + esc(p.summary) + "</p>" +
      '<div class="modal__cols"><div><h4>Proses pengerjaan</h4><ul class="check-list">' + p.process.map(function (s) { return "<li>" + icon("check") + "<span>" + esc(s) + "</span></li>"; }).join("") + "</ul></div>" +
      '<div><h4>Perangkat lunak</h4><div class="tags">' + sw + "</div><h4 style=\"margin-top:1.1rem\">Hasil akhir</h4><p>" + esc(p.result) + "</p></div></div>";
    pd._opener = card; pd.querySelector(".modal").scrollTop = 0; openDialog(pd);
  });

  /* ---------- galeri + lightbox ---------- */
  var G = window.GALLERY || [], GC = window.GALLERY_CATS || {};
  var gGrid = $("#gallery-grid"), gFilter = "all";
  function galleryItem(g, i) {
    if (!g.src) {
      return '<div class="g-item g-item--ph reveal" style="--d:' + ((i % 3) * 0.06).toFixed(2) + 's">' + icon("image") + "<strong>" + esc(g.title) + "</strong><span>" + esc(g.sub || "") + '</span><span class="chip chip--muted">' + esc(GC[g.cat] || g.cat) + "</span></div>";
    }
    return '<button type="button" class="g-item reveal" data-i="' + G.indexOf(g) + '" style="--d:' + ((i % 3) * 0.06).toFixed(2) + 's" aria-label="Perbesar: ' + esc(g.title) + '">' +
      '<img src="' + esc(g.thumb || g.src) + '" alt="' + esc(g.title + ", " + (GC[g.cat] || "")) + '" loading="lazy" decoding="async" width="' + (g.w || 800) + '" height="' + (g.h || 500) + '">' +
      '<span class="g-item__cap"><span>' + esc(g.title) + "</span>" + icon("expand") + "</span></button>";
  }
  function renderGallery(f) {
    gFilter = f;
    gGrid.innerHTML = G.filter(function (g) { return f === "all" || g.cat === f; }).map(galleryItem).join("");
    initReveal();
  }
  buildFilters($("#gallery-filters"), GC, renderGallery);
  renderGallery("all");

  var lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), lbList = [], lbPos = 0;
  function lbShow() {
    var g = G[lbList[lbPos]];
    lbImg.src = g.src; lbImg.alt = g.title; lbCap.textContent = g.title + (g.sub ? " , " + g.sub : "") + "  (" + (lbPos + 1) + "/" + lbList.length + ")";
    var many = lbList.length > 1; $("#lb-prev").hidden = !many; $("#lb-next").hidden = !many;
  }
  function lbStep(d) { lbPos = (lbPos + d + lbList.length) % lbList.length; lbShow(); }
  gGrid.addEventListener("click", function (e) {
    var b = e.target.closest(".g-item[data-i]"); if (!b) return;
    lbList = []; G.forEach(function (g, i) { if (g.src && (gFilter === "all" || g.cat === gFilter)) lbList.push(i); });
    lbPos = Math.max(0, lbList.indexOf(+b.getAttribute("data-i")));
    lb._opener = b; lbShow(); openDialog(lb);
  });
  $("#lb-prev").addEventListener("click", function () { lbStep(-1); });
  $("#lb-next").addEventListener("click", function () { lbStep(1); });
  lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") lbStep(-1); if (e.key === "ArrowRight") lbStep(1); });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50 && lbList.length > 1) lbStep(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- prestasi ---------- */
  var A = window.ACHIEVEMENTS || [];
  $("#ach-grid").innerHTML = A.map(function (a, i) {
    var has = a.items && a.items.length;
    var body = has
      ? a.items.map(function (it) { return "<p><strong style=\"color:var(--text)\">" + esc(it.title) + "</strong><br>" + esc(it.desc || "") + "</p>"; }).join("")
      : "<p>Belum ada data. Bagian ini siap diisi.</p>";
    return '<article class="card ach__item' + (has ? "" : " ach__item--empty") + ' reveal" style="--d:' + (i * 0.05).toFixed(2) + 's">' + icon(a.icon) + "<h3>" + esc(a.title) + "</h3>" + body + "</article>";
  }).join("");

  /* ---------- kontak ---------- */
  var wa = $("#wa-item");
  if (SITE.whatsapp) { wa.href = "https://wa.me/" + String(SITE.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent("Halo Zaeni, saya melihat portofolio Anda."); wa.hidden = false; }
  var cp = $("#copy-email");
  cp.addEventListener("click", function () {
    function done(ok) { cp.setAttribute("aria-label", ok ? "Email tersalin" : "Gagal menyalin"); cp.innerHTML = icon(ok ? "check" : "x"); setTimeout(function () { cp.innerHTML = icon("copy"); cp.setAttribute("aria-label", "Salin alamat email"); }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SITE.email).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });

  var form = $("#contact-form"), status = $("#form-status"), submit = $("#f-submit");
  function say(msg, type) { status.hidden = false; status.textContent = msg; status.setAttribute("data-type", type || ""); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = { name: form.name.value.trim(), email: form.email.value.trim(), subject: form.subject.value.trim(), message: form.message.value.trim() };
    if (form._gotcha && form._gotcha.value) return;
    if (!d.name || !d.email || !d.subject || !d.message) return say("Lengkapi semua kolom terlebih dahulu.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return say("Format email belum benar.", "err");
    if (SITE.formEndpoint) {
      submit.disabled = true; say("Mengirim pesan...");
      fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw new Error("status " + r.status); form.reset(); say("Pesan terkirim. Terima kasih, saya akan membalas lewat email.", "ok"); })
        .catch(function () { say("Pesan gagal terkirim. Silakan kirim langsung ke " + SITE.email + ".", "err"); })
        .then(function () { submit.disabled = false; });
      return;
    }
    /* Tanpa layanan formulir: buka aplikasi surel. Pesan baru terkirim setelah Anda menekan Kirim di sana. */
    var body = "Nama: " + d.name + "\nEmail: " + d.email + "\n\n" + d.message;
    location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body);
    say("Aplikasi surel Anda dibuka dengan pesan yang sudah terisi. Pesan belum terkirim sampai Anda menekan Kirim di sana. Jika tidak terbuka, kirim manual ke " + SITE.email + ".", "");
  });

  /* ---------- lain-lain ---------- */
  $("#year").textContent = new Date().getFullYear();
  initReveal();
})();
