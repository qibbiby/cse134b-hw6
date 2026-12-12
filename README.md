# cse134b-hw6

## Overview

This project is my final portfolio website for CSE 134B. The website uses Eleventy to generate static pages with shared layouts and a collection of running race results. It also includes a Web Component that retrieves live repository information from the GitHub REST API.

**Repository:** https://github.com/qibbiby/cse134b-hw6

**Deployed website:** https://real-finalo.netlify.app/

## Build and Preview Instructions

### Technologies Used

- HTML
- CSS
- JavaScript
- Eleventy
- Nunjucks
- JSON
- GitHub REST API

### Environment


Node version: 22.20.0

Node.js version: v22.20.0

Tested using Node.js 22.20.0.

### Install Dependencies

Clone the repository:

```bash
git clone https://github.com/qibbiby/cse134b-hw6.git
cd cse134b-hw6
```

Install dependencies:

```bash
npm ci
```

### Build the Website

```bash
npm run build
```

The generated website is placed in the `_site/` directory.

### Preview the Website

```bash
npm run start
```

The local website can be accessed at:

```text
http://localhost:8080
```

I verified that the website can be installed, built, and previewed successfully from a fresh checkout of the repository.

## Rebuild Verification

### Part 1 - Shared Layout

The website uses shared Nunjucks layouts and includes to maintain consistent navigation, footer markup, and styling across multiple pages.

The relevant source files are:

- `src/_includes/layout.njk` - Shared HTML structure.
- `src/_includes/header.njk` - Shared navigation and theme toggle.
- `src/_includes/footer.njk` - Shared footer.
- `src/portfolio.css` - Shared styling.
- `src/theme.js` - Theme switching functionality.

Using a shared layout reduces duplicated markup and allows changes to the navigation, footer, and overall page structure to be made in one location.

To reproduce the shared layout verification:

1. Modify a shared element in `src/_includes/header.njk` or `src/_includes/footer.njk`.
2. Run `npm run build`.
3. Preview the generated website.
4. Check that the change appears across all pages using the shared layout.

The following deployed pages use the shared layout:

- [Homepage](https://real-finalo.netlify.app/)
- [Projects](https://real-finalo.netlify.app/projects.html)
- [Photography](https://real-finalo.netlify.app/photography.html)
- [Running](https://real-finalo.netlify.app/running.html)
- [Contact](https://real-finalo.netlify.app/contact.html)
- [Experiments](https://real-finalo.netlify.app/experiments.html)
- [Form with JavaScript](https://real-finalo.netlify.app/form-with-js.html)

The generated race detail pages also use the same shared layout:

- [London Victoria Park 10K](https://real-finalo.netlify.app/running/victoria-park-2026/)
- [Vitality London 10000](https://real-finalo.netlify.app/running/vitality-london/)
- [Monopoly Run Malaysia](https://real-finalo.netlify.app/running/monopoly-run/)
- [London Victoria Park Half Marathon](https://real-finalo.netlify.app/running/victoria-park/)

### Part 2 - Running Collection

The Running collection is generated from a single JSON data source using Eleventy and Nunjucks.

The relevant source files are:

- `src/_data/races.json` - Structured race data.
- `src/running.njk` - Collection index template.
- `src/race-detail.njk` - Individual race detail page template.

The collection index uses a Nunjucks loop to display the race entries, while the detail page template uses Eleventy's pagination feature to generate an individual page for each race.

Both templates use the same JSON data source, which ensures that information remains consistent between the collection index and individual detail pages.

The collection currently contains four race entries:

- London Victoria Park 10K
- Vitality London 10000
- Monopoly Run Malaysia
- London Victoria Park Half Marathon

#### Adding a New Entry

To verify collection generation, I added London Victoria Park 10K to `src/_data/races.json`.

The entry contains the following information:

- Race name: London Victoria Park 10K
- Date: January 4, 2026
- Distance: 10km


## Portfolio Walkthrough

### Q1. Visitor Task and Design Decisions

The main purpose of my portfolio website is to help visitors understand my background, explore my projects, and learn more about my interests. My intended audience includes recruiters, potential employers, and visitors interested in my personal activities.

A visitor can browse my projects, view my running race results, explore photography, and access my contact information.

For example, a recruiter who wants to explore my software development experience can start at the [homepage](https://real-finalo.netlify.app/), select Projects from the navigation, and browse my public GitHub repositories on the [Projects page](https://real-finalo.netlify.app/projects.html).

I placed the GitHub repository viewer on the Projects page because it directly helps visitors discover my software development work. The component retrieves public repository information from the GitHub REST API without requiring me to manually maintain a list of every repository.

I used a shared Eleventy layout to keep navigation, the footer, and styling consistent across pages. This also makes future maintenance easier because shared elements only need to be updated once.

For the Running page, I used a JSON data source and a reusable Nunjucks template to generate individual race detail pages. This separates content from presentation and allows new races to be added without modifying the templates.

The relevant source files are:

- `src/_includes/layout.njk` - Shared HTML structure.
- `src/_includes/header.njk` - Navigation and theme toggle.
- `src/_includes/footer.njk` - Shared footer.
- `src/projects.njk` - Projects page and Web Component placement.
- `src/github-repos.js` - GitHub repository viewer.
- `src/_data/races.json` - Running collection data.
- `src/running.njk` - Running collection index.
- `src/race-detail.njk` - Individual race detail page template.

At build time, Eleventy processes the Nunjucks templates and JSON data to generate static HTML pages. The shared navigation, footer, main portfolio content, Running collection index, and individual race detail pages are generated before deployment.

At runtime, the browser executes the JavaScript for the GitHub repository viewer. The component sends a network request to the GitHub REST API, processes the response, and updates the interface without reloading the page.

### Q2. Deployed Website and Testing Evidence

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

API failure screen: 
![API Failure](./screenshots/failure.png)
Successful recovery: 
![Successful Recovery](./screenshots/success.png)

### Q3C. Progressive Enhancement

Progressive enhancement starts with a functional baseline website and adds advanced features when the browser supports them. Graceful degradation starts with a fully featured website and ensures that it remains usable when certain features are unavailable.

I used progressive enhancement to ensure that the portfolio remains useful even when JavaScript is unavailable.

The main portfolio pages are generated as static HTML by Eleventy. This means visitors can still read the content, navigate between pages, view race results, and access my GitHub profile without JavaScript.

For example, the [Running collection](https://real-finalo.netlify.app/running.html) and its individual race detail pages are generated at build time using `src/running.njk`, `src/race-detail.njk`, and `src/_data/races.json`. Visitors do not need JavaScript to browse these pages because their content and links are already included in the generated HTML.

The GitHub repository viewer provides additional functionality through client-side JavaScript. If JavaScript is disabled, the dynamic repository list cannot load, but a direct link to my GitHub profile remains available.

The repository viewer also demonstrates graceful degradation when the API request fails. Instead of making the Projects page unusable, the component displays an error message and allows visitors to retry the request.

I verified these behaviors by disabling JavaScript and blocking the GitHub API request using browser developer tools.

This approach ensures that the interactive component enhances the website rather than becoming a requirement for accessing its essential content.

### Q4A. Handling an Unavailable API

If the GitHub API became frequently unavailable, I would improve the repository viewer by caching the most recent successful API response using localStorage. This would allow returning visitors to continue browsing previously retrieved repositories even when the API is unavailable.

I would modify `src/github-repos.js` to store the repository data and a timestamp after each successful request. When a request fails, the component would check whether cached data exists. If available, it would display the cached repositories with a message indicating that the information may be outdated, along with the last successful update time and a Retry button.

If no cached data exists, the component would display its existing error message and provide a direct link to my GitHub profile.

When a subsequent request succeeds, the component would replace the cached data with the latest repository information and update the timestamp.

The benefit is improved availability and reliability. The tradeoff is that cached repository information may not reflect recent changes, and the component would require additional storage and error-handling logic.

To verify this improvement, I would first load the component successfully, block the API request using browser developer tools, and confirm that cached repositories appear with the correct timestamp and warning.

I would also test with empty localStorage to verify the fallback behavior. Finally, I would unblock the API and select Retry to confirm that fresh data replaces the cached information.

## Project Structure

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
│   └── failure.png
├── eleventy.config.js
├── package.json
├── package-lock.json
├── .gitignore
├── links.txt
└── README.md
```

