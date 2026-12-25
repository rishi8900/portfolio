// The floating bar with my email and LinkedIn. It shows once the links in the
// About section have scrolled off the top, and on every page without them.
// It hides again at the footer, which has the same links.
{
  const bar = document.querySelector(".contact-bar");
  const aboutLinks = document.querySelector(".about .links");
  const footer = document.querySelector("footer");

  function updateBar() {
    const onHomePage = !document.querySelector("#v-home").hidden;
    const scrolledPast = aboutLinks.getBoundingClientRect().bottom < 0;
    const atFooter = footer.getBoundingClientRect().top < innerHeight;
    bar.classList.toggle("shown", (!onHomePage || scrolledPast) && !atFooter);
  }

  addEventListener("scroll", updateBar, { passive: true });
  addEventListener("resize", updateBar);
  addEventListener("hashchange", updateBar);
  // Pictures and charts change the length of a page as they load
  new ResizeObserver(updateBar).observe(document.body);
}
