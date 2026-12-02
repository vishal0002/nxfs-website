/* NXFS countdown. Target: 1 January 2027, 00:00:00 Asia/Kolkata (UTC+05:30).
   Computed in UTC so it is correct in every visitor time zone. */
(function () {
  "use strict";

  var TARGET = Date.UTC(2026, 11, 31, 18, 30, 0); // = 2027-01-01T00:00:00+05:30

  var root = document.querySelector("[data-countdown]");
  if (!root) return;

  var el = {
    d: root.querySelector("[data-unit='d']"),
    h: root.querySelector("[data-unit='h']"),
    m: root.querySelector("[data-unit='m']"),
    s: root.querySelector("[data-unit='s']")
  };
  var summary = document.querySelector("[data-countdown-summary]");
  var lastSummaryMinute = -1;
  var timer = null;

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  var title = document.getElementById("cd-title");
  var note = root.parentNode ? root.parentNode.querySelector(".countdown-note") : null;

  // After the target, switch from "T-minus" to an elapsed "T-plus" counter
  // instead of freezing at zeros.
  function markArrived() {
    if (root.getAttribute("data-state") === "arrived") return;
    root.setAttribute("data-state", "arrived");
    if (title) title.textContent = "T-plus · Asia/Kolkata";
    if (note) {
      for (var i = 0; i < note.childNodes.length; i++) {
        var n = note.childNodes[i];
        if (n.nodeType === 3 && /\bto\s*$/.test(n.nodeValue)) {
          n.nodeValue = n.nodeValue.replace(/\bto(\s*)$/, "since$1");
          break;
        }
      }
    }
  }

  function render() {
    var diff = TARGET - Date.now();
    var arrived = diff <= 0;
    if (arrived) markArrived();

    var total = Math.floor(Math.abs(diff) / 1000);
    var d = Math.floor(total / 86400);
    var h = Math.floor((total % 86400) / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;

    el.d.textContent = d < 100 ? pad(d) : String(d);
    el.h.textContent = pad(h);
    el.m.textContent = pad(m);
    el.s.textContent = pad(s);

    // Screen-reader summary at most once per minute (avoids per-second noise).
    var minuteKey = Math.floor(total / 60);
    if (summary && minuteKey !== lastSummaryMinute) {
      lastSummaryMinute = minuteKey;
      summary.textContent = d + " days, " + h + " hours and " + m + " minutes " +
        (arrived ? "since" : "remaining until") + " 1 January 2027, 00:00 IST.";
    }
  }

  render();
  timer = setInterval(render, 1000);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) render();
  });
})();
