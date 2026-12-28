// The seven-segment display on the FPGA page and its brightness slider, and the
// smaller drawing of it on the home page.
{
  const DIGITS = [4, 2, 1, 3];

  // Which segments are lit for each digit
  const LIT = { 1: "bc", 2: "abged", 3: "abgcd", 4: "bcfg" };

  // The outline of each segment
  const SEGMENTS = {
    a: "20,8 80,8 88,16 80,24 20,24 12,16",
    b: "90,18 98,26 98,86 90,94 82,86 82,26",
    c: "90,98 98,106 98,166 90,174 82,166 82,106",
    d: "20,168 80,168 88,176 80,184 20,184 12,176",
    e: "10,98 18,106 18,166 10,174 2,166 2,106",
    f: "10,18 18,26 18,86 10,94 2,86 2,26",
    g: "20,88 80,88 88,96 80,104 20,104 12,96",
  };

  const drawDigit = (digit, index) => {
    const segments = Object.entries(SEGMENTS).map(([name, points]) => {
      const off = `<polygon points="${points}" fill="#2c2b29"/>`;
      const on = `<polygon class="on" points="${points}" fill="#ff5a3c"/>`;
      return LIT[digit].includes(name) ? off + on : off;
    });
    return `<g transform="translate(${index * 138 + 2})">${segments.join("")}</g>`;
  };

  const drawing =
    `<svg viewBox="0 0 520 192" role="img" aria-label="Four-digit display reading ${DIGITS.join("")}">` +
    DIGITS.map(drawDigit).join("") +
    "</svg>";
  document.querySelector("#seg").innerHTML = drawing;

  // On the home page each digit has its own brightness, from 0 to 1
  const HOME_BRIGHTNESS = [1, 0.75, 1, 0.5];
  const home = document.querySelector("#seg-home");
  home.innerHTML = drawing;
  home.querySelectorAll("g").forEach((digit, index) => {
    digit.querySelectorAll(".on").forEach((segment) => {
      segment.style.opacity = HOME_BRIGHTNESS[index];
    });
  });

  const slider = document.querySelector("#lv");
  const readout = document.querySelector("#lo");
  const updateBrightness = () => {
    readout.textContent = slider.value + " of 15";
    document.querySelectorAll("#seg .on").forEach((segment) => {
      segment.style.opacity = slider.value / 15;
    });
  };
  slider.addEventListener("input", updateBrightness);
  updateBrightness();
}
