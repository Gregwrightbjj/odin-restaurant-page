// export makes renderHome available to other files.
// content is the actual #content div that index.js passes in.
export function renderHome(content) {
    // createElement makes an element in memory. It becomes visible
    // after we append it to a container on the page.
    const page = document.createElement("section");
    page.className = "page";

    const heading = document.createElement("h1");
    heading.textContent = "Juniper Table";

    const description = document.createElement("p");
    description.textContent = "A neighborhood restaurant serving seasonal dinners.";

    // Build the section first, then put the finished section inside #content.
    page.append(heading, description);
    content.append(page);
}