class GitHubRepos extends HTMLElement {
    static get observedAttributes() {
        return ["sort", "language"];
    }

    constructor() {
        super();
        this.repos = [];
        this.loaded = false;
        this.loading = false;
    }

    connectedCallback() {
        if (this.initialized) return;
        this.initialized = true;

        this.status = document.createElement("p");
        this.status.className = "github-status";
        this.status.setAttribute("role", "status");
        this.status.setAttribute("aria-live", "polite");

        this.repoList = document.createElement("div");
        this.repoList.className = "github-repo-list";

        this.refreshButton = document.createElement("button");
        this.refreshButton.type = "button";
        this.refreshButton.textContent = "Refresh repositories";

        this.refreshButton.addEventListener("click", () => {
            this.loadRepos();
        });

        this.replaceChildren(
            this.status,
            this.repoList,
            this.refreshButton
        );

        this.loadRepos();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue && this.loaded && !this.loading) {
            this.renderRepos();
        }
    }

    async loadRepos() {
        if (this.loading) return;

        this.loading = true;
        this.loaded = false;
        this.refreshButton.disabled = true;
        this.repoList.replaceChildren();

        this.status.textContent = "Loading repositories...";
        this.status.dataset.state = "loading";

        try {
            const username = this.getAttribute("username");
            const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Invalid API response");
            }

            this.repos = data.filter(repo =>
                repo &&
                typeof repo.name === "string" &&
                typeof repo.html_url === "string" &&
                typeof repo.updated_at === "string" &&
                !repo.fork
            );

            this.loaded = true;
            this.renderRepos();

        } catch (error) {
            console.error(error);

            this.status.textContent =
                "Unable to load repositories. Please try again.";

            this.status.dataset.state = "error";
            this.refreshButton.textContent = "Retry";

        } finally {
            this.loading = false;
            this.refreshButton.disabled = false;
        }
    }

    renderRepos() {
        const sort = this.getAttribute("sort") || "updated";
        const language = this.getAttribute("language") || "all";

        let repos = [...this.repos];

        if (language !== "all") {
            repos = repos.filter(repo => repo.language === language);
        }

        if (sort === "stars") {
            repos.sort((a, b) =>
                b.stargazers_count - a.stargazers_count
            );
        } else if (sort === "name") {
            repos.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        } else {
            repos.sort((a, b) =>
                new Date(b.updated_at) - new Date(a.updated_at)
            );
        }

        this.repoList.replaceChildren();

        repos.forEach(repo => {
            this.repoList.appendChild(this.createRepoCard(repo));
        });

        this.status.textContent = repos.length
            ? `Showing ${repos.length} repositories.`
            : "No repositories match the selected language.";

        this.status.dataset.state = "success";
        this.refreshButton.textContent = "Refresh repositories";
    }

    createRepoCard(repo) {
        const card = document.createElement("article");
        card.className = "github-repo-card";

        const title = document.createElement("h3");
        const link = document.createElement("a");

        link.textContent = repo.name;

        const url = new URL(repo.html_url);

        if (
            url.protocol === "https:" &&
            url.hostname === "github.com"
        ) {
            link.href = url.href;
        }

        title.appendChild(link);

        const description = document.createElement("p");
        description.textContent =
            repo.description || "No description provided.";

        const metadata = document.createElement("p");
        metadata.className = "github-repo-meta";

        metadata.textContent = [
            repo.language || "Unspecified language",
            `${repo.stargazers_count} stars`,
            `${repo.forks_count} forks`
        ].join(" • ");

        const updated = document.createElement("p");
        updated.className = "github-repo-updated";

        updated.textContent =
            `Updated: ${new Date(repo.updated_at).toLocaleDateString()}`;

        card.append(title, description, metadata, updated);

        return card;
    }
}

customElements.define("github-repos", GitHubRepos);


// External controls and preference persistence

const viewer = document.querySelector("github-repos");
const sortControl = document.querySelector("#repo-sort");
const languageControl = document.querySelector("#repo-language");
const controls = document.querySelector("#github-controls");

if (viewer && sortControl && languageControl && controls) {
    const storageKey = "github-repo-preferences";

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));

        if (saved) {
            if ([...sortControl.options].some(
                option => option.value === saved.sort
            )) {
                sortControl.value = saved.sort;
            }

            if ([...languageControl.options].some(
                option => option.value === saved.language
            )) {
                languageControl.value = saved.language;
            }
        }
    } catch (error) {
        console.warn("Unable to restore preferences", error);
    }

    function updatePreferences() {
        viewer.setAttribute("sort", sortControl.value);
        viewer.setAttribute("language", languageControl.value);

        try {
            localStorage.setItem(storageKey, JSON.stringify({
                sort: sortControl.value,
                language: languageControl.value
            }));
        } catch (error) {
            console.warn("Unable to save preferences", error);
        }
    }

    sortControl.addEventListener("change", updatePreferences);
    languageControl.addEventListener("change", updatePreferences);

    updatePreferences();
    controls.hidden = false;
}