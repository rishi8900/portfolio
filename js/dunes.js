// The dune ridges behind my name on the home page. They lift slightly around
// the mouse, and slide a little as the page scrolls.
{
  // ---------- Settings to play with ----------
  const LINES = 34; // how many ridges
  const LINE_COLOUR = "rgba(184, 140, 66, 0.42)"; // red, green, blue, strength
  const DUNE_HEIGHT = 0.21; // how tall the dunes are, as a share of the area
  const CLOSEST = 3; // the least space between two ridges, in pixels
  const LIFT = 16; // how far the ridges rise around the mouse, in pixels
  const LIFT_RADIUS = 170; // how far from the mouse they rise, in pixels
  const SPEED = 0.07; // how fast they follow the mouse, from 0 to 1
  // -------------------------------------------

  const canvas = document.querySelector(".dunes");
  const ctx = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = { x: 0, y: 0, lift: 0, slide: 0 }; // where the mouse is
  const wind = { x: 0, y: 0, lift: 0, slide: 0 }; // follows the mouse, a little behind
  let width = 0;
  let height = 0;
  let running = false;

  // The shape of the sand. Rolling waves that change from one ridge to the next,
  // so the ridges bunch up on one side of a dune and spread out on the other.
  function dune(x, depth, slide) {
    return (
      0.6 * Math.sin(x * 1.9 + depth * 3.4 + slide) +
      0.32 * Math.sin(x * 3.7 - depth * 4.6 + 1.7 - slide * 0.6) +
      0.12 * Math.sin(x * 7.1 + depth * 6 + 0.6)
    );
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = LINE_COLOUR;
    ctx.lineWidth = 1;
    const slide = scrollY / 900 + wind.slide / 5000;
    const duneWidth = Math.min(620, 230 + width * 0.3); // smaller dunes on phones
    const above = []; // the height of the ridge above, at each point across

    for (let line = 0; line < LINES; line++) {
      const depth = line / (LINES - 1); // 0 is the furthest away, 1 is the closest
      const base = height * (0.16 + 0.76 * depth ** 1.3);
      const tall = height * DUNE_HEIGHT * (0.35 + 0.65 * depth);

      ctx.beginPath();
      for (let x = 0; x <= width + 8; x += 8) {
        let y = base + tall * dune(x / duneWidth, depth, slide);
        const far = ((x - wind.x) ** 2 + (y - wind.y) ** 2) / (2 * LIFT_RADIUS ** 2);
        y -= LIFT * wind.lift * Math.exp(-far * 2);
        // Ridges pile up against each other on the steep side, but never cross
        if (line > 0) y = Math.max(y, above[x] + CLOSEST);
        above[x] = y;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  function step() {
    let left = 0;
    for (const key in wind) {
      wind[key] += (mouse[key] - wind[key]) * SPEED;
      left += Math.abs(mouse[key] - wind[key]) * (key === "lift" ? 100 : 1);
    }
    draw();
    // Stop once they have settled, so it isn't using the CPU for nothing
    running = left > 0.5 && width > 0;
    if (running) requestAnimationFrame(step);
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(step);
  }

  addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reducedMotion.matches || !width) return;
    const box = canvas.getBoundingClientRect();
    if (box.bottom < 0) return; // scrolled out of view
    mouse.x = event.clientX - box.left;
    mouse.y = event.clientY - box.top;
    mouse.slide = mouse.x;
    if (wind.lift < 0.01) Object.assign(wind, { x: mouse.x, y: mouse.y });
    mouse.lift = mouse.y < height ? 1 : 0;
    start();
  });
  document.documentElement.addEventListener("pointerleave", () => {
    mouse.lift = 0;
    if (width) start();
  });

  addEventListener(
    "scroll",
    () => {
      if (width && scrollY < height && !reducedMotion.matches) start();
    },
    { passive: true },
  );

  // Runs at the start, when the window changes size, and when the home page opens
  new ResizeObserver(() => {
    const sharpness = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * sharpness;
    canvas.height = height * sharpness;
    ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    if (width) draw();
  }).observe(canvas);
}
