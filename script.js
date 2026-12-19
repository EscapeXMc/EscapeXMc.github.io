/* EscapeXMc portfolio - renders project cards and toolbox chips */

const projects = [
  {
    name: "isolate-client",
    repo: "https://github.com/EscapeXMc/isolate-client",
    desc: "Free Minecraft launcher with a website download resolver and seamless client auto-updates.",
    tags: ["Launcher", "Web"],
    icon: `download`
  },
  {
    name: "IsolateClientMod",
    repo: "https://github.com/EscapeXMc/IsolateClientMod",
    desc: "Fabric mod for Minecraft 1.21.11 that plugs straight into Isolate Client releases.",
    tags: ["Java", "Fabric"],
    icon: `cube`
  },
  {
    name: "Overencumbered",
    repo: "https://github.com/EscapeXMc/Overencumbered",
    desc: "Survival mod adding inventory weight and encumbrance, so what you carry matters.",
    tags: ["Java", "Minecraft"],
    icon: `weight`
  },
  {
    name: "lixcloud",
    repo: "https://github.com/EscapeXMc/lixcloud",
    desc: "Web frontend and interface for the LixCloud platform.",
    tags: ["Web"],
    icon: `cloud`
  },
  {
    name: "isolate-tickets-bot",
    repo: null,
    desc: "Private Discord bot (JavaScript) that runs support tickets and moderation for the Isolate server.",
    tags: ["Private"],
    icon: `chat`,
    private: true
  }
];

const toolbox = ["Java", "JavaScript", "TypeScript", "HTML", "CSS", "Node.js", "React", "Gradle", "Git", "GitHub", "Linux", "Discord"];

const icons = {
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v14M7 17l5 5 5-5M12 14V3"/></svg>`,
  cube: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3z"/><path d="M12 12l8.5-4.7M12 12v9.5M12 12 3.5 7.3"/></svg>`,
  weight: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>`,
  cloud: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
  chat: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
};

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  projects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "card glass" + (project.private ? " card--wide" : "");

    if (project.repo) {
      const link = document.createElement("a");
      link.className = "card__link";
      link.href = project.repo;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `${project.name} - view repository on GitHub`);
      link.innerHTML = `
        <div class="icon">${icons[project.icon]}</div>
        <h3 class="card__title">${escapeHtml(project.name)}</h3>
        <p class="card__desc">${escapeHtml(project.desc)}</p>
        <div class="tags">${project.tags.map(t => `<span class="tag${t === "Private" ? " tag--private" : ""}">${escapeHtml(t)}</span>`).join("")}</div>
      `;
      article.appendChild(link);
    } else {
      article.innerHTML = `
        <div class="icon">${icons[project.icon]}</div>
        <h3 class="card__title">${escapeHtml(project.name)}</h3>
        <p class="card__desc">${escapeHtml(project.desc)}</p>
        <div class="tags"><span class="tag tag--private">Private</span></div>
      `;
    }
    grid.appendChild(article);
  });
}

function renderToolbox() {
  const chips = document.getElementById("toolbox-chips");
  chips.innerHTML = toolbox.map(t => `<span class="chip">${escapeHtml(t)}</span>`).join("");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderToolbox();
});
