// export makes this function available for index.js to import.
// content is the actual <div id="content"> that index.js will pass in.
// Calling this function builds one Menu view inside that div.
export function renderMenu(content) {
    // Create the outer section for the Menu view. createElement() gives
    // us a new element in memory. We attach it to the page at the end.
    const page = document.createElement("section");

    // Give the section class="page" so it uses the same card styling
    // as the Home and Contact sections.
    page.className = "page";

    // These two lines create <h1>Dinner menu</h1>.
    const heading = document.createElement("h1");
    heading.textContent = "Dinner menu";

    // Each pair contains a dish name followed by the price to display.
    // To add another dish later, add another pair here. The loop makes its row.
    const dishes = [
        ["Roasted squash soup", "$9"],
        ["Mushroom risotto", "$21"],
        ["Lemon herb chicken", "$24"],
        ["Warm apple crumble", "$8"],
    ];

    // The ul holds all the dishes. Its .menu class lets CSS style
    // this list without applying those styles to every list on the site.
    const list = document.createElement("ul");
    list.className = "menu";

    // Give the two values in each pair the names "name" and "price".
    // On the first pass, name is "Roasted squash soup" and price is "$9".
    for (const [name, price] of dishes) {
        // Make one list item per dish. The separate spans let CSS put
        // the dish name on the left and the price on the right.
        const row = document.createElement("li");

        const dishName = document.createElement("span");
        dishName.textContent = name;

        const dishPrice = document.createElement("span");
        dishPrice.textContent = price;

        // Put both spans in the row, then put the row in the menu list.
        row.append(dishName, dishPrice);
        list.append(row);
    }

    // Put the heading and the list inside the section.
    page.append(heading, list);

    // Attach the whole section to #content. This makes it visible
    // whenever index.js calls renderMenu().
    content.append(page);
}