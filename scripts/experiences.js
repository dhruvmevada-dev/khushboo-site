import { UNIVERSE_DATA } from "../data/khushboo_data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function initExperiences(showToast) {
  initOpenWhen();
  initComplimentGenerator(showToast);
  initTimeCapsule(showToast);
  initChooseAdventure();
  initPersonalityQuiz();
  initSecretRoom(showToast);
}

function initOpenWhen() {
  const grid = $("#open-when-grid");
  const modal = $("#project-modal");
  if (!grid || !modal) return;

  grid.innerHTML = UNIVERSE_DATA.openWhen
    .map(
      (item) => `
      <button class="envelope-card" type="button" data-ow="${item.id}">
        <div class="wax-seal" style="background:${item.color}">${item.seal}</div>
        <span class="envelope-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <small>Tap to break seal 💌</small>
      </button>`
    )
    .join("");

  $$(".envelope-card", grid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = UNIVERSE_DATA.openWhen.find((x) => x.id === btn.dataset.ow);
      if (!item) return;
      $("#modal-badge").textContent = `${item.seal} ${item.tag}`;
      $("#modal-title").textContent = item.title;
      $("#modal-details").textContent = item.letter;
      $("#modal-tags").innerHTML = `<span class="tag-pill">Sealed with warmth ✨</span>`;
      modal.hidden = false;
    });
  });
}

function initComplimentGenerator(showToast) {
  const display = $("#compliment-display");
  const btn = $("#compliment-btn");
  if (!display || !btn) return;

  let lastIdx = -1;
  btn.addEventListener("click", () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * UNIVERSE_DATA.compliments.length);
    } while (idx === lastIdx);
    lastIdx = idx;

    display.classList.add("pop");
    display.textContent = UNIVERSE_DATA.compliments[idx];
    setTimeout(() => display.classList.remove("pop"), 240);
    showToast("✨ Fresh compliment delivered!");
  });
}

function initTimeCapsule(showToast) {
  const grid = $("#capsule-grid");
  const form = $("#capsule-form");
  if (!grid || !form) return;

  const saved = JSON.parse(localStorage.getItem("khushboo_capsules") || "[]");
  const allCapsules = [...UNIVERSE_DATA.timeCapsule, ...saved];

  const openedIds = new Set();

  const render = () => {
    const today = new Date().toISOString().slice(0, 10);
    grid.innerHTML = allCapsules
      .map((c) => {
        const naturallyUnlocked = today >= c.unlockDate;
        const isOpen = naturallyUnlocked || openedIds.has(c.id);
        return `
          <article class="capsule-card" data-cap-id="${c.id}">
            <span class="capsule-status ${isOpen ? "unlocked" : "locked"}">
              ${isOpen ? "🔓 Unlocked" : `🔒 Sealed until ${c.unlockDate}`}
            </span>
            <h4 style="font-family:var(--font-serif);margin:4px 0 8px">${c.title}</h4>
            <p class="cap-body" style="font-size:0.9rem;color:var(--ink-muted);margin:0 0 10px">
              ${isOpen ? c.message : c.preview}
            </p>
            <small style="font-weight:700;display:block">— ${c.author}</small>
            ${
              !isOpen
                ? `<button class="capsule-open-btn" type="button" data-skip="${c.id}">⏳ Time-Skip &amp; Open</button>`
                : ""
            }
          </article>`;
      })
      .join("");

    $$(".capsule-open-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.skip;
        const card = grid.querySelector(`[data-cap-id="${id}"]`);
        if (!card) return;
        btn.disabled = true;
        btn.textContent = "⏩ Warping through time...";
        card.classList.add("time-skipping");
        setTimeout(() => {
          openedIds.add(id);
          render();
          showToast("⏳ Time-skip complete! Future message unlocked ✨");
        }, 850);
      });
    });
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#cap-title").value.trim();
    const unlockDate = $("#cap-date").value;
    const message = $("#cap-msg").value.trim();
    if (!title || !unlockDate || !message) return;

    const newCap = {
      id: `user-${Date.now()}`,
      title,
      unlockDate,
      author: "Khushboo",
      preview: `Sealed by Khushboo until ${unlockDate} ⏳`,
      message
    };
    saved.push(newCap);
    allCapsules.push(newCap);
    localStorage.setItem("khushboo_capsules", JSON.stringify(saved));
    form.reset();
    render();
    showToast("⏳ Time capsule sealed for the future!");
  });

  render();
}

function initChooseAdventure() {
  const box = $("#adventure-box");
  if (!box) return;

  const renderNode = (nodeKey) => {
    const node = UNIVERSE_DATA.adventure[nodeKey];
    if (!node) return;

    if (node.ending) {
      box.innerHTML = `
        <div>
          <span class="mood-tag">${node.ending}</span>
          <p style="margin-top:12px">${node.text}</p>
        </div>
        <button class="btn btn-secondary" type="button" id="adv-restart" style="margin-top:16px">Play Another Path 🔄</button>
      `;
      $("#adv-restart", box).addEventListener("click", () => renderNode("start"));
      return;
    }

    box.innerHTML = `
      <div>
        <span class="mood-tag">Interactive Story</span>
        <p style="margin-top:12px">${node.text}</p>
      </div>
      <div class="choice-list">
        ${node.choices.map((c) => `<button class="choice-btn" type="button" data-next="${c.next}">${c.label}</button>`).join("")}
      </div>
    `;

    $$(".choice-btn", box).forEach((btn) => {
      btn.addEventListener("click", () => renderNode(btn.dataset.next));
    });
  };

  renderNode("start");
}

function initPersonalityQuiz() {
  const box = $("#quiz-box");
  if (!box) return;

  let qIdx = 0;
  const scores = { philosopher: 0, researcher: 0, dreamer: 0, cozy: 0 };

  const renderQuestion = () => {
    const questions = UNIVERSE_DATA.quiz.questions;
    if (qIdx >= questions.length) {
      const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      const res = UNIVERSE_DATA.quiz.results[winner];
      box.innerHTML = `
        <div>
          <span class="mood-tag">Your Result</span>
          <h3 style="font-family:var(--font-serif);margin:10px 0 8px">${res.emoji} ${res.title}</h3>
          <p style="color:var(--ink-muted)">${res.desc}</p>
        </div>
        <button class="btn btn-secondary" type="button" id="quiz-retry" style="margin-top:16px">Retake Quiz ✨</button>
      `;
      $("#quiz-retry", box).addEventListener("click", () => {
        qIdx = 0;
        Object.keys(scores).forEach((k) => (scores[k] = 0));
        renderQuestion();
      });
      return;
    }

    const q = questions[qIdx];
    box.innerHTML = `
      <div>
        <span class="mood-tag">Question ${qIdx + 1} / ${questions.length}</span>
        <h4 style="font-family:var(--font-serif);margin:10px 0">${q.q}</h4>
      </div>
      <div class="choice-list">
        ${q.options.map((opt) => `<button class="choice-btn" type="button" data-type="${opt.type}">${opt.text}</button>`).join("")}
      </div>
    `;

    $$(".choice-btn", box).forEach((btn) => {
      btn.addEventListener("click", () => {
        scores[btn.dataset.type]++;
        qIdx++;
        renderQuestion();
      });
    });
  };

  renderQuestion();
}

function initSecretRoom(showToast) {
  const trigger = $("#secret-key-btn");
  const modal = $("#project-modal");
  if (!trigger || !modal) return;

  let taps = 0;
  trigger.addEventListener("click", () => {
    taps++;
    if (taps < 3) {
      trigger.textContent = `🗝️ ${taps}/3`;
      showToast(`🗝️ Secret Constellation: ${taps}/3 stars aligned...`);
      return;
    }
    trigger.textContent = `🗝️ 3/3`;
    setTimeout(() => {
      taps = 0;
      trigger.textContent = `🗝️ 0/3`;
    }, 1200);
    $("#modal-badge").textContent = "🗝️ Secret Room Unlocked";
    $("#modal-title").textContent = "The VIP 1 AM Vault ✨";
    $("#modal-details").textContent =
      "You found the hidden room! Secret note: No matter how big the world gets or how many deadlines come your way, you will always have a permanent VIP corner here — zero formalities, endless support, and 'Jode j suishu' energy whenever life feels heavy. 💜";
    $("#modal-tags").innerHTML = `<span class="tag-pill">Easter Egg Found</span><span class="tag-pill">VIP Pass</span>`;
    modal.hidden = false;
  });
}
