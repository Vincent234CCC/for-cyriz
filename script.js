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

  var book = document.getElementById("book");
  var controls = document.getElementById("controls");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var pageNum = document.getElementById("pageNum");
  var pages = [];
  var current = 0;

  if (C.herNickname) document.title = "For " + C.herNickname;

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
      ["cyriz-close-selfie.png", "Cyriz in a close selfie", "sticker--selfie"],
      ["cyriz-yellow-top.png", "Cyriz in a yellow top", "sticker--yellow"],
      ["cyriz-red-top.png", "Cyriz in a red top", "sticker--red"],
      ["cyriz-white-top-jeans.png", "Cyriz in a white top and jeans", "sticker--jeans"],
      ["cyriz-school-uniform.png", "Cyriz in her school uniform", "sticker--uniform"]
    ].forEach(function (sticker) {
      var img = new Image();
      img.className = "cover__sticker " + sticker[2];
      img.src = "images/stickers/" + sticker[0];
      img.alt = sticker[1];
      img.draggable = false;
      stickers.appendChild(img);
    });

    var open = el("button", "btn-rose", C.coverButton || "Open my sketchbook");
    open.type = "button";
    open.addEventListener("click", function () {
      startPlayback();
      go(1);
    });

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
    inner.appendChild(el("span", "hint", i === 0 ? "tap to see it full · swipe or tap › to flip" : "tap to see it full"));
    page.appendChild(inner);
    return page;
  }

  /* ---------- Note / letter page ---------- */
  function buildNote() {
    var page = el("section", "page page--note");
    page.setAttribute("aria-label", "A note for you");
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
