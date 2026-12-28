



(function () {
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var dt = function (o) { return ' data-dt="' + esc(JSON.stringify(o)) + '"'; };   // opens the shared details panel
  var arr = function (x) { return Array.isArray(x) ? x : []; };

  var shown = 10;   // 1.2.0: every topic at once made this card 15,000 px tall
  var self = {
    render: function (el, data, ctx) {
      var d = data.suggestions || {};
      var items = arr(d.items).slice().sort(function (a, b) { return String(b.at || "").localeCompare(String(a.at || "")); });
      var canSubmit = ctx && typeof ctx.submit === "function";
      var q = function (c) { return el.querySelector(c); };
      var KEEP = [".sb-text", ".sb-kw", ".sb-btn", ".sb-more"], old = null, at = typeof document !== "undefined" ? document.activeElement : null;
      if (el.nodeType === 1 && q(".sb-text")) {   // 1.2.0: a refresh keeps what is half typed, the cursor and the status line
        old = { raw: q(".sb-text").value, kw: q(".sb-kw").value, msg: q(".sb-msg").textContent, on: KEEP.filter(function (c) { return q(c) === at; })[0], sel: at && at.selectionStart != null ? [at.selectionStart, at.selectionEnd] : null };
      }
      el.innerHTML =
        '<form class="sb-form"><label class="w-sub" for="sb-raw">What should your research bots and local models focus on?</label>' +
        '<textarea id="sb-raw" class="sb-text" rows="3" maxlength="2000" placeholder="Example: differential equations for circuits, solar panel voltage calculations"></textarea>' +
        '<input class="sb-kw" maxlength="300" placeholder="Focus keywords (optional, comma separated)">' +
        '<div class="sb-row"><button type="submit" class="sb-btn"' + (canSubmit ? "" : " disabled") + ">Add topic</button>" +
        '<span class="sb-msg w-muted">' + (canSubmit ? "Goes live on submit. " + (window.CONUCO_EDITION === "tester" ? "Your orchestrator" : "Claude") + " cleans it into a Seed card." : "Submit path not installed yet (POST /api/suggest).") + "</span></div></form>" +
        '<div class="w-sub">Topics</div>' +
        (items.length ? items.slice(0, shown).map(function (s) {
          var f = arr(s.findings);
          var spec = { kind: "Seed topic", id: s.id, title: s.topic || s.raw, badges: [f.length + " finding" + (f.length === 1 ? "" : "s")],
            facts: [["Added", s.at], ["Card", s.card], ["Learn", s.learn]], text: [["As typed", s.raw]], lists: [["Keywords", arr(s.keywords)], ["Sources", arr(s.sources).map(function (x) { return typeof x === "string" ? x : (x.title || x.url || JSON.stringify(x)); })]],
            table: { title: "Findings", head: ["When", "By", "Finding"], rows: f.map(function (x) { return [x.at || "", x.by || "", x.text || ""]; }) }, cards: s.card && /^TKT-\d+$/.test(s.card) ? [s.card] : [] };
          return '<div class="sb-item"' + dt(spec) + '><div><b>' + esc(s.topic || s.raw) + "</b>" + (s.card ? ' <span class="w-muted">' + esc(s.card) + "</span>" : "") + "</div>" +
            (arr(s.keywords).length ? '<div class="w-muted">Keywords: ' + arr(s.keywords).map(esc).join(", ") + "</div>" : "") +
            (s.learn ? '<div class="w-muted">Learn: ' + esc(s.learn) + "</div>" : "") +
            '<div class="w-muted">' + f.length + " finding" + (f.length === 1 ? "" : "s") + " so far</div>" +
            (f.length ? '<ul class="w-list">' + f.slice(-3).map(function (x) { return "<li>" + esc(x.text) + (x.by ? " (" + esc(x.by) + ")" : "") + "</li>"; }).join("") + "</ul>" : "") + "</div>";
        }).join("") + (items.length > shown ? '<button type="button" class="w-btn sb-more">Show ' + Math.min(10, items.length - shown) + " more of " + items.length + "</button>" : "") : '<div class="w-muted">No topics yet.</div>');
      if (old) {
        q(".sb-text").value = old.raw; q(".sb-kw").value = old.kw;
        if (!/^Added/.test(old.msg)) { q(".sb-msg").textContent = old.msg; }
        var on = old.on && q(old.on);
        if (on) { on.focus({ preventScroll: true }); if (old.sel && on.setSelectionRange) { on.setSelectionRange(old.sel[0], old.sel[1]); } }
      }
      var more = q(".sb-more");
      if (more) { more.onclick = function () { var n = shown; shown += 10; self.render(el, data, ctx); var it = el.querySelectorAll(".sb-item")[n]; if (it) { if (!it.hasAttribute("tabindex")) { it.setAttribute("tabindex", "-1"); } it.focus({ preventScroll: true }); } }; }
      var form = el.querySelector(".sb-form");
      if (form) form.onsubmit = function (ev) {
        ev.preventDefault();
        if (!canSubmit) return;
        var typed = q(".sb-text").value, words = q(".sb-kw").value, raw = typed.trim();
        var kw = words.split(",").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 20);
        var say = function (t) { q(".sb-msg").textContent = t; };   // looked up anew: a refresh may have drawn the form again
        if (!raw) { say("Type a topic first."); return; }
        say("Sending...");
        Promise.resolve(ctx.submit("suggest", { raw: raw, keywords: kw })).then(function (r) {
          say(r && r.ok ? "Added. It shows here on the next refresh." : "Not saved: " + ((r && r.error) || "unknown error"));
          if (r && r.ok && q(".sb-text").value === typed) { q(".sb-text").value = ""; if (q(".sb-kw").value === words) { q(".sb-kw").value = ""; } }   // what was typed meanwhile stays
        }, function () { say("Not saved: the server did not answer."); });
      };
    }
  };
  ConucoWidgets.register("suggestion-box", self);
})();
