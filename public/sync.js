// Syncs tracker progress (localStorage keys ending in "-progress") with /api/state.
// Loaded before each tracker's own script. The trackers keep using localStorage
// as before; this file mirrors those writes to the server and pulls newer
// server copies on page load (reloading once if anything changed).
(function () {
  var SUFFIX = "-progress";
  var META_KEY = "__sync-meta";
  var ls = window.localStorage;
  var rawSet = ls.setItem.bind(ls);
  var ready = false;
  var timers = {};

  function isTracked(k) { return typeof k === "string" && k.slice(-SUFFIX.length) === SUFFIX; }
  function readMeta() { try { return JSON.parse(ls.getItem(META_KEY)) || {}; } catch (e) { return {}; } }
  function writeMeta(m) { try { rawSet(META_KEY, JSON.stringify(m)); } catch (e) {} }

  function push(key, keepalive) {
    var meta = readMeta();
    var m = meta[key];
    var value = ls.getItem(key);
    if (!m || !m.dirty || value === null) return Promise.resolve();
    return fetch("/api/state/" + encodeURIComponent(key), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value: value, updated: m.updated }),
      credentials: "same-origin",
      keepalive: !!keepalive
    }).then(function (r) {
      if (!r.ok) throw new Error("save failed " + r.status);
      var cur = readMeta();
      if (cur[key] && cur[key].updated === m.updated) { cur[key].dirty = false; writeMeta(cur); }
    }).catch(function () { /* stays dirty; retried on next load, focus, or online */ });
  }

  function schedule(key) {
    clearTimeout(timers[key]);
    timers[key] = setTimeout(function () { push(key); }, 400);
  }

  function pushAllDirty(keepalive) {
    var meta = readMeta();
    Object.keys(meta).forEach(function (k) { if (meta[k].dirty) push(k, keepalive); });
  }

  // Mirror tracker writes. Writes made before the first sync (e.g. a tracker
  // seeding defaults on a fresh device) are not stamped, so they can't
  // overwrite newer progress saved from another device.
  ls.setItem = function (k, v) {
    rawSet(k, v);
    if (!isTracked(k) || !ready) return;
    var meta = readMeta();
    meta[k] = { updated: Date.now(), dirty: true };
    writeMeta(meta);
    schedule(k);
  };

  // Progress handed over from the old GitHub Pages address (see the repo's root index.html).
  // Merged as a union: anything checked on either side stays checked.
  function applyImport(meta) {
    var m = location.hash.match(/^#import=(.+)$/);
    if (!m) return false;
    history.replaceState(null, "", location.pathname + location.search);
    var data;
    try { data = JSON.parse(atob(decodeURIComponent(m[1]))); } catch (e) { return false; }
    var changed = false;
    Object.keys(data).forEach(function (k) {
      if (!isTracked(k)) return;
      var a = {}, b = {};
      try { a = JSON.parse(ls.getItem(k)) || {}; } catch (e) {}
      try { b = JSON.parse(data[k]) || {}; } catch (e) { return; }
      var added = false;
      Object.keys(b).forEach(function (id) { if (b[id] && !a[id]) { a[id] = b[id]; added = true; } });
      if (added) {
        changed = true;
        rawSet(k, JSON.stringify(a));
        meta[k] = { updated: Date.now(), dirty: true };
      }
    });
    return changed;
  }

  function initialSync() {
    return fetch("/api/state", { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("load failed " + r.status); return r.json(); })
      .then(function (server) {
        var meta = readMeta();
        var changed = false;
        Object.keys(server).forEach(function (k) {
          if (!isTracked(k)) return;
          var s = server[k], m = meta[k];
          if (m && m.dirty && m.updated > s.updated) return; // local edit is newer; pushed below
          if (ls.getItem(k) !== s.value) { rawSet(k, s.value); changed = true; }
          meta[k] = { updated: s.updated, dirty: false };
        });
        // Anything local the server has never seen (first run after the move).
        for (var i = 0; i < ls.length; i++) {
          var k = ls.key(i);
          if (isTracked(k) && !server[k] && !(meta[k] && meta[k].dirty === false)) {
            meta[k] = { updated: (meta[k] && meta[k].updated) || Date.now(), dirty: true };
          }
        }
        if (applyImport(meta)) changed = true;
        writeMeta(meta);
        ready = true;
        pushAllDirty();
        if (changed) {
          var last = Number(sessionStorage.getItem("__sync-reload") || 0);
          if (Date.now() - last > 10000) {
            sessionStorage.setItem("__sync-reload", String(Date.now()));
            location.reload();
          }
        }
      })
      .catch(function () { ready = true; });
  }

  initialSync();
  window.addEventListener("online", function () { pushAllDirty(); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") pushAllDirty(true);
    else initialSync();
  });
})();
