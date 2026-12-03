// Use the same arrangement as Menu. The function receives #content,
// builds its own section, and appends the finished section there.
export function renderContact(content) {
    const page = document.createElement("section");
    page.className = "page";

    // This heading tells the user which view they opened.
    const heading = document.createElement("h1");
    heading.textContent = "Contact";

    // Use <address> because this line is contact information.
    // The street address is fictional for this practice project.
    const address = document.createElement("address");
    address.textContent = "42 Juniper Lane";

    // The opening hours are ordinary text, so a paragraph works here.
    const hours = document.createElement("p");
    hours.textContent = "Open Tuesday through Sunday, 5–10 p.m.";

    // append puts the three elements inside the section in this order.
    page.append(heading, address, hours);

    // Insert the complete Contact view into the same div that Home uses.
    content.append(page);
}