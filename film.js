/* ERLİK sitesi — tanıtım filmi oynatıcısı.

   Tarayıcının kendi denetimleri kapatılır; taşıma çubuğu, sahne şeridi ve
   klavye kısayolları siteye aittir. Video `preload="none"` ile gelir: 5,0 MB
   dosya sayfa açılışında değil, ilk oynatma isteğinde indirilir. İzleme
   konumu localStorage'da tutulur, yarım kalan film "kaldığın yerden" düğmesiyle
   sürer. Bağımlılık yok. */

(function () {
  "use strict";

  /* Kapaktaki döngü, hareket azaltma tercihine saygı duyar. Döngü sesli
     değildir; kullanıcı isterse düğmeyle durdurup yeniden başlatabilir. */
  var heroVideo = document.querySelector("[data-hero-video]");
  var heroToggle = document.querySelector("[data-hero-toggle]");
  var heroToggleLabel = heroToggle ? heroToggle.querySelector(".hero-toggle__label") : null;

  function syncHeroToggle() {
    if (!heroVideo || !heroToggle) return;
    var paused = heroVideo.paused;
    heroToggle.setAttribute("aria-pressed", paused ? "true" : "false");
    heroToggle.setAttribute("aria-label", paused ? "Arka plan döngüsünü oynat" : "Arka plan döngüsünü duraklat");
    if (heroToggleLabel) heroToggleLabel.textContent = paused ? "Oynat" : "Duraklat";
  }

  if (heroVideo) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    }

    if (heroToggle) {
      heroToggle.addEventListener("click", function () {
        if (heroVideo.paused) {
          var started = heroVideo.play();
          if (started && typeof started.catch === "function") started.catch(function () {});
        } else {
          heroVideo.pause();
        }
      });
    }

    heroVideo.addEventListener("play", syncHeroToggle);
    heroVideo.addEventListener("pause", syncHeroToggle);
    syncHeroToggle();
  }

  var reel = document.querySelector("[data-reel]");
  if (!reel) return;

  var stage = reel.querySelector("[data-reel-stage]");
  var video = reel.querySelector("video");
  if (!stage || !video) return;

  var launch = reel.querySelector("[data-reel-play]");
  var launchLabel = reel.querySelector("[data-reel-launch-label]");
  var resumeEl = reel.querySelector("[data-reel-resume]");
  var resumeAtEl = resumeEl ? resumeEl.querySelector("b") : null;
  var range = reel.querySelector("[data-reel-range]");
  var timeEl = reel.querySelector("[data-reel-time]");
  var nowEl = reel.querySelector("[data-reel-now]");
  var toggleBtn = reel.querySelector("[data-reel-toggle]");
  var muteBtn = reel.querySelector("[data-reel-mute]");
  var rateBtn = reel.querySelector("[data-reel-rate]");
  var pipBtn = reel.querySelector("[data-reel-pip]");
  var fullBtn = reel.querySelector("[data-reel-full]");
  var strip = reel.querySelector("[data-reel-strip]");

  var FALLBACK = 64.2;
  var KEY = "erlik:film";
  var RATES = [1, 1.25, 1.5, 2, 0.75];

  /* Sahne kesimleri filmden ölçüldü; her kesim kendi ilk karesini taşır. */
  var chapters = [
    { at: 0, name: "Açılış", img: "01-acilis.jpg" },
    { at: 6.1, name: "Komuta panosu", img: "02-pano.jpg" },
    { at: 15.4, name: "Cihaz listesi", img: "03-cihazlar.jpg" },
    { at: 24.5, name: "Uzaktan kumanda", img: "04-kumanda.jpg" },
    { at: 31.9, name: "Dosya ve konum", img: "05-dosya-konum.jpg" },
    { at: 40.4, name: "Ajan paketleme", img: "06-apk.jpg" },
    { at: 47.6, name: "Güvenlik ve denetim", img: "07-denetim.jpg" },
    { at: 55.7, name: "Kapanış", img: "08-kapanis.jpg" }
  ];

  var cells = [];
  var active = -1;
  var pendingSeek = 0;
  var resumeAt = 0;
  var rateIndex = 0;
  var idleTimer = 0;
  var lastStore = -1;

  /* ---------- altyazı ---------- */

  var ccBtn = reel.querySelector("[data-reel-cc]");
  var capBox = reel.querySelector("[data-reel-captions]");
  var textTrack = video.textTracks && video.textTracks.length ? video.textTracks[0] : null;
  var captionsOn = false;

  function renderCaption() {
    if (!capBox) return;
    var cue = textTrack && textTrack.activeCues && textTrack.activeCues.length
      ? textTrack.activeCues[0]
      : null;
    var text = captionsOn && cue ? cue.text : "";
    capBox.textContent = text;
    capBox.hidden = !text;
  }

  function setCaptions(on) {
    captionsOn = on;
    if (ccBtn) {
      ccBtn.setAttribute("aria-pressed", on ? "true" : "false");
      ccBtn.setAttribute("aria-label", on ? "CC altyazıyı kapat" : "CC altyazıyı aç");
    }
    renderCaption();
  }

  if (textTrack) {
    /* Tarayıcı denetimleri kapalı; cue'ları kendi katmanımızda çiziyoruz.
       "hidden" modu cuechange olayını yine de üretir. */
    textTrack.mode = "hidden";
    textTrack.addEventListener("cuechange", renderCaption);
  } else if (ccBtn) {
    ccBtn.hidden = true;
  }

  if (ccBtn && textTrack) {
    ccBtn.addEventListener("click", function () {
      setCaptions(!captionsOn);
    });
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function duration() {
    var d = video.duration;
    return isFinite(d) && d > 0 ? d : FALLBACK;
  }

  function store(sec) {
    try {
      if (sec > 3 && sec < duration() - 6) localStorage.setItem(KEY, String(Math.round(sec)));
      else localStorage.removeItem(KEY);
    } catch (e) { /* özel mod: konum tutulmaz */ }
  }

  function stored() {
    try {
      var v = parseFloat(localStorage.getItem(KEY));
      return isFinite(v) ? v : 0;
    } catch (e) { return 0; }
  }

  /* ---------- sahne şeridi ---------- */

  chapters.forEach(function (ch, i) {
    if (!strip) return;

    var cell = document.createElement("button");
    cell.type = "button";
    cell.className = "reel-cell";
    cell.dataset.at = String(ch.at);

    var thumb = document.createElement("span");
    thumb.className = "reel-thumb";

    var img = document.createElement("img");
    img.src = "assets/media/film/" + ch.img;
    img.alt = "";
    img.width = 176;
    img.height = 99;
    img.loading = "lazy";
    img.decoding = "async";

    var at = document.createElement("span");
    at.className = "reel-cell-at";
    at.textContent = fmt(ch.at);

    thumb.appendChild(img);
    thumb.appendChild(at);

    var name = document.createElement("span");
    name.className = "reel-cell-name";

    var index = document.createElement("b");
    index.textContent = pad(i + 1);

    name.appendChild(index);
    name.appendChild(document.createTextNode(ch.name));

    cell.appendChild(thumb);
    cell.appendChild(name);

    cell.addEventListener("click", function () {
      seek(ch.at);
      play();
    });

    strip.appendChild(cell);
    cells.push(cell);
  });

  function chapterAt(t) {
    var found = 0;
    for (var i = 0; i < chapters.length; i++) {
      if (t + 0.25 >= chapters[i].at) found = i;
    }
    return found;
  }

  function markChapter(i) {
    if (i === active) return;
    active = i;

    for (var n = 0; n < cells.length; n++) {
      if (n === i) cells[n].setAttribute("aria-current", "true");
      else cells[n].removeAttribute("aria-current");
    }

    if (nowEl && chapters[i]) {
      nowEl.textContent = pad(i + 1) + " · " + chapters[i].name;
    }
  }

  /* ---------- durum ---------- */

  function sync() {
    var dur = duration();
    var t = video.currentTime || 0;
    var pct = Math.min(100, Math.max(0, (t / dur) * 100));

    if (range) {
      range.value = String(Math.round((t / dur) * 1000));
      range.style.setProperty("--p", pct.toFixed(2) + "%");
      range.setAttribute("aria-valuetext", fmt(t) + " / " + fmt(dur));
    }

    if (timeEl) timeEl.textContent = fmt(t) + " / " + fmt(dur);
    markChapter(chapterAt(t));
  }

  function seek(t) {
    try { video.currentTime = Math.max(0, Math.min(duration() - 0.1, t)); }
    catch (e) { pendingSeek = t; }
  }

  function play() {
    var p = video.play();
    if (p && typeof p.catch === "function") p.catch(function () { /* kullanıcı iptal etti */ });
  }

  function toggle() {
    if (video.paused) play();
    else video.pause();
  }

  /* ---------- oynatıcı durumu ---------- */

  video.removeAttribute("controls");
  video.controls = false;

  if (pipBtn && !(document.pictureInPictureEnabled && video.requestPictureInPicture)) {
    pipBtn.hidden = true;
  }

  var saved = stored();
  if (saved > 5 && saved < duration() - 8) {
    resumeAt = saved;
    if (resumeAtEl) resumeAtEl.textContent = fmt(saved);
    if (resumeEl) resumeEl.hidden = false;
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      toggle();
      stage.focus({ preventScroll: true });
    });
  }

  if (launch) {
    launch.addEventListener("click", function (e) {
      e.stopPropagation();
      if (resumeAt) pendingSeek = resumeAt;
      play();
    });
  }

  if (range) {
    range.addEventListener("input", function () {
      seek((Number(range.value) / 1000) * duration());
    });
    range.addEventListener("change", function () {
      if (video.paused) sync();
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", function () {
      video.muted = !video.muted;
      if (!video.muted && video.volume === 0) video.volume = 1;
      muteBtn.setAttribute("aria-pressed", video.muted ? "true" : "false");
      muteBtn.setAttribute("aria-label", video.muted ? "Sesi aç" : "Sesi kapat");
    });
  }

  if (rateBtn) {
    rateBtn.addEventListener("click", function () {
      rateIndex = (rateIndex + 1) % RATES.length;
      var rate = RATES[rateIndex];
      video.playbackRate = rate;
      rateBtn.textContent = String(rate).replace(".", ",") + "×";
      rateBtn.setAttribute("aria-label", "Oynatma hızı: " + rate + "×, değiştirmek için bas");
    });
  }

  if (pipBtn) {
    pipBtn.addEventListener("click", function () {
      if (document.pictureInPictureElement) {
        document.exitPictureInPicture().catch(function () {});
      } else {
        video.requestPictureInPicture().catch(function () {});
      }
    });
  }

  if (fullBtn) {
    fullBtn.addEventListener("click", function () {
      var full = document.fullscreenElement || document.webkitFullscreenElement;

      if (full) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
        return;
      }

      var req = stage.requestFullscreen || stage.webkitRequestFullscreen;
      if (req) {
        var r = req.call(stage);
        if (r && typeof r.catch === "function") r.catch(function () {});
      }
    });
  }

  video.addEventListener("click", function () {
    toggle();
    stage.focus({ preventScroll: true });
  });

  video.addEventListener("loadedmetadata", function () {
    if (pendingSeek) {
      var at = pendingSeek;
      pendingSeek = 0;
      seek(at);
    }
    sync();
  });

  video.addEventListener("play", function () {
    reel.classList.add("is-playing");
    stage.classList.add("is-started");
    if (launchLabel && launchLabel.textContent === "Baştan izle") launchLabel.textContent = "Filmi başlat";
    wake();
    sync();
  });

  video.addEventListener("pause", function () {
    reel.classList.remove("is-playing");
    reel.classList.remove("is-idle");
    window.clearTimeout(idleTimer);
    sync();
  });

  video.addEventListener("timeupdate", function () {
    sync();
    var t = Math.floor(video.currentTime);
    if (t !== lastStore) {
      lastStore = t;
      store(video.currentTime);
    }
  });

  video.addEventListener("ended", function () {
    reel.classList.remove("is-playing", "is-idle");
    stage.classList.remove("is-started");
    if (launchLabel) launchLabel.textContent = "Baştan izle";
    resumeAt = 0;
    if (resumeEl) resumeEl.hidden = true;
    store(0);
    sync();
  });

  video.addEventListener("volumechange", function () {
    if (!muteBtn) return;
    muteBtn.setAttribute("aria-pressed", video.muted ? "true" : "false");
    muteBtn.setAttribute("aria-label", video.muted ? "Sesi aç" : "Sesi kapat");
  });

  /* ---------- şerit görünürlüğü ---------- */

  function wake() {
    reel.classList.remove("is-idle");
    window.clearTimeout(idleTimer);

    if (!video.paused) {
      idleTimer = window.setTimeout(function () {
        headless();
      }, 2800);
    }
  }

  function headless() {
    if (!video.paused) reel.classList.add("is-idle");
  }

  stage.addEventListener("pointermove", wake, { passive: true });
  stage.addEventListener("pointerdown", wake, { passive: true });
  stage.addEventListener("pointerleave", headless);
  stage.addEventListener("focusin", wake);

  /* ---------- klavye ---------- */

  stage.addEventListener("keydown", function (e) {
    if (e.target !== stage && e.target !== video) return;

    var key = e.key;
    var handled = true;

    switch (key) {
      case " ":
      case "Spacebar":
      case "k":
      case "K":
        toggle();
        break;
      case "ArrowLeft":
        seek((video.currentTime || 0) - 5);
        break;
      case "ArrowRight":
        seek((video.currentTime || 0) + 5);
        break;
      case "j":
      case "J":
        seek((video.currentTime || 0) - 10);
        break;
      case "l":
      case "L":
        seek((video.currentTime || 0) + 10);
        break;
      case "ArrowUp":
        video.muted = false;
        video.volume = Math.min(1, video.volume + 0.1);
        break;
      case "ArrowDown":
        video.volume = Math.max(0, video.volume - 0.1);
        break;
      case "m":
      case "M":
        if (muteBtn) muteBtn.click();
        break;
      case "c":
      case "C":
        if (ccBtn) ccBtn.click();
        break;
      case "f":
      case "F":
        if (fullBtn) fullBtn.click();
        break;
      default:
        handled = false;
    }

    if (handled) {
      e.preventDefault();
      wake();
      sync();
    }
  });

  /* ---------- başlangıç ---------- */

  if (timeEl) timeEl.textContent = "0:00 / " + fmt(FALLBACK);
  markChapter(0);
})();
