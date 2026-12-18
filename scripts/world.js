import { KHUSHBOO_DATA, UNIVERSE_DATA } from "../data/khushboo_data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function initWorld(showToast) {
  initVisitSpotlight();
  initLittleThings();
  initMoodboard(showToast);
  initMagazineFlipbook();
  initBucketList(showToast);
  initDreamLife();
  initFutureMe(showToast);
  initDayInLife();
  initUniverseMap();
}

function initVisitSpotlight() {
  const box = $("#visit-spotlight");
  if (!box) return;
  const pick = KHUSHBOO_DATA.memories[Math.floor(Math.random() * KHUSHBOO_DATA.memories.length)];
  box.innerHTML = `
    <img src="${pick.pose}" alt="${pick.title}" />
    <div class="visit-spotlight-meta">
      <small>✨ Random Memory of This Visit</small>
      <strong>${pick.emoji} ${pick.title}</strong>
      <span>${pick.caption}</span>
    </div>
  `;
}

function initLittleThings() {
  const favGrid = $("#favorites-bento");
  const factsList = $("#facts-list");
  if (!favGrid || !factsList) return;

  favGrid.innerHTML = UNIVERSE_DATA.littleThings.favorites
    .map(
      (f) => `
      <div class="fav-card">
        <span class="fav-icon">${f.icon}</span>
        <small>${f.label}</small>
        <p>${f.value}</p>
      </div>`
    )
    .join("");

  factsList.innerHTML = UNIVERSE_DATA.littleThings.funFacts
    .map((fact) => `<li>${fact}</li>`)
    .join("");
}

function initMoodboard(showToast) {
  const paletteEl = $("#palette-strip");
  const gridEl = $("#moodboard-grid");
  if (!paletteEl || !gridEl) return;

  paletteEl.innerHTML = UNIVERSE_DATA.moodboard.palette
    .map(
      (c) => `
      <button class="swatch-chip" type="button" data-hex="${c.hex}" title="Copy ${c.hex}">
        <span class="swatch-dot" style="background:${c.hex}"></span>
        <span>${c.name}</span>
        <small>${c.hex}</small>
      </button>`
    )
    .join("");

  $$(".swatch-chip", paletteEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      navigator.clipboard?.writeText(btn.dataset.hex);
      showToast(`🎨 Copied ${btn.dataset.hex} to clipboard!`);
    });
  });

  gridEl.innerHTML = UNIVERSE_DATA.moodboard.tiles
    .map(
      (t) => `
      <article class="mood-tile">
        <img src="${t.img}" alt="${t.title}" />
        <span class="mood-tag">${t.tag}</span>
        <h3>${t.title}</h3>
        <p>${t.note}</p>
      </article>`
    )
    .join("");
}

function initMagazineFlipbook() {
  const card = $("#flipbook-card");
  const prevBtn = $("#mag-prev");
  const nextBtn = $("#mag-next");
  const indicator = $("#mag-indicator");
  if (!card || !prevBtn || !nextBtn) return;

  let pageIdx = 0;
  const pages = UNIVERSE_DATA.magazine;

  const renderPage = () => {
    const p = pages[pageIdx];
    let inner = "";

    if (p.type === "cover" || p.type === "backcover") {
      inner = `
        <div class="mag-body">
          <div>
            <span class="mood-tag">${p.kicker}</span>
            <h3 class="mag-title">${p.title}</h3>
            <p>${p.subtitle}</p>
            <p class="mag-quote">${p.callout}</p>
          </div>
          <img src="${p.img}" alt="${p.title}" class="mag-img" />
        </div>`;
    } else if (p.type === "interview") {
      inner = `
        <div class="mag-body">
          <div>
            <span class="mood-tag">${p.kicker}</span>
            <h3 class="mag-title">${p.title}</h3>
            <div class="mag-qa">
              ${p.qa.map((item) => `<div class="mag-qa-item"><strong>${item.q}</strong><br/>${item.a}</div>`).join("")}
            </div>
          </div>
          <img src="${p.img}" alt="${p.title}" class="mag-img" />
        </div>`;
    } else if (p.type === "spread") {
      inner = `
        <div class="mag-body">
          <div>
            <span class="mood-tag">${p.kicker}</span>
            <h3 class="mag-title">${p.title}</h3>
            <ul class="mag-list">${p.items.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>
          <img src="${p.img}" alt="${p.title}" class="mag-img" />
        </div>`;
    } else {
      inner = `
        <div class="mag-body">
          <div>
            <span class="mood-tag">${p.kicker}</span>
            <h3 class="mag-title">${p.title}</h3>
            <p>${p.body}</p>
            <blockquote class="mag-quote">${p.quote}</blockquote>
          </div>
          <img src="${p.img}" alt="${p.title}" class="mag-img" />
        </div>`;
    }

    card.innerHTML = `
      <div class="mag-top">
        <span>KHUSHBOO MAGAZINE • VOL. 01</span>
        <span>PAGE ${p.pageNum} / 0${pages.length}</span>
      </div>
      ${inner}
    `;
    indicator.textContent = `Page ${pageIdx + 1} of ${pages.length}`;
  };

  const turn = (dir) => {
    const next = pageIdx + dir;
    if (next < 0 || next >= pages.length) return;
    card.classList.add(dir > 0 ? "turning-next" : "turning-prev");
    setTimeout(() => {
      pageIdx = next;
      renderPage();
      card.classList.remove("turning-next", "turning-prev");
    }, 220);
  };

  prevBtn.addEventListener("click", () => turn(-1));
  nextBtn.addEventListener("click", () => turn(1));
  renderPage();
}

function initBucketList(showToast) {
  const grid = $("#bucket-grid");
  const fill = $("#bucket-fill");
  const label = $("#bucket-progress-label");
  if (!grid) return;

  const saved = JSON.parse(localStorage.getItem("khushboo_bucket") || "null");
  const items = saved || UNIVERSE_DATA.bucketList.map((x) => ({ ...x }));

  const render = () => {
    const doneCount = items.filter((x) => x.done).length;
    const pct = Math.round((doneCount / items.length) * 100);
    fill.style.width = `${pct}%`;
    label.textContent = `${doneCount} of ${items.length} dreams checked (${pct}%)`;

    grid.innerHTML = items
      .map(
        (item, idx) => `
        <button class="bucket-item ${item.done ? "done" : ""}" type="button" data-idx="${idx}">
          <span>${item.done ? "✅" : "⬜"}</span>
          <div>
            <small style="color:var(--rose);font-weight:700;display:block;font-size:0.72rem">${item.category}</small>
            <span>${item.text}</span>
          </div>
        </button>`
      )
      .join("");

    $$(".bucket-item", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        items[i].done = !items[i].done;
        localStorage.setItem("khushboo_bucket", JSON.stringify(items));
        if (items[i].done) showToast("🌟 Dream checked off! So proud of you!");
        render();
      });
    });
  };
  render();
}

function initDreamLife() {
  const tabs = $("#dream-tabs");
  const panel = $("#dream-panel");
  if (!tabs || !panel) return;

  const renderPanel = (id) => {
    const d = UNIVERSE_DATA.dreamLife.find((x) => x.id === id) || UNIVERSE_DATA.dreamLife[0];
    panel.innerHTML = `
      <img src="${d.img}" alt="${d.title}" />
      <div>
        <span class="mood-tag">Dream Life Simulator</span>
        <h3 style="font-family:var(--font-serif);margin:6px 0 12px;font-size:1.5rem">${d.title}</h3>
        <ul class="mag-list">
          ${d.highlights.map((h) => `<li>✨ ${h}</li>`).join("")}
        </ul>
      </div>
    `;
  };

  tabs.innerHTML = UNIVERSE_DATA.dreamLife
    .map((d, i) => `<button class="filter-chip ${i === 0 ? "active" : ""}" data-dream="${d.id}">${d.tab}</button>`)
    .join("");

  $$(".filter-chip", tabs).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-chip", tabs).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPanel(btn.dataset.dream);
    });
  });

  renderPanel(UNIVERSE_DATA.dreamLife[0].id);
}

function initFutureMe(showToast) {
  const box = $("#future-me-box");
  if (!box) return;

  const savedGoals = JSON.parse(localStorage.getItem("khushboo_future_goals") || "null");
  const goals = savedGoals || [...UNIVERSE_DATA.futureMe.goals];

  const render = () => {
    box.innerHTML = `
      <span class="mood-tag">Letter to 2029</span>
      <h3 style="font-family:var(--font-serif);margin:8px 0">${UNIVERSE_DATA.futureMe.letterTitle}</h3>
      <p style="color:var(--ink-muted);margin-bottom:18px">${UNIVERSE_DATA.futureMe.letterBody}</p>
      <h4 style="margin:0 0 10px">🎯 Future Milestones</h4>
      <ul class="mag-list" style="margin-bottom:16px">
        ${goals.map((g) => `<li>🌱 ${g}</li>`).join("")}
      </ul>
      <form id="future-goal-form" style="display:flex;gap:10px;flex-wrap:wrap">
        <input id="new-future-goal" type="text" placeholder="Add a new goal for Future Khushboo..." maxlength="90" style="flex:1;min-width:200px;padding:10px 14px;border-radius:12px;border:1px solid var(--border);background:var(--bg);color:var(--ink)" />
        <button type="submit" class="btn btn-primary">Add Goal ✨</button>
      </form>
    `;

    $("#future-goal-form", box).addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#new-future-goal", box).value.trim();
      if (!val) return;
      goals.push(val);
      localStorage.setItem("khushboo_future_goals", JSON.stringify(goals));
      showToast("🌱 Goal added to Future Me!");
      render();
    });
  };
  render();
}

function initDayInLife() {
  const strip = $("#timeline-strip");
  const detail = $("#timeline-detail");
  if (!strip || !detail) return;

  const items = UNIVERSE_DATA.dayInLife;
  const select = (idx) => {
    $$(".timeline-node", strip).forEach((n, i) => n.classList.toggle("active", i === idx));
    const item = items[idx];
    detail.innerHTML = `
      <strong>${item.emoji} ${item.time} — ${item.title}</strong>
      <p style="margin:6px 0 0;color:var(--ink-muted)">${item.desc}</p>
    `;
  };

  strip.innerHTML = items
    .map(
      (item, idx) => `
      <button class="timeline-node ${idx === 0 ? "active" : ""}" type="button" data-tidx="${idx}">
        <div style="font-size:1.5rem">${item.emoji}</div>
        <strong style="display:block;font-size:0.82rem;margin-top:4px">${item.time}</strong>
      </button>`
    )
    .join("");

  $$(".timeline-node", strip).forEach((btn) => {
    btn.addEventListener("click", () => select(Number(btn.dataset.tidx)));
  });
  select(0);
}

function initUniverseMap() {
  const box = $("#universe-map-box");
  const info = $("#map-info-card");
  if (!box || !info) return;

  const pins = UNIVERSE_DATA.universeMap;
  box.innerHTML = `<div class="map-grid-lines"></div>` + pins
    .map(
      (p, i) => `
      <button class="map-pin ${i === 0 ? "active" : ""}" type="button" data-pin="${p.id}" style="left:${p.x}%;top:${p.y}%">
        ${p.emoji} ${p.name}
      </button>`
    )
    .join("");

  const showPin = (id) => {
    const p = pins.find((x) => x.id === id) || pins[0];
    $$(".map-pin", box).forEach((el) => el.classList.toggle("active", el.dataset.pin === p.id));
    info.innerHTML = `
      <span class="mood-tag">${p.tag}</span>
      <h4 style="font-family:var(--font-serif);margin:6px 0 4px;font-size:1.2rem">${p.emoji} ${p.name}</h4>
      <p style="margin:0;color:var(--ink-muted)">${p.desc}</p>
    `;
  };

  $$(".map-pin", box).forEach((btn) => {
    btn.addEventListener("click", () => showPin(btn.dataset.pin));
  });
  showPin(pins[0].id);
}
