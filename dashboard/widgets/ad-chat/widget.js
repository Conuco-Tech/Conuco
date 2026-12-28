


(function () {
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); };
  var arr = function (x) { return Array.isArray(x) ? x : []; };
  var all = function (el, sel) { return el && el.querySelectorAll ? Array.prototype.slice.call(el.querySelectorAll(sel)) : []; };
  var one = function (el, sel) { return el && el.querySelector ? el.querySelector(sel) : null; };
  var byId = function (list, id) { return arr(list).filter(function (x) { return x.id === id; })[0]; };
  var safe = function (u) { return /^https:\/\/[^\s"'<>]+$/.test(String(u || "")) ? u : ""; };

  function options(list, on) {
    return list.map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (t.id === on ? " selected" : "") + ">" + esc(t.label) + (t.kind === "app" ? " (copy and paste)" : "") + "</option>";
    }).join("");
  }

  function setup(d, s) {
    if (d.local_only) { return '<div class="w-note">The local-model-only guardrail is on, so only models on this machine can answer. To use your AI apps here, turn it off under <a href="#guardrails">Settings, Guardrails</a>.</div>'; }
    var none = !arr(d.targets).length;
    return '<details data-apps' + (none || s.apps ? " open" : "") + "><summary>" + (none ? "Which AI apps do you already use?" : "Your AI apps") + "</summary>" +
      '<div class="w-note">Pick the ones you are signed in to in this browser. No key is needed, and the dashboard never signs in for you.</div><div class="w-row">' +
      arr(d.presets).map(function (p) { return '<button type="button" class="w-btn" data-preset="' + esc(p.label) + '">Add ' + esc(p.label) + "</button>"; }).join("") + "</div>" +
      '<div class="w-row"><input type="text" data-f="label" maxlength="40" size="14" value="' + esc(s.label || "") + '" placeholder="another app" aria-label="Name of the app"><input type="text" data-f="url" maxlength="300" size="26" value="' + esc(s.url || "") + '" placeholder="https:// address of its start page" aria-label="Address of the app"><button type="button" class="w-btn" data-add>Add</button></div>' +
      (arr(d.apps).length ? '<div class="w-row">' + d.apps.map(function (a) { return '<button type="button" class="w-btn" data-gone="' + esc(a.id) + '">Remove ' + esc(a.label) + "</button>"; }).join("") + "</div>" : "") +
      '<div class="w-note">A model on this machine, or one with a key, goes under <a href="#models">Settings, Models</a>. It answers right here.</div></details>';
  }

  function library(d, s) {
    return "<details data-lib" + (s.libs ? " open" : "") + "><summary>Your notes" + (d.notes_url ? " (Coa is on)" : "") + "</summary>" +
      '<div class="w-note">If you run Coa on this machine, the chat can add your own notes that fit a message. Only notes marked open are used. For an app you see them before you copy; a model gets them with the message.</div>' +
      '<div class="w-row"><input type="text" data-f="library" maxlength="80" size="26" value="' + esc(s.library || d.notes_url || "") + '" placeholder="127.0.0.1:8765" aria-label="Address of Coa on this machine"><button type="button" class="w-btn" data-libset>Save</button>' +
      (d.notes_url ? '<button type="button" class="w-btn" data-liboff>Turn off</button>' : "") + "</div></details>";
  }

  function notes(s, hand) {
    var list = arr(s.notes);
    if (!list.length) { return s.why ? '<div class="w-note">' + esc(s.why) + "</div>" : ""; }
    return '<div class="w-note">' + (hand ? "Your notes in this text:" : "Your notes that went along:") + "</div>" + list.map(function (n, i) {
      var name = esc(n.title || "Note") + (n.source ? ' <span class="w-muted">(' + esc(n.source) + ")</span>" : "");
      return '<div class="w-row">' + name + (hand ? ' <button type="button" class="w-btn" data-out="' + i + '">Leave out</button>' : "") + "</div>"; }).join("");
  }

  function hand(s) {
    if (!s.hand) { return ""; }
    var h = s.hand, url = safe(h.to.url), name = esc(h.to.label);
    return '<div class="w-hand" data-hand><ol><li><button type="button" class="w-btn go" data-copy' + (s.wait || s.hold ? " disabled" : "") + '>Copy the text</button> <span class="w-muted" data-copied>' + esc(s.copied || "") + "</span></li>" +
      "<li>" + (url && !s.wait && !s.hold ? '<a class="w-btn go" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Open ' + name + "</a>" : name) + " and paste it there.</li>" +
      '<li>Copy the answer of ' + name + ' and paste it here:<textarea data-f="answer" aria-label="Answer of ' + name + '"' + (s.wait ? " readonly" : "") + ">" + esc(s.answer || "") + '</textarea><button type="button" class="w-btn go" data-keep>Add the answer</button></li></ol>' +
      notes(s, true) + "<details><summary>What you copy</summary><pre data-prompt" + (s.wait || s.hold ? " hidden" : "") + ">" + esc(h.prompt) + "</pre></details></div>";
  }

  function log(s) {
    return arr(s.messages).map(function (m) {
      return '<div class="w-say ' + (m.role === "you" ? "me" : "ai") + '"><b>' + (m.role === "you" ? "You" : esc(m.label || "Model")) + "</b>" + esc(m.text) + "</div>";
    }).join("");
  }

  var me = {
    render: function (el, data, ctx) {
      var d = data.ad_chat;
      if (!d) { el.innerHTML = '<div class="w-muted">The chat is not available.</div>'; return; }
      var s = el.__s = el.__s || {messages: [], think: true};
      s.d = d; me.live = {el: el, ctx: ctx};
      if (ctx.compact) { el.innerHTML = '<div class="w-muted">' + esc(arr(d.chats).length) + " saved chats</div>"; return; }
      if (el.__built && one(el, "[data-send]")) {   // a refresh never takes away what is being typed
        if (!me.shut(s)) { if (s.hold && !s.checking) { me.check(el, ctx); } return; }
        me.keep(el);
      }
      el.__built = true;
      me.draw(el, ctx);
    },


    shut: function (s) {
      var t = s.hand && byId(s.d.targets, s.hand.to.id);
      return !!s.hand && (!t || (t.url || "") !== (s.hand.to.url || ""));
    },



    hold: function (el, ctx, why) {
      var s = el.__s, b = one(el, "[data-copy]"), a = one(el, "[data-hand] a.w-btn"), c = one(el, "[data-copied]");
      s.hold = !!why; s.copied = why;
      if (b) { b.disabled = !!(s.wait || s.hold); }
      if (c) { c.textContent = why; }
      var p = one(el, "[data-prompt]"); if (p) { p.hidden = !!(s.wait || s.hold); }
      if (a && why) { a.removeAttribute("href"); } else if (a && s.hand && safe(s.hand.to.url)) { a.setAttribute("href", safe(s.hand.to.url)); }
      if (!why && !a && s.hand && !s.wait) { me.keep(el); me.draw(el, ctx); }
    },

    stuck: function (el, ctx, s) {   // the newest question got no answer: a held text goes on waiting
      s.checking = false;
      if (el.__s === s && s.hold) { me.hold(el, ctx, "The dashboard does not answer, so this waits until it does."); }
    },



    check: function (el, ctx) {
      var s = el.__s, n = s.asked = (s.asked || 0) + 1, mine = function () { return el.__s === s && n === s.asked; };
      var no = function () { if (mine()) { me.stuck(el, ctx, s); } };
      s.checking = true;
      if (!s.hold) { me.hold(el, ctx, "Checking..."); }
      fetch("/api/data/ad_chat", {cache: "no-store"}).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) { return no(); }
        if (!mine()) { return; }
        s.checking = false; s.d = j.data;
        if (me.shut(s)) { me.keep(el); me.draw(el, ctx); } else if (s.hold) { me.hold(el, ctx, ""); }
      }).catch(no);
    },

    draw: function (el, ctx) {
      if (me.shut(el.__s)) {
        el.__s.note = el.__s.d.local_only ? "The local-model-only guardrail is on, so the text for " + el.__s.hand.to.label + " was put away." : el.__s.hand.to.label + (byId(el.__s.d.targets, el.__s.hand.to.id) ? " has another address now" : " is no longer one of your apps") + ", so its text was put away.";
        el.__s.bad = true; el.__s.hand = null; el.__s.answer = ""; el.__s.notes = []; el.__s.why = ""; el.__s.hold = false;
      }
      var s = el.__s, d = s.d, to = arr(d.targets), last = arr(s.messages)[arr(s.messages).length - 1];
      if (!byId(to, s.to)) { s.same = false; s.to = to.length ? to[0].id : ""; }
      var t = byId(to, s.to), others = to.filter(function (x) { return !(last && last.model === x.id); });
      var known = t && t.kind === "app" && s.messages.some(function (m) { return m.role === "model" && m.model === t.id; });
      var h = '<div class="w-row"><button type="button" class="w-btn" data-new>New chat</button>' +
        (arr(d.chats).length ? '<select data-f="past" aria-label="Saved chats"><option value="">Saved chats</option>' + d.chats.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === s.id ? " selected" : "") + ">" + esc(c.title) + "</option>"; }).join("") + "</select>" : "") +
        (s.id ? '<button type="button" class="w-btn" data-del>' + (s.sure ? "Tap again to delete" : "Delete this chat") + "</button>" : "") + "</div>" +
        '<div class="w-log" data-log aria-live="polite">' + log(s) + "</div>" + (s.hand ? hand(s) : notes(s, false));
      if (!s.hand && last && others.length) {
        h += '<div class="w-row"><span class="w-muted">' + (last.role === "you" ? "No answer yet. Ask" : "Ask the same of") + '</span><select data-f="also" aria-label="Another AI">' + options(others, last.to || s.also) + '</select><button type="button" class="w-btn" data-too>Ask</button></div>';
      }
      h += '<textarea data-f="say" rows="3" maxlength="' + esc(d.text_max || 12000) + '" placeholder="' + (to.length ? "Write your message" : "Add an app or a model below, then write your message") + '" aria-label="Your message">' + esc(s.say || "") + "</textarea>" +
        '<div class="w-row">' + (to.length ? '<label>To <select data-f="to">' + options(to, s.to) + "</select></label>" : "") +
        '<button type="button" class="w-btn go" data-send' + (to.length && !s.wait ? "" : " disabled") + '>Send</button><span class="' + (s.bad ? "w-err" : "w-muted") + '" role="status" data-note>' + esc(s.note || "") + "</span></div>" +
        (s.messages.length ? "" : '<label><input type="checkbox" data-f="think"' + (s.think ? " checked" : "") + "> Ask it to work out the goal, the limits and the form of the answer first</label>") +
        (known ? '<label><input type="checkbox" data-f="same"' + (s.same ? " checked" : "") + "> I am still in the same chat there: copy only what is new</label>" : "") +
        (d.notes_url ? '<br><label><input type="checkbox" data-f="lib"' + (s.lib === false ? "" : " checked") + "> Add my own notes that fit</label>" : "") +
        setup(d, s) + library(d, s) +
        '<div class="w-note">Chats are saved on this machine only, in ~/.conuco/chats. An app gets a text only when you paste it there; a model gets the message and the chat so far' + (d.notes_url ? ", and your notes when that box is ticked" : "") + ".</div>";
      el.innerHTML = h;
      var box = one(el, "[data-log]"); if (box) { box.scrollTop = box.scrollHeight; }
      me.wire(el, ctx);
    },

    keep: function (el) {   // what is typed or picked stays through a redraw
      var s = el.__s, v = function (k) { var x = one(el, '[data-f="' + k + '"]'); return x ? x.value : ""; };
      s.say = v("say"); s.answer = v("answer"); s.also = v("also"); s.label = v("label"); s.url = v("url"); if (v("to")) { s.to = v("to"); }
      ["think", "same", "lib"].forEach(function (k) { var x = one(el, '[data-f="' + k + '"]'); if (x) { s[k] = x.checked; } });
      var a = one(el, "[data-apps]"); s.apps = !!(a && a.open);
      var l = one(el, "[data-lib]"); s.libs = !!(l && l.open); s.library = v("library");
    },

    wire: function (el, ctx) {
      var s = el.__s;
      var draw = function (note, bad) { me.keep(el); s.note = note || ""; s.bad = !!bad; me.draw(el, ctx); };
      var turn = 0;
      var held = function () {   // a pasted answer that was not added yet is never dropped
        me.keep(el); if (!s.hand || !s.answer.trim()) { return false; }
        draw("Add the answer of " + s.hand.to.label + " first, or empty its box.", true); return true;
      };
      var ask = function (body, waiting, done, failed, kind) {   // one request at a time; an answer to a chat since left is dropped
        if (s.wait) { return; }
        me.keep(el); turn = s.turn = (s.turn || 0) + 1; s.wait = true; s.sure = false; s.note = waiting; s.bad = false; me.draw(el, ctx);
        var over = function (r) {
          if (s.turn !== turn) { return; }
          me.keep(el); s.wait = false;
          if (r && r.ok) { s.note = ""; done(r); } else { s.note = (r && r.error) || "The dashboard did not answer. Try again."; s.bad = true; if (failed) { failed(); } }
          me.draw(el, ctx);
        };
        ctx.submit(body.act ? "ad-chats" : (kind || "ad-app"), body).then(over, function () { over(null); });
      };
      var fresh = function () {
        var n = s.asked = (s.asked || 0) + 1;   // only the newest reading counts
        return fetch("/api/data/ad_chat", {cache: "no-store"}).then(function (r) { return r.json(); }).then(function (j) { if (j.ok && n === s.asked && el.__s === s) { me.keep(el); s.d = j.data; if (s.hold) { s.hold = s.checking = false; s.copied = ""; } me.draw(el, ctx); } else if (n === s.asked) { me.stuck(el, ctx, s); } }).catch(function () { if (n === s.asked) { me.stuck(el, ctx, s); } });
      };
      var took = function (r) { s.id = r.id; s.messages = arr(r.messages); };
      var copy = function () {
        if (s.wait || s.hold) { return; }   // the text is being made again, maybe without a note, or checked
        var fail = function () {
          var p = one(el, "[data-prompt]"); s.copied = "Could not copy by itself: open What you copy, select it and copy."; var c = one(el, "[data-copied]"); if (c) { c.textContent = s.copied; }
          if (p && p.parentNode) { p.parentNode.open = true; }
        };
        (navigator.clipboard && s.hand ? navigator.clipboard.writeText(s.hand.prompt) : Promise.reject()).then(function () { s.copied = "Copied."; var c = one(el, "[data-copied]"); if (c) { c.textContent = s.copied; } }, fail);
      };
      var asked = function (r) {
        took(r); s.answer = ""; clear("answer"); s.notes = arr(r.notes); s.why = r.notes_why || "";
        s.hand = r.prompt ? {prompt: r.prompt, to: r.to} : null; s.copied = ""; s.hold = s.checking = !!r.prompt;   // the reading right below lets it go
        if (!r.prompt) { s.note = "Answered in " + Math.round((r.ms || 0) / 100) / 10 + " s"; }
        fresh();
      };
      var clear = function (k) { var x = one(el, '[data-f="' + k + '"]'); if (x) { x.value = ""; } s[k] = ""; };
      var lib = function () { return !!s.d.notes_url && s.lib !== false; };
      var opts = function () { return {think: !!s.think, same: !!s.same}; };
      var on = function (sel, fn) { all(el, sel).forEach(function (b) { b.onclick = function () { fn(b); }; }); };
      var send = function () {
        if (held()) { return; }
        var text = s.say.trim(), t = byId(s.d.targets, s.to); if (!text || !t || s.wait) { return; }
        s.out = [];
        var o = opts(); s.sent = o; clear("say");
        ask({act: "send", chat: s.id || "", to: t.id, text: text, think: o.think, same: o.same, notes: lib()}, t.kind === "app" ? "Preparing the text..." : "Waiting for " + t.label + "...", asked,
          function () { s.say = s.say.trim() ? text + "\n\n" + s.say : text; });
      };
      on("[data-send]", send);
      var say = one(el, '[data-f="say"]');
      if (say) { say.onkeydown = function (ev) { if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); send(); } }; }
      on("[data-too]", function () {
        if (held()) { return; }
        var t = byId(s.d.targets, s.also); if (!t || s.wait) { return; }
        s.out = []; s.sent = {think: !!s.think, same: false};
        ask({act: "too", chat: s.id, to: t.id, think: !!s.think, same: false, notes: lib()}, t.kind === "app" ? "Preparing the text..." : "Waiting for " + t.label + "...", asked);
      });
      on("[data-copy]", copy);
      on("[data-out]", function (b) {   // the same text again, without this note
        if (s.wait) { return; }
        var n = s.notes[+b.getAttribute("data-out")], typed; me.keep(el); typed = s.answer; s.out = arr(s.out).concat(n.id);
        ask({act: "too", chat: s.id, to: s.hand.to.id, think: !!(s.sent && s.sent.think), same: !!(s.sent && s.sent.same), notes: true, without: s.out}, "Taking it out...",
          function (r) { asked(r); s.answer = typed; }, function () { s.out = s.out.filter(function (x) { return x !== n.id; }); });
      });
      var setLib = function (body, waiting) { ask(body, waiting, function (r) { clear("library"); s.note = r.note || ""; fresh(); }, null, "ad-notes"); };
      on("[data-libset]", function () { setLib({url: one(el, '[data-f="library"]').value}, "Saving..."); });
      on("[data-liboff]", function () { setLib({remove: true}, "Turning it off..."); });
      on("[data-keep]", function () {
        me.keep(el); if (!s.answer.trim()) { return draw("Paste the answer first.", true); }
        ask({act: "answer", chat: s.id, to: s.hand.to.id, text: s.answer}, "Saving...", function (r) { took(r); s.hand = null; s.answer = ""; s.notes = []; s.why = ""; fresh(); });
      });
      on("[data-new]", function () { if (held()) { return; } el.__s = {messages: [], think: s.think, to: s.to, d: s.d, lib: s.lib, turn: (s.turn || 0) + 1, say: s.say}; s.turn = -1; me.draw(el, ctx); });
      on("[data-del]", function () {
        if (!s.sure) { me.keep(el); s.sure = true; s.note = ""; return me.draw(el, ctx); }
        ask({act: "delete", chat: s.id}, "Deleting...", function () { s.id = ""; s.messages = []; s.hand = null; s.notes = []; s.why = ""; fresh(); });
      });
      var past = one(el, '[data-f="past"]');
      if (past) { past.onchange = function () { var id = past.value; if (id && !held()) { ask({act: "open", chat: id}, "Opening...", function (r) { took(r); s.hand = null; s.answer = ""; s.notes = []; s.why = ""; }); } }; }
      var to = one(el, '[data-f="to"]'); if (to) { to.onchange = function () { me.keep(el); s.same = false; var x = one(el, '[data-f="same"]'); if (x) { x.checked = false; } draw(); }; }
      on("[data-preset]", function (b) { var p = arr(s.d.presets).filter(function (x) { return x.label === b.getAttribute("data-preset"); })[0]; if (!p) { return fresh(); } ask({label: p.label, url: p.url}, "Adding...", function (r) { s.to = s.to || "app:" + r.id; fresh(); }); });
      on("[data-add]", function () { ask({label: one(el, '[data-f="label"]').value, url: one(el, '[data-f="url"]').value}, "Adding...", function () { clear("label"); clear("url"); fresh(); }); });
      on("[data-gone]", function (b) { ask({id: b.getAttribute("data-gone"), remove: true}, "Removing...", fresh); });
    }
  };

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("visibilitychange", function () {
      var at = me.live, s = at && at.el.__s;
      if (document.visibilityState !== "visible" || !s || !s.hand || at.el.isConnected === false) { return; }
      me.check(at.el, at.ctx);
    });
  }
  ConucoWidgets.register("ad-chat", me);
})();
