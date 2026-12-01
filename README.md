# cse134b-hw5

## Static Site Generation (Part 4)

The Eleventy exercise is located in `ssg-exercise/`.

The two generated pages are:
- Home: `index.html`
- Projects: `projects.html`

## Design Note — Useless Facts Component

The visitor wants to discover random facts by clicking a button without reloading the page.

When the visitor clicks the "Next Fact" button, the component sends a request to the Useless Facts API using `fetch()`. While waiting for the response, the button is disabled and a loading message is displayed.

If the request succeeds, the component updates the DOM with the new fact and its number, then enables the button again.

If the request fails, an error message is displayed so the visitor knows the fact could not be loaded. The button is enabled again so they can retry.