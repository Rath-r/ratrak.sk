import { dialogue } from "../content/ratrak-dialogue.js";

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const chance = (p) => Math.random() < p;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const defaultConfig = {
  ids: {
    btn: "ratrakBtn",
    drawer: "ratrakDrawer",
    bubble: "ratrakBubble",
    bubbleText: "ratrakBubbleText",
    sprite: "ratrakSprite",
  },

  // provide via initRatrak({ sprites })
  sprites: {},

  bubble: {
    durationMs: 3000,
    cooldownMs: 3500,
  },

  spritePulse: {
    moveMs: 650, // ✅ more readable
    blinkMs: [300, 600],
    afterToggleHoldMs: 700,
  },

  idleBlink: {
    checkEveryMs: 3500,
    cooldownMs: [20_000, 60_000],
    chance: 0.45,
  },

  // ✅ NEW: super subtle idle glow (uses blink state visuals)
  idleGlow: {
    checkEveryMs: 10_000,
    cooldownMs: [120_000, 240_000], // 2–4 min
    chance: 0.35,
    pulseMs: 900,
  },

};

function mergeDeep(base, override) {
  const out = { ...base };
  for (const [k, v] of Object.entries(override || {})) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = mergeDeep(base[k] || {}, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function initRatrak(userConfig = {}) {
  const cfg = mergeDeep(defaultConfig, userConfig);

  // --- DOM ---
  const btn = document.getElementById(cfg.ids.btn);
  const drawer = document.getElementById(cfg.ids.drawer);
  const lang = document.documentElement.lang === "sk" ? "sk" : "en";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bubble = document.getElementById(cfg.ids.bubble);
  const bubbleText = document.getElementById(cfg.ids.bubbleText);
  const spriteEl = document.getElementById(cfg.ids.sprite);

  if (!btn || !drawer || !bubble || !bubbleText || !spriteEl) {
    console.warn("[ratrak] missing DOM nodes, not initializing");
    return { destroy() {} };
  }

  // --- gamemode ---
  let gameMode = false;

  let savedInlinePos = null;
  let gamePos = { x: 0, y: 0 };
  let heldKeys = new Set();
  let moveRaf = null;

  const SPEED = 3.2; // px per frame-ish (tuned)
  let lastBumpAt = 0;
  const BUMP_COOLDOWN_MS = 700;

  const canAnimate = () => !reducedMotion.matches && !document.hidden && !gameMode && !drawer.open;

  // --- Attention bob (subtle, rare) ---
  let bobEndTimer;
  let lastBobAt = 0;
  const bobTimer = window.setInterval(() => {
    if (!canAnimate()) return;
    if (Ratrak.getState() !== "idle") return;

    const now = Date.now();
    const cooldown = randInt(90_000, 180_000); // 1.5–3 min
    if (now - lastBobAt < cooldown) return;

    if (!chance(0.35)) return;

    lastBobAt = now;

    btn.style.setProperty("--bob-duration", `${randInt(1100, 1500)}ms`);
    btn.dataset.bob = "true";
    bobEndTimer = window.setTimeout(
      () => {
        btn.dataset.bob = "false";
      },
      randInt(2200, 4200),
    );
  }, 12_000);

  const isMobile = () => window.matchMedia("(max-width: 640px)").matches;

  // --- Drawer ---
  function alignMascot() {
    btn.dataset.shift = String(drawer.open && !isMobile());
    btn.dataset.active = btn.dataset.shift;
    if (drawer.open && isMobile()) {
      btn.style.setProperty("--drawer-top", drawer.getBoundingClientRect().top + "px");
    }
  }

  function setDrawerOpen(open) {
    if (open === drawer.open) return;
    if (open) {
      hideBubble();
      // Fixed children of the modal can paint beyond its panel in the top layer.
      drawer.append(bubble);
      drawer.showModal();
      drawer.scrollTop = 0;
    } else {
      hideBubble();
      drawer.close();
      drawer.after(bubble);
      btn.focus({ preventScroll: true });
    }
    btn.setAttribute("aria-expanded", String(open));
    alignMascot();
  }

  // --- helpers for movement ---
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function getSpriteSize() {
    const rect = btn.getBoundingClientRect();
    return { w: rect.width || 48, h: rect.height || 48 };
  }

  function applyGamePosition() {
    const { w, h } = getSpriteSize();
    const minX = 8;
    const minY = 8;
    const maxX = window.innerWidth - w - 8;
    const maxY = window.innerHeight - h - 8;

    const beforeX = gamePos.x;
    const beforeY = gamePos.y;

    gamePos.x = clamp(gamePos.x, minX, maxX);
    gamePos.y = clamp(gamePos.y, minY, maxY);

    btn.style.left = `${gamePos.x}px`;
    btn.style.top = `${gamePos.y}px`;
    positionBubble();

    // bump detection only in game mode (avoid surprises)
    if (!gameMode) return;

    // Ak sme sa pokúsili ísť mimo a clamp to zastavil → bump
    if (beforeX < minX) bump("left");
    else if (beforeX > maxX) bump("right");

    if (beforeY < minY) bump("top");
    else if (beforeY > maxY) bump("bottom");
  }

  function bump(dir) {
    const now = Date.now();
    if (now - lastBumpAt < BUMP_COOLDOWN_MS) return;
    lastBumpAt = now;

    // vizuálny feedback
    Ratrak.pulse("blink", 220);

    // mikro “odraz” (posun o pár px)
    const nudge = 10;
    if (dir === "left") gamePos.x += nudge;
    if (dir === "right") gamePos.x -= nudge;
    if (dir === "top") gamePos.y += nudge;
    if (dir === "bottom") gamePos.y -= nudge;

    applyGamePosition();

    if (heldKeys.size && chance(0.28)) speak("bump");
  }

  function enableGameMovement() {
    savedInlinePos = {
      left: btn.style.left,
      top: btn.style.top,
      right: btn.style.right,
      bottom: btn.style.bottom,
      transform: btn.style.transform,
    };

    const rect = btn.getBoundingClientRect();
    gamePos = { x: rect.left, y: rect.top };

    btn.style.right = "auto";
    btn.style.bottom = "auto";
    btn.style.transform = "none";
    btn.style.position = "fixed";

    applyGamePosition();
  }

  function disableGameMovement() {
    heldKeys.clear();

    if (moveRaf) {
      cancelAnimationFrame(moveRaf);
      moveRaf = null;
    }

    if (savedInlinePos) {
      btn.style.left = savedInlinePos.left;
      btn.style.top = savedInlinePos.top;
      btn.style.right = savedInlinePos.right;
      btn.style.bottom = savedInlinePos.bottom;
      btn.style.transform = savedInlinePos.transform;
      savedInlinePos = null;
    } else {
      btn.style.left = "";
      btn.style.top = "";
      btn.style.right = "";
      btn.style.bottom = "";
      btn.style.transform = "";
    }

    btn.dataset.dir = "left";
  }

  function startMoveLoop() {
    if (moveRaf) return;

    const step = () => {
      moveRaf = null;
      if (!heldKeys.size) return;
      let dx = 0;
      let dy = 0;

      if (heldKeys.has("w") || heldKeys.has("arrowup")) dy -= SPEED;
      if (heldKeys.has("s") || heldKeys.has("arrowdown")) dy += SPEED;
      if (heldKeys.has("a") || heldKeys.has("arrowleft")) dx -= SPEED;
      if (heldKeys.has("d") || heldKeys.has("arrowright")) dx += SPEED;

      // update facing direction
      if (dx > 0) btn.dataset.dir = "right";
      else if (dx < 0) btn.dataset.dir = "left";

      if (dx !== 0 || dy !== 0) {
        gamePos.x += dx;
        gamePos.y += dy;
        applyGamePosition();
        Ratrak.pulse("move", 350);
      }

      moveRaf = requestAnimationFrame(step);
    };

    moveRaf = requestAnimationFrame(step);
  }

  // --- gamification ---
  function toggleGameMode() {
    if (gameMode) return disableGameMode();
    setDrawerOpen(false);
    gameMode = true;
    btn.dataset.mode = "game";
    Ratrak.pulse("work", 500);
    enableGameMovement();
    speak("gameOn");
  }

  function disableGameMode() {
    if (!gameMode) return;
    gameMode = false;
    btn.dataset.mode = "ambient";
    disableGameMovement();
    speak("gameOff");
  }

  // --- Sprite controller ---
  const Ratrak = (() => {
    let state = "idle";
    let holdTimer = null;

    let lastIdleBlinkAt = 0;
    let idleBlinkTimer = null;

    function apply(stateName) {
      const src = cfg.sprites?.[stateName];
      if (!src) return;

      state = stateName;
      spriteEl.src = src;

      btn.dataset.state = stateName;
    }

    function setState(stateName, opts = {}) {
      const { holdMs = 0, revertTo = "idle" } = opts;
      apply(stateName);

      window.clearTimeout(holdTimer);
      if (holdMs > 0 && stateName !== revertTo) {
        holdTimer = window.setTimeout(() => apply(revertTo), holdMs);
      }
    }

    function pulse(stateName, ms = 450) {
      setState(stateName, { holdMs: ms, revertTo: "idle" });
    }

    function startIdleBlinkLoop() {
      if (idleBlinkTimer) return;

      idleBlinkTimer = window.setInterval(() => {
        if (!canAnimate()) return;
        if (state !== "idle") return;

        const now = Date.now();
        const [cMin, cMax] = cfg.idleBlink.cooldownMs;
        const cooldown = randInt(cMin, cMax);
        if (now - lastIdleBlinkAt < cooldown) return;

        if (!chance(cfg.idleBlink.chance)) return;

        lastIdleBlinkAt = now;
        const [bMin, bMax] = cfg.spritePulse.blinkMs;
        pulse("blink", randInt(bMin, bMax));
      }, cfg.idleBlink.checkEveryMs);
    }

    function stopIdleBlinkLoop() {
      window.clearInterval(idleBlinkTimer);
      idleBlinkTimer = null;
    }

    return {
      setState,
      pulse,
      startIdleBlinkLoop,
      stopIdleBlinkLoop,
      getState: () => state,
    };
  })();

  // Page-local only. No speech on load, scroll or timers.
  let bubbleTimer;
  let lastLine = "";
  let nextLineAt = 0;
  let lastOpen;
  let rapidOpens = 0;

  function positionBubble() {
    if (bubble.dataset.show !== "true") return;
    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const { width, height } = bubble.getBoundingClientRect();
    const margin = 10;
    const gap = 12;
    const fitsLeft = rect.left >= width + gap + margin;
    const fitsRight = window.innerWidth - rect.right >= width + gap + margin;
    let left, top, tail, side;
    if (fitsLeft || fitsRight) {
      side = fitsLeft ? "left" : "right";
      left = fitsLeft ? rect.left - gap - width : rect.right + gap;
      top = clamp(y - height / 2, margin, window.innerHeight - height - margin);
      tail = clamp(y - top, 12, height - 12);
    } else {
      const above = rect.top >= height + gap + margin;
      side = above ? "above" : "below";
      left = clamp(x - width / 2, margin, window.innerWidth - width - margin);
      top = above ? rect.top - gap - height : rect.bottom + gap;
      tail = clamp(x - left, 12, width - 12);
    }
    bubble.dataset.side = side;
    bubble.style.left = left + "px";
    bubble.style.top = top + "px";
    bubble.style.setProperty("--tail", tail + "px");
  }

  function hideBubble() {
    window.clearTimeout(bubbleTimer);
    bubble.dataset.show = "false";
    bubble.setAttribute("aria-hidden", "true");
  }

  function speak(category) {
    const now = performance.now();
    // Never leave stale game instructions visible after changing modes.
    if (!drawer.open && category !== "bump") hideBubble();
    if (now < nextLineAt) return;

    const pool = dialogue[category][lang].filter(line => line !== lastLine);
    if (!pool.length) return;
    lastLine = pick(pool);
    nextLineAt = now + cfg.bubble.cooldownMs;
    bubbleText.textContent = lastLine;
    bubble.dataset.show = "true";
    bubble.setAttribute("aria-hidden", "false");
    positionBubble();
    bubbleTimer = window.setTimeout(hideBubble, cfg.bubble.durationMs);
  }

  function reactToOpen() {
    const now = performance.now();
    const gap = lastOpen === undefined ? null : now - lastOpen;
    lastOpen = now;
    rapidOpens = gap !== null && gap < 2500 ? rapidOpens + 1 : 1;

    if (gap === null) speak("first");
    else if (rapidOpens >= 4) speak("excessive");
    else if (gap >= 60_000) speak("idle");
    else speak(chance(0.02) ? "rare" : "repeat");
  }

  const onBtnClick = () => {
    if (gameMode) return disableGameMode();
    setDrawerOpen(true);
    Ratrak.pulse("work", cfg.spritePulse.afterToggleHoldMs);
    reactToOpen();
  };

  const dismiss = () => {
    setDrawerOpen(false);
    Ratrak.setState("idle");
  };

  const onDialogClick = (event) => {
    if (event.target.closest("a, [data-close]")) return dismiss();
    if (event.target !== drawer) return;
    const rect = drawer.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) dismiss();
  };

  const onCancel = (event) => {
    event.preventDefault();
    dismiss();
  };

  const onKeyDown = (e) => {
    if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey ||
        e.altKey || e.shiftKey || e.target.isContentEditable ||
        e.target.closest?.("input, textarea, select, [role=textbox]")) return;

    if (e.key === "Escape") {
      if (gameMode) {
        disableGameMode();
        Ratrak.setState("idle");
      }
      return; // Native dialog cancel handles Escape.
    }

    if (e.repeat && !gameMode) return;
    // Toggle game mode with G (works anywhere)
    if (!e.repeat && e.key.toLowerCase() === "g") {
      toggleGameMode();
      return;
    }

    // Game mode: capture movement keys
    if (gameMode) {
      const k = e.key.toLowerCase();
      const allowed = [
        "w",
        "a",
        "s",
        "d",
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
      ];
      if (allowed.includes(k)) {
        e.preventDefault();
        heldKeys.add(k);
        startMoveLoop();
      }
      return;
    }

    if (!drawer.open) return;
    const link = Array.from(drawer.querySelectorAll("[data-shortcut]"))
      .find((item) => item.dataset.shortcut === e.key.toUpperCase());
    if (link) {
      e.preventDefault();
      link.click();
    }
  };

  const clearKeys = () => heldKeys.clear();

  const onKeyUp = (e) => {
    if (!gameMode) return;
    const k = e.key.toLowerCase();
    heldKeys.delete(k);
  };

  const onResize = () => {
    alignMascot();
    if (gameMode) applyGamePosition();
    else positionBubble();
  };

  let scrollLock = null;
  const onScroll = () => {
    if (!canAnimate()) return;

    if (scrollLock) return;
    scrollLock = window.setTimeout(() => (scrollLock = null), 650);

    Ratrak.pulse("move", cfg.spritePulse.moveMs);
  };

  // --- Start: listeners ---
  btn.addEventListener("click", onBtnClick);
  drawer.addEventListener("click", onDialogClick);
  drawer.addEventListener("cancel", onCancel);
  window.addEventListener("blur", clearKeys);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("resize", onResize);
  window.addEventListener("scroll", onScroll);

  // --- Section awareness ---
  let currentSection = null;
  const sections = Array.from(document.querySelectorAll("[data-ratrak]"));

  function getActiveSection() {
    const mid = window.innerHeight * 0.4;

    for (const s of sections) {
      const rect = s.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom >= mid) {
        return s.dataset.ratrak;
      }
    }
    return null;
  }

  const onSectionScroll = () => {
    if (!canAnimate()) return;

    const next = getActiveSection();
    if (!next || next === currentSection) return;

    currentSection = next;

    switch (next) {
      case "projects":
        Ratrak.pulse("move", 500);
        break;
      case "teaching":
        Ratrak.pulse("blink", 600);
        break;
    }
  };

  window.addEventListener("scroll", onSectionScroll);

  // --- Init state ---
  setDrawerOpen(false);
  Ratrak.setState("idle");
  btn.dataset.mode = "ambient";
  btn.dataset.state = "idle";
  Ratrak.startIdleBlinkLoop();

  // --- NEW: idle micro-glow loop (uses blink state visuals) ---
  let lastIdleGlowAt = 0;
  const idleGlowTimer = window.setInterval(() => {
    if (!canAnimate()) return;
    if (Ratrak.getState() !== "idle") return;

    const now = Date.now();
    const [cMin, cMax] = cfg.idleGlow.cooldownMs;
    const cooldown = randInt(cMin, cMax);
    if (now - lastIdleGlowAt < cooldown) return;

    if (!chance(cfg.idleGlow.chance)) return;

    lastIdleGlowAt = now;
    Ratrak.pulse("blink", cfg.idleGlow.pulseMs);
  }, cfg.idleGlow.checkEveryMs);

  return {
    destroy() {
      btn.removeEventListener("click", onBtnClick);
      drawer.removeEventListener("click", onDialogClick);
      drawer.removeEventListener("cancel", onCancel);
      window.removeEventListener("blur", clearKeys);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onSectionScroll);
      hideBubble();

      window.clearInterval(bobTimer);
      window.clearTimeout(bobEndTimer);
      window.clearTimeout(scrollLock);
      window.clearInterval(idleGlowTimer);

      disableGameMovement();
      Ratrak.stopIdleBlinkLoop();
      Ratrak.setState("idle");
    },
  };
}
