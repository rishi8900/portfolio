# Portfolio

My portfolio site. Plain HTML, CSS and JavaScript, with nothing to install or build.

## Preview it

Double-click `index.html` to open it in your browser, and refresh after each change.

In VS Code, the Live Server extension does the refreshing for you: right-click `index.html` and pick "Open with Live Server".

## Where things are

| To change | Go to |
| --- | --- |
| Any text | `index.html`. Search for `====` to jump between pages |
| Colours, text sizes, spacing and lines | The top of `css/style.css`. See "Design system" below |
| The font | The `body` rule in `css/style.css`, and the font link at the top of `index.html` |
| Pictures | `images/`. Replace a file and keep its name to swap it |
| The browser tab icon | `images/icon.svg`, and `images/icon-phone.png` for a phone's home screen |
| My resume | Replace `rishi-kanneganti-resume.pdf` and keep its name. Leave out the phone number |
| The onboard video | `video/onboard.mp4`, with its still image in `images/onboard-poster.webp` |
| Numbers in the line charts | `js/chart-data.js` |
| Numbers in the bar charts | `index.html`. Search for `class="bars"`, and change the `width` as well as the number |
| The projects and coursework on the home page | `index.html`. Search for `id="work"`. How to add one is at the top of `js/work-list.js` |
| The dunes behind my name | The settings at the top of `js/dunes.js` |
| The sand trail behind the mouse | The settings at the top of `js/glow.js` |

`js/charts.js` draws the charts, `js/display.js` draws the FPGA display, `js/work-list.js` runs the tabs and list on the home page, `js/pages.js` switches between pages and `js/contact-bar.js` shows and hides the floating contact bar.

## How pages work

The whole site is one HTML file. Each page is a `<main id="v-NAME">` block, and only one shows at a time. `#velocity` in the address opens `<main id="v-velocity">`.

To add a page:

1. Copy an existing `<main>` block in `index.html` and give it a new `id`, such as `v-new-project`. Keep `hidden` on it.
2. Add `"new-project": "Page title"` to the list in `js/pages.js`.
3. Link to it from the home page with `<a href="#new-project">`.

Keep a "Back to projects" or "Back to coursework" link in the `ends` block at the bottom of the page. The menu uses it to underline where you are.

## Design system

The values are at the top of `css/style.css`. Pick from them instead of typing a new number.

**Text.** Six sizes: `--text-small`, `--text-body`, `--text-lead`, `--text-heading`, `--text-title` and `--text-name`. If two things do the same job, they get the same size.

**Icons.** Only the down arrow on phones, which shows that a project opens. Everything else is clear from its words.

**Spacing.** The closer two things are, the more related they look.

| Use | For |
| --- | --- |
| `--space-1` 4px | A label and its value |
| `--space-2` 8px | A number and the line under it |
| `--space-3` 12px | List items, and a picture and its caption |
| `--space-4` 16px | Paragraphs, and a heading and what it's for |
| `--space-5` 24px | Groups, and the inside of boxes |
| `--space-6` 32px | Columns, and links in a row |
| `--space-7` 48px | Rows of pictures or charts |
| `--space-section` | Above and below every section |
| `--space-page` | Between the main parts of the home page |

**Lines.** `--thin` separates two things. `--thick` means "you are here", for the open tab, the open project and the current page in the menu. Don't use it for decoration.

**Terracotta.** `--accent` marks what's selected, what's being pointed at, the line or bar to look at in a chart, and "Read more". If everything is terracotta, nothing stands out.

**Links.** A link is either underlined or in a menu. Anything you can click is at least `--tap` (44px) tall, unless it's in the middle of text.

**Corners.** Square, except the floating contact bar, because it sits on top of the page and isn't part of it.

## Adding to the changelog

In `index.html`, search for `CHANGELOG`. Copy the block for the latest date, paste it above, then change the date and the list. Keep the newest at the top.

## Credits

The track photo (`images/track.webp`) is by shadowcat, FSAE-A media, 2026 competition. Keep the credit under it wherever it's used.
