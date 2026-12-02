import { projects } from "./projects.js";
/* ---------- Menu mobile ---------- */
function initMenu() {
    const button = document.querySelector("#menu-toggle");
    const menu = document.querySelector("#menu");
    if (!button || !menu)
        return;
    const setOpen = (open) => {
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
        menu.classList.toggle("hidden", !open);
        menu.classList.toggle("flex", open);
    };
    button.addEventListener("click", () => {
        setOpen(button.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape")
            setOpen(false);
    });
}
/* ---------- Lien de navigation actif ---------- */
function initActiveLink() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav]").forEach((link) => {
        const target = link.getAttribute("href");
        if (target === current)
            link.setAttribute("aria-current", "page");
    });
}
/* ---------- Année du pied de page ---------- */
function initYear() {
    const year = document.querySelector("#year");
    if (year)
        year.textContent = String(new Date().getFullYear());
}
/* ---------- Page Portfolio : cartes et filtres ---------- */
function createCard(project) {
    const card = document.createElement("article");
    card.className =
        "flex flex-col rounded-lg border border-ink/15 bg-white p-6 transition-colors hover:border-cobalt";
    const title = document.createElement("h3");
    title.className = "font-display text-xl font-bold";
    title.textContent = project.title;
    const description = document.createElement("p");
    description.className = "mt-3 flex-1 text-ink/75";
    description.textContent = project.description;
    const tags = document.createElement("ul");
    tags.className = "mt-5 flex flex-wrap gap-2";
    project.tags.forEach((name) => {
        const item = document.createElement("li");
        item.className = "tag";
        item.textContent = name;
        tags.append(item);
    });
    card.append(title, description, tags);
    if (project.url) {
        const link = document.createElement("a");
        link.href = project.url;
        link.className = "mt-5 font-medium text-cobalt underline underline-offset-4";
        link.textContent = "Voir le projet";
        card.append(link);
    }
    return card;
}
function initPortfolio() {
    const grid = document.querySelector("#projects-grid");
    const filters = document.querySelector("#project-filters");
    if (!grid || !filters)
        return;
    let activeTag = "Tous";
    const render = () => {
        const visible = activeTag === "Tous"
            ? projects
            : projects.filter((project) => project.tags.includes(activeTag));
        grid.replaceChildren(...visible.map(createCard));
    };
    const renderFilters = () => {
        const names = ["Tous", ...new Set(projects.flatMap((project) => project.tags))];
        filters.replaceChildren(...names.map((name) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = name;
            button.setAttribute("aria-pressed", String(name === activeTag));
            button.className =
                "rounded-full border border-ink/20 px-4 py-2 text-sm font-medium transition-colors " +
                    "hover:border-cobalt aria-pressed:border-cobalt aria-pressed:bg-cobalt aria-pressed:text-white";
            button.addEventListener("click", () => {
                activeTag = name;
                renderFilters();
                render();
            });
            return button;
        }));
    };
    renderFilters();
    render();
}
/* ---------- Démarrage ---------- */
initMenu();
initActiveLink();
initYear();
initPortfolio();
