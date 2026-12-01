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
  var ROSE_BLOOM = 'M0 0 C2-2 5 0 3 3 C0 6-6 3-5-2 C-4-8 6-9 9-3 C12 3 5 10-3 9 M-9 4 C-12-4-6-12 3-12 C12-12 15-2 11 5 C8 10 2 12-4 12 C-7 12-9 8-9 4Z';
  var ROSE_STEM = 'M0 12 C-2 22 4 30 0 44 M0 30 C8 26 14 26 18 20 C12 20 4 22 0 30Z M-1 24 C-8 22-12 18-13 12 C-8 14-2 18-1 24Z';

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
      '<g transform="translate(78 108) rotate(8) scale(1.05)"><path d="' + ROSE_BLOOM + ' ' + ROSE_STEM + '"/></g>' +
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
      img.loading = "eager";
      img.fetchPriority = "high";
      img.addEventListener("load", function () { img.classList.add("is-ready"); });
      img.addEventListener("error", function () {
        if (img.dataset.fallbackUsed) return;
        img.dataset.fallbackUsed = "true";
        img.src = "images/stickers/optimized/" + sticker[0];
      });
      stickers.appendChild(img);
      img.src = "images/stickers/optimized/" + sticker[0].replace(/\.png$/i, ".webp");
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


  /* ---------- Reference sticker on a drawing page ----------
     config: sticker: "cyriz-hand-in-hair"  (file name in images/stickers, no extension) */
  function referenceSticker(name, alt, index) {
    var img = new Image();
    img.className = "ref-sticker " + (index % 2 ? "ref-sticker--b" : "ref-sticker--a");
    img.alt = alt || "";
    img.draggable = false;
    img.decoding = "async";
    var tries;
    if (/\.[a-z0-9]+$/i.test(name)) {
      // a full file name (with extension): look in the usual folders
      tries = [name];
      if (name.indexOf("/") === -1) tries.push("images/stickers/" + name, "images/" + name, "drawings/" + name);
    } else {
      tries = [
        "images/stickers/optimized/" + name + ".webp",
        "images/stickers/optimized/" + name + ".png",
        "images/stickers/" + name + ".png"
      ];
    }
    var n = 0;
    img.addEventListener("error", function () {
      n += 1;
      if (n < tries.length) img.src = tries[n];
      else img.remove();
    });
    img.addEventListener("load", function () { img.classList.add("is-ready"); });
    img.src = tries[0];
    return img;
  }

  /* ---------- Drawing page ---------- */
  function buildDrawing(d, i) {
    var page = el("section", "page page--drawing");
    page.setAttribute("aria-label", "Drawing " + (i + 1));
    page.appendChild(lineArt("drawing"));
    if (d.sticker) {
      page.classList.add("has-sticker");
      page.appendChild(referenceSticker(d.sticker, d.stickerAlt, i));
    }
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


  /* ---------- Doomsday invitation page (before the letter) ---------- */
  function loadWithFallback(img, src, onFail) {
    // If the file isn't at the given path, also look in /images and /drawings.
    var tries = [src];
    if (src.indexOf("/") === -1) tries.push("images/" + src, "drawings/" + src);
    var n = 0;
    img.addEventListener("error", function () {
      n += 1;
      if (n < tries.length) img.src = tries[n];
      else if (onFail) onFail();
    });
    img.src = tries[0];
  }

  function buildDoomsday(cfg) {
    var T = {
      question: cfg.question || "btw doomsdate ano tara?",
      yesLabel: cfg.yesLabel || "Yes",
      noLabel: cfg.noLabel || "No",
      noReplies: Array.isArray(cfg.noReplies) ? cfg.noReplies : [],
      kindNote: cfg.kindNote || "",
      softNoLabel: cfg.softNoLabel || "Next time nalang",
      softNoReply: cfg.softNoReply || "",
      yesReply: cfg.yesReply || "Yay!",
      tickets: Array.isArray(cfg.tickets) ? cfg.tickets : [],
      answerLink: cfg.answerLink || "",
      answerLabel: cfg.answerLabel || "I-send kay Beans"
    };

    var page = el("section", "page page--drawing page--date");
    page.dataset.gate = "1";   // she can't flip to the next page until she has answered
    page.setAttribute("aria-label", "An invitation");
    page.appendChild(lineArt("drawing"));
    var inner = el("div", "page__inner");

    /* --- picture area: the poster, later swapped for the tickets --- */
    var media = el("div", "date__media");

    var posterBtn = el("button", "drawing date__poster");
    posterBtn.type = "button";
    posterBtn.setAttribute("aria-label", "View full poster");
    var poster = new Image();
    poster.alt = fill(cfg.alt || "Avengers: Doomsday poster");
    poster.decoding = "async";
    poster.draggable = false;
    loadWithFallback(poster, cfg.src, function () {
      posterBtn.disabled = true;
      posterBtn.innerHTML = "";
      posterBtn.appendChild(el("div", "drawing__missing", "Hindi mahanap ang larawan:\n" + cfg.src));
    });
    posterBtn.appendChild(poster);
    posterBtn.addEventListener("click", function () {
      openLightbox(poster.getAttribute("src"), poster.alt, T.question);
    });

    var ticketBox = el("div", "date__tickets");
    ticketBox.hidden = true;

    media.appendChild(posterBtn);
    media.appendChild(ticketBox);
    /* The ticket sticker is NOT shown at first. It loads quietly in the background
       and is only added beside the poster when she taps Yes (see the Yes button below). */
    var dateSticker = null;
    if (cfg.sticker) {
      dateSticker = referenceSticker(cfg.sticker, cfg.stickerAlt || "", 1);
      dateSticker.classList.add("ref-sticker--date");
    }

    /* --- message bubble --- */
    var bubble = el("p", "date__bubble", T.question);
    bubble.setAttribute("aria-live", "polite");

    /* --- buttons --- */
    var actions = el("div", "date__actions");
    var yesBtn = el("button", "btn-rose date__yes", T.yesLabel);
    yesBtn.type = "button";
    var noBtn = el("button", "btn-ghost date__no", T.noLabel);
    noBtn.type = "button";
    actions.appendChild(yesBtn);
    actions.appendChild(noBtn);

    inner.appendChild(media);
    inner.appendChild(bubble);
    inner.appendChild(actions);
    page.appendChild(inner);

    /* --- behaviour --- */
    var noCount = 0;
    var said = "asking"; // asking | yes | soft
    var ticketsStarted = false;
    var ticketsLoaded = 0;

    function markAnswered() {
      page.dataset.answered = "1";
      page.dispatchEvent(new CustomEvent("answered"));   // the book unlocks the Next button
    }

    function say(text) {
      bubble.textContent = text;
      bubble.classList.remove("is-pop");
      void bubble.offsetWidth; // restart the little pop animation
      bubble.classList.add("is-pop");
    }

    function showTickets() {
      if (said !== "yes" || ticketsLoaded < 1) return;
      posterBtn.hidden = true;
      ticketBox.hidden = false;
    }

    function startTickets() {
      if (ticketsStarted) return;
      ticketsStarted = true;
      T.tickets.forEach(function (src, i) {
        var t = new Image();
        t.className = "date__ticket " + (i % 2 ? "date__ticket--b" : "date__ticket--a");
        t.alt = "Avengers: Doomsday ticket";
        t.decoding = "async";
        t.draggable = false;
        t.addEventListener("load", function () {
          ticketsLoaded += 1;
          ticketBox.appendChild(t);
          showTickets();
        });
        loadWithFallback(t, src);
      });
    }

    function confetti() {
      var box = el("div", "date__confetti");
      box.setAttribute("aria-hidden", "true");
      var bits = ["♡", "♥", "✦", "★"];
      for (var i = 0; i < 22; i++) {
        var b = el("span", "date__bit date__bit--" + (i % 3), bits[i % bits.length]);
        b.style.left = (Math.random() * 100).toFixed(1) + "%";
        b.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
        b.style.animationDuration = (2.2 + Math.random() * 1.6).toFixed(2) + "s";
        b.style.fontSize = (14 + Math.random() * 14).toFixed(0) + "px";
        box.appendChild(b);
      }
      page.appendChild(box);
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 5000);
    }

    function finish() {
      actions.innerHTML = "";
      actions.classList.add("is-done");
      if (T.answerLink) {
        var a = el("a", "btn-rose", T.answerLabel);
        a.href = T.answerLink;
        a.target = "_blank";
        a.rel = "noopener";
        actions.appendChild(a);
      }
    }

    yesBtn.addEventListener("click", function () {
      said = "yes";
      markAnswered();
      startTickets();
      say(T.yesReply);
      confetti();
      finish();
      showTickets();
      if (dateSticker && !dateSticker.parentNode) {
        dateSticker.classList.add("is-popping");
        media.appendChild(dateSticker);
      }
    });

    noBtn.addEventListener("click", function () {
      startTickets();
      noCount += 1;
      if (noCount <= T.noReplies.length) {
        say(T.noReplies[noCount - 1]);
        // the Yes button grows a little every time she says no
        yesBtn.style.setProperty("--grow", Math.min(1.3, 1 + noCount * 0.08).toFixed(2));
        return;
      }
      if (said === "asking" && T.kindNote && !noBtn.dataset.soft) {
        // gentle way out: no pressure
        noBtn.dataset.soft = "1";
        say(T.kindNote);
        noBtn.textContent = T.softNoLabel;
        return;
      }
      said = "soft";
      markAnswered();
      say(T.softNoReply || T.kindNote);
      finish();
    });

    return page;
  }

  /* ---------- Heart burst when the note is opened ---------- */
  function heartBurst(page) {
    var box = el("div", "heart-burst");
    box.setAttribute("aria-hidden", "true");
    var glyphs = ["♡", "♥", "♡", "♥", "❤"];
    for (var i = 0; i < 26; i++) {
      var h = el("span", "heart-burst__bit heart-burst__bit--" + (i % 3), glyphs[i % glyphs.length]);
      h.style.left = (38 + Math.random() * 24).toFixed(1) + "%";
      h.style.setProperty("--dx", ((Math.random() - 0.5) * 220).toFixed(0) + "px");
      h.style.setProperty("--rise", (260 + Math.random() * 220).toFixed(0) + "px");
      h.style.setProperty("--spin", ((Math.random() - 0.5) * 50).toFixed(0) + "deg");
      h.style.fontSize = (14 + Math.random() * 22).toFixed(0) + "px";
      h.style.animationDelay = (Math.random() * 0.7).toFixed(2) + "s";
      h.style.animationDuration = (2 + Math.random() * 1.4).toFixed(2) + "s";
      box.appendChild(h);
    }
    page.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 4500);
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
      heartBurst(page);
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

  /* ---------- White rose page ---------- */
  function buildRosePage() {
    var page = el("section", "page page--rose");
    page.setAttribute("aria-label", "A white rose");
    page.appendChild(lineArt("drawing"));

    var inner = el("div", "page__inner");
    var canvas = el("canvas", "white-rose__canvas");
    canvas.setAttribute("aria-hidden", "true");

    var drawing = el("div", "white-rose__drawing");
    drawing.hidden = true;
    drawing.setAttribute("aria-hidden", "true");
    drawing.innerHTML = '<svg viewBox="-18 -16 40 64" focusable="false">' +
      '<path class="white-rose__stem" d="' + ROSE_STEM + '"/>' +
      '<path class="white-rose__bloom" d="' + ROSE_BLOOM + '"/></svg>';

    function showDrawing() {
      canvas.hidden = true;
      drawing.hidden = false;
    }

    var renderer = window.RoseGL && window.RoseGL.create(canvas, { onFail: showDrawing });
    // WebGL continuously redraws the bouquet. Keep it paused while the page is
    // turning: animating a live canvas inside the 3D page transform can make
    // the paper appear to jitter, especially on mobile GPUs.
    var active = false;
    page.addEventListener("transitionend", function (event) {
      if (event.target !== page || event.propertyName !== "transform") return;
      if (renderer && active && !canvas.hidden) renderer.start();
    });
    if (renderer) {
      canvas.addEventListener("webglcontextlost", function () {
        renderer.stop();
        showDrawing();
      });
    } else {
      showDrawing();
    }

    inner.appendChild(canvas);
    inner.appendChild(drawing);
    var roseNote = (C.rose && C.rose.note) || "";
    if (roseNote) inner.appendChild(el("p", "white-rose__note", roseNote));
    page.appendChild(inner);
    return {
      element: page,
      setActive: function (isActive) {
        active = isActive;
        // Stop immediately when leaving. On entry, wait for the page flip to
        // finish before starting the animated WebGL canvas.
        if (!renderer || canvas.hidden) return;
        if (!isActive) renderer.stop();
        else {
          var duration = getComputedStyle(page).transitionDuration.split(",")[0].trim();
          if (parseFloat(duration) === 0) renderer.start();
        }
      }
    };
  }

  /* ---------- Build the book ---------- */
  pages.push(buildCover());
  drawings.forEach(function (d, i) { pages.push(buildDrawing(d, i)); });
  var rosePage = buildRosePage();
  pages.push(rosePage.element);
  if (C.doomsday && C.doomsday.src) pages.push(buildDoomsday(C.doomsday));
  pages.push(buildNote());   // the letter is the last page
  pages.forEach(function (p) { book.appendChild(p); });

  var total = pages.length - 1; // pages after the cover

  /* A page marked data-gate (the Doomsday question) must be answered before moving on. */
  function canGoForward() {
    var p = pages[current];
    return !(p.dataset.gate === "1" && p.dataset.answered !== "1");
  }
  function nudgeGate() {   // a tiny wiggle on the Yes/No buttons when she tries to skip ahead
    var a = pages[current].querySelector(".date__actions");
    if (!a) return;
    a.classList.remove("is-nudge");
    void a.offsetWidth;
    a.classList.add("is-nudge");
  }

  function layout() {
    pages.forEach(function (p, i) {
      p.style.zIndex = String(pages.length - i);
      p.classList.toggle("is-turned", i < current);
      p.classList.toggle("is-far", i > current + 1);
      var active = i === current;
      p.setAttribute("aria-hidden", active ? "false" : "true");
      if ("inert" in p) p.inert = !active;
    });
    rosePage.setActive(pages[current] === rosePage.element);
    controls.classList.toggle("is-hidden", current === 0);
    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= pages.length - 1 || !canGoForward();
    pageNum.textContent = current === 0 ? "" : current + " / " + total;
  }

  function go(n) {
    n = Math.max(0, Math.min(pages.length - 1, n));
    if (n === current) return;
    if (n > current && !canGoForward()) { nudgeGate(); return; }
    current = n;
    layout();
  }

  pages.forEach(function (p) { p.addEventListener("answered", layout); });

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

  /* ---------- Reveal once the fonts are ready ---------- */
  (function () {
    var reveal = window.__revealPage || function () {};
    if (!document.fonts || !document.fonts.load) { reveal(); return; }
    Promise.all([
      document.fonts.load('700 1em "Caveat"'),
      document.fonts.load('500 1em "Caveat"'),
      document.fonts.load('1em "Patrick Hand"')
    ]).then(reveal, reveal);
  })();
})();
