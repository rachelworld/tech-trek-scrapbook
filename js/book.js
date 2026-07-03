/* ==========================================================================
   BOOK — renders pages from content.js and runs the page-flip engine
   ========================================================================== */

(function initBook() {
  const scene = document.getElementById("scene");
  const spreadEl = document.getElementById("spread");
  const leaf = document.getElementById("leaf");
  const book = document.getElementById("book");
  const btnPrev = document.getElementById("nav-prev");
  const btnNext = document.getElementById("nav-next");
  const indicator = document.getElementById("page-indicator");
  const mobileQuery = window.matchMedia("(max-width: 720px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- assemble the full page list: cover + content + back ---------- */
  const allPages = [{ type: "cover" }, ...PAGES];
  /* back cover must land on a right-hand side (even index) — pad if needed */
  if (allPages.length % 2 !== 0) allPages.push({ type: "blank" });
  allPages.push({ type: "backcover" });

  const N = allPages.length;
  const numSpreads = (N + 1) / 2;

  let spread = 0;        /* desktop: current spread index */
  let pageIdx = 0;       /* mobile: current page index    */
  let animating = false;

  /* ======================================================================
     PAGE BUILDERS
     ====================================================================== */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addStickers(page, idx) {
    const set = STICKER_SETS[idx % STICKER_SETS.length];
    set.forEach((s) => {
      const st = el("span", "sticker");
      st.style.cssText = `top:${s.top};left:${s.left};width:${s.size}px;height:${s.size}px;transform:rotate(${s.rot}deg)`;
      st.innerHTML = STICKERS[s.name](s.color);
      page.appendChild(st);
    });
  }

  function pageLabel(idx) {
    return el("span", "page-label", `PG.${String(idx).padStart(2, "0")} · TT${CONFIG.yearLabel}`);
  }

  function buildCover() {
    const page = el("div", "page page--cover");
    const inner = el("div", "cover-inner");

    inner.appendChild(el("span", "cover-badge", "CAMP CARSON · SUMMER 2026"));

    const title = el("h2", "cover-title");
    title.appendChild(ransomize(CONFIG.title));
    inner.appendChild(title);

    inner.appendChild(el("span", "cover-sub", CONFIG.subtitle));

    const cam = el("div", "cover-cam");
    cam.innerHTML = STICKERS.camera("#e6cf9d");
    inner.appendChild(cam);

    inner.appendChild(el("p", "cover-hint", "press → to open the book"));
    page.appendChild(inner);
    return page;
  }

  function buildBackCover() {
    const page = el("div", "page page--backcover");
    const inner = el("div", "backcover-inner");

    const row = el("div", "sticker-row");
    row.innerHTML =
      STICKERS.pine("#e6cf9d") + STICKERS.heart("#e05d55") + STICKERS.robot("#3fa8a0");
    inner.appendChild(row);

    const title = el("h2", "");
    title.appendChild(ransomize("THE END"));
    inner.appendChild(title);

    inner.appendChild(el("p", "backcover-hand", "see you next summer 🌲"));
    inner.appendChild(el("p", "backcover-mono", `${CONFIG.title} · ${CONFIG.subtitle.toUpperCase()}`));
    page.appendChild(inner);
    return page;
  }

  function buildDivider(data, idx) {
    const page = el("div", "page page--divider");
    const inner = el("div", "divider-inner");

    if (data.kicker) inner.appendChild(el("p", "divider-kicker", data.kicker));

    const mat = el("div", "divider-mat");
    mat.appendChild(el("div", "torn"));
    mat.appendChild(ransomize(data.title || "UNTITLED"));
    inner.appendChild(mat);

    if (data.note) inner.appendChild(el("p", "divider-note", data.note));

    page.appendChild(inner);
    addStickers(page, idx);
    page.appendChild(pageLabel(idx));
    return page;
  }

  const FRAME_VARIANTS = ["polaroid", "torn", "tape"];
  const SLOT_ROTS = [-2.5, 2, -1.6, 2.8, -1.2];
  const TAPE_COLORS = ["", "tape--gold", "tape--teal"];

  function buildCollage(data, idx) {
    const page = el("div", "page page--collage");

    const titleWrap = el("div", "collage-title");
    titleWrap.appendChild(ransomize(data.title || ""));
    page.appendChild(titleWrap);

    const photos = (data.photos || []).slice(0, 4);
    const grid = el("div", `collage-grid collage-grid--${Math.max(photos.length, 1)}`);

    photos.forEach((ph, i) => {
      const variant = FRAME_VARIANTS[(idx + i) % FRAME_VARIANTS.length];
      const slot = el("figure", `slot slot--${variant}`);
      slot.style.setProperty("--rot", `${SLOT_ROTS[(idx + i) % SLOT_ROTS.length]}deg`);

      if (variant === "torn") slot.appendChild(el("div", "slot-mat torn"));
      if (variant === "tape") {
        const t1 = el("span", `tape tape--tl ${TAPE_COLORS[(idx + i) % 3]}`);
        const t2 = el("span", `tape tape--tr ${TAPE_COLORS[(idx + i + 1) % 3]}`);
        slot.appendChild(t1);
        slot.appendChild(t2);
      }

      const photoBox = el("div", "slot-photo");
      if (ph.src) {
        const img = document.createElement("img");
        img.src = ph.src;
        img.alt = ph.caption || "camp photo";
        img.loading = "lazy";
        photoBox.appendChild(img);
      } else {
        photoBox.classList.add("empty");
        const cam = el("span", "");
        cam.innerHTML = STICKERS.camera("#2c2b33");
        photoBox.appendChild(cam.firstElementChild);
        photoBox.appendChild(el("span", "empty-hint", "tape a photo here"));
      }
      slot.appendChild(photoBox);

      if (ph.caption) slot.appendChild(el("figcaption", "slot-caption", ph.caption));
      grid.appendChild(slot);
    });

    page.appendChild(grid);
    addStickers(page, idx);
    page.appendChild(pageLabel(idx));
    return page;
  }

  function buildNotes(data, idx) {
    const page = el("div", "page page--notes");
    const inner = el("div", "notes-inner");

    inner.appendChild(ransomize(data.title || "NOTES"));

    (data.lines || []).forEach((line) => {
      const ln = el("p", "notes-line" + (line.trim() ? "" : " faded"), line.trim() || "…");
      inner.appendChild(ln);
    });

    page.appendChild(inner);
    page.appendChild(pageLabel(idx));
    return page;
  }

  function buildBlank(idx) {
    const page = el("div", "page");
    const note = el("p", "");
    note.style.cssText =
      "position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-mono);font-size:2.6cqw;color:rgba(44,43,51,0.35);letter-spacing:0.1em";
    note.textContent = "( this page intentionally left blank )";
    page.appendChild(note);
    page.appendChild(pageLabel(idx));
    return page;
  }

  function buildPage(idx, side) {
    const data = allPages[idx];
    let page;
    switch (data.type) {
      case "cover":     page = buildCover(); break;
      case "backcover": page = buildBackCover(); break;
      case "divider":   page = buildDivider(data, idx); break;
      case "collage":   page = buildCollage(data, idx); break;
      case "notes":     page = buildNotes(data, idx); break;
      default:          page = buildBlank(idx);
    }
    page.classList.add(side === "left" ? "page--left" : "page--right");
    return page;
  }

  /* ======================================================================
     RENDERING + FLIPPING
     ====================================================================== */

  const isMobile = () => mobileQuery.matches;

  function render() {
    spreadEl.className = "spread";
    spreadEl.innerHTML = "";

    if (isMobile()) {
      const half = el("div", "page-half");
      half.style.width = "100%";
      half.appendChild(buildPage(pageIdx, "right"));
      spreadEl.appendChild(half);
      book.classList.remove("at-front", "at-back");
      indicator.textContent = `PAGE ${String(pageIdx + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
      btnPrev.disabled = pageIdx === 0;
      btnNext.disabled = pageIdx === N - 1;
    } else {
      const leftIdx = 2 * spread - 1;
      const rightIdx = 2 * spread;

      const leftHalf = el("div", "page-half");
      if (leftIdx >= 0) leftHalf.appendChild(buildPage(leftIdx, "left"));
      const rightHalf = el("div", "page-half");
      if (rightIdx < N) rightHalf.appendChild(buildPage(rightIdx, "right"));

      spreadEl.appendChild(leftHalf);
      spreadEl.appendChild(rightHalf);

      book.classList.toggle("at-front", leftIdx < 0);
      book.classList.toggle("at-back", rightIdx >= N);

      indicator.textContent = `SPREAD ${String(spread + 1).padStart(2, "0")} / ${String(numSpreads).padStart(2, "0")} · ${CONFIG.title} ${CONFIG.yearLabel}`;
      btnPrev.disabled = spread === 0;
      btnNext.disabled = spread === numSpreads - 1;
    }

    preloadNeighbors();
  }

  function preloadNeighbors() {
    const around = isMobile()
      ? [pageIdx - 1, pageIdx + 1, pageIdx + 2]
      : [2 * spread - 3, 2 * spread - 2, 2 * spread + 1, 2 * spread + 2, 2 * spread + 3];
    around.forEach((i) => {
      if (i < 0 || i >= N) return;
      (allPages[i].photos || []).forEach((ph) => {
        if (ph.src) new Image().src = ph.src;
      });
    });
  }

  function flip(dir) {
    if (animating) return;

    if (isMobile()) {
      const target = pageIdx + dir;
      if (target < 0 || target >= N) return;
      animating = true;
      spreadEl.classList.add(dir > 0 ? "slide-out-left" : "slide-out-right");
      setTimeout(() => {
        pageIdx = target;
        render();
        spreadEl.classList.add(dir > 0 ? "slide-in-right" : "slide-in-left");
        setTimeout(() => { animating = false; spreadEl.className = "spread"; }, 420);
      }, reducedMotion ? 0 : 380);
      return;
    }

    const target = spread + dir;
    if (target < 0 || target >= numSpreads) return;

    if (reducedMotion) {
      spread = target;
      render();
      return;
    }

    animating = true;

    /* set up the flipping leaf */
    leaf.hidden = false;
    leaf.innerHTML = "";
    const front = el("div", "leaf-face leaf-face--front");
    const back = el("div", "leaf-face leaf-face--back");

    if (dir > 0) {
      /* forward: right page lifts and becomes next left page */
      leaf.className = "leaf leaf--right";
      front.appendChild(buildPage(2 * spread, "right"));
      back.appendChild(buildPage(2 * target - 1, "left"));
      /* reveal next right page underneath immediately */
      const rightHalf = spreadEl.children[1];
      rightHalf.innerHTML = "";
      if (2 * target < N) rightHalf.appendChild(buildPage(2 * target, "right"));
    } else {
      /* backward: left page lifts and becomes previous right page */
      leaf.className = "leaf leaf--left";
      front.appendChild(buildPage(2 * spread - 1, "left"));
      back.appendChild(buildPage(2 * target, "right"));
      const leftHalf = spreadEl.children[0];
      leftHalf.innerHTML = "";
      if (2 * target - 1 >= 0) leftHalf.appendChild(buildPage(2 * target - 1, "left"));
    }

    leaf.appendChild(front);
    leaf.appendChild(back);

    let guard;
    const onEnd = (e) => {
      if (e && e.animationName !== "flip-fwd" && e.animationName !== "flip-back") return;
      clearTimeout(guard);
      leaf.removeEventListener("animationend", onEnd);
      leaf.hidden = true;
      leaf.className = "leaf";
      spread = target;
      render();
      animating = false;
    };
    leaf.addEventListener("animationend", onEnd);
    /* force a style flush so the animation reliably starts, then run it */
    void leaf.offsetWidth;
    leaf.classList.add(dir > 0 ? "flipping-fwd" : "flipping-back");
    /* safety net: never leave the book stuck if animationend is missed */
    guard = setTimeout(() => onEnd(), 1200);
  }

  /* ======================================================================
     WIRING
     ====================================================================== */

  btnNext.addEventListener("click", () => flip(1));
  btnPrev.addEventListener("click", () => flip(-1));

  document.addEventListener("keydown", (e) => {
    if (scene.hidden) return;
    if (e.key === "ArrowRight") flip(1);
    if (e.key === "ArrowLeft") flip(-1);
  });

  /* keep the same page visible when crossing the mobile breakpoint */
  mobileQuery.addEventListener("change", () => {
    if (mobileQuery.matches) {
      pageIdx = Math.min(2 * spread, N - 1);
    } else {
      spread = Math.ceil(pageIdx / 2);
    }
    render();
  });

  /* called by the gate after unlock */
  window.BOOK_REVEAL = function (withPop) {
    scene.hidden = false;
    render();
    if (withPop && !reducedMotion) {
      scene.classList.add("revealing");
      setTimeout(() => scene.classList.remove("revealing"), 800);
    }
  };
})();
