// Bring in the function you wrote in home.js.
// Both files are in src, so ./home.js means "look in this same folder."
import { renderHome } from "./home.js";

// Find the empty <div id="content"></div> in index.html.
// This gives us the actual element where Home should appear.
const content = document.querySelector("#content");

// Call the function and hand it that element.
// home.js creates the heading and paragraph and puts them inside it.
renderHome(content);