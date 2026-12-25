// The numbers behind every chart on the site.
// A chart shows up wherever index.html has <div class="ch" data-c="NAME"></div>,
// and its table of numbers wherever it has <div data-t="NAME"></div>.
//
// x, y          axis range, [from, to]
// xTicks        values labelled along the axis (yTicks for the side)
// xLabel        text under the axis (yLabel goes above the chart)
// height        height as a fraction of the width
// logScale      true for a log scale on both axes
// labelInside   true when line names sit inside the chart, not off its right edge
// diagonal      draws a dashed line between two points
// formatY       how side labels are written
// formatValue   how values are written in the tooltip and table
// formatX       how the tooltip heading is written (optional)
// lines         name, points as [x, y], colour (a variable from style.css),
//               label: where the name is drawn, as [x, y] in chart units,
//               with nudge: [right, down] in pixels

const toPercent = (value) => Math.round(value * 1000) / 10 + "%";
const withCommas = (value) => value.toLocaleString("en");

// Pairs up a list of x values with a list of y values
const pair = (xs, ys) => xs.map((x, i) => [x, ys[i]]);

const THREADS = [1, 2, 4, 8, 12, 16, 24, 32, 48];
const FEWER_THREADS = [1, 8, 16, 24, 32, 48];

// The report gives efficiency for these two, so turn it into speedup
const speedup = (efficiency) =>
  FEWER_THREADS.map((t, i) => [t, Math.round(efficiency[i] * t * 10) / 10]);

// Atom counts are cubes: 4 x 4 x 4 atoms, then 6 x 6 x 6 and so on
const ATOMS = [4, 6, 8, 10, 12, 14].map((n) => n ** 3);

const CHARTS = {
  // DNA distance kernel: speedup by number of threads
  strong: {
    x: [0, 48],
    xTicks: FEWER_THREADS,
    y: [0, 50],
    yTicks: [0, 10, 20, 30, 40, 50],
    xLabel: "Threads",
    yLabel: "Speedup",
    height: 0.46,
    diagonal: [
      [0, 0],
      [48, 48],
    ],
    formatY: (v) => v,
    formatValue: (v) => v + "x",
    lines: [
      {
        name: "Wide",
        points: speedup([1, 0.992, 0.96, 0.9, 0.864, 0.8]),
        colour: "--soft",
        label: [48, 38.4],
        nudge: [10, 10],
      },
      {
        name: "Medium",
        points: speedup([1, 0.995, 0.973, 0.971, 0.903, 0.873]),
        colour: "--mute",
        label: [48, 41.9],
        nudge: [10, 5],
      },
      {
        name: "Deep",
        points: pair(THREADS, [1, 1.99, 3.97, 8.11, 12.24, 16.33, 24.35, 32.05, 47.52]),
        colour: "--blue",
        label: [48, 47.52],
        nudge: [10, 2],
      },
    ],
  },

  // DNA distance kernel: efficiency as the problem grows with the threads
  weak: {
    x: [0, 48],
    xTicks: FEWER_THREADS,
    y: [0.6, 1],
    yTicks: [0.6, 0.7, 0.8, 0.9, 1],
    xLabel: "Threads",
    yLabel: "Efficiency",
    height: 0.7,
    labelInside: true,
    formatY: (v) => Math.round(v * 100) + "%",
    formatValue: toPercent,
    lines: [
      {
        name: "Longer sequences",
        points: pair(THREADS, [1, 0.972, 0.959, 0.969, 0.961, 0.943, 0.908, 0.881, 0.762]),
        colour: "--mute",
        label: [33, 0.83],
      },
      {
        name: "More sequences",
        points: pair(THREADS, [1, 0.999, 0.992, 0.998, 0.989, 0.985, 0.976, 0.962, 0.951]),
        colour: "--blue",
        label: [47, 0.951],
        nudge: [0, -26],
      },
    ],
  },

  // DNA distance kernel: predicted memory limit against measured speed
  roof: {
    logScale: true,
    x: [1, 64],
    xTicks: [1, 4, 16, 64],
    y: [100, 20000],
    yTicks: [100, 1000, 10000],
    xLabel: "Operations per byte",
    yLabel: "Gops/s",
    height: 0.7,
    labelInside: true,
    formatY: withCommas,
    formatValue: withCommas,
    lines: [
      {
        name: "Predicted limit",
        // 171 GB/s is the memory bandwidth measured with STREAM triad
        points: [1, 4, 16, 64].map((x) => [x, 171 * x]),
        colour: "--mute",
        dashed: true,
        label: [20, 9000],
      },
      {
        name: "Measured",
        points: pair([1, 4, 16, 64], [1249, 2337, 2296, 2316]),
        colour: "--blue",
        label: [64, 1500],
      },
    ],
  },

  // FPGA display: gamma correction
  gamma: {
    x: [0, 15],
    xTicks: [0, 5, 10, 15],
    y: [0, 256],
    yTicks: [0, 64, 128, 192, 256],
    xLabel: "Brightness level",
    yLabel: "Cycles lit",
    height: 0.42,
    labelInside: true,
    formatX: (v) => "Level " + v,
    formatY: (v) => v,
    formatValue: (v) => v + " cycles",
    lines: [
      {
        name: "Cycles lit",
        points: Array.from({ length: 16 }, (_, level) => [
          level,
          Math.round((level / 15) ** 2.2 * 255),
        ]),
        colour: "--blue",
      },
    ],
  },

  // Molecular dynamics: L1 cache misses by layout
  miss: {
    x: [0, 2744],
    xTicks: [64, 1000, 1728, 2744],
    y: [0, 0.4],
    yTicks: [0, 0.1, 0.2, 0.3, 0.4],
    xLabel: "Atoms",
    yLabel: "Misses per 100 instructions",
    height: 0.42,
    labelInside: true,
    formatX: (v) => withCommas(v) + " atoms",
    formatY: (v) => v.toFixed(1),
    formatValue: (v) => v.toFixed(2),
    lines: [
      {
        name: "Each atom together",
        points: pair(ATOMS, [0.0237, 0.1549, 0.3235, 0.3661, 0.3852, 0.3976]),
        colour: "--mute",
        label: [2744, 0.34],
      },
      {
        name: "Each kind of data together",
        points: pair(ATOMS, [0.0293, 0.0655, 0.1303, 0.1808, 0.1782, 0.1881]),
        colour: "--blue",
        label: [2744, 0.13],
      },
    ],
  },
};
