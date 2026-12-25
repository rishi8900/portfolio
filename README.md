# Portfolio

My portfolio site. Plain HTML, CSS and JavaScript, with nothing to install or build.

## Preview it

Double-click `index.html` to open it in your browser, and refresh after each change.

In VS Code, the Live Server extension does the refreshing for you: right-click `index.html` and pick "Open with Live Server".

## Where things are

| To change | Go to |
| --- | --- |
| Any text | `index.html`. Search for `====` to jump between pages |
| Colours | The top of `css/style.css` |
| Fonts, sizes and spacing | `css/style.css`, grouped by part of the site |
| Pictures | `images/`. Replace a file and keep its name to swap it |
| The onboard video | `video/onboard.mp4`, with its still image in `images/onboard-poster.webp` |
| Numbers in the line charts | `js/chart-data.js` |
| Numbers in the bar charts | `index.html`. Search for `class="bars"`, and change the `width` as well as the number |
| The dunes behind my name | The settings at the top of `js/dunes.js` |
| The sand trail behind the mouse | The settings at the top of `js/glow.js` |

`js/charts.js` draws the charts, `js/display.js` draws the FPGA display, `js/pages.js` switches between pages and `js/contact-bar.js` shows and hides the floating contact bar.

## How pages work

The whole site is one HTML file. Each page is a `<main id="v-NAME">` block, and only one shows at a time. `#velocity` in the address opens `<main id="v-velocity">`.

To add a page:

1. Copy an existing `<main>` block in `index.html` and give it a new `id`, such as `v-new-project`. Keep `hidden` on it.
2. Add `"new-project": "Page title"` to the list in `js/pages.js`.
3. Link to it from the home page with `<a href="#new-project">`.

## Adding to the changelog

In `index.html`, search for `CHANGELOG`. Copy the block for the latest date, paste it above, then change the date and the list. Keep the newest at the top.

## Credits

The track photo (`images/track.webp`) is by shadowcat, FSAE-A media, 2026 competition. Keep the credit under it wherever it's used.
