const apps = new Map([
  [
    "colonist-extension",
    {
      title: "Colonist Resource Tracker",
      category: "Browser extension · Game tools",
      description: "A Chromium extension that tracks players' resource inventories from Colonist game chat.",
      icon: "◉",
      repositoryVisibility: "Public",
      url: "https://github.com/1702233/Colonist-chrome-extension"
    }
  ],
  [
    "ok-care",
    {
      title: "OK-care",
      category: "Healthcare · Web",
      description: "An Angular platform for registering operations, managing schedules, tracking profiles, and validating competencies.",
      icon: "✚",
      repositoryVisibility: "Public",
      url: "https://github.com/1702233/OK-care"
    }
  ],
  [
    "ptw",
    {
      title: "PTW Steam Client",
      category: "Desktop · Hardware",
      description: "A conceptual Python desktop application that interacts with the Steam platform, demonstrating API usage, GUI design and interacts with a raspberry pi for hardware integration.",
      icon: "▦",
      repositoryVisibility: "Public",
      url: "https://github.com/1702233/PTW"
    }
  ],
  [
    "tosad-define",
    {
      title: "TOSAD Define",
      category: "Java · Oracle",
      description: "A Java tool for defining business rules and database targets, with an Oracle-backed data layer.",
      icon: "✎",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/TOSAD-Define"
    }
  ],
  [
    "tosad-transform",
    {
      title: "TOSAD Transform",
      category: "Java · Code generation",
      description: "A companion tool that transforms business rules into generated code for different target systems.",
      icon: "⇄",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/TOSAD-Transform"
    }
  ],
  [
    "ipass",
    {
      title: "Ipass",
      category: "Full-stack · PostgreSQL",
      description: "Propedeuse project, A PostgreSQL-backed app for managing users, locations, and items, with authentication and web services.",
      icon: "▤",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/Ipass"
    }
  ],
  [
    "dpp4",
    {
      title: "DPp4",
      category: "Java · Persistence",
      description: "A Java persistence project modeling travelers and OV-chipkaart data with Oracle.",
      icon: "▦",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/DPp4"
    }
  ],
  [
    "groeps-project",
    {
      title: "GroepsProjectNew",
      category: "Student project · CSV",
      description: "A student information app with login, class, and classmate features, backed by CSV data.",
      icon: "◎",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/GroepsProjectNew"
    }
  ],
  [
    "csn-project",
    {
      title: "Alarm Monitor",
      category: "Networking · Java",
      description: "A socket-based client and server experiment that receives alarm events and writes timestamps to a server log.",
      icon: "◉",
      repositoryVisibility: "Public",
      url: "https://github.com/1702233/CSNproject"
    }
  ],
  [
    "ethicsinc-client",
    {
      title: "EthicsInc Client",
      category: "Vue · Web app",
      description: "A vuebased webapp for EthicsInc, a platform for ethical decision-making and collaboration.",
      icon: "↗",
      repositoryVisibility: "Private",
      url: "https://github.com/1702233/ethicsinc_client"
    }
  ]
]);

const webApps = [
  {
    title: "Rise and Set",
    category: "Daylight · 14-day forecast",
    description: "Search any location to see local sunrise and sunset times, with a background that shifts from warm daytime orange to nighttime blue.",
    icon: "☼",
    url: "https://1702233.github.io/rise-and-set/",
    repositoryUrl: "https://github.com/1702233/rise-and-set"
  },
  {
    title: "Stargazer",
    category: "Stargazing · 14-night forecast",
    description: "Search any location for a 14-night sky forecast, with 1–100 scores based on cloud cover and astronomical darkness.",
    icon: "✳",
    url: "https://1702233.github.io/stargazer/",
    repositoryUrl: "https://github.com/1702233/stargazer"
  }
];

const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-button");
const webAppGrid = document.querySelector("#web-app-grid");

function createProjectCard(app, index) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.visibility = app.repositoryVisibility;

  const topline = document.createElement("div");
  topline.className = "project-topline";

  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = app.icon;

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const metadata = document.createElement("div");
  metadata.className = "project-meta";

  const visibility = document.createElement("span");
  visibility.className = "project-visibility";
  visibility.dataset.visibility = app.repositoryVisibility;
  visibility.textContent = `${app.repositoryVisibility} repository`;

  const category = document.createElement("p");
  category.className = "project-category";
  category.textContent = app.category;

  const title = document.createElement("h3");
  title.textContent = app.title;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = app.description;

  const link = document.createElement("a");
  link.className = "project-link";
  link.textContent = app.url ? "Open project ↗" : "Add a URL in app.js";
  if (app.url) {
    link.href = app.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => event.preventDefault());
  }

  metadata.append(number, visibility);
  topline.append(icon, metadata);
  card.append(topline, category, title, description, link);
  return card;
}

function createWebAppCard(app) {
  const card = document.createElement("article");
  card.className = "project-card webapp-card";

  const topline = document.createElement("div");
  topline.className = "project-topline";

  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = app.icon;

  const type = document.createElement("span");
  type.className = "webapp-type";
  type.textContent = "Web app";

  const category = document.createElement("p");
  category.className = "project-category";
  category.textContent = app.category;

  const title = document.createElement("h3");
  title.textContent = app.title;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = app.description;

  const links = document.createElement("div");
  links.className = "webapp-links";

  const appLink = document.createElement("a");
  appLink.className = "project-link";
  appLink.href = app.url;
  appLink.target = "_blank";
  appLink.rel = "noopener noreferrer";
  appLink.textContent = "Open app ↗";

  const sourceLink = document.createElement("a");
  sourceLink.className = "webapp-source-link";
  sourceLink.href = app.repositoryUrl;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = "View source ↗";

  links.append(appLink, sourceLink);
  topline.append(icon, type);
  card.append(topline, category, title, description, links);
  return card;
}

for (const app of webApps) {
  webAppGrid.append(createWebAppCard(app));
}

for (const [index, app] of Array.from(apps.values()).entries()) {
  projectGrid.append(createProjectCard(app, index));
}

function updateProjectCount(visibleCount) {
  projectCount.textContent = `${visibleCount} project${visibleCount === 1 ? "" : "s"} in the collection`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    let visibleCount = 0;
    for (const card of projectGrid.querySelectorAll(".project-card")) {
      const isVisible = filter === "All" || card.dataset.visibility === filter;
      card.classList.toggle("is-hidden", !isVisible);
      if (isVisible) visibleCount += 1;
    }

    updateProjectCount(visibleCount);
  });
});

updateProjectCount(apps.size);
