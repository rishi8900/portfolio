// The soft light that follows the mouse. Its colour and size are under
// .glow in style.css.
{
  // How quickly it catches up with the mouse: 1 is instant, lower is slower
  const SPEED = 0.16;

  const glow = document.querySelector(".glow");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const light = { x: 0, y: 0 };
  const mouse = { x: 0, y: 0 };
  let visible = false;
  let moving = false;

  function step() {
    const speed = reducedMotion.matches ? 1 : SPEED;
    light.x += (mouse.x - light.x) * speed;
    light.y += (mouse.y - light.y) * speed;
    glow.style.transform = `translate(${light.x}px, ${light.y}px)`;

    // Stop once it has caught up, so it isn't using the CPU for nothing
    moving = Math.abs(mouse.x - light.x) + Math.abs(mouse.y - light.y) > 0.3;
    if (moving) requestAnimationFrame(step);
  }

  addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    if (!visible) {
      light.x = mouse.x;
      light.y = mouse.y;
      visible = true;
      glow.style.opacity = 1;
    }
    if (!moving) {
      moving = true;
      requestAnimationFrame(step);
    }
  });

  document.documentElement.addEventListener("pointerleave", () => {
    visible = false;
    glow.style.opacity = 0;
  });
}
