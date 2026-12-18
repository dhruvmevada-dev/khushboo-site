import { PROFESSIONAL_DATA } from "../data/khushboo_data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

document.addEventListener("DOMContentLoaded", () => {
  initProTheme();
  initProMobileNav();
  initHeroMetricsAndAbout();
  initProProjects();
  initProSkills();
  initProExperienceAndEdu();
  initProContact();
});

function initProMobileNav() {
  const btn = $("#pro-mobile-menu-btn");
  const links = $("#pro-links");
  if (!btn || !links) return;
  btn.addEventListener("click", () => links.classList.toggle("open"));
  $$("a", links).forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
}

function initProTheme() {
  const saved = localStorage.getItem("khushboo_pro_theme") || "light";
  const apply = (t) => {
    document.documentElement.setAttribute("data-pro-theme", t);
    $("#pro-theme-btn").textContent = t === "dark" ? "☀️ Light" : "🌙 Dark";
  };
  apply(saved);

  $("#pro-theme-btn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-pro-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("khushboo_pro_theme", next);
    apply(next);
  });
}

function initHeroMetricsAndAbout() {
  const metricsEl = $("#pro-metrics-bar");
  if (metricsEl) {
    metricsEl.innerHTML = PROFESSIONAL_DATA.profile.metrics
      .map(
        (m) => `
        <div class="pro-metric-card">
          <strong>${m.value}</strong>
          <span>${m.label}</span>
        </div>`
      )
      .join("");
  }

  const narrativeEl = $("#pro-narrative-card");
  if (narrativeEl) {
    narrativeEl.innerHTML = PROFESSIONAL_DATA.profile.researchPhilosophy
      .map((p) => `<p>${p}</p>`)
      .join("");
  }

  const pillarsEl = $("#pro-pillars-grid");
  if (pillarsEl) {
    pillarsEl.innerHTML = PROFESSIONAL_DATA.profile.pillars
      .map(
        (pl) => `
        <article class="pro-pillar-card">
          <h3>${pl.title}</h3>
          <p>${pl.desc}</p>
        </article>`
      )
      .join("");
  }
}

function initProProjects() {
  const filtersEl = $("#pro-filters");
  const gridEl = $("#pro-grid");
  const modal = $("#pro-modal-backdrop");

  filtersEl.innerHTML = PROFESSIONAL_DATA.filters
    .map((f, i) => `<button class="pro-chip ${i === 0 ? "active" : ""}" data-filter="${f}">${f}</button>`)
    .join("");

  const render = (cat) => {
    const items =
      cat === "All"
        ? PROFESSIONAL_DATA.projects
        : PROFESSIONAL_DATA.projects.filter((x) => x.category === cat);

    gridEl.innerHTML = items
      .map(
        (item) => `
        <article class="pro-card">
          <div>
            <span class="pro-kicker">${item.badge} • ${item.year}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            <ul class="pro-proj-highlights">
              ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>
          <div>
            <div class="pro-tags">
              ${item.tags.map((t) => `<span class="pro-tag">${t}</span>`).join("")}
            </div>
            <button class="pro-btn-secondary" type="button" data-open="${item.id}">View Architecture &amp; Details →</button>
          </div>
        </article>`
      )
      .join("");

    $$("[data-open]", gridEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = PROFESSIONAL_DATA.projects.find((x) => x.id === btn.dataset.open);
        if (!item) return;
        $("#pro-modal-badge").textContent = `${item.badge} • ${item.year}`;
        $("#pro-modal-title").textContent = item.title;
        $("#pro-modal-body").textContent = item.details;
        $("#pro-modal-tags").innerHTML = item.tags.map((t) => `<span class="pro-tag">${t}</span>`).join("");
        modal.hidden = false;
      });
    });
  };

  $$(".pro-chip", filtersEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".pro-chip", filtersEl).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  $("#pro-modal-close").addEventListener("click", () => (modal.hidden = true));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  render("All");
}

function initProSkills() {
  $("#pro-skills-grid").innerHTML = PROFESSIONAL_DATA.skillGroups
    .map(
      (grp) => `
      <div class="pro-skill-row">
        <h3>${grp.title}</h3>
        <div class="pro-tags">
          ${grp.items.map((item) => `<span class="pro-tag">${item}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");
}

function initProExperienceAndEdu() {
  const expEl = $("#pro-experience-list");
  if (expEl) {
    expEl.innerHTML = PROFESSIONAL_DATA.experience
      .map(
        (e) => `
        <article class="pro-exp-item">
          <small>${e.period} • ${e.org}</small>
          <h3>${e.role}</h3>
          <ul class="pro-exp-list">
            ${e.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  const eduEl = $("#pro-education-list");
  if (eduEl) {
    eduEl.innerHTML = PROFESSIONAL_DATA.education
      .map(
        (ed) => `
        <article class="pro-exp-item">
          <small>${ed.period} • ${ed.score}</small>
          <h3>${ed.degree}</h3>
          <p>${ed.school}</p>
        </article>`
      )
      .join("");
  }
}

function initProContact() {
  const form = $("#pro-contact-form");
  const status = $("#pro-contact-status");
  const submitBtn = $("#pro-submit-btn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#pro-sender-name").value.trim();
    const email = $("#pro-sender-email").value.trim();
    const message = $("#pro-sender-msg").value.trim();
    if (!name || !email || !message) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    status.textContent = "";

    try {
      const res = await fetch("https://formsubmit.co/ajax/khushboomistry003@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`
        })
      });

      if (res.ok) {
        status.textContent = "Message sent to Khushboo (khushboomistry003@gmail.com)!";
        form.reset();
      } else {
        throw new Error("FormSubmit fallback");
      }
    } catch {
      const mailtoUrl = `mailto:khushboomistry003@gmail.com?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      status.textContent = "Opening your email app to send directly to khushboomistry003@gmail.com.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message to Khushboo";
    }
  });
}
