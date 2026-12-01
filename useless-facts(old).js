"use strict";

class UselessFacts extends HTMLElement {

    static get observedAttributes() {
        return ["compact"];
    }

    connectedCallback() {
        const header = document.createElement("div");
        const heading = document.createElement("h2");
        const status = document.createElement("p");
        const fact = document.createElement("p");
        const description = document.createElement("p");
        const button = document.createElement("button");

        const facts = [
            "Octopuses have three hearts.",
            "Bananas are berries, but strawberries aren't.",
            "A day on Venus is longer than its year."
        ];
        let currentIndex = 0;

        heading.textContent = "Useless Facts";
        status.textContent = `FACT ${currentIndex + 1} of ${facts.length}`;
        fact.textContent = facts[currentIndex];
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
        
        button.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % facts.length;

            fact.textContent = facts[currentIndex];
            status.textContent = `Fact ${currentIndex + 1} of ${facts.length}`;
        });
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

compactButton.addEventListener("click", () => {
    factsComponent.toggleAttribute("compact");

    compactButton.textContent = factsComponent.hasAttribute("compact")
        ? "What's this?"
        : "I get it now!";
});