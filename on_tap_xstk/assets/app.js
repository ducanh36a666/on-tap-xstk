/* ============================================================
   Ôn tập XSTK UET.MAT1052 — app.js
   Thuần JS tĩnh, không fetch/CORS: chạy được bằng file://,
   qua Wi-Fi local server hoặc host tĩnh.
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "xstk_on_tap_v1";
  var LETTERS = ["A", "B", "C", "D", "E"];

  /* Tên file PDF gốc trong thư mục xstk/ (dùng đường dẫn tương đối).
     GK2 lưu sẵn dạng đã mã hóa URL theo tên NFD thật trên đĩa. */
  var FILES = {
    gioihan: "MAT1052_Gioi_han_on_thi_cuoi_ky_Sinh_vien_Khong_may_tinh.pdf",
    gk2: "%C4%90e%CC%82%CC%80Ma%CC%82%CC%83u_GK2.pdf",
    week01: "week01.pdf", week02: "week02.pdf", week03: "week03_plotnine.pdf",
    week04: "week04.pdf", week05: "week05.pdf", week06: "week06.pdf", week07: "week07.pdf",
    week09: "week09.pdf", week10: "week10.pdf", week11: "week11.pdf", week12: "week12.pdf",
    week13: "week13.pdf", week14: "week14.pdf", week15: "week15.pdf",
    ps01: "problem_set_01.pdf", ps02: "problem_set_02.pdf", ps03: "problem_set_03.pdf",
    ps04: "problem_set_04.pdf", ps05: "problem_set_05.pdf", ps06: "problem_set_06.pdf",
    ps07: "problem_set_07.pdf", ps09: "problem_set_09.pdf", ps10: "problem_set_10.pdf",
    ps11: "problem_set_11.pdf", ps12: "problem_set_12.pdf", ps13: "problem_set_13.pdf",
    ps14: "problem_set_14.pdf", ps15: "problem_set_15.pdf"
  };

  var body = document.body;
  var PAGE = body.getAttribute("data-page") || "home";
  var WEEK = body.getAttribute("data-week") ? Number(body.getAttribute("data-week")) : null;
  var DEPTH = Number(body.getAttribute("data-depth") || 0);

  var state = loadState();
  var PART_REG = {};   // key -> resolved part (theo d hiện tại)
  var DYN_KEYS = {};   // key -> true nếu là ý phụ thuộc d

  /* ---------------- Tiện ích ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function prefix() { return DEPTH ? "../" : ""; }
  function pdfPrefix() { return DEPTH ? "../../" : "../"; }
  function fileUrl(file, page) {
    var f = FILES[file] || file;
    return pdfPrefix() + f + (page ? "#page=" + page : "");
  }
  function rootLink(path) { return prefix() + path; }
  function fileLink(file, page, label, extra) {
    return '<a href="' + fileUrl(file, page) + '" target="_blank" rel="noopener" ' + (extra || "") +
      ' title="Mở PDF gốc' + (page ? ' tại trang ' + page : '') + '">' + label + '</a>';
  }
  function urlLink(url, label, extra) {
    return '<a href="' + rootLink(url) + '" ' + (extra || "") + '>' + label + '</a>';
  }
  function renderMath(el) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    } catch (e) { /* bỏ qua lỗi render để không vỡ trang */ }
  }

  /* ---------------- Trạng thái & lưu trữ ---------------- */
  function defaultState() {
    return { v: 1, d: 4, checks: {}, done: {}, weekDone: {}, mc: {} };
  }
  function loadState() {
    var s = defaultState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === "object") {
          s.d = (typeof obj.d === "number" && obj.d >= 0 && obj.d <= 9) ? Math.floor(obj.d) : 4;
          s.checks = (obj.checks && typeof obj.checks === "object") ? obj.checks : {};
          s.done = (obj.done && typeof obj.done === "object") ? obj.done : {};
          s.weekDone = (obj.weekDone && typeof obj.weekDone === "object") ? obj.weekDone : {};
          s.mc = (obj.mc && typeof obj.mc === "object") ? obj.mc : {};
        }
      }
    } catch (e) { /* localStorage bị chặn: vẫn chạy trong bộ nhớ */ }
    return s;
  }
  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function b64Encode(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64Decode(b64) {
    var bin = atob(b64.replace(/\s+/g, "")), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  /* ---------------- Dữ liệu tuần ---------------- */
  function getWeek(n) { return (window.XSTK_WEEKS || {})[n]; }
  function allWeeks() {
    var ws = window.XSTK_WEEKS || {}, out = [];
    Object.keys(ws).sort(function (a, b) { return a - b; }).forEach(function (k) { out.push(ws[k]); });
    return out;
  }
  function resolvePart(part) {
    if (typeof part.dyn !== "function") return part;
    var o = part.dyn(state.d) || {}, merged = {}, k;
    for (k in part) merged[k] = part[k];
    for (k in o) merged[k] = o[k];
    return merged;
  }
  function partKey(problem, part) { return problem.id + "-" + part.label; }

  /* ---------------- Header / Footer / Sync ---------------- */
  function navLinks() {
    var root = prefix();
    var items = [
      { href: root + "index.html", label: "Trang chủ", page: "home", match: function () { return PAGE === "home" && !location.hash; } },
      { href: root + "index.html#lo-trinh", label: "Lộ trình 7 ngày", page: "home", match: function () { return PAGE === "home" && location.hash === "#lo-trinh"; } },
      { href: root + "index.html#cac-tuan", label: "15 tuần", page: "home", match: function () { return PAGE === "week" || (PAGE === "home" && location.hash === "#cac-tuan"); } },
      { href: root + "glossary.html", label: "Thuật ngữ", page: "glossary", match: function () { return PAGE === "glossary"; } },
      { href: root + "cheatsheet.html", label: "Sổ tay công thức", page: "cheatsheet", match: function () { return PAGE === "cheatsheet"; } },
      { href: root + "gk2-index.html", label: "Đề mẫu GK2", page: "gk2", match: function () { return PAGE === "gk2"; } }
    ];
    return items.map(function (it) {
      return '<a href="' + it.href + '"' + (it.match() ? ' class="active" aria-current="page"' : '') + '>' + it.label + '</a>';
    }).join("");
  }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var opts = "";
    for (var i = 0; i <= 9; i++) opts += '<option value="' + i + '"' + (i === state.d ? " selected" : "") + ">" + i + "</option>";
    host.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="' + prefix() + 'index.html">Ôn tập <span>XSTK</span></a>' +
        '<nav class="site-nav" aria-label="Điều hướng chính">' + navLinks() + "</nav>" +
        '<div class="header-tools">' +
          '<label class="d-pick" title="Chữ số hàng đơn vị ngày sinh — dùng cho Mẫu 5.3, 7.3 và 8.1(c)">d = ' +
            '<select id="d-select" aria-label="Chọn chữ số hàng đơn vị ngày sinh">' + opts + "</select>" +
          "</label>" +
          '<button type="button" class="btn small" data-action="toggle-sync" aria-expanded="false" aria-controls="sync-panel">Tiến độ ⇅</button>' +
        "</div>" +
      "</div>" +
      '<div class="sync-panel" id="sync-panel" hidden>' +
        '<div class="container sync-inner">' +
          '<div class="sync-box">' +
            "<h3>Xuất mã tiến độ</h3>" +
            '<p class="small muted">Sao chép mã này để chuyển sang thiết bị khác (PC ↔ điện thoại).</p>' +
            '<textarea id="sync-out" readonly aria-label="Mã tiến độ để sao chép"></textarea>' +
            '<div class="btn-row"><button type="button" class="btn small" data-action="copy-sync">Sao chép mã</button></div>' +
          "</div>" +
          '<div class="sync-box">' +
            "<h3>Nhập mã tiến độ</h3>" +
            '<p class="small muted">Dán mã đã sao chép từ thiết bị kia rồi bấm Nhập. Tiến độ hiện tại sẽ được thay thế.</p>' +
            '<textarea id="sync-in" placeholder="Dán mã tại đây…" aria-label="Dán mã tiến độ"></textarea>' +
            '<div class="btn-row"><button type="button" class="btn small primary" data-action="import-sync">Nhập tiến độ</button></div>' +
          "</div>" +
          '<div class="sync-status" id="sync-status" role="status" style="grid-column:1/-1"></div>' +
        "</div>" +
      "</div>";
  }

  function fillSyncOut() {
    var out = document.getElementById("sync-out");
    if (out) out.value = b64Encode(JSON.stringify(state));
  }
  function setSyncStatus(msg, cls) {
    var el = document.getElementById("sync-status");
    if (!el) return;
    el.textContent = msg || "";
    el.className = "sync-status" + (cls ? " " + cls : "");
  }
  function applyImportedState(raw) {
    var txt = String(raw || "").trim();
    if (!txt) return { ok: false, msg: "Chưa dán mã tiến độ." };
    var json = null;
    try {
      json = txt.charAt(0) === "{" ? txt : b64Decode(txt);
    } catch (e) {
      return { ok: false, msg: "Mã không hợp lệ (không giải mã được). Hãy sao chép lại đầy đủ." };
    }
    var obj;
    try { obj = JSON.parse(json); } catch (e) { return { ok: false, msg: "Nội dung mã không phải JSON hợp lệ." }; }
    if (!obj || typeof obj !== "object") return { ok: false, msg: "Mã tiến độ rỗng hoặc sai định dạng." };
    var fresh = defaultState();
    fresh.d = (typeof obj.d === "number" && obj.d >= 0 && obj.d <= 9) ? Math.floor(obj.d) : fresh.d;
    fresh.checks = (obj.checks && typeof obj.checks === "object") ? obj.checks : {};
    fresh.done = (obj.done && typeof obj.done === "object") ? obj.done : {};
    fresh.weekDone = (obj.weekDone && typeof obj.weekDone === "object") ? obj.weekDone : {};
    fresh.mc = (obj.mc && typeof obj.mc === "object") ? obj.mc : {};
    state = fresh;
    saveState();
    var ds = document.getElementById("d-select");
    if (ds) ds.value = String(state.d);
    fillSyncOut();
    if (PAGE === "week") renderWeek(); else if (PAGE === "home") renderHome(); else if (PAGE === "glossary") renderGlossary();
    return { ok: true, msg: "Đã nhập tiến độ thành công." };
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.innerHTML = '<div class="container">Ôn tập Xác suất Thống kê · UET.MAT1052 (HK I, 2026–2027) · Bộ tài liệu tĩnh dùng offline — ' +
      '<a href="' + prefix() + 'index.html">Trang chủ</a> · <a href="' + prefix() + 'cheatsheet.html">Sổ tay</a> · ' +
      '<a href="' + prefix() + 'glossary.html">Thuật ngữ</a></div>';
  }

  /* ============================================================
     TRANG CHỦ (index.html)
     ============================================================ */
  function computeStats() {
    var st = { totalMau: 0, doneMau: 0, totalExtra: 0, doneExtra: 0, mcTotal: 0, mcAnswered: 0, mcCorrect: 0 };
    allWeeks().forEach(function (w) {
      (w.samples || []).forEach(function (p) {
        st.totalMau++; if (state.done[p.id]) st.doneMau++;
        countMc(p, st);
      });
      (w.extras || []).forEach(function (p) {
        st.totalExtra++; if (state.done[p.id]) st.doneExtra++;
        countMc(p, st);
      });
    });
    return st;
  }
  function countMc(p, st) {
    (p.parts || []).forEach(function (part) {
      if (part.kind !== "mc") return;
      st.mcTotal++;
      var key = partKey(p, part), e = state.mc[key];
      if (e && typeof e.i === "number") {
        st.mcAnswered++;
        var ans = resolvePart(part).answer;
        if (e.i === ans) st.mcCorrect++;
      }
    });
  }
  function roadmapStats() {
    var days = (window.XSTK_ROADMAP && window.XSTK_ROADMAP.days) || [], total = 0, done = 0;
    days.forEach(function (d) { (d.tasks || []).forEach(function (t) { total++; if (state.checks[t.id]) done++; }); });
    return { total: total, done: done };
  }
  function linkHtml(l) {
    if (l.url) return '<a href="' + rootLink(l.url) + '">' + l.label + "</a>";
    return fileLink(l.file, l.page, l.label);
  }
  function taskHtml(t) {
    var links = (t.links || []).map(linkHtml).join("");
    var checked = !!state.checks[t.id];
    return '<li><input type="checkbox" class="task-check" data-action="check" data-id="' + t.id + '"' + (checked ? " checked" : "") +
      ' aria-label="Đánh dấu hoàn thành: ' + esc(t.text) + '">' +
      '<div class="task-body' + (checked ? " done" : "") + '"><span class="task-kind">' + (t.kind || "") + "</span>" +
      '<span class="task-text">' + t.text + "</span>" +
      (links ? '<div class="task-links">' + links + "</div>" : "") + "</div></li>";
  }
  function dayHtml(d) {
    var tasks = (d.tasks || []).map(taskHtml).join("");
    return '<article class="card day-card" id="ngay-' + d.day + '">' +
      '<div class="day-head"><div class="day-num" aria-hidden="true">' + d.day + "</div>" +
      '<div><p class="eyebrow">Ngày ' + d.day + " / 7</p>" +
      '<h3 class="day-title">' + d.title + "</h3>" +
      '<p class="day-goal">' + d.goal + "</p></div></div>" +
      '<ul class="task-list">' + tasks + "</ul></article>";
  }
  function weekTileHtml(w) {
    var total = (w.samples || []).length + (w.extras || []).length;
    var done = 0;
    (w.samples || []).forEach(function (p) { if (state.done[p.id]) done++; });
    (w.extras || []).forEach(function (p) { if (state.done[p.id]) done++; });
    var complete = state.weekDone[w.week];
    return '<a class="week-tile' + (complete ? " complete" : "") + '" href="' + rootLink("pages/week" + pad2(w.week) + ".html") + '">' +
      '<span class="wt-num">Tuần ' + w.week + (complete ? " ✓" : "") + "</span>" +
      '<div class="wt-title">' + w.shortTitle + "</div>" +
      '<div class="wt-meta">' + done + "/" + total + " bài · " + (w.samples || []).length + " mẫu</div></a>";
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function renderHome() {
    var main = document.getElementById("main");
    if (!main) return;
    var st = computeStats();
    var rs = roadmapStats();
    var rfPct = rs.total ? Math.round(rs.done / rs.total * 100) : 0;
    var mauPct = st.totalMau ? Math.round(st.doneMau / st.totalMau * 100) : 0;
    var extraPct = st.totalExtra ? Math.round(st.doneExtra / st.totalExtra * 100) : 0;

    var nextWeek = 1;
    for (var wi = 1; wi <= 15; wi++) {
      if (!state.weekDone[wi]) { nextWeek = wi; break; }
    }
    var resumeLabel = (st.doneMau === 0 && rs.done === 0) ? "Bắt đầu Tuần 1 →" : "Tiếp tục Tuần " + nextWeek + " →";

    var html = "";

    html += '<section class="hero">' +
      '<p class="eyebrow">UET.MAT1052 · Xác suất Thống kê · HK I 2026–2027</p>' +
      "<h1>Ôn tập cuối kỳ — không máy tính</h1>" +
      '<p class="lead">Lộ trình 7 ngày cường độ cao, 47 bài mẫu (đủ 5 ý a–e) + 25 bài luyện thêm theo bẫy, ' +
      "từ điển thuật ngữ, sổ tay công thức & Python, và ma trận 5 đề mẫu GK2 — tất cả chạy offline.</p>" +
      '<div class="hero-cta no-print">' +
        '<a class="btn primary" href="' + rootLink("pages/week" + pad2(nextWeek) + ".html") + '">' + resumeLabel + "</a>" +
        '<a class="btn" href="#lo-trinh">Xem lộ trình 7 ngày</a>' +
        '<a class="btn" href="' + rootLink("cheatsheet.html") + '">Sổ tay &amp; Python</a>' +
      "</div>" +
      "</section>";

    html += '<div class="callout warn"><p><b>Đặc thù đề thi:</b> không dùng máy tính bỏ túi — giữ kết quả dạng phân số, tổ hợp, căn thức, $e$, $\\ln$, $\\Phi(z)$; ' +
      "mỗi bài 5 ý <b>a–e</b> (d: trắc nghiệm diễn giải, e: trắc nghiệm đọc mã Python); " +
      "ý <b>[Sẽ điều chỉnh số liệu khi thi]</b> có thể đổi số khi thi; tham số <b>d</b> = chữ số hàng đơn vị ngày sinh (đổi ở thanh trên).</p></div>";

    html += '<div class="stats">' +
      '<div class="stat"><div class="num" id="stat-roadmap">' + rfPct + '%</div><div class="lbl">Lộ trình 7 ngày (' + rs.done + "/" + rs.total + ' mục)</div><div class="bar"><span id="stat-roadmap-bar" style="width:' + rfPct + '%"></span></div></div>' +
      '<div class="stat"><div class="num" id="stat-mau">' + st.doneMau + "/" + st.totalMau + '</div><div class="lbl">Bài mẫu đã làm</div><div class="bar"><span id="stat-mau-bar" style="width:' + mauPct + '%"></span></div></div>' +
      '<div class="stat"><div class="num" id="stat-extra">' + st.doneExtra + "/" + st.totalExtra + '</div><div class="lbl">Bài luyện thêm đã làm</div><div class="bar"><span id="stat-extra-bar" style="width:' + extraPct + '%"></span></div></div>' +
      '<div class="stat"><div class="num" id="stat-mc">' + st.mcCorrect + "/" + st.mcTotal + '</div><div class="lbl">Trắc nghiệm đúng (đã làm ' + st.mcAnswered + ')</div></div>' +
      "</div>";

    /* Lộ trình */
    html += '<section id="lo-trinh"><h2>Lộ trình ôn tập 7 ngày</h2>' +
      '<p class="muted small">Ngày 1–5: mỗi ngày 3 tuần; Ngày 6: tổng ôn kỹ năng & đọc mã Python; Ngày 7: luyện đề bấm giờ. ' +
      "Tick từng mục để lưu tiến độ (tự động lưu trên thiết bị này).</p>";
    var days = (window.XSTK_ROADMAP && window.XSTK_ROADMAP.days) || [];
    days.forEach(function (d) { html += dayHtml(d); });
    html += "</section>";

    /* 15 tuần */
    html += '<section id="cac-tuan"><h2>15 tuần học tập</h2>' +
      '<p class="muted small">Mỗi trang tuần: bản đồ tài liệu (mở thẳng đúng trang PDF gốc) · tóm tắt cốt lõi + bẫy · toàn bộ bài mẫu đủ a–e · bài luyện thêm.</p>' +
      '<div class="week-grid">';
    allWeeks().forEach(function (w) { html += weekTileHtml(w); });
    html += "</div></section>";

    /* Công cụ */
    html += '<section><h2>Công cụ tra cứu</h2><div class="grid-3">' +
      '<a class="card" href="' + rootLink("glossary.html") + '"><h3>Thuật ngữ Anh–Việt</h3><p class="small muted">84 mục: khái niệm, ký hiệu, bẫy lý thuyết, thuật ngữ Python. Tìm kiếm không dấu, lọc theo tuần.</p></a>' +
      '<a class="card" href="' + rootLink("cheatsheet.html") + '"><h3>Sổ tay công thức & Python</h3><p class="small muted">Công thức, 7 phân phối, bảng kiểm định, nhân quả, hồi quy, logistic, mẹo tính tay. Có bản in A4.</p></a>' +
      '<a class="card" href="' + rootLink("gk2-index.html") + '"><h3>Ma trận 5 đề mẫu GK2</h3><p class="small muted">Đề 901–905: 20 câu TN + 3 bài tự luận, gắn nhãn tuần, link mở thẳng PDF, chiến thuật Ngày 6–7.</p></a>' +
      "</div></section>";

    html += '<div class="callout"><p class="small"><b>Đồng bộ PC ↔ điện thoại:</b> bấm nút <b>Tiến độ ⇅</b> trên thanh trên cùng → sao chép mã → dán sang thiết bị kia → Nhập. ' +
      "Mọi checkbox, câu trắc nghiệm đã chọn và tham số d đều được mã hóa trong mã đó.</p></div>";

    main.innerHTML = html;
    renderMath(main);
    bindRouteHashes();
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
    }
  }
  function bindRouteHashes() {
    $all('a[href]').forEach(function (a) {
      var h = a.getAttribute("href");
      if (h && h.indexOf("#") > -1 && h.indexOf(".html#") === -1 && h.indexOf("index.html#") === -1) return;
    });
  }

  function refreshHomeStats() {
    var st = computeStats(), rs = roadmapStats();
    var rfPct = rs.total ? Math.round(rs.done / rs.total * 100) : 0;
    var mauPct = st.totalMau ? Math.round(st.doneMau / st.totalMau * 100) : 0;
    var extraPct = st.totalExtra ? Math.round(st.doneExtra / st.totalExtra * 100) : 0;
    var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
    var setW = function (id, p) { var el = document.getElementById(id); if (el) el.style.width = p + "%"; };
    set("stat-roadmap", rfPct + "%"); setW("stat-roadmap-bar", rfPct);
    set("stat-mau", st.doneMau + "/" + st.totalMau); setW("stat-mau-bar", mauPct);
    set("stat-extra", st.doneExtra + "/" + st.totalExtra); setW("stat-extra-bar", extraPct);
    set("stat-mc", st.mcCorrect + "/" + st.mcTotal + " (đã làm " + st.mcAnswered + ")");
  }

  /* ============================================================
     TRANG TUẦN (pages/weekXX.html)
     ============================================================ */
  function docKindLabel(k) { return k === "slide" ? "Slide" : (k === "ps" ? "Bài tập" : "Giới hạn"); }

  function problemHtml(p, isExtra) {
    PART_REG = PART_REG || {};
    var flags = (p.flags || []).map(function (f) { return '<span class="badge flag">' + f + "</span>"; }).join("");
    var hasDyn = (p.parts || []).some(function (pt) { return typeof pt.dyn === "function"; });
    if (hasDyn) flags += '<span class="badge dyn">Tham số d</span>';
    if (isExtra) flags += '<span class="badge extra">Luyện thêm</span>';

    var ref = "";
    if (p.source) {
      ref = '<div class="problem-ref">Nguồn: ' + fileLink(p.source.file, p.source.page, p.source.text || (p.source.file + " tr. " + p.source.page)) + "</div>";
    }
    var done = !!state.done[p.id];

    var parts = (p.parts || []).map(function (part) { return partHtml(p, part); }).join("");

    return '<article class="problem' + (done ? " done" : "") + '" id="' + p.id + '" data-problem="' + p.id + '">' +
      '<div class="problem-head"><h3>' + p.title + "</h3>" +
      '<span class="badges">' + flags + "</span>" +
      '<label class="inline-check done-toggle"><input type="checkbox" data-action="done" data-id="' + p.id + '"' + (done ? " checked" : "") + "> Đã làm</label></div>" +
      ref +
      '<div class="stem">' + (p.stem || "") + "</div>" +
      '<div class="parts">' + parts + "</div>" +
      "</article>";
  }

  function partHtml(problem, part) {
    var p = resolvePart(part);
    var key = partKey(problem, part);
    PART_REG[key] = p;
    if (p._dyn === undefined && typeof part.dyn === "function") { /* resolved */ }
    if (typeof part.dyn === "function") DYN_KEYS[key] = true;

    var pflags = (p.flags || []).map(function (f) { return '<span class="badge flag">' + f + "</span>"; }).join("");
    var head = '<div class="part-head"><span class="part-label">' + part.label + "</span>" +
      '<span class="chip">' + (p.kind === "mc" ? "Trắc nghiệm" : "Tự luận") + "</span>" +
      (pflags ? '<span class="part-flags">' + pflags + "</span>" : "") + "</div>";
    var prompt = '<div class="part-prompt">' + p.prompt + "</div>";

    if (p.kind === "mc") {
      return '<div class="part" id="part-' + key + '" data-part="' + key + '">' + head + prompt +
        '<div class="mc" data-mc="' + key + '">' + mcInner(p, key) + "</div></div>";
    }

    /* Tự luận */
    var steps = Array.isArray(p.hint) ? p.hint : (p.hint ? [p.hint] : []);
    var hintId = "hint-" + key, solId = "sol-" + key;
    var actions = '<div class="part-actions no-print">';
    if (steps.length) {
      actions += '<button type="button" class="btn small" data-action="hint" data-key="' + key + '" aria-controls="' + hintId + '" aria-expanded="false">Gợi ý từng bước (' + steps.length + ")</button>";
    }
    actions += '<button type="button" class="btn small" data-action="sol" data-key="' + key + '" aria-controls="' + solId + '" aria-expanded="false">Xem lời giải</button></div>';

    var hintBox = "";
    if (steps.length) {
      hintBox = '<div class="hint-box" id="' + hintId + '" hidden><div class="hint-label">Gợi ý từng bước</div><ol>' +
        steps.map(function (s) { return '<li class="hint-step" hidden>' + s + "</li>"; }).join("") + "</ol></div>";
    }
    var solBox = '<div class="solution" id="' + solId + '" hidden><div class="sol-label">Lời giải chuẩn (không máy tính)</div>' + (p.solution || "") + "</div>";

    return '<div class="part" id="part-' + key + '" data-part="' + key + '">' + head + prompt + actions + hintBox + solBox + "</div>";
  }

  function mcInner(p, key) {
    var entry = state.mc[key];
    var answered = !!(entry && typeof entry.i === "number" && entry.i >= 0 && entry.i < (p.options || []).length);
    var chosen = answered ? entry.i : -1;
    var correct = p.answer;

    var opts = (p.options || []).map(function (o, i) {
      var cls = "mc-opt";
      if (answered) {
        if (i === correct) cls += " correct";
        if (i === chosen && chosen !== correct) cls += " wrong";
        if (i !== correct && i !== chosen) cls += " dim";
      }
      return '<li><button type="button" class="' + cls + '" data-action="mc" data-key="' + key + '" data-idx="' + i + '"' +
        (answered ? " disabled" : "") + ' aria-label="Phương án ' + LETTERS[i] + '">' +
        '<span class="opt-letter">' + LETTERS[i] + '</span><span class="opt-text">' + o + "</span></button></li>";
    }).join("");

    var html = '<ul class="mc-options">' + opts + "</ul>";
    if (answered) {
      var ok = chosen === correct;
      html += '<div class="mc-feedback ' + (ok ? "ok" : "bad") + '" role="status">' +
        (ok ? "✓ Chính xác." : "✗ Chưa đúng. Đáp án đúng: " + LETTERS[correct] + ".") + "</div>";
      html += '<div class="explain">';
      if (p.why) html += '<p class="why"><b>Vì sao:</b> ' + p.why + "</p>";
      if (p.notes && p.notes.length) {
        html += '<ul class="opt-notes">' + p.notes.map(function (n, i) {
          return n ? "<li><b>" + LETTERS[i] + ".</b> " + n + "</li>" : "";
        }).join("") + "</ul>";
      }
      html += "</div>";
      html += '<div class="mc-actions no-print"><button type="button" class="btn small" data-action="mc-reset" data-key="' + key + '">Làm lại câu này</button></div>';
    } else {
      html += '<p class="small muted">Chọn một phương án — hệ thống chấm ngay và giải thích vì sao.</p>';
    }
    return html;
  }

  function renderWeek() {
    var main = document.getElementById("main");
    var w = getWeek(WEEK);
    if (!w) { main.innerHTML = '<p>Không tìm thấy dữ liệu cho tuần này.</p>'; return; }
    PART_REG = {}; DYN_KEYS = {};

    var html = "";
    html += '<header class="page-head">' +
      '<p class="crumbs"><a href="' + prefix() + 'index.html">Trang chủ</a> / <a href="' + prefix() + 'index.html#cac-tuan">15 tuần</a> / Tuần ' + WEEK + "</p>" +
      '<p class="eyebrow">Tuần ' + WEEK + " · MAT1052</p>" +
      "<h1>" + w.title + "</h1>" +
      '<p class="lead">' + (w.subtitle || "") + "</p></header>";

    var weekDone = !!state.weekDone[WEEK];
    html += '<div class="week-meta">' +
      '<span><b id="wk-done">0</b>/<span id="wk-total">0</span> bài đã làm</span>' +
      '<div class="bar"><span id="wk-bar" style="width:0%"></span></div>' +
      '<label class="inline-check"><input type="checkbox" data-action="week-done" data-week="' + WEEK + '"' + (weekDone ? " checked" : "") + "> Đã ôn xong tuần</label>" +
      "</div>";

    /* Thanh thao tác nhanh + nhảy tới từng bài */
    var jumpLinks = [];
    if (w.summary && w.summary.length) jumpLinks.push('<a class="jump-pill" href="#tom-tat">Tóm tắt</a>');
    (w.samples || []).forEach(function (p, i) {
      jumpLinks.push('<a class="jump-pill" href="#' + p.id + '">Mẫu ' + WEEK + '.' + (i + 1) + '</a>');
    });
    if (w.extras && w.extras.length) jumpLinks.push('<a class="jump-pill" href="#luyen-them">Luyện thêm (' + w.extras.length + ')</a>');

    html += '<div class="week-toolbar no-print">' +
      '<button type="button" class="btn small" data-action="sol-all-show">Mở tất cả lời giải</button>' +
      '<button type="button" class="btn small" data-action="sol-all-hide">Ẩn tất cả lời giải</button>' +
      '<button type="button" class="btn small" data-action="mc-reset-week">Làm lại trắc nghiệm tuần</button>' +
      (jumpLinks.length ? '<div class="jump-pills" style="flex:1 1 100%">' + jumpLinks.join("") + '</div>' : '') +
      "</div>";

    /* Bản đồ tài liệu */
    if (w.docs && w.docs.length) {
      html += '<section><h2>Bản đồ tài liệu</h2><ul class="doc-list">' +
        w.docs.map(function (d) {
          return "<li><span class=\"doc-kind " + d.kind + '">' + docKindLabel(d.kind) + "</span>" +
            fileLink(d.file, d.page, d.label) +
            (d.note ? '<span class="doc-note">' + d.note + "</span>" : "") + "</li>";
        }).join("") + "</ul></section>";
    }

    /* Tóm tắt cốt lõi */
    if (w.summary && w.summary.length) {
      html += '<section id="tom-tat"><h2>Tóm tắt cốt lõi</h2><div class="summary-grid">' +
        w.summary.map(function (s) { return '<div class="summary-item"><h4>' + s.h + "</h4>" + s.body + "</div>"; }).join("") +
        "</div></section>";
    }
    if (w.traps && w.traps.length) {
      html += '<div class="callout bad"><p><b>Bẫy hay gặp</b></p><ul>' +
        w.traps.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>";
    }

    /* Bài mẫu */
    if (w.samples && w.samples.length) {
      html += '<section id="mau"><h2>Bài mẫu trong file Giới hạn (' + w.samples.length + " bài)</h2>" +
        w.samples.map(function (p) { return problemHtml(p, false); }).join("") + "</section>";
    }
    /* Luyện thêm */
    if (w.extras && w.extras.length) {
      html += '<section id="luyen-them"><h2>Bài luyện thêm & bẫy nâng cao (' + w.extras.length + " bài)</h2>" +
        w.extras.map(function (p) { return problemHtml(p, true); }).join("") + "</section>";
    }

    /* Điều hướng tuần */
    var prev = WEEK > 1 ? 'week' + pad2(WEEK - 1) + ".html" : prefix() + "index.html";
    var next = WEEK < 15 ? 'week' + pad2(WEEK + 1) + ".html" : prefix() + "index.html";
    html += '<nav class="week-nav no-print" aria-label="Chuyển tuần">' +
      '<a class="btn" href="' + prev + '">← ' + (WEEK > 1 ? "Tuần " + (WEEK - 1) : "Trang chủ") + "</a>" +
      '<a class="btn" href="' + prefix() + 'index.html#cac-tuan">Mục lục 15 tuần</a>' +
      '<a class="btn" href="' + next + '">' + (WEEK < 15 ? "Tuần " + (WEEK + 1) : "Trang chủ") + " →</a></nav>";

    main.innerHTML = html;
    renderMath(main);
    updateWeekProgress();
  }

  function updateWeekProgress() {
    var w = getWeek(WEEK);
    if (!w) return;
    var probs = [].concat(w.samples || [], w.extras || []);
    var done = 0;
    probs.forEach(function (p) { if (state.done[p.id]) done++; });
    var pct = probs.length ? Math.round(done / probs.length * 100) : 0;
    var a = document.getElementById("wk-done"), b = document.getElementById("wk-total"), bar = document.getElementById("wk-bar");
    if (a) a.textContent = String(done);
    if (b) b.textContent = String(probs.length);
    if (bar) bar.style.width = pct + "%";
  }

  /* ============================================================
     THUẬT NGỮ (glossary.html)
     ============================================================ */
  var G_FILTER = { q: "", week: "", group: "" };

  function stripAccents(s) {
    s = String(s || "").toLowerCase();
    try {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    } catch (e) { /* ignore */ }
    return s.replace(/đ/g, "d").replace(/Đ/g, "d");
  }

  function renderGlossary() {
    var main = document.getElementById("main");
    if (!main) return;
    var data = window.XSTK_GLOSSARY || [];
    var groups = [];
    data.forEach(function (g) { if (g.group && groups.indexOf(g.group) === -1) groups.push(g.group); });

    var mainInner = main.querySelector("#gloss-list");
    if (!mainInner) {
      var weekOpts = '<option value="">Tất cả tuần</option>';
      for (var i = 1; i <= 15; i++) weekOpts += '<option value="' + i + '">Tuần ' + i + "</option>";
      var groupOpts = '<option value="">Tất cả nhóm</option>' + groups.map(function (g) { return '<option value="' + esc(g) + '">' + esc(g) + "</option>"; }).join("");

      main.innerHTML =
        '<header class="page-head"><p class="eyebrow">Tra cứu</p><h1>Từ điển thuật ngữ, ký hiệu & bẫy</h1>' +
        '<p class="lead">Anh–Việt, ký hiệu toán, hiểu trực quan, ví dụ ngắn và bẫy hay nhầm khi thi. Tìm kiếm không phân biệt dấu tiếng Việt.</p></header>' +
        '<div class="filter-bar">' +
          '<input type="search" id="gloss-q" placeholder="Tìm thuật ngữ, ký hiệu, nội dung… (vd: bayes, iqr, p-value)" aria-label="Tìm kiếm thuật ngữ">' +
          '<select id="gloss-week" aria-label="Lọc theo tuần">' + weekOpts + "</select>" +
          '<select id="gloss-group" aria-label="Lọc theo nhóm">' + groupOpts + "</select>" +
        "</div>" +
        '<p class="gloss-count" id="gloss-count"></p>' +
        '<div class="gloss-list" id="gloss-list"></div>';
      renderMath(main);

      var q = document.getElementById("gloss-q"), wk = document.getElementById("gloss-week"), gr = document.getElementById("gloss-group");
      q.addEventListener("input", function () { G_FILTER.q = q.value; paintGlossary(); });
      wk.addEventListener("change", function () { G_FILTER.week = wk.value; paintGlossary(); });
      gr.addEventListener("change", function () { G_FILTER.group = gr.value; paintGlossary(); });
    }
    paintGlossary();
  }

  function paintGlossary() {
    var data = window.XSTK_GLOSSARY || [];
    var list = document.getElementById("gloss-list");
    var countEl = document.getElementById("gloss-count");
    if (!list) return;
    var q = stripAccents(G_FILTER.q.trim());

    var rows = data.filter(function (g) {
      if (G_FILTER.week && (g.week || []).indexOf(Number(G_FILTER.week)) === -1) return false;
      if (G_FILTER.group && g.group !== G_FILTER.group) return false;
      if (q) {
        var hay = stripAccents([g.term, g.en, g.sym, g.meaning, g.example, g.trap, g.group, (g.week || []).join(" ")].join(" "));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = "Hiển thị " + rows.length + " / " + data.length + " mục";

    if (!rows.length) {
      list.innerHTML = '<div class="empty-state">Không tìm thấy mục nào khớp. Thử từ khóa khác hoặc bỏ bộ lọc.</div>';
      return;
    }

    list.innerHTML = rows.map(function (g) {
      var weeks = (g.week || []).map(function (wk) { return '<span class="tag-week">Tuần ' + wk + "</span>"; }).join("");
      return '<article class="gloss-card">' +
        "<h3>" + g.term + (g.sym ? ' <span class="gloss-sym">' + g.sym + "</span>" : "") +
          (g.en ? ' <span class="gloss-en">' + g.en + "</span>" : "") + "</h3>" +
        '<div class="gloss-tags"><span class="tag-group">' + g.group + "</span>" + weeks + "</div>" +
        '<p class="gloss-meaning">' + g.meaning + "</p>" +
        (g.example ? '<p class="gloss-row"><b>Ví dụ:</b> ' + g.example + "</p>" : "") +
        (g.trap ? '<div class="gloss-trap"><b>Bẫy:</b> ' + g.trap + "</div>" : "") +
        "</article>";
    }).join("");
    renderMath(list);
  }

  /* ============================================================
     ĐỀ MẪU GK2 (gk2-index.html)
     ============================================================ */
  var GK2_FILTER = { exam: "all", week: "" };

  function renderGk2() {
    var main = document.getElementById("main");
    var host = document.getElementById("gk2-list");
    if (!main) return;
    var data = window.XSTK_GK2 || { exams: [] };
    if (!host) return;

    /* segmented buttons */
    var seg = document.getElementById("gk2-seg");
    if (seg) {
      var btns = '<button type="button" class="btn small' + (GK2_FILTER.exam === "all" ? " on" : "") + '" data-action="gk2-exam" data-exam="all">Tất cả 5 đề</button>';
      (data.exams || []).forEach(function (ex) {
        btns += '<button type="button" class="btn small' + (GK2_FILTER.exam === String(ex.code) ? " on" : "") + '" data-action="gk2-exam" data-exam="' + ex.code + '">Mã ' + ex.code + "</button>";
      });
      seg.innerHTML = btns;
    }
    var wsel = document.getElementById("gk2-week");
    if (wsel && !wsel.options.length) {
      var o = '<option value="">Tất cả tuần</option>';
      for (var i = 1; i <= 15; i++) o += '<option value="' + i + '">Tuần ' + i + "</option>";
      wsel.innerHTML = o;
    }

    paintGk2();
  }

  function paintGk2() {
    var host = document.getElementById("gk2-list");
    if (!host) return;
    var data = window.XSTK_GK2 || { exams: [] };
    var wk = GK2_FILTER.week ? Number(GK2_FILTER.week) : null;

    var html = "";
    (data.exams || []).forEach(function (ex) {
      if (GK2_FILTER.exam !== "all" && String(ex.code) !== GK2_FILTER.exam) return;

      var mcq = (ex.mcq || []).filter(function (q) { return !wk || q.week === wk; });
      var essays = (ex.essays || []).filter(function (q) { return !wk || (q.weeks || []).indexOf(wk) !== -1; });
      if ((wk || GK2_FILTER.exam !== "all") && !mcq.length && !essays.length) return;

      html += '<section class="card gk2-exam">' +
        '<h3>Đề mẫu ' + ex.name + " · Mã đề " + ex.code + ' <span class="muted small">tr. ' + ex.pages + "</span></h3>" +
        '<p class="small">' + fileLink("gk2", ex.page, "Mở PDF: ĐềMẫu_GK2.pdf — Mã " + ex.code + " (tr. " + ex.pages + ")") + "</p>";

      if (mcq.length) {
        html += '<div class="table-wrap"><table class="tbl compact"><thead><tr><th>#</th><th>Tuần</th><th>Tóm tắt dạng câu hỏi (TN)</th></tr></thead><tbody>' +
          mcq.map(function (q, i) {
            return "<tr><td>" + (q.n || (i + 1)) + '</td><td><span class="week-pill">T' + (q.week || "?") + "</span></td><td>" + q.topic + "</td></tr>";
          }).join("") + "</tbody></table></div>";
      }
      if (essays.length) {
        html += '<div class="grid-3" style="margin-top:.5rem">' +
          essays.map(function (e) {
            var pills = (e.weeks || []).map(function (w) { return '<span class="week-pill wk">Tuần ' + w + "</span>"; }).join(" ");
            return '<div class="formula"><b>Bài ' + e.n + " · " + e.points + "</b>" + pills +
              "<div style=\"margin-top:.25rem\">" + e.title + "</div>" +
              '<div class="small muted" style="margin-top:.25rem">' + (e.note || "") + "</div>" +
              '<div class="small" style="margin-top:.25rem">' + fileLink("gk2", e.page, "Mở tr. " + e.page) + "</div></div>";
          }).join("") + "</div>";
      }
      html += "</section>";
    });

    if (!html) html = '<div class="empty-state">Không có câu hỏi nào thuộc bộ lọc hiện tại.</div>';
    host.innerHTML = html;
    renderMath(host);
  }

  /* ============================================================
     SỰ KIỆN CHUNG
     ============================================================ */
  function refreshMc(key) {
    var el = document.querySelector('.mc[data-mc="' + key + '"]');
    var p = PART_REG[key];
    if (el && p) { el.innerHTML = mcInner(p, key); renderMath(el); }
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!el) return;
    var act = el.getAttribute("data-action");

    if (act === "toggle-sync") {
      var panel = document.getElementById("sync-panel");
      if (!panel) return;
      var show = panel.hidden;
      panel.hidden = !show;
      el.setAttribute("aria-expanded", show ? "true" : "false");
      if (show) { fillSyncOut(); setSyncStatus(""); }
      return;
    }

    if (act === "copy-sync") {
      fillSyncOut();
      var out = document.getElementById("sync-out");
      if (!out) return;
      var done = function () { setSyncStatus("Đã sao chép mã tiến độ vào bộ nhớ tạm.", "ok"); showToast("Đã sao chép mã tiến độ"); };
      var fail = function () { out.select(); setSyncStatus("Không tự sao chép được — mã đã được chọn sẵn, hãy nhấn Ctrl+C.", "bad"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(out.value).then(done, fail);
      } else { fail(); }
      return;
    }

    if (act === "import-sync") {
      var inp = document.getElementById("sync-in");
      var res = applyImportedState(inp ? inp.value : "");
      setSyncStatus(res.msg, res.ok ? "ok" : "bad");
      if (res.ok) showToast("Đã khôi phục tiến độ thành công");
      return;
    }

    if (act === "sol-all-show") {
      $all(".solution").forEach(function (s) { s.hidden = false; });
      $all('[data-action="sol"]').forEach(function (b) { b.setAttribute("aria-expanded", "true"); b.textContent = "Ẩn lời giải"; });
      showToast("Đã mở tất cả lời giải tuần " + WEEK);
      return;
    }

    if (act === "sol-all-hide") {
      $all(".solution").forEach(function (s) { s.hidden = true; });
      $all('[data-action="sol"]').forEach(function (b) { b.setAttribute("aria-expanded", "false"); b.textContent = "Xem lời giải"; });
      showToast("Đã ẩn tất cả lời giải");
      return;
    }

    if (act === "mc-reset-week") {
      var wk = getWeek(WEEK);
      if (!wk) return;
      [].concat(wk.samples || [], wk.extras || []).forEach(function (p) {
        (p.parts || []).forEach(function (pt) { delete state.mc[partKey(p, pt)]; });
      });
      saveState();
      renderWeek();
      showToast("Đã đặt lại trắc nghiệm Tuần " + WEEK);
      return;
    }

    if (act === "to-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (act === "sol") {
      var key = el.getAttribute("data-key");
      var sol = document.getElementById("sol-" + key);
      if (!sol) return;
      var willShow = sol.hidden;
      sol.hidden = !willShow;
      el.setAttribute("aria-expanded", willShow ? "true" : "false");
      el.textContent = willShow ? "Ẩn lời giải" : "Xem lời giải";
      return;
    }

    if (act === "hint") {
      var hkey = el.getAttribute("data-key");
      var box = document.getElementById("hint-" + hkey);
      if (!box) return;
      box.hidden = false;
      el.setAttribute("aria-expanded", "true");
      var steps = $all(".hint-step", box);
      var next = null;
      for (var i = 0; i < steps.length; i++) { if (steps[i].hidden) { next = steps[i]; break; } }
      if (next) next.hidden = false;
      var left = steps.filter(function (s) { return s.hidden; }).length;
      if (!left) { el.textContent = "Đã hết gợi ý"; el.disabled = true; }
      else el.textContent = "Bước tiếp theo (" + (steps.length - left + 1) + "/" + steps.length + ")";
      return;
    }

    if (act === "mc") {
      var mkey = el.getAttribute("data-key");
      var idx = Number(el.getAttribute("data-idx"));
      if (state.mc[mkey] !== undefined) return;
      state.mc[mkey] = { i: idx };
      saveState();
      refreshMc(mkey);
      return;
    }

    if (act === "mc-reset") {
      var rkey = el.getAttribute("data-key");
      delete state.mc[rkey];
      saveState();
      refreshMc(rkey);
      return;
    }

    if (act === "gk2-exam") {
      GK2_FILTER.exam = el.getAttribute("data-exam");
      renderGk2();
      return;
    }
  });

  document.addEventListener("change", function (ev) {
    var el = ev.target;
    if (!el || !el.getAttribute) return;
    var act = el.getAttribute("data-action");

    if (el.id === "d-select") {
      var nd = Number(el.value);
      if (!(nd >= 0 && nd <= 9)) return;
      state.d = nd;
      Object.keys(DYN_KEYS).forEach(function (k) { delete state.mc[k]; });
      saveState();
      if (PAGE === "week") renderWeek();
      showToast("Đã cập nhật theo d = " + nd);
      return;
    }
    if (act === "check") {
      var id = el.getAttribute("data-id");
      if (el.checked) state.checks[id] = true; else delete state.checks[id];
      saveState();
      var tb = el.closest(".task-body");
      if (tb) tb.classList.toggle("done", el.checked);
      refreshHomeStats();
      return;
    }
    if (act === "done") {
      var pid = el.getAttribute("data-id");
      if (el.checked) state.done[pid] = true; else delete state.done[pid];
      saveState();
      var card = el.closest(".problem");
      if (card) card.classList.toggle("done", el.checked);
      updateWeekProgress();
      return;
    }
    if (act === "week-done") {
      var wn = el.getAttribute("data-week");
      if (el.checked) state.weekDone[wn] = true; else delete state.weekDone[wn];
      saveState();
      return;
    }
    if (el.id === "gk2-week") {
      GK2_FILTER.week = el.value;
      paintGk2();
      return;
    }
  });

  window.addEventListener("hashchange", function () {
    if (PAGE === "home") {
      var t = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      if (t) t.scrollIntoView();
      var nav = document.querySelector(".site-nav");
      if (nav) nav.innerHTML = navLinks();
    }
  });

  /* ============================================================
     KHỞI CHẠY & TIỆN ÍCH NỔI (Toast + Lên đầu trang)
     ============================================================ */
  var _toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById("app-toast");
    if (!t || !msg) return;
    t.textContent = msg;
    t.hidden = false;
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }
  function initFloatingUi() {
    if (!document.body || typeof document.createElement !== "function") return;
    var toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "toast no-print";
    toast.hidden = true;
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);

    var topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "to-top no-print";
    topBtn.setAttribute("data-action", "to-top");
    topBtn.setAttribute("aria-label", "Lên đầu trang");
    topBtn.textContent = "↑";
    topBtn.hidden = true;
    document.body.appendChild(topBtn);

    window.addEventListener("scroll", function () {
      topBtn.hidden = (window.scrollY || window.pageYOffset || 0) < 360;
    }, { passive: true });
  }
  function paintDSelect() {
    var ds = document.getElementById("d-select");
    if (ds) ds.value = String(state.d);
  }

  try {
    renderHeader();
    renderFooter();
    paintDSelect();
    initFloatingUi();
    if (PAGE === "home") renderHome();
    else if (PAGE === "week") renderWeek();
    else if (PAGE === "glossary") renderGlossary();
    else if (PAGE === "gk2") renderGk2();
    else if (PAGE === "cheatsheet") {
      var main = document.getElementById("main");
      if (main) renderMath(main);
    }
  } catch (err) {
    var m = document.getElementById("main");
    if (m) {
      m.innerHTML = '<div class="callout bad"><p><b>Không thể hiển thị trang:</b> ' + esc(err && err.message ? err.message : err) +
        '</p><p class="small">Hãy thử tải lại cứng (<code>Ctrl+F5</code> hoặc xóa cache trình duyệt).</p></div>';
    }
  }
})();
