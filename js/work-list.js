// The Projects and Coursework section on the home page: the two tabs, the list
// that opens each project beside it, and the threads slider on the DNA project.
//
// To add a project: in index.html, copy a <button> and the <div class="open">
// after it, and give the new pair a matching aria-controls and id.
{
  const work = document.querySelector("#work");
  const tabs = [...work.querySelectorAll("[role=tab]")];
  const phone = matchMedia("(max-width: 760px)");
  const listOf = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
  const buttonsIn = (list) => [...list.querySelectorAll("button[aria-controls]")];
  const isOpen = (button) => button.getAttribute("aria-expanded") === "true";

  function setOpen(button, open) {
    button.setAttribute("aria-expanded", open);
    document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
  }

  // ---------- Tabs ----------
  function showTab(tab) {
    for (const each of tabs) {
      each.setAttribute("aria-selected", each === tab);
      each.tabIndex = each === tab ? 0 : -1;
      listOf(each).hidden = each !== tab;
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const other = tabs[1 - index];
      showTab(other);
      other.focus();
    });
  });

  // #projects and #coursework in the address open their tab
  function followAddress() {
    const tab = document.getElementById("tab-" + location.hash.slice(1));
    if (tabs.includes(tab)) showTab(tab);
  }
  addEventListener("hashchange", followAddress);
  followAddress();

  // The address doesn't change if the same link is clicked twice, so do it here
  document.querySelectorAll('a[href="#projects"], a[href="#coursework"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (link.hash !== location.hash) return;
      followAddress();
      work.scrollIntoView();
    });
  });

  // ---------- The list ----------
  for (const list of tabs.map(listOf)) {
    const buttons = buttonsIn(list);
    for (const button of buttons) {
      button.addEventListener("click", () => {
        // On a phone, tapping the open project closes it
        const open = !(phone.matches && isOpen(button));
        const before = button.getBoundingClientRect().top;
        buttons.forEach((each) => setOpen(each, each === button && open));
        // Closing the one above moves the list up, so keep this one in place
        if (phone.matches) scrollBy(0, button.getBoundingClientRect().top - before);
      });
    }
  }

  // One project is always open on a wide screen. On a phone they start closed
  function fitToScreen() {
    for (const list of tabs.map(listOf)) {
      const buttons = buttonsIn(list);
      if (phone.matches) buttons.forEach((button) => setOpen(button, false));
      else if (!buttons.some(isOpen)) setOpen(buttons[0], true);
    }
  }
  phone.addEventListener("change", fitToScreen);
  fitToScreen();

  // ---------- Threads slider. The numbers are in js/chart-data.js ----------
  const points = CHARTS.strong.lines.find((line) => line.name === "Deep").points;
  const ONE_THREAD_SECONDS = 3.46;
  const FASTEST = "0.073 s"; // measured on all 48 threads
  const slider = document.querySelector("#threads");
  const across = (threads) => (threads / 48) * 100;
  const down = (speedup) => 100 - speedup * 2; // the drawing is 50x tall

  function showThreads() {
    const last = points.length - 1;
    const index = Number(slider.value);
    const [threads, speedup] = points[index];
    const x = across(threads);
    const y = down(speedup);
    const line = points.map(([t, s]) => across(t) + " " + down(s)).join("L");
    const path = (d, colour, width) =>
      `<path d="${d}" stroke="var(${colour})" stroke-width="${width}" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;

    document.querySelector("#threads-line").innerHTML =
      path("M0 100H100", "--soft", 1) +
      path("M" + line, "--accent", 3) +
      path(`M${x} 100V${y}`, "--accent", 1) +
      path(`M${x} ${y}h.01`, "--accent", 13);

    const time = index === last ? FASTEST : `about ${(ONE_THREAD_SECONDS / speedup).toFixed(2)} s`;
    slider.setAttribute("aria-valuetext", threads + (threads === 1 ? " thread" : " threads"));
    document.querySelector("#threads-out").textContent = threads;
    document.querySelector("#threads-speed").textContent =
      index === 0 ? ONE_THREAD_SECONDS + " seconds" : speedup.toFixed(1) + "x faster";
    document.querySelector("#threads-time").textContent =
      (index === 0
        ? "On one thread."
        : `It took ${ONE_THREAD_SECONDS} s on one thread and ${time} on ${threads}.`) +
      " This dataset scaled the best of the three.";
  }
  slider.addEventListener("input", showThreads);
  showThreads();
}
