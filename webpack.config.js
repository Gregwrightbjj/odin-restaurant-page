// Node's path tool lets us describe the output folder from the location
// of this file, without hard-coding a Windows or Ubuntu path.
import path from "node:path";

// Webpack reads this object when you run its command.
export default {
    // Use a build that is easier to debug while learning.
    mode: "development",

    // Start by reading our HTML. Webpack follows the script tag in that
    // file to index.js, then follows the files index.js imports.
    entry: "./src/index.html",

    output: {
        // Build into a folder called dist beside this config file.
        path: path.resolve(import.meta.dirname, "dist"),

        // Produce JavaScript modules to match type="module" in the HTML.
        module: true,

        // Clear old generated files from dist before a fresh build.
        // Keep your handwritten files in src so they stay outside that folder.
        clean: true,
    },

    // Source maps help Chrome show the original file and line for errors.
    devtool: "eval-source-map",

    devServer: {
        // Refresh the preview when the HTML shell changes.
        watchFiles: ["./src/index.html"],
    },
};