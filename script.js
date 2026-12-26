const GITHUB_USER = "naticotionchen1234";

// Fallback data shown if GitHub API is rate-limited or offline
const FALLBACK_REPOS = [
  {
    name: "naticotionchen1234.github.io",
    description: "基于 GitHub Pages 搭建的个人静态主页，支持深浅色切换与仓库自动同步。",
    html_url: "https://github.com/naticotionchen1234/naticotionchen1234.github.io",
    language: "HTML / CSS",
    stargazers_count: 0,
    updated_at: "2026-12-26T00:00:00Z",
  },
  {
    name: "my-first-repo",
    description: "第一个 GitHub 代码仓库，包含清晰的目录结构、示例脚本与常用 Git 工作流指南。",
    html_url: "https://github.com/naticotionchen1234/my-first-repo",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-12-26T00:00:00Z",
  },
];

/* ==========================================================================
   Theme Switcher
   ========================================================================== */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-label");

  const saved = localStorage.getItem("site-theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    label.textContent = theme === "dark" ? "浅色" : "深色";
  };

  applyTheme(saved || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("site-theme", next);
  });
}

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   GitHub Repositories Loader
   ========================================================================== */
function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function renderRepos(repos) {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("repo-count");

  grid.innerHTML = "";
  countEl.textContent = String(repos.length);

  repos.forEach((repo) => {
    const card = document.createElement("a");
    card.className = "project-card";
    card.href = repo.html_url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const top = document.createElement("div");
    const header = document.createElement("div");
    header.className = "project-top";

    const title = document.createElement("h3");
    title.className = "project-name";
    title.textContent = repo.name;

    const arrow = document.createElement("span");
    arrow.className = "project-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    header.append(title, arrow);

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = repo.description || "暂无仓库描述，点击前往 GitHub 查看详情。";

    top.append(header, desc);

    const footer = document.createElement("div");
    footer.className = "project-footer";

    const lang = document.createElement("span");
    lang.className = "project-lang";
    const dot = document.createElement("span");
    dot.className = "lang-dot";
    lang.append(dot, document.createTextNode(repo.language || "Repository"));

    const meta = document.createElement("span");
    const updated = formatDate(repo.updated_at);
    meta.textContent = updated ? `更新于 ${updated}` : `★ ${repo.stargazers_count || 0}`;

    footer.append(lang, meta);
    card.append(top, footer);
    grid.append(card);
  });
}

async function loadRepositories() {
  const statusEl = document.getElementById("repo-status");
  statusEl.textContent = "正在从 GitHub 同步仓库列表…";

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`,
      { headers: { Accept: "application/vnd.github+json" } }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      renderRepos(FALLBACK_REPOS);
      statusEl.textContent = "已加载默认项目列表";
      return;
    }

    renderRepos(data);
    statusEl.textContent = `已实时同步 ${data.length} 个公开仓库`;
  } catch (_err) {
    renderRepos(FALLBACK_REPOS);
    statusEl.textContent = "已展示本地预置项目列表（稍后可点击刷新）";
  }
}

/* ==========================================================================
   Scroll Reveal
   ========================================================================== */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMobileMenu();
  initReveal();
  loadRepositories();

  const refreshBtn = document.getElementById("refresh-repos");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", loadRepositories);
  }
});
