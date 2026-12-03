// Tell Webpack to include the CSS in the built site.
// We want the styles to apply, so we don't assign this import to a variable.
import "./styles.css";

// These are named exports. The names inside the braces must match
// what each file exported. ./ means those files are beside index.js.
import { renderHome } from "./home.js";
import { renderMenu } from "./menu.js";
import { renderContact } from "./contact.js";

// querySelector finds the one HTML element with id="content".
// This variable holds the actual div we want to fill.
const content = document.querySelector("#content");

// querySelectorAll gives us all three matching navigation buttons.
// [data-page] means the button has a data-page attribute.
const buttons = document.querySelectorAll("nav button[data-page]");

// Connect each name in the HTML to the function that builds it.
// There are no parentheses after renderHome, renderMenu, or renderContact
// here because we are storing the functions to call them later.
const pages = {
    home: renderHome,
    menu: renderMenu,
    contact: renderContact,
};

function showPage(pageName) {
    // Remove the previous view from inside #content. Leave #content
    // itself in place so we can reuse it for the new view.
    content.replaceChildren();

    // If pageName is "menu", pages[pageName] gets renderMenu.
    // Passing content tells renderMenu which div it should attach to.
    pages[pageName](content);

    // Update all three buttons. One becomes pressed and the others
    // become unpressed. CSS uses that attribute to highlight the active one.
    for (const button of buttons) {
        const isActive = button.dataset.page === pageName;
        button.setAttribute("aria-pressed", String(isActive));
    }
}

for (const button of buttons) {
    // Register a function to run later when this button is clicked.
    // For the Menu button, data-page="menu" becomes button.dataset.page.
    // That click therefore runs showPage("menu").
    button.addEventListener("click", () => showPage(button.dataset.page));
}

// Run once when the script loads so the first view is Home,
// even before the user touches a navigation button.
showPage("home");