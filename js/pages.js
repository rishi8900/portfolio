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

  // Links that scroll to a part of the home page or the footer
  const SECTIONS = ["about", "uni", "projects", "contact"];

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
      document.title = PAGES[name] ? `${PAGES[name]}, ${SITE_NAME}` : SITE_NAME;
    }

    if (SECTIONS.includes(name)) document.getElementById(name).scrollIntoView();
    else if (name || !firstLoad) scrollTo(0, 0);
  }

  addEventListener("hashchange", () => showPage(false));
  showPage(true);
}
