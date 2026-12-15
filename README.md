# Project 10 · Juniper Table

Juniper Table is a fictional neighborhood restaurant website for The Odin Project’s JavaScript course. The project practices building a site from several JavaScript modules with Webpack. The goal is to keep the navigation in one place and let JavaScript swap the **Home**, **Menu**, and **Contact** views inside the page. [Odin’s Restaurant Page assignment](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page)

**Live demo** [Open Juniper Table on GitHub Pages](https://gregwrightbjj.github.io/odin-restaurant-page/)

## Visual walkthrough

![Juniper Table homepage with Home, Menu, and Contact buttons](docs/screenshots/restaurant-browser.png)

**How to read it.** The buttons stay at the top. The light panel below them changes as you choose a tab.

Click between Home, Menu, and Contact and watch the content change below the same navigation. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-restaurant-page.md)

## What the site does

Home introduces the restaurant, Menu lists the dishes and prices, and Contact shows the address and opening hours. Home opens first. Selecting a navigation button replaces the contents of `#content` and highlights the active button. The header stays in place throughout.

## How the project fits together

```text
Edit src/ files → Webpack follows the imports → Chrome displays the preview
                           └── run a build → dist/ contains the publishable site
```

| File or folder | What it does |
| --- | --- |
| `src/index.html` | Holds the header, navigation buttons, and empty `#content` element. Its module script points Webpack to `src/index.js`. |
| `src/index.js` | Imports the stylesheet and view modules. It renders Home on startup, then clears and refills `#content` when a navigation button is clicked. |
| `src/home.js`, `src/menu.js`, `src/contact.js` | Each module exports one function that builds that view and adds it to `#content`. |
| `src/styles.css` | Styles the shared page layout, navigation, active button, and menu rows. |
| `webpack.config.js` | Tells Webpack to start with the source HTML, emit the built site into `dist/`, and use source maps so browser errors can point back to the original files. |
| `package.json` | Records the project settings and development tools. Its `"type": "module"` setting lets Node read the Webpack config’s `import` and `export` syntax. |
| `package-lock.json` | Records the exact dependency versions npm resolved so the same installation can be reproduced. |
| `.gitignore` | Keeps installed packages in `node_modules/` and generated files in `dist/` out of ordinary source commits. npm can recreate the first folder, and Webpack can recreate the second. |

**npm** installs the development tools. **Webpack** follows the HTML and JavaScript imports to build the site. **webpack-dev-server** serves the development build locally and rebuilds as files change.

**What you just did.** You made three views share one set of navigation buttons. Clicking **Menu** changes the content below the buttons. Clicking **Home** puts the homepage back in that same space.

## Run it locally

Run these commands from the repository root, the folder that contains `package.json`.

```bash
# Install the tool versions recorded in package-lock.json. Expect node_modules/.
npm ci

# Start a local preview and leave it running. Open the printed URL and
# expect the Home view and buttons for Home, Menu, and Contact.
npx webpack serve
```

**What these commands do.** npm installs the versions recorded in the lockfile into node_modules. Webpack starts the local development preview.

Open [http://localhost:8080/](http://localhost:8080/) in a browser. Home should load first. Click **Menu → Contact → Home** and confirm that each view replaces the last one, the active button changes, and the header stays in place. Save source changes and let the preview reload. If you edit `webpack.config.js`, stop the server with **Ctrl+C** and start it again so it reads the new settings.

If an error in the preview points to `chrome-extension://…`, try localhost in an Incognito window with extensions off. An extension can throw an error that Webpack shows in its browser overlay even when the starter script ran.

### If saved changes only appear after restarting Webpack

If refreshing still shows the old page, check whether Webpack compiles again after a save. WSL can miss file-change notifications for projects on the Windows drive under `/mnt/c`. Polling checks for saved changes every second. To test it for one session, stop the current dev server with **Ctrl+C**, then run this from the project root.

```bash
# Check for file changes every second during this preview session.
WATCHPACK_POLLING=1000 CHOKIDAR_USEPOLLING=true CHOKIDAR_INTERVAL=1000 npx webpack serve
```

**What these commands do.** Webpack starts the local development preview and polls for file changes with these settings.

Save a small change in `src/`. The terminal should compile while the same server keeps running. If the red overlay points to `chrome-extension://`, test the same URL in Incognito with the extension off. [Permanent setup and browser troubleshooting](https://github.com/Gregwrightbjj/Full_Stack/blob/main/JAVASCRIPT_CHEAT_SHEET.md#fix-stale-webpack-previews-and-live-reload-in-wsl)

## Build and publish

Say you change the mushroom risotto from **$21 to $23** in `src/menu.js`. Save, click **Menu** in the local preview, and confirm it shows **$23**. Then run a disk build and publish it. When GitHub Pages finishes deploying, click **Menu** on the live site and confirm the price there too.

```text
npm installs tools → edit src → preview on localhost → build dist → publish
```

A price change uses the tools you already installed. If the preview shows **$23** and the live site still shows **$21**, check the disk build and deployment.


```bash
# Build the browser-ready site. Expect Webpack to compile and write dist/.
npx webpack

# Verify that the build has an HTML entry page.
ls -l dist/index.html
```

**What these commands do.** Webpack builds the browser-ready files in dist and the file listing checks that dist/index.html exists.

The development server can serve a build from memory. For GitHub Pages, `npx webpack` writes the actual files to disk. This project generates `dist/index.html`, `dist/index.mjs`, and `dist/index.css`. Pages serves the files already present on the selected branch.

| Location | What it holds |
| --- | --- |
| `main` | The source files, npm manifests, and Webpack config. Edit and commit here. |
| Local `gh-pages` | A deployment branch where the generated files are committed inside `dist/`. |
| GitHub’s `gh-pages` | The contents of `dist/` at the branch root. GitHub Pages serves `index.html` from this location. |

To publish a new version, commit and push your edits on `main`, merge `main` into your local `gh-pages`, and run the build. Stage and commit `dist/` from the local deployment branch. Then run `git subtree push --prefix dist origin gh-pages` to publish just that folder’s contents. Return to `main` for further edits. GitHub Pages uses **Deploy from a branch**, `gh-pages`, and `/ (root)`. [Odin’s deployment steps](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page#deployment)

**Follow one example.** Click **Menu** while Home is showing. JavaScript clears the children inside `#content`, then the Menu function puts new elements in that same box. The navigation buttons sit outside that box, so they stay available. In **Elements**, watch the heading inside `#content` change when you click **Home** again.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| **Home** appears, but clicking **Menu** does nothing. | The page loaded. The click handler may be missing or unable to call the Menu function. | Check the first browser Console error, then compare the Menu button selector with `src/index.js`. |
| The built site is blank while the preview works. | The deployed browser may not have received all the files the built HTML points to. | Open **Network** and refresh. For a script `404`, compare its URL with the published files. [Webpack troubleshooting](https://github.com/Gregwrightbjj/odin-webpack-starter#troubleshooting) |

**How to read it.** Watch the navigation buttons and the area beneath them. The buttons stay in place while the content section changes.

## Project checklist

- [x] Create the GitHub repository and clone it over SSH.
- [x] Set up npm, Webpack, and the ignore rules for generated files.
- [x] Verify that Webpack serves the shell and runs its JavaScript.
- [x] Render Home from a JavaScript module.
- [x] Add separate Menu and Contact modules and connect the navigation.
- [x] Build and publish the site on GitHub Pages.

## What you just did

You made three tabs share the same page. Clicking **Menu** replaces what’s inside `#content` and leaves the navigation in place. Changing the risotto price in the source, checking the preview, then rebuilding connects an edit you make to the copy someone opens online.
