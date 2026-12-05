// Shared renderer for the trackers list and every course page.
// Course data lives in /courses/<slug>.js, each calling Trackers.add({...}).
//
// Course shape:
//   slug, code, title, term, lede (one line of course rules)
//   dueTime: "23:59" (default) or e.g. "07:00"
//   groupWord: "Week" (default) or "Phase", used for "This week" / "Current phase"
//   types: { typeKey: "Label" }
//   groups: [{ label, topic?, start?, due?, items: [{ id, type, title, due?, pts?, detail? }] }]
// Tasks inherit their group's due date. Items with type "note" are reminders, not tasks, and only show a date if given one.
// Never change an item id: saved progress is keyed by it.
(function () {
  var COURSES = [];
  var HOME = "https://jakemspringer.com";

  function add(c) {
    c.dueTime = c.dueTime || "23:59";
    c.groupWord = c.groupWord || "Week";
    c.key = c.slug + "-progress";
    c.groups.forEach(function (g) {
      (g.items = g.items || []).forEach(function (it) { if (!it.due && g.due && it.type !== "note") it.due = g.due; });
    });
    c.tasks = [];
    c.groups.forEach(function (g) { g.items.forEach(function (it) { if (it.type !== "note") c.tasks.push(it); }); });
    COURSES.push(c);
  }

  function readState(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
  }
  function writeState(key, state) {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function dueDate(c, iso) { return new Date(iso + "T" + c.dueTime + ":00"); }
  function fmtDate(iso) {
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }
  function fmtTime(c) {
    if (c.dueTime === "23:59") return "";
    var p = c.dueTime.split(":").map(Number);
    var h = p[0] % 12 || 12;
    return " " + h + ":" + String(p[1]).padStart(2, "0") + (p[0] < 12 ? "am" : "pm");
  }
  function daysUntil(d) {
    var a = new Date(); a.setHours(0, 0, 0, 0);
    var b = new Date(d); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / 86400000);
  }
  function whenText(n) {
    return n === 0 ? "today" : n === 1 ? "tomorrow" : "in " + n + " days";
  }
  function stats(c, state) {
    var done = c.tasks.filter(function (t) { return state[t.id]; }).length;
    var total = c.tasks.length;
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  function nav(back) {
    return '<nav class="nav" aria-label="Trackers">' +
      (back ? '<a href="/">&larr; Back to all courses</a>' : '<span></span>') +
      '<a href="' + HOME + '">Home</a></nav>';
  }

  // ---------- Course page ----------
  function renderCourse(slug) {
    var c = COURSES.filter(function (x) { return x.slug === slug; })[0];
    var root = document.getElementById("app");
    if (!c) { root.innerHTML = nav(true) + '<p class="head">Unknown course.</p>'; return; }
    document.title = c.code + " · Class Trackers";

    var state = readState(c.key);
    var now = new Date();

    function toggle(id, on) {
      state = readState(c.key);
      if (on) state[id] = true; else delete state[id];
      writeState(c.key, state);
      draw();
    }

    function draw() {
      var s = stats(c, state);
      var pts = c.tasks.reduce(function (a, t) { return a + (t.pts || 0); }, 0);
      var donePts = c.tasks.reduce(function (a, t) { return a + (state[t.id] ? t.pts || 0 : 0); }, 0);

      // Next up: earliest open task that isn't past due.
      var open = c.tasks
        .filter(function (t) { return !state[t.id] && t.due && dueDate(c, t.due) >= now; })
        .sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; });
      var late = c.tasks.filter(function (t) { return !state[t.id] && t.due && dueDate(c, t.due) < now; });
      var nextHtml;
      if (open.length) {
        var n = open[0];
        var same = open.filter(function (t) { return t.due === n.due; }).length - 1;
        nextHtml = '<p class="next"><span class="label">Next</span>' + esc(n.title) +
          ', due ' + esc(fmtDate(n.due)) + fmtTime(c) + ' (' + whenText(daysUntil(dueDate(c, n.due))) + ')' +
          (same > 0 ? ', plus ' + same + ' more that day' : '') + '.</p>';
      } else if (s.done === s.total) {
        nextHtml = '<p class="next"><span class="label">Done</span>Everything is checked off.</p>';
      } else {
        nextHtml = '<p class="next"><span class="label">Next</span>Nothing upcoming. ' + late.length + ' past due and unchecked.</p>';
      }

      var typeCounts = Object.keys(c.types).map(function (k) {
        var items = c.tasks.filter(function (t) { return t.type === k; });
        if (!items.length) return "";
        var d = items.filter(function (t) { return state[t.id]; }).length;
        return "<span>" + esc(c.types[k]) + " " + d + "/" + items.length + "</span>";
      }).join("");

      var groupsHtml = c.groups.map(function (g, gi) {
        var counted = g.items.filter(function (i) { return i.type !== "note"; });
        var gdone = counted.filter(function (i) { return state[i.id]; }).length;
        var start = g.start ? new Date(g.start + "T00:00:00") : null;
        if (!start && g.due) { start = new Date(g.due + "T00:00:00"); start.setDate(start.getDate() - 6); }
        var current = start && g.due && now >= start && now <= dueDate(c, g.due);
        var rows = g.items.map(function (it) {
          if (it.type === "note") {
            return '<div class="note"><span>' + esc(it.title) + '</span>' +
              (it.due ? '<span class="due">' + esc(fmtDate(it.due)) + '</span>' : '') + '</div>';
          }
          var done = !!state[it.id];
          var isLate = !done && it.due && dueDate(c, it.due) < now;
          var tag = [c.types[it.type] || it.type];
          if (it.detail) tag.push(it.detail);
          if (it.pts) tag.push(it.pts + " pts");
          return '<label class="task' + (done ? " done" : "") + '">' +
            '<input type="checkbox" data-id="' + esc(it.id) + '"' + (done ? " checked" : "") + '>' +
            '<span class="title">' + esc(it.title) + '</span>' +
            '<span class="due' + (isLate ? " late" : "") + '">' + (isLate ? "past due · " : "") + (it.due ? esc(fmtDate(it.due)) : "") + '</span>' +
            '<span class="tag">' + esc(tag.join(" · ")) + '</span>' +
            '</label>';
        }).join("");
        if (!g.items.length && g.empty) rows = '<div class="note"><span>' + esc(g.empty) + '</span></div>';
        return '<section class="group' + (current ? " current" : "") + '">' +
          '<div class="group-h"><h2>' + esc(g.label) + '</h2>' +
          '<span class="topic">' + esc(g.topic || "") + '</span>' +
          (current ? '<span class="now">' + (c.groupWord === "Week" ? "This week" : "Current") + '</span>' : '') +
          (counted.length ? '<span class="gstat">' + gdone + "/" + counted.length + '</span>' : '') +
          '</div>' + rows + '</section>';
      }).join("");

      root.innerHTML = nav(true) +
        '<header class="head"><p class="eyebrow">' + esc(c.code) + ' · ' + esc(c.term) + '</p>' +
        '<h1>' + esc(c.title) + '</h1><p class="lede">' + esc(c.lede) + '</p></header>' +
        '<section class="summary" aria-label="Progress">' +
        '<div class="stat"><span class="stat-main"><b>' + s.pct + '%</b>' + s.done + ' of ' + s.total + ' done</span>' +
        (pts ? '<span class="stat-sub">' + donePts + ' / ' + pts + ' pts</span>' : '') + '</div>' +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + s.pct + '"><i style="width:' + s.pct + '%"></i></div>' +
        nextHtml + '<p class="types">' + typeCounts + '</p></section>' +
        groupsHtml +
        '<footer class="foot"><span>Progress syncs across your devices.</span>' +
        '<button class="reset" type="button" id="reset">Clear all checkmarks</button></footer>';

      root.querySelectorAll("input[data-id]").forEach(function (el) {
        el.addEventListener("change", function () { toggle(el.dataset.id, el.checked); });
      });
      document.getElementById("reset").addEventListener("click", function () {
        if (confirm("Clear every checkmark for " + c.code + "? This can't be undone.")) {
          state = {};
          writeState(c.key, state);
          draw();
        }
      });
    }

    draw();
  }

  // ---------- Trackers list ----------
  function renderIndex() {
    var root = document.getElementById("app");
    var terms = [];
    COURSES.forEach(function (c) { if (terms.indexOf(c.term) < 0) terms.push(c.term); });
    var body = terms.map(function (term) {
      return '<h2 class="section-h">' + esc(term) + '</h2>' +
        COURSES.filter(function (c) { return c.term === term; }).map(function (c) {
          var s = stats(c, readState(c.key));
          return '<a class="course" href="/' + c.slug + '-tracker">' +
            '<div class="course-top"><div><div class="course-code">' + esc(c.code) + '</div>' +
            '<div class="course-name">' + esc(c.title) + '</div></div>' +
            '<div class="course-pct">' + s.done + '/' + s.total + ' · ' + s.pct + '%</div></div>' +
            '<div class="bar"><i style="width:' + s.pct + '%"></i></div></a>';
        }).join("");
    }).join("");
    root.innerHTML = nav(false) +
      '<header class="head"><p class="eyebrow">Stark State College</p><h1>Class trackers</h1>' +
      '<p class="lede">One checklist per course, built from the syllabus.</p></header>' +
      body + '<footer class="foot"><span>Progress syncs across your devices.</span></footer>';
  }

  window.Trackers = { add: add, renderCourse: renderCourse, renderIndex: renderIndex };
})();
