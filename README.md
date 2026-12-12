# cse134b-hw6

## Portfolio Walkthrough

### Q1. Visitor Task and Design Decisions

Main purpose of my portfolio website is to help visitors understand my background, explore my projects, and learn more about my interests.

A visitor can browse my projects, view my running race results, explore photography, and access my contact information.

I used a shared Eleventy layout to keep navigation, the footer, and styling consistent across pages. This also makes future maintenance easier because shared elements only need to be updated once.

For the Running page, I used a JSON data source and a reusable Nunjucks template to generate individual race detail pages. This separates content from presentation and allows new races to be added without modifying the templates.

For the Projects page, I implemented a GitHub repository viewer that retrieves public repository information from the GitHub REST API. This allows visitors to discover my work without requiring me to manually maintain a list of every repository.

###Q2. Deployed Website and Testing Evidence

Deployed website : https://real-finalo.netlify.app/
The deployed website was tested using the following scenarios:

1. Successful API request: The GitHub repository viewer retrieves public repositories and displays their names, descriptions, programming languages, stars, and forks.

2. API failure: I blocked the GitHub API request using browser developer tools. The component displayed an error message instead of breaking the page.

3. Recovery: After removing the request block, I selected Retry. The repository list loaded successfully without reloading the page.

4. Loading state: I used network throttling to verify that the loading message appeared while the request was pending.

5. JavaScript disabled: The main portfolio content and direct GitHub profile link remained accessible, although the dynamic repository viewer was unavailable.

6. Responsive layout: I checked the portfolio on a narrow viewport to ensure that the repository cards and navigation remained usable.

Deployed Website : https://real-finalo.netlify.app/

The relevant implementation is in src/github-repos.js. The component handles the API request, checks for unsuccessful responses, updates the interface, and provides a retry mechanism. Its fallback content is included in the original HTML inside the <github-repos> element, so visitors still have a useful GitHub link when JavaScript is unavailable.

API failure screen: cse134b-hw6/screenshots/failure.png
Successful recovery: cse134b-hw6/screenshots/success.png

### Q3. Progressive Enhancement

I used progressive enhancement to ensure that the portfolio remains useful even when JavaScript is unavailable.

The main portfolio pages are generated as static HTML by Eleventy. This means visitors can still read the content, navigate between pages, view race results, and access my GitHub profile without JavaScript.

The GitHub repository viewer provides additional functionality through client-side JavaScript. If JavaScript is disabled, the dynamic repository list cannot load, but a direct link to my GitHub profile remains available.

This approach ensures that the interactive component enhances the website rather than becoming a requirement for accessing its essential content.

### Q4. Handling an Unavailable API

The GitHub repository viewer depends on an external API, so it cannot assume that every request will succeed.

To handle this, the component checks the HTTP response before attempting to process the returned JSON. If the request fails, it displays an understandable error message and provides a Retry button.

The visitor can retry the request after the service becomes available again without reloading the entire page.

I tested this behavior by blocking the GitHub API request in browser developer tools, confirming that the error message appeared, removing the block, and using Retry to restore the repository list.

This makes the component more resilient to network problems and external service failures.


### Development and Installation

**Technology used:**

- HTML
- CSS
- JavaScript
- Eleventy
- Nunjucks
- JSON
- GitHub REST API

**Node.js version tested:** `v22.20.0`

To install the project dependencies:

```bash
npm install
```

To build the static website:

```bash
npm run build
```

The generated website is placed in:

```text
_site/
```

To start the local development server:

```bash
npm run start
```

The local website can then be accessed at:

```text
http://localhost:8080
```

### Rebuild Verification

The project uses Eleventy to generate the website from its source files.

**Shared layout verification**

1. Modify a shared element, such as the navigation or footer in `src/_includes/`.
2. Run `npm run build`.
3. Check the generated pages in `_site/`.
4. Confirm that the shared change appears on all affected pages.

**Running collection verification**

1. Add a new race entry to `src/_data/races.json`.
2. Run `npm run build`.
3. Open the generated Running collection index.
4. Confirm that the new race appears in the collection.
5. Open the new race's individual detail page.
6. Confirm that the correct information is displayed without modifying the Nunjucks templates.

**Deployment verification**

After building and deploying the website, I checked that the homepage, Projects page, Running collection, individual race pages, images, and GitHub repository viewer were accessible through the deployed website.

### Project Structure

```text
cse134b-hw6/
├── src/
│   ├── _data/
│   │   └── races.json
│   ├── _includes/
│   │   ├── header.njk
│   │   ├── footer.njk
│   │   └── layout.njk
│   ├── assets/
│   ├── index.njk
│   ├── projects.njk
│   ├── photography.njk
│   ├── running.njk
│   ├── race-detail.njk
│   ├── contact.njk
│   ├── experiments.njk
│   ├── form-with-js.njk
│   ├── portfolio.css
│   ├── theme.js
│   ├── form.js
│   ├── useless-facts.js
│   └── github-repos.js
├── screenshots/
│   ├── success.png
│   ├── failure.png
├── eleventy.config.js
├── package.json
├── package-lock.json
├── .gitignore
├── links.txt
└── README.md