// The counter, as the rest of rickseufert.com has it (_includes/counter.html
// in rseufert/rseufert.github.io): GoatCounter, with no cookie and nothing
// stored in the browser for it. The page is counted by its path alone, the
// referrer is cut at its query string, and the query itself is never sent. A
// browser that asks not to be tracked (Do Not Track or Global Privacy Control)
// is not counted at all; on localhost and in a frame count.js declines by itself.
//
// The game says a few things happened, by name and nothing else, through
// siteTally (js/main.js): a band begun, a band that lasted to the end of the
// game, a band that went to its kin, and the country explored. Each is counted
// every time, not once a visit, and carries no place, year or number.
(function () {
  "use strict";
  var n = navigator;
  if (n.doNotTrack === "1" || window.doNotTrack === "1" || n.globalPrivacyControl) return;
  var CODE = "https://rickseufert.goatcounter.com", owed = [], ready = false;
  window.goatcounter = {
    no_onload: true,
    path: function () { return location.pathname || "/"; },
    referrer: function (r) { return (r || "").split(/[?#]/)[0]; }
  };
  function nothing() { return ""; }
  function settle() {
    var g = window.goatcounter, o;
    if (!ready || !g || typeof g.count !== "function") return;
    while (owed.length) {
      o = owed.shift();
      try { g.count({ path: o[0], title: o[1], referrer: nothing, event: true, no_session: true }); } catch (e) { /* uncounted */ }
    }
  }
  window.siteTally = function (name, title) {
    if (!/^[a-z][a-z0-9-]{1,39}$/.test(name) || owed.length >= 40) return;
    owed.push([name, String(title || name).slice(0, 80)]);
    settle();
  };
  function load() {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", CODE + "/count");
    s.onload = function () {
      var g = window.goatcounter, data = g.get_data;
      g.get_data = function (v) { var d = data(v); d.q = ""; return d; };
      ready = true; settle();
      if (document.visibilityState === "visible") g.count();
      else document.addEventListener("visibilitychange", function once() {
        if (document.visibilityState !== "visible") return;
        document.removeEventListener("visibilitychange", once);
        g.count();
      });
    };
    document.body.appendChild(s);
  }
  if (document.body) load(); else document.addEventListener("DOMContentLoaded", load);
})();
