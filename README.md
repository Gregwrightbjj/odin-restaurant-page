# Juniper Table

Juniper Table is a fictional neighborhood restaurant website for The Odin Project’s JavaScript course. The project practices building a site from several JavaScript modules with Webpack. The goal is to keep the navigation in one place and let JavaScript swap the **Home**, **Menu**, and **Contact** views inside the page. [Odin’s Restaurant Page assignment](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page)

## Current checkpoint

The Webpack starter is working. The page shows the three navigation buttons and prints `Restaurant JavaScript is running` in the browser Console. The next checkpoint is to render Home from its own module, then wire the buttons to the separate Menu and Contact modules.

## How the project fits together

```text
Edit src/ files → Webpack follows the imports → Chrome displays the preview
                           └── run a build → dist/ contains the publishable site
```

| File or folder | What it does |
| --- | --- |
| `src/index.html` | Holds the header, navigation buttons, and empty `#content` element. Its module script points Webpack to `src/index.js`. |
| `src/index.js` | Runs when the page loads. At this checkpoint it logs a message. Later it will render Home on startup and switch views on button clicks. |
| `webpack.config.js` | Tells Webpack to start with the source HTML, emit the built site into `dist/`, and use source maps so browser errors can point back to the original files. |
| `package.json` | Records the project settings and development tools. Its `"type": "module"` setting lets Node read the Webpack config’s `import` and `export` syntax. |
| `package-lock.json` | Records the exact dependency versions npm resolved so the same installation can be reproduced. |
| `.gitignore` | Keeps installed packages in `node_modules/` and generated files in `dist/` out of ordinary source commits. npm can recreate the first folder, and Webpack can recreate the second. |

**npm** installs the development tools. **Webpack** follows the HTML and JavaScript imports to build the site. **webpack-dev-server** serves the development build locally and rebuilds as files change.

## Run it locally

Run these commands from the repository root, the folder that contains `package.json`.

```bash
# Install the project's tools from the package manifests.
npm install

# Build and serve a preview while you edit. Keep this terminal running.
npx webpack serve
```

Open [http://localhost:8080/](http://localhost:8080/) in a browser. You should see **Home**, **Menu**, and **Contact**. Open **F12 → Console** and check for `Restaurant JavaScript is running`. Save source changes and let the preview reload. If you edit `webpack.config.js`, stop the server with **Ctrl+C** and start it again so it reads the new settings.

If an error in the preview points to `chrome-extension://…`, try localhost in an Incognito window with extensions off. An extension can throw an error that Webpack shows in its browser overlay even when the starter script ran.

## Build and publish

```bash
# Create browser-ready files on disk for deployment.
npx webpack

# Verify that the build has an HTML entry page.
ls -l dist/index.html
```

The development server can serve a build from memory. Running `npx webpack` separately writes the build to `dist/`. For Odin’s GitHub Pages workflow, keep source changes on `main`, then publish the contents of `dist/` at the root of the `gh-pages` branch. This lets GitHub Pages find the generated `index.html` at the publishing root. [Odin’s deployment steps](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page#deployment)

## Project checklist

- [x] Create the GitHub repository and clone it over SSH.
- [x] Set up npm, Webpack, and the ignore rules for generated files.
- [x] Verify that Webpack serves the shell and runs its JavaScript.
- [ ] Render Home from a JavaScript module.
- [ ] Add separate Menu and Contact modules and connect the navigation.
- [ ] Build and publish the site, then test all three views on GitHub Pages.
