/* ERLIK sitesi — Ctrl+K belge dizini.

   Panelin kendi komut paletinin (Ctrl+K) kâğıt üzerindeki karşılığı:
   bölümleri, komut kataloğunu ve SSS sorularını tek listede arar.
   Bağımlılık yok, React yok; klavye ve ekran okuyucu ile tam kullanılır. */

(function () {
  "use strict";

  var dialog = document.getElementById("cmdk");
  if (!dialog) return;

  var input = document.getElementById("cmdk-input");
  var list = document.getElementById("cmdk-list");
  var empty = document.getElementById("cmdk-empty");
  var countEl = document.getElementById("cmdk-count");
  var openers = document.querySelectorAll("[data-cmdk-open]");
  var closers = dialog.querySelectorAll("[data-cmdk-close]");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = [];
  var results = [];
  var active = -1;
  var lastFocus = null;
  var closeTimer = 0;

  /* Arama için harf katlama: Türkçe i/İ/ı ayrımını ve aksanları tek biçime
     indirir. Her eşleme 1 karakter → 1 karakter olduğu için vurgulama
     indeksleri kaymaz; "wipe" da "WIPE"ı bulur, "baglanti" da "Bağlantı"yı. */
  var FOLD = {
    "İ": "i", "I": "i", "ı": "i",
    "Ç": "c", "ç": "c", "Ş": "s", "ş": "s", "Ğ": "g", "ğ": "g",
    "Ö": "o", "ö": "o", "Ü": "u", "ü": "u",
    "Â": "a", "â": "a", "Î": "i", "î": "i", "Û": "u", "û": "u"
  };

  function lower(s) {
    return s.replace(/[İIıÇçŞşĞğÖöÜüÂâÎîÛû]/g, function (ch) {
      return FOLD[ch];
    }).toLowerCase();
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /* ---------- dizin ---------- */

  function buildIndex() {
    var seen = Object.create(null);

    /* Bölüm başlıkları h2'de id taşımıyor; bağlantı section[id] üzerinden
       kurulur. Alt başlıklar kendi id'lerini kullanır. */
    document.querySelectorAll("section[id]").forEach(function (section) {
      var h2 = section.querySelector("h2");
      if (!h2 || seen[section.id]) return;
      seen[section.id] = 1;

      var sectionTitle = h2.textContent.trim();
      items.push({
        title: sectionTitle,
        href: "#" + section.id,
        kind: "Bölüm",
        extra: section.id
      });

      section.querySelectorAll("h3[id]").forEach(function (h3) {
        if (seen[h3.id]) return;
        seen[h3.id] = 1;
        items.push({
          title: h3.textContent.trim(),
          href: "#" + h3.id,
          kind: "Alt bölüm",
          extra: sectionTitle + " " + section.id
        });
      });
    });

    document.querySelectorAll(".cmd b").forEach(function (b) {
      var args = b.parentNode ? b.parentNode.querySelector("span") : null;
      items.push({
        title: b.textContent.trim(),
        href: "#komutlar",
        kind: "Komut",
        extra: args ? args.textContent.trim() : "komut kataloğu"
      });
    });

    document.querySelectorAll(".faq-q").forEach(function (q) {
      items.push({
        title: q.textContent.trim(),
        href: "#sss",
        kind: "SSS",
        extra: "sık sorulan sorular"
      });
    });
  }

  /* ---------- arama ---------- */

  function score(item, q) {
    var title = lower(item.title);
    var hay = lower(item.title + " " + item.extra + " " + item.kind);
    var tokens = q.split(/\s+/).filter(Boolean);
    var total = 0;

    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (hay.indexOf(t) === -1) return -1;

      if (title === t) total += 120;
      else if (title.indexOf(t) === 0) total += 80;
      else if (new RegExp("(^|[\\s/_.-])" + escapeRe(t)).test(title)) total += 50;
      else if (title.indexOf(t) !== -1) total += 30;
      else total += 8;
    }

    if (title === q) total += 60;
    return total;
  }

  function collect() {
    var raw = input.value.trim();
    var q = lower(raw);

    if (!q) {
      results = items
        .filter(function (item) { return item.kind === "Bölüm"; })
        .slice(0, 12)
        .concat(items.filter(function (item) { return item.kind === "Komut"; }).slice(0, 4));
      return;
    }

    var scored = [];
    for (var i = 0; i < items.length; i++) {
      var s = score(items[i], q);
      if (s >= 0) scored.push({ item: items[i], score: s, order: i });
    }

    scored.sort(function (a, b) {
      return b.score - a.score || a.order - b.order;
    });

    results = scored.slice(0, 20).map(function (r) { return r.item; });
  }

  /* ---------- çizim ---------- */

  function highlight(el, text, query) {
    var q = lower(query);
    var idx = q ? lower(text).indexOf(q) : -1;

    if (idx < 0 || !q) {
      el.textContent = text;
      return;
    }

    el.appendChild(document.createTextNode(text.slice(0, idx)));
    var mark = document.createElement("mark");
    mark.textContent = text.slice(idx, idx + q.length);
    el.appendChild(mark);
    el.appendChild(document.createTextNode(text.slice(idx + q.length)));
  }

  function optionId(i) {
    return "cmdk-opt-" + i;
  }

  function render() {
    collect();
    list.textContent = "";

    var frag = document.createDocumentFragment();
    var query = input.value.trim();

    results.forEach(function (item, i) {
      var li = document.createElement("li");
      li.className = "cmdk-item";
      li.id = optionId(i);
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.dataset.href = item.href;

      var kind = document.createElement("span");
      kind.className = "cmdk-kind";
      kind.textContent = item.kind;

      var title = document.createElement("span");
      title.className = "cmdk-title";
      highlight(title, item.title, query);

      var go = document.createElement("span");
      go.className = "cmdk-go";
      go.setAttribute("aria-hidden", "true");
      go.textContent = "↵";

      li.appendChild(kind);
      li.appendChild(title);
      li.appendChild(go);
      li.addEventListener("click", function () { choose(i); });
      li.addEventListener("pointermove", function () { setActive(i); });

      frag.appendChild(li);
    });

    list.appendChild(frag);

    var none = results.length === 0;
    empty.hidden = !none;
    list.hidden = none;
    input.setAttribute("aria-expanded", none ? "false" : "true");
    countEl.textContent = none
      ? "Sonuç yok"
      : query
        ? results.length + " sonuç"
        : "Bölümler ve komutlar";
  }

  function setActive(i) {
    var options = list.querySelectorAll(".cmdk-item");

    if (!options.length) {
      active = -1;
      input.removeAttribute("aria-activedescendant");
      return;
    }

    if (i < 0) i = options.length - 1;
    if (i >= options.length) i = 0;
    active = i;

    for (var n = 0; n < options.length; n++) {
      var on = n === i;
      options[n].classList.toggle("is-active", on);
      options[n].setAttribute("aria-selected", on ? "true" : "false");
    }

    input.setAttribute("aria-activedescendant", optionId(i));
    options[i].scrollIntoView({ block: "nearest" });
  }

  /* ---------- gezinme ---------- */

  function choose(i) {
    var item = results[i];
    if (!item) return;

    var target = document.getElementById(item.href.slice(1));
    close();
    if (!target) return;

    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });

    if (window.location.hash === item.href) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    } else {
      window.location.hash = item.href;
    }
  }

  /* ---------- aç / kapat ---------- */

  function open() {
    if (!dialog.hidden) return;

    lastFocus = document.activeElement;
    window.clearTimeout(closeTimer);

    input.value = "";
    dialog.hidden = false;
    document.documentElement.classList.add("cmdk-open");
    render();
    setActive(0);

    window.requestAnimationFrame(function () {
      dialog.classList.add("on");
    });

    input.focus({ preventScroll: true });
    openers.forEach(function (el) { el.setAttribute("aria-expanded", "true"); });
  }

  function close() {
    if (dialog.hidden) return;

    dialog.classList.remove("on");
    document.documentElement.classList.remove("cmdk-open");
    openers.forEach(function (el) { el.setAttribute("aria-expanded", "false"); });

    var restore = lastFocus;
    lastFocus = null;
    if (!restore || restore === document.body || restore === document.documentElement) {
      restore = openers[0] || null;
    }
    if (restore && typeof restore.focus === "function") {
      restore.focus({ preventScroll: true });
    }

    closeTimer = window.setTimeout(function () {
      dialog.hidden = true;
    }, reduceMotion ? 0 : 140);
  }

  function trapTab(e) {
    var focusable = dialog.querySelectorAll("input, button, [href]");
    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- olaylar ---------- */

  openers.forEach(function (el) {
    el.addEventListener("click", open);
  });

  closers.forEach(function (el) {
    el.addEventListener("click", close);
  });

  input.addEventListener("input", function () {
    render();
    setActive(0);
  });

  document.addEventListener("keydown", function (e) {
    var key = e.key;

    if ((e.ctrlKey || e.metaKey) && !e.altKey && lower(key) === "k") {
      e.preventDefault();
      if (dialog.hidden) open(); else close();
      return;
    }

    if (dialog.hidden) return;

    if (key === "Escape") {
      e.preventDefault();
      close();
    } else if (key === "ArrowDown") {
      e.preventDefault();
      setActive(active + 1);
    } else if (key === "ArrowUp") {
      e.preventDefault();
      setActive(active - 1);
    } else if (key === "Enter") {
      if (active >= 0) {
        e.preventDefault();
        choose(active);
      }
    } else if (key === "Tab") {
      trapTab(e);
    }
  }, true);

  buildIndex();
})();
