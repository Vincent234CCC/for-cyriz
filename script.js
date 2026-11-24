(function () {
  "use strict";

  var C = window.SKETCHBOOK || {};
  var drawings = Array.isArray(C.drawings) ? C.drawings : [];
  var letter = C.letter || {};

  /* Replace {herNickname}, {myName}, {admire}, {whyIDrewHer} with config values */
  function fill(text) {
    return String(text == null ? "" : text).replace(/\{(\w+)\}/g, function (m, key) {
      return typeof C[key] === "string" ? C[key] : m;
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }


  /* ---------- Continuous line art (decorative, static SVG) ---------- */
  var BUTTERFLY = 'M0 0 C-4-10-14-14-16-8 C-18-2-8 2 0 0 C-6 4-12 10-8 12 C-4 14 0 6 0 0 C4 6 8 14 12 12 C16 10 10 4 0 0 C8 2 18-2 16-8 C14-14 4-10 0 0 M0 0 C0-5-3-9-6-10 M0 0 C1-5 4-9 7-10';
  var SPARKLE = 'M0-4 C.5-1 1-.5 4 0 C1 .5 .5 1 0 4 C-.5 1-1 .5-4 0 C-1-.5-.5-1 0-4Z';
  var ROSE = 'M0 0 C2-2 5 0 3 3 C0 6-6 3-5-2 C-4-8 6-9 9-3 C12 3 5 10-3 9 M-9 4 C-12-4-6-12 3-12 C12-12 15-2 11 5 C8 10 2 12-4 12 C-7 12-9 8-9 4Z M0 12 C-2 22 4 30 0 44 M0 30 C8 26 14 26 18 20 C12 20 4 22 0 30Z M-1 24 C-8 22-12 18-13 12 C-8 14-2 18-1 24Z';

  var ART = {
    cover:
      '<path d="M-2 116 C12 118 18 100 30 104 C42 108 40 126 52 124 C64 122 62 104 74 106 C86 108 92 120 102 114"/>' +
      '<g transform="translate(50 24) scale(1.05)"><path d="' + BUTTERFLY + '"/></g>' +
      '<path d="M50 24 C52 34 44 40 48 48 C52 56 64 52 66 60 C68 68 58 72 60 80"/>' +
      '<g transform="translate(42 118) rotate(-12) scale(.7)"><path d="' + BUTTERFLY + '"/></g>' +
      '<path d="M42 118 C50 128 62 131 68 127 C74 123 71 116 66 118 C62 120 64 127 72 129 C82 131 92 129 102 124"/>' +
      '<g transform="translate(18 60)"><path d="' + SPARKLE + '"/></g>' +
      '<g transform="translate(84 84) scale(.7)"><path d="' + SPARKLE + '"/></g>' +
      '<g transform="translate(30 90) scale(.5)"><path d="' + SPARKLE + '"/></g>',
    drawing:
      '<g transform="translate(82 12) rotate(14) scale(.8)"><path d="' + BUTTERFLY + '"/></g>' +
      '<path d="M82 12 C76 22 84 30 78 40 C72 50 62 46 60 54"/>' +
      '<path d="M-2 132 C10 134 14 122 24 124 C34 126 32 138 44 136 C56 134 54 126 62 128"/>' +
      '<g transform="translate(12 112) scale(.6)"><path d="' + SPARKLE + '"/></g>' +
      '<g transform="translate(88 126) scale(.8)"><path d="' + SPARKLE + '"/></g>',
    note:
      '<g transform="translate(78 108) rotate(8) scale(1.05)"><path d="' + ROSE + '"/></g>' +
      '<g transform="translate(24 24) rotate(-10) scale(.9)"><path d="' + BUTTERFLY + '"/></g>' +
      '<path d="M24 24 C30 34 22 42 28 52 C34 62 46 58 48 66"/>' +
      '<g transform="translate(86 30) scale(.8)"><path d="' + SPARKLE + '"/></g>' +
      '<g transform="translate(16 100) scale(.6)"><path d="' + SPARKLE + '"/></g>'
  };

  function lineArt(kind) {
    var d = el("div", "art art--" + kind);
    d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" focusable="false">' + ART[kind] + '</svg>';
    return d;
  }

  var book = document.getElementById("book");
  var controls = document.getElementById("controls");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var pageNum = document.getElementById("pageNum");
  var pages = [];
  var current = 0;

  if (C.herNickname) document.title = "For " + C.herNickname;


  /* Bake each sticker's white outline + shadow into the image ONCE (canvas), and
     shrink oversized files. This replaces the live CSS filter, which was the main
     cause of lag on phones. Falls back to the CSS filter if canvas is blocked. */
  function prepareSticker(src, target) {
    var MAX = 640;
    function fallback() {
      target.src = src;
      target.classList.add("is-fallback", "is-ready");
    }
    var source = new Image();
    source.onload = function () {
      try {
        var scale = Math.min(1, MAX / Math.max(source.naturalWidth, source.naturalHeight));
        var w = Math.round(source.naturalWidth * scale);
        var h = Math.round(source.naturalHeight * scale);
        var r = Math.max(4, Math.round(Math.max(w, h) * 0.014));
        var pad = r + 10;
        var cw = w + pad * 2, ch = h + pad * 2;

        var sil = document.createElement("canvas");
        sil.width = w; sil.height = h;
        var sctx = sil.getContext("2d");
        sctx.drawImage(source, 0, 0, w, h);
        sctx.globalCompositeOperation = "source-in";
        sctx.fillStyle = "#fffdf8";
        sctx.fillRect(0, 0, w, h);

        var c = document.createElement("canvas");
        c.width = cw; c.height = ch;
        var ctx = c.getContext("2d");

        // soft drop shadow under the outline
        ctx.save();
        ctx.shadowColor = "rgba(60,45,30,.30)";
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 3;
        ctx.drawImage(sil, pad, pad);
        ctx.restore();

        // thick outline: stamp the white silhouette around a circle
        var steps = 24;
        for (var ring = 1; ring <= 2; ring++) {
          var rr = r * ring / 2;
          for (var i = 0; i < steps; i++) {
            var a = (i / steps) * Math.PI * 2;
            ctx.drawImage(sil, pad + Math.cos(a) * rr, pad + Math.sin(a) * rr);
          }
        }
        ctx.drawImage(source, pad, pad, w, h);

        c.toBlob(function (blob) {
          if (!blob) return fallback();
          target.onload = function () { target.classList.add("is-ready"); };
          target.src = URL.createObjectURL(blob);
        }, "image/png");
      } catch (e) {
        fallback();
      }
    };
    source.onerror = fallback;
    source.src = src;
  }

  /* ---------- Cover ---------- */
  function buildCover() {
    var page = el("section", "page page--cover");
    page.setAttribute("aria-label", "Sketchbook cover");
    var inner = el("div", "page__inner");

    var label = el("div", "cover__label");
    label.appendChild(el("h1", "cover__for", "For " + fill(C.herNickname)));
    label.appendChild(el("span", "cover__doodle", "♡"));

    var stickers = el("div", "cover__stickers");
    [
      ["cyriz-pink-cap.png", "Cyriz in a pink cap", "sticker--cap"],
      ["cyriz-hand-in-hair.png", "Cyriz with her hand in her hair", "sticker--hair"],
      ["cyriz-white-top-jeans.png", "Cyriz in the photo from image 3", "sticker--selfie"],
      ["cyriz-yellow-top.png", "Cyriz in a yellow top", "sticker--yellow"],
      ["cyriz-school-uniform.png", "Cyriz in her school uniform", "sticker--uniform"],
      ["cyriz-8-beach-cap.png", "Cyriz in a beige cap at the beach", "sticker--eight"]
    ].forEach(function (sticker) {
      var img = new Image();
      img.className = "cover__sticker " + sticker[2];
      img.alt = sticker[1];
      img.draggable = false;
      img.decoding = "async";
      stickers.appendChild(img);
      prepareSticker("images/stickers/" + sticker[0], img);
    });

    var open = el("button", "btn-rose", C.coverButton || "Open my sketchbook");
    open.type = "button";
    open.addEventListener("click", function () {
      startPlayback();
      go(1);
    });

    page.appendChild(lineArt("cover"));
    page.appendChild(stickers);
    inner.appendChild(label);
    inner.appendChild(open);
    page.appendChild(inner);
    return page;
  }

  /* ---------- Drawing page ---------- */
  function buildDrawing(d, i) {
    var page = el("section", "page page--drawing");
    page.setAttribute("aria-label", "Drawing " + (i + 1));
    page.appendChild(lineArt("drawing"));
    var inner = el("div", "page__inner");

    var meta = el("div", "page__meta");
    meta.appendChild(el("span", i === 0 ? "badge" : "", i === 0 ? (C.favoriteBadge || "my favorite ♡") : "no. " + (i + 1)));
    meta.appendChild(el("span", "", ""));

    var caption = fill(d.caption);
    var frame = el("button", "drawing");
    frame.type = "button";
    frame.setAttribute("aria-label", "View full drawing" + (caption ? ": " + caption : ""));

    var img = new Image();
    img.src = d.src;
    img.alt = fill(d.alt || caption);
    img.decoding = "async";
    img.draggable = false;
    img.addEventListener("error", function () {
      frame.disabled = true;
      frame.innerHTML = "";
      frame.appendChild(el("div", "drawing__missing", "Hindi mahanap ang drawing:\n" + d.src));
    });
    frame.appendChild(img);
    frame.addEventListener("click", function () { openLightbox(d.src, img.alt, caption); });

    inner.appendChild(meta);
    inner.appendChild(frame);
    if (caption) inner.appendChild(el("p", "caption", caption));
    page.appendChild(inner);
    return page;
  }

  /* ---------- Note / letter page ---------- */
  function buildNote() {
    var page = el("section", "page page--note");
    page.setAttribute("aria-label", "A note for you");
    page.appendChild(lineArt("note"));
    var inner = el("div", "page__inner");

    var note = el("button", "folded-note");
    note.type = "button";
    var paper = el("span", "folded-note__paper");
    var label = el("span", "folded-note__label");
    label.appendChild(el("span", "folded-note__heart", "♡"));
    label.appendChild(el("span", "", fill(C.noteLabel || "May gusto sana akong sabihin sa’yo.")));
    label.appendChild(el("span", "folded-note__tap", "tap to open"));
    note.appendChild(paper);
    note.appendChild(label);

    var art = el("article", "letter");
    art.hidden = true;
    art.tabIndex = -1;

    var parts = [];
    parts.push(el("p", "letter__greeting", fill(letter.greeting)));
    (letter.before || []).forEach(function (t) { parts.push(el("p", "", fill(t))); });
    if (letter.confession) parts.push(el("p", "letter__confession", fill(letter.confession)));
    (letter.after || []).forEach(function (t) { parts.push(el("p", "", fill(t))); });
    if (letter.closing) parts.push(el("p", "letter__closing", fill(letter.closing)));
    if (letter.signature) parts.push(el("p", "letter__signature", fill(letter.signature)));

    if (C.reply && C.reply.link) {
      var wrap = el("p", "letter__reply");
      var a = el("a", "btn-rose", C.reply.label || "Reply");
      a.href = C.reply.link;
      a.target = "_blank";
      a.rel = "noopener";
      wrap.appendChild(a);
      parts.push(wrap);
    }

    parts.forEach(function (p, i) {
      p.style.animationDelay = (0.55 + i * 0.18) + "s";
      art.appendChild(p);
    });

    note.addEventListener("click", function () {
      note.classList.add("is-opening");
      setTimeout(function () {
        note.hidden = true;
        art.hidden = false;
        art.classList.add("is-unfolding");
        art.focus({ preventScroll: true });
      }, 450);
    });

    inner.appendChild(note);
    inner.appendChild(art);
    page.appendChild(inner);
    return page;
  }

  /* ---------- Build the book ---------- */
  pages.push(buildCover());
  drawings.forEach(function (d, i) { pages.push(buildDrawing(d, i)); });
  pages.push(buildNote());
  pages.forEach(function (p) { book.appendChild(p); });

  var total = pages.length - 1; // pages after the cover

  function layout() {
    pages.forEach(function (p, i) {
      p.style.zIndex = String(pages.length - i);
      p.classList.toggle("is-turned", i < current);
      p.classList.toggle("is-far", i > current + 1);
      var active = i === current;
      p.setAttribute("aria-hidden", active ? "false" : "true");
      if ("inert" in p) p.inert = !active;
    });
    controls.classList.toggle("is-hidden", current === 0);
    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= pages.length - 1;
    pageNum.textContent = current === 0 ? "" : current + " / " + total;
  }

  function go(n) {
    n = Math.max(0, Math.min(pages.length - 1, n));
    if (n === current) return;
    current = n;
    layout();
  }

  prevBtn.addEventListener("click", function () { go(current - 1); });
  nextBtn.addEventListener("click", function () { go(current + 1); });

  /* Swipe to flip (horizontal swipes only, so the letter can still scroll) */
  var sx = 0, sy = 0, tracking = false;
  book.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    tracking = true;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  book.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (current === 0 && dx > 0) return;
      go(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbCap = document.getElementById("lightboxCaption");
  var lbClose = document.getElementById("lightboxClose");
  var lastFocus = null;

  function openLightbox(src, alt, caption) {
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lbCap.textContent = caption || "";
    lb.hidden = false;
    lbClose.focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }
  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLightbox(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "ArrowRight") go(current + 1);
    else if (e.key === "ArrowLeft") go(current - 1);
  });

  /* ---------- Music ----------
     One <audio> element lives outside the book, so flipping pages and
     opening the letter never interrupts it. Nothing plays until she taps. */
  var audio = document.getElementById("song");
  var musicBtn = document.getElementById("musicBtn");
  var musicLabel = musicBtn.querySelector(".music-btn__label");
  var song = C.song || {};
  var targetVol = typeof song.volume === "number" ? Math.max(0, Math.min(1, song.volume)) : 0.6;
  var fadeTimer = null;

  function setPlaying(on) {
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    musicLabel.textContent = on ? "Pause music" : "Play music";
    musicBtn.querySelector(".music-btn__icon").textContent = on ? "❚❚" : "♫";
  }

  function markUnavailable(err) {
    // Log the real reason so it can be seen in the browser console (F12).
    console.error("Music could not play:", (audio.error && audio.error.code) || "", err || audio.error || "", "src =", audio.currentSrc || audio.src);
    clearInterval(fadeTimer);
    setPlaying(false);
    musicBtn.classList.add("is-unavailable");
    musicLabel.textContent = "Di ma-play, tap ulit";
  }

  function fadeIn() {
    clearInterval(fadeTimer);
    var v = 0;
    try { audio.volume = 0; } catch (e) {}
    fadeTimer = setInterval(function () {
      v = Math.min(targetVol, v + targetVol / 25);
      try { audio.volume = v; } catch (e) {}
      if (v >= targetVol) clearInterval(fadeTimer);
    }, 50);
  }

  function startPlayback() {
    if (!audio.paused) return;
    if (musicBtn.classList.contains("is-unavailable")) {
      musicBtn.classList.remove("is-unavailable");
      audio.load();
    }
    try {
      var p = audio.play();
      if (p && p.then) {
        p.then(fadeIn).catch(function (err) {
            if (audio.paused && err && err.name === "NotAllowedError") setPlaying(false);
            else if (audio.paused) markUnavailable(err);
        });
      } else {
        fadeIn();
      }
    } catch (err) {
      if (audio.paused && err && err.name === "NotAllowedError") setPlaying(false);
      else if (audio.paused) markUnavailable(err);
    }
  }

  if (!song.src) {
    musicBtn.hidden = true;
  } else {
    audio.src = song.src;
    audio.loop = song.loop !== false;

    musicBtn.addEventListener("click", function () {
      if (audio.paused) startPlayback();
      else audio.pause();
    });

    audio.addEventListener("play", function () { setPlaying(true); });
    audio.addEventListener("pause", function () { clearInterval(fadeTimer); setPlaying(false); });
    audio.addEventListener("error", function () { markUnavailable(); });

    // Try audible autoplay on the cover. If blocked, the cover button retries
    // playback synchronously inside its click gesture before flipping pages.
    startPlayback();
  }

  layout();
})();