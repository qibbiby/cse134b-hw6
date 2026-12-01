"use strict";

class UselessFacts extends HTMLElement {

    static get observedAttributes() {
        return ["compact"];
    }

    connectedCallback() {
        if (this.querySelector(".facts-header")) {
            return;
        }

        const header = document.createElement("div");
        const heading = document.createElement("h2");
        const status = document.createElement("p");
        const fact = document.createElement("p");
        const description = document.createElement("p");
        const button = document.createElement("button");

        let currentIndex = 0;

        heading.textContent = "Useless Facts";
        status.textContent = "Ready";
        fact.textContent = "Click Next fact to get a random fact.";
        description.textContent = "A collection of random facts you probably didn't need to know.";
        button.textContent = "Next fact →";

        button.type = "button";
        status.setAttribute("role", "status");



        header.className = "facts-header";
        header.appendChild(heading);
        header.appendChild(status);

        this.appendChild(header);
        this.appendChild(fact);
        this.appendChild(description);
        this.appendChild(button);

        this.description = description;
        description.hidden = this.hasAttribute("compact");
        
        async function getFact() {
            fact.textContent = "Loading a random fact...";
            status.textContent = "Fact #..";
            button.disabled = true;
            try {
                const response = await fetch(
                    "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch fact.");
                }

                const data = await response.json();

                if (typeof data.text !== "string" || !data.text.trim()) {
                    throw new Error("Invalid fact received.");
                }

                currentIndex++;
                fact.textContent = data.text;
                status.textContent = `Fact #${currentIndex}`;

            } catch (error) {
                fact.textContent = "Unable to load a fact. Please try again.";
                status.textContent = "Error";
            }

            finally {
                button.disabled = false;
            }
        }

        button.addEventListener("click", getFact);
        getFact();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === "compact" && this.description) {
            this.description.hidden = this.hasAttribute("compact");
        }
    }
}

customElements.define("useless-facts",UselessFacts);

const factsComponent = document.querySelector("useless-facts");
const compactButton = document.querySelector("#toggle-compact");
compactButton.hidden = false;

const storageKey = "hw5-useless-facts-mode";

function updateCompactMode(compact) {
    factsComponent.toggleAttribute("compact", compact);

    compactButton.textContent = compact
        ? "What's this?"
        : "I get it now!";
}

let savedMode = null;

try {
    savedMode = localStorage.getItem(storageKey);
} catch (error) {
    // Use the default if storage is unavailable
}

if (savedMode === "compact") {
    updateCompactMode(true);
} else if (savedMode === "expanded") {
    updateCompactMode(false);
} else {
    updateCompactMode(true);
}

compactButton.addEventListener("click", () => {
    const compact = !factsComponent.hasAttribute("compact");

    updateCompactMode(compact);

    try {
        
        localStorage.setItem(
            storageKey,
            compact ? "compact" : "expanded"
        );
    } catch (error) {
        // The button still works if saving fails
    }
});