/* ==========================================================================
   GATE — password check + the polaroid crowd unlock sequence
   ========================================================================== */

/* ---------- ransom-note lettering helper (also used by book.js) ---------- */
const CHIP_ROTS = [-3, 2, -2, 3, -1.5, 2.5];
function ransomize(text) {
  const wrap = document.createElement("span");
  wrap.className = "ransom";
  let i = 0;
  text.split(" ").forEach((word, w) => {
    if (w > 0) {
      const sp = document.createElement("span");
      sp.className = "chip space";
      sp.innerHTML = "&nbsp;";
      wrap.appendChild(sp);
    }
    const wordEl = document.createElement("span");
    wordEl.className = "word";
    [...word].forEach((ch) => {
      const chip = document.createElement("span");
      chip.className = `chip chip--c${i % 6}`;
      chip.textContent = ch;
      chip.style.setProperty("--chip-rot", `${CHIP_ROTS[i % CHIP_ROTS.length]}deg`);
      wordEl.appendChild(chip);
      i++;
    });
    wrap.appendChild(wordEl);
  });
  return wrap;
}

(function initGate() {
  const gate = document.getElementById("gate");
  const card = document.getElementById("gate-card");
  const form = document.getElementById("gate-form");
  const input = document.getElementById("gate-input");
  const errorEl = document.getElementById("gate-error");
  const crowd = document.getElementById("crowd");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("gate-title").appendChild(ransomize(CONFIG.title));

  const WRONG_MSGS = [
    "hmm, that's not it… ask a counselor 🌲",
    "nope! think camp, think 2026…",
    "still locked! did you check the group chat?",
  ];
  let wrongCount = 0;

  /* already unlocked this session? skip straight to the book */
  if (CONFIG.rememberUnlock && sessionStorage.getItem("tt-unlocked") === "1") {
    gate.classList.add("hidden");
    /* book.js loads after this file; reveal once everything has run */
    document.addEventListener("DOMContentLoaded", () => window.BOOK_REVEAL(false));
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const guess = input.value.trim().toLowerCase();
    if (guess === CONFIG.password.toLowerCase()) {
      errorEl.textContent = "";
      if (CONFIG.rememberUnlock) sessionStorage.setItem("tt-unlocked", "1");
      unlock();
    } else {
      errorEl.textContent = WRONG_MSGS[Math.min(wrongCount, WRONG_MSGS.length - 1)];
      wrongCount++;
      card.classList.remove("shake");
      void card.offsetWidth; /* restart animation */
      card.classList.add("shake");
      input.select();
    }
  });

  /* ---------- the show: polaroids waddle in, crowd, scatter ---------- */
  function unlock() {
    input.disabled = true;
    document.getElementById("gate-btn").disabled = true;

    if (reducedMotion) return finish(true);

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    /* real photos if any exist in content.js, otherwise colorful placeholders */
    const srcs = [];
    (typeof PAGES !== "undefined" ? PAGES : []).forEach((p) =>
      (p.photos || []).forEach((ph) => ph.src && srcs.push(ph.src))
    );

    const PH_COLORS = ["#3fa8a0", "#e05d55", "#e8b53a", "#3e6b52", "#22375c", "#d4b06a"];
    const PH_STICKERS = ["star", "heart", "bolt", "robot", "pine", "smiley", "rocket", "flower"];
    const PH_LABELS = ["camp!", "hi!!", "2026", "trek", "🌲", "yay", "pics!", ":)"];

    const n = Math.max(14, Math.min(22, Math.round((vw * vh) / 60000)));
    const w = Math.max(110, Math.min(170, vw / 7));

    /* crowd targets: jittered grid that covers the screen */
    const cols = Math.ceil(Math.sqrt(n * (vw / vh)));
    const rows = Math.ceil(n / cols);
    const cells = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) cells.push([c, r]);
    /* shuffle so arrival order feels random */
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }

    let maxDelay = 0;
    for (let i = 0; i < n; i++) {
      const [c, r] = cells[i];
      const el = document.createElement("div");
      el.className = "crowd-photo";

      const ph = document.createElement("div");
      ph.className = "ph";
      if (srcs.length) {
        const img = document.createElement("img");
        img.src = srcs[i % srcs.length];
        img.alt = "";
        ph.appendChild(img);
      } else {
        ph.style.setProperty("--ph-bg", PH_COLORS[i % PH_COLORS.length]);
        ph.innerHTML = STICKERS[PH_STICKERS[i % PH_STICKERS.length]]("rgba(255,255,255,0.9)");
      }
      el.appendChild(ph);

      const label = document.createElement("div");
      label.className = "ph-label";
      label.textContent = PH_LABELS[i % PH_LABELS.length];
      el.appendChild(label);

      const jx = (Math.random() - 0.5) * (vw / cols) * 0.5;
      const jy = (Math.random() - 0.5) * (vh / rows) * 0.5;
      const tx = ((c + 0.5) / cols) * vw - w / 2 + jx;
      const ty = ((r + 0.5) / rows) * vh - w * 0.65 + jy;
      const fromLeft = tx < vw / 2;
      const delay = Math.random() * 0.9;
      maxDelay = Math.max(maxDelay, delay);

      el.style.setProperty("--w", `${w}px`);
      el.style.setProperty("--from-x", `${fromLeft ? -w - 40 : vw + 40}px`);
      el.style.setProperty("--to-x", `${tx}px`);
      el.style.setProperty("--to-y", `${ty}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 26}deg`);
      el.style.setProperty("--delay", `${delay}s`);
      /* scatter: fling back out past the nearest edge */
      el.style.setProperty("--fling-x", `${fromLeft ? -w - 120 : vw + 120}px`);
      el.style.setProperty("--fling-y", `${ty + (Math.random() - 0.5) * 300}px`);
      el.style.setProperty("--fling-rot", `${(Math.random() - 0.5) * 140}deg`);
      el.style.setProperty("--sdelay", `${Math.random() * 0.35}s`);
      el.style.zIndex = String(10 + Math.floor(Math.random() * 10));

      crowd.appendChild(el);
      el.classList.add("walking");
    }

    /* timeline: walk in → hold the crowd → scatter → reveal book */
    const walkDone = (maxDelay + 1.1) * 1000;
    const HOLD = 550;
    setTimeout(() => {
      crowd.querySelectorAll(".crowd-photo").forEach((el) => {
        el.classList.remove("walking");
        el.classList.add("scatter");
      });
      setTimeout(() => finish(false), 1100);
    }, walkDone + HOLD);
  }

  function finish(instant) {
    gate.classList.add("closing");
    setTimeout(() => {
      gate.classList.add("hidden");
      crowd.innerHTML = "";
      window.BOOK_REVEAL(!instant);
    }, instant ? 60 : 500);
  }
})();
