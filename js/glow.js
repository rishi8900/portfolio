// The sand trail that follows the mouse: a short, soft band of light along the
// path it took, with fine grains of sand that catch the light as they fade.
{
  // ---------- Settings to play with ----------
  const SAND_COLOURS = ["#c8963e", "#d6a64b", "#bd8a38", "#e0b45f", "#cf9f52"];
  const SHINE_COLOUR = "#fff1c4"; // what a grain turns as it catches the light
  const SHINE = 0.7; // how strong the shine is, from 0 to 1
  const LIGHT_COLOUR = [220, 172, 92]; // red, green, blue
  const LIGHT_STRENGTH = 0.075; // from 0 to 1, builds up where the light overlaps
  const LIGHT_RADIUS = 44; // pixels, half the width of the trail
  const TRAIL_SECONDS = 0.45; // how long the light takes to fade
  const SAND_SECONDS = 0.8; // the longest a grain lasts
  const SAND_STRENGTH = 0.6; // how solid the grains look, from 0 to 1
  const SAND_SPREAD = 20; // how far grains land from the path, in pixels
  const GRAINS_PER_PIXEL = 1; // how much sand each pixel of movement leaves
  const MOST_GRAINS = 1500; // a limit, so slower computers keep up
  // -------------------------------------------

  const canvas = document.createElement("canvas");
  document.querySelector(".glow").append(canvas);
  const ctx = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const light = paintSpot(LIGHT_RADIUS, `rgb(${LIGHT_COLOUR})`);
  const sand = SAND_COLOURS.map((colour) => paintSpot(8, colour));
  const shine = paintSpot(8, SHINE_COLOUR);

  const STEP = 14; // pixels between the spots of light that make up the trail
  let mouse = null; // where the mouse is, or null when it's off the page
  let trail = []; // spots of light along the path
  let untilNextSpot = 0; // pixels left to move before the next spot
  let grains = [];
  let running = false;
  let lastTime = 0;
  let lastScroll = scrollY;

  // A round spot with a soft edge, painted once and then stamped where needed
  function paintSpot(radius, colour) {
    const image = document.createElement("canvas");
    image.width = image.height = radius * 2;
    const paint = image.getContext("2d");
    const gradient = paint.createRadialGradient(radius, radius, 0, radius, radius, radius);
    for (let i = 0; i <= 10; i++) {
      const fade = (1 + Math.cos((Math.PI * i) / 10)) / 2; // soft at both ends
      gradient.addColorStop(i / 10, `rgba(0, 0, 0, ${fade})`);
    }
    paint.fillStyle = gradient;
    paint.fillRect(0, 0, radius * 2, radius * 2);
    paint.globalCompositeOperation = "source-in"; // colour in the soft shape
    paint.fillStyle = colour;
    paint.fillRect(0, 0, radius * 2, radius * 2);
    return image;
  }

  function stamp(image, x, y, radius, alpha) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(image, x - radius, y - radius, radius * 2, radius * 2);
  }

  function fitToWindow() {
    const sharpness = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * sharpness;
    canvas.height = innerHeight * sharpness;
    ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0);
  }

  // A random number that is usually close to 0, for sand piling up in the middle
  const scatter = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.6;

  function dropGrain(x, y, moveX, moveY) {
    const push = Math.random() ** 2 * 3; // most stay put, a few get carried along
    grains.push({
      x: x + scatter() * SAND_SPREAD,
      y: y + scatter() * SAND_SPREAD,
      speedX: moveX * push + scatter() * 10,
      speedY: moveY * push + scatter() * 10,
      age: 0,
      life: SAND_SECONDS * (0.4 + Math.random() * 0.6),
      radius: 1.1 + Math.random() ** 2 * 1.3,
      facing: Math.random() * Math.PI * 2, // decides when it catches the light
      image: sand[Math.floor(Math.random() * sand.length)],
    });
  }

  function layTrail(from, to) {
    const moveX = to.x - from.x;
    const moveY = to.y - from.y;
    const distance = Math.hypot(moveX, moveY);

    for (; untilNextSpot < distance; untilNextSpot += STEP) {
      const share = untilNextSpot / distance;
      trail.push({ x: from.x + moveX * share, y: from.y + moveY * share, age: 0 });
    }
    untilNextSpot -= distance;

    let count = distance * GRAINS_PER_PIXEL;
    count = Math.floor(count) + (Math.random() < count % 1 ? 1 : 0);
    count = Math.min(count, MOST_GRAINS - grains.length);
    for (let i = 0; i < count; i++) {
      const share = Math.random();
      dropGrain(from.x + moveX * share, from.y + moveY * share, moveX, moveY);
    }
  }

  function drawTrail(seconds) {
    trail = trail.filter((spot) => (spot.age += seconds) < TRAIL_SECONDS);
    for (const spot of trail) {
      const left = 1 - spot.age / TRAIL_SECONDS;
      const radius = LIGHT_RADIUS * (0.45 + 0.55 * left); // narrows towards the tail
      stamp(light, spot.x, spot.y, radius, LIGHT_STRENGTH * left);
    }
  }

  function drawGrains(time, seconds) {
    const slowdown = Math.exp(-3.5 * seconds);
    grains = grains.filter((grain) => (grain.age += seconds) < grain.life);
    for (const grain of grains) {
      grain.speedX = grain.speedX * slowdown + 14 * seconds; // a light breeze
      grain.speedY = grain.speedY * slowdown + 9 * seconds;
      grain.x += grain.speedX * seconds;
      grain.y += grain.speedY * seconds;

      // Fade in and out gently, so nothing pops
      const fade = Math.sin(Math.PI * Math.sqrt(grain.age / grain.life)) * SAND_STRENGTH;
      stamp(grain.image, grain.x, grain.y, grain.radius, fade);

      // The shine is a smaller, paler spot on top that slowly comes and goes
      const caught = Math.max(0, Math.sin(time * 4 + grain.facing));
      if (caught > 0.3) stamp(shine, grain.x, grain.y, grain.radius * 0.8, fade * caught * SHINE);
    }
  }

  function draw(now) {
    const seconds = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    drawTrail(seconds);
    drawGrains(now / 1000, seconds);

    // Stop once the trail is gone, so it isn't using the CPU for nothing
    running = trail.length > 0 || grains.length > 0;
    if (running) requestAnimationFrame(draw);
  }

  addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reducedMotion.matches) return;
    const position = { x: event.clientX, y: event.clientY };
    if (mouse) layTrail(mouse, position);
    mouse = position;
    if (!running) {
      running = true;
      lastTime = performance.now();
      requestAnimationFrame(draw);
    }
  });

  // Coming back onto the page starts a new trail
  document.documentElement.addEventListener("pointerleave", () => (mouse = null));

  // Keep the sand where it landed when the page scrolls
  addEventListener("scroll", () => {
    for (const item of [...trail, ...grains]) item.y -= scrollY - lastScroll;
    lastScroll = scrollY;
  });

  addEventListener("resize", fitToWindow);
  fitToWindow();
}
