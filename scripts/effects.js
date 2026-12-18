import { UNIVERSE_DATA } from "../data/khushboo_data.js";

const $ = (sel, root = document) => root.querySelector(sel);

export function initEffects(showToast) {
  initWelcomeIntro();
  initCustomCursor();
  initFloatingCharms();
  initLiveClock();
  initBirthdayCountdown();
  initHiddenImageWhispers(showToast);
  initMiniMusicSync();
}

function initWelcomeIntro() {
  const overlay = $("#welcome-overlay");
  const enterBtn = $("#welcome-enter-btn");
  if (!overlay || !enterBtn) return;

  if (sessionStorage.getItem("khushboo_welcomed") === "1") {
    overlay.classList.add("hidden");
    return;
  }

  const dismiss = () => {
    overlay.classList.add("hidden");
    sessionStorage.setItem("khushboo_welcomed", "1");
  };

  enterBtn.addEventListener("click", dismiss);
}

function initCustomCursor() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.textContent = "✨";
  document.body.appendChild(cursor);

  let lastTrail = 0;
  const trailIcons = ["✨", "🌸", "⭐", "💜"];

  window.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;

    const now = Date.now();
    if (now - lastTrail > 65) {
      lastTrail = now;
      const dot = document.createElement("span");
      dot.className = "cursor-trail-dot";
      dot.textContent = trailIcons[Math.floor(Math.random() * trailIcons.length)];
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 650);
    }
  });
}

function initFloatingCharms() {
  const layer = $("#floating-universe-layer");
  if (!layer) return;
  const charms = ["🦋", "✨", "🌸", "⭐", "🪻", "💫"];

  for (let i = 0; i < 14; i++) {
    const el = document.createElement("span");
    el.className = "floating-charm";
    el.textContent = charms[i % charms.length];
    el.style.left = `${Math.random() * 96}%`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.animationDuration = `${13 + Math.random() * 14}s`;
    el.style.animationDelay = `${-Math.random() * 16}s`;
    layer.appendChild(el);
  }
}

function initLiveClock() {
  const el = $("#live-clock-hud");
  if (!el) return;

  const update = () => {
    const now = new Date();
    const h = now.getHours();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    let greeting = "Hey Khushboo ✨";
    if (h >= 0 && h < 5) greeting = "Peak 1 AM Philosopher Hours 🌙";
    else if (h < 12) greeting = "Good Morning, Khushboo ☀️";
    else if (h < 17) greeting = "Good Afternoon, Khushboo 🌸";
    else if (h < 21) greeting = "Cozy Evening, Khushboo ☕";
    else greeting = "Starlight Hours, Khushboo 💫";

    el.textContent = `${timeStr} • ${greeting}`;
  };
  update();
  setInterval(update, 15000);
}

function initBirthdayCountdown() {
  const el = $("#birthday-hud");
  if (!el) return;

  const { month, day } = UNIVERSE_DATA.birthday;
  const now = new Date();
  let target = new Date(now.getFullYear(), month, day);
  if (now > target && !(now.getMonth() === month && now.getDate() === day)) {
    target = new Date(now.getFullYear() + 1, month, day);
  }

  if (now.getMonth() === month && now.getDate() === day) {
    el.textContent = "🎂 Happy Birthday Khushboo! 🎉";
    return;
  }

  const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  el.textContent = `🎂 ${diffDays}d until Khushboo's Birthday`;
}

function initHiddenImageWhispers(showToast) {
  document.addEventListener("click", (e) => {
    const img = e.target.closest("img");
    if (!img || !img.src) return;
    const filename = img.src.split("/").pop();
    const secret = UNIVERSE_DATA.hiddenImageMessages[filename];
    if (secret) {
      showToast(secret);
    }
  });
}

function initMiniMusicSync() {
  const miniBtn = $("#mini-play-toggle");
  const mainBtn = $("#play-toggle");
  const miniTitle = $("#mini-track-title");
  if (!miniBtn || !mainBtn) return;

  miniBtn.addEventListener("click", () => mainBtn.click());

  const observer = new MutationObserver(() => {
    const isPlaying = mainBtn.textContent.includes("Pause");
    miniBtn.textContent = isPlaying ? "⏸" : "▶";
    const npTitle = $("#np-title");
    if (npTitle && miniTitle) {
      miniTitle.textContent = npTitle.textContent;
    }
  });
  observer.observe(mainBtn, { childList: true, characterData: true, subtree: true });
}
