# Portfolio

Rishi Kanneganti's portfolio site. Plain HTML, CSS and JavaScript, with nothing to install or build.

This file is for every AI agent that works here, such as Claude, or Gemini in Antigravity. **Read `README.md` too.** It says where everything is, how to add a page, and which sizes, spacing and colours to use. It isn't repeated here.

**This repository is public.** So are this file, `HANDOFF.md`, every branch, and every commit message. Never write anything private in them.

## Starting and handing over

Work moves between agents and computers, and chats don't travel with it.

1. **At the start,** read `HANDOFF.md`, then `git status` and `git log -5`. If they disagree, trust Git and say so.
2. **While working,** update `HANDOFF.md` after each meaningful step. A usage limit can stop you without warning.
3. **Before stopping,** commit to a branch other than `main`, and ask before you push.
4. **One agent per branch.**

Keep `HANDOFF.md` under one page. Replace old text instead of adding to it.

## Who decides

Rishi decides the design, the wording and what goes on the site. Show him changes before they reach `main`, and change `main` only through a pull request that he merges.

- Change what was asked for, and leave the rest alone.
- If he turns a design down, go back to the last version he liked before trying something else.
- Don't add a library, a build step, a tracker or an outside service without asking.

## Words on the site

- Write plainly, the way a person would say it. No dramatic lines, slogans or filler.
- Not everything needs explaining. If the reader can see it, leave it out.
- Never make up a number, date, result or role. Ask, or leave it out.

## What goes on it

- Coursework pages say what was done and what came of it, in general terms. No assignment code, solutions or marking details.
- Keep projects and coursework clearly apart, and give them the same treatment on the home page.
- No phone number, home address or private business details. This covers the resume and pictures too.
- Ask before adding a picture of someone, and keep photo credits.

## Before saying a change is done

There are no automatic checks, so look at the site yourself.

1. Open `index.html` in a browser, and look at every page you changed.
2. Look at it on a phone's width as well. The layout changes at 760px.
3. Follow the links you touched. A new page needs its `<main>` block, its line in `js/pages.js` and a link to it.
4. Check that the browser's console shows no errors.
5. Add the change to the changelog in `index.html` if a visitor would notice it.
6. Say what you checked and what you couldn't. If you have no browser, say so.
