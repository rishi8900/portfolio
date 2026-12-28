// Every page is a <main id="v-NAME"> in index.html, and only one shows at a time.
// A link to #NAME opens that page.
//
// To add a page: add a <main id="v-NAME" hidden> to index.html, add it to the
// list below, then link to it with <a href="#NAME">.
{
  const SITE_NAME = "Rishi Kanneganti";

  // The page names, and the title shown in the browser tab
  const PAGES = {
    "dna-kernel": "DNA distance kernel",
    "fpga-display": "FPGA display system",
    "train-server": "Train control server",
    "cpu-extensions": "CPU instruction set extensions",
    "molecular-dynamics": "Molecular dynamics",
    "formula-sport": "ANU Formula Sport",
    velocity: "Velocity Simulations",
    changelog: "Changelog",
  };

  // Links that scroll to a part of the home page or the footer, and the id they
  // scroll to. js/work-list.js opens the right tab for projects and coursework.
  const SECTIONS = { about: "about", projects: "work", coursework: "work", contact: "contact" };

  // Underline the part of the menu a project page belongs to. Its last links
  // start with "Back to projects" or "Back to coursework", so that says which.
  function markMenu(name) {
    const back = PAGES[name] && document.querySelector(`#v-${name} .ends a`);
    document.querySelectorAll("nav a").forEach((link) => {
      if (back && link.hash && link.hash === back.hash) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function showPage(firstLoad) {
    const name = location.hash.slice(1);
    const page = PAGES[name] ? name : "home";

    // Contact is in the footer, so it scrolls down without leaving the page
    const staysOnPage = name === "contact" && !firstLoad;
    if (!staysOnPage) {
      document.querySelectorAll("main").forEach((main) => {
        main.hidden = main.id !== "v-" + page;
      });
      document.body.classList.toggle("home", page === "home");
      markMenu(name);
      document.title = PAGES[name] ? `${PAGES[name]}, ${SITE_NAME}` : SITE_NAME;
    }

    if (SECTIONS[name]) document.getElementById(SECTIONS[name]).scrollIntoView();
    else if (name || !firstLoad) scrollTo(0, 0);
  }

  addEventListener("hashchange", () => showPage(false));
  showPage(true);
}
