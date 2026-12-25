// Draws the charts as SVG, with a tooltip and a table of numbers.
// The numbers are in chart-data.js, so you shouldn't need to edit this
// file unless you want to change how the charts look.
{
  const lastPoint = (line) => line.points[line.points.length - 1];

  // Every x value used by any line in a chart, smallest first
  const allX = (chart) =>
    [...new Set(chart.lines.flatMap((line) => line.points.map(([x]) => x)))].sort((a, b) => a - b);

  function drawChart(box) {
    const chart = CHARTS[box.dataset.c];
    const width = box.clientWidth;
    if (!width) return; // the page this chart is on is hidden

    const height = Math.max(260, Math.min(500, width * chart.height));
    const left = chart.logScale ? 52 : 44;
    const right = width - (chart.labelInside ? 14 : 74);
    const top = 30;
    const bottom = height - 48;

    // Turn chart values into pixel positions
    const scale = chart.logScale ? Math.log10 : (v) => v;
    const position = (v, [from, to]) => (scale(v) - scale(from)) / (scale(to) - scale(from));
    const px = (v) => left + position(v, chart.x) * (right - left);
    const py = (v) => bottom - position(v, chart.y) * (bottom - top);

    let svg = "";

    // Horizontal grid lines and side labels
    for (const v of chart.yTicks) {
      svg += `<line x1="${left}" x2="${right}" y1="${py(v)}" y2="${py(v)}" stroke="var(--line)"/>`;
      svg += `<text x="${left - 8}" y="${py(v) + 5}" text-anchor="end">${chart.formatY(v)}</text>`;
    }

    // Bottom labels. On phones, 8 threads is dropped because it touches 1.
    for (const v of chart.xTicks) {
      if (width < 420 && v === 8 && chart.x[1] === 48) continue;
      svg += `<text x="${px(v)}" y="${bottom + 22}" text-anchor="middle">${withCommas(v)}</text>`;
    }
    svg += `<text x="${(left + right) / 2}" y="${height - 3}" text-anchor="middle">${chart.xLabel}</text>`;
    svg += `<text x="0" y="14">${chart.yLabel}</text>`;

    if (chart.diagonal) {
      const [[x1, y1], [x2, y2]] = chart.diagonal;
      svg += `<line x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="6 4"/>`;
    }

    for (const line of chart.lines) {
      const colour = `var(${line.colour})`;
      const path = line.points.map(([x, y]) => px(x) + " " + py(y)).join("L");
      const dash = line.dashed ? 'stroke-dasharray="6 4"' : "";
      svg += `<path d="M${path}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linejoin="round" ${dash}/>`;

      if (!line.dashed) {
        for (const [x, y] of line.points) {
          svg += `<circle cx="${px(x)}" cy="${py(y)}" r="4.5" fill="${colour}" stroke="var(--bg)" stroke-width="2"/>`;
        }
      }

      if (line.label) {
        const [right, down] = line.nudge || [0, 0];
        const x = px(line.label[0]) + right;
        const y = py(line.label[1]) + down;
        const anchor = chart.labelInside ? "end" : "start";
        svg += `<text class="k" x="${x}" y="${y}" text-anchor="${anchor}">${line.name}</text>`;
      }
    }

    // Read out by screen readers in place of the picture
    const summary = chart.lines
      .map((line) => `${line.name} ends at ${chart.formatValue(lastPoint(line)[1])}`)
      .join(", ");

    box.innerHTML = `
      <svg height="${height}" role="img" aria-label="${chart.yLabel} by ${chart.xLabel.toLowerCase()}. ${summary}.">
        ${svg}
        <line class="x" y1="${top}" y2="${bottom}" stroke="var(--mute)" visibility="hidden"/>
      </svg>
      <div class="tip"></div>`;

    addTooltip(box, chart, px);
  }

  function addTooltip(box, chart, px) {
    const tooltip = box.querySelector(".tip");
    const marker = box.querySelector(".x");
    const xValues = allX(chart);

    const heading = (x) => {
      if (chart.formatX) return chart.formatX(x);
      const unit = chart.xLabel.toLowerCase();
      return x + " " + (x === 1 ? unit.replace(/s$/, "") : unit); // "1 thread"
    };

    box.onpointermove = (event) => {
      // Find the x value closest to the mouse
      const mouse = event.clientX - box.getBoundingClientRect().left;
      const x = xValues.reduce((best, v) =>
        Math.abs(px(v) - mouse) < Math.abs(px(best) - mouse) ? v : best,
      );

      const rows = [heading(x)];
      for (const line of [...chart.lines].reverse()) {
        const point = line.points.find((p) => p[0] === x);
        if (!point) continue;
        const name = chart.lines.length > 1 ? line.name + ": " : "";
        rows.push(name + chart.formatValue(point[1]));
      }
      tooltip.replaceChildren(
        ...rows.map((text) => {
          const row = document.createElement("div");
          row.textContent = text;
          return row;
        }),
      );

      marker.setAttribute("x1", px(x));
      marker.setAttribute("x2", px(x));
      marker.setAttribute("visibility", "visible");

      // Show it right of the marker, or left if it would run off the edge
      const overflows = px(x) + 12 + tooltip.offsetWidth > box.clientWidth;
      tooltip.style.left = (overflows ? px(x) - 12 - tooltip.offsetWidth : px(x) + 12) + "px";
      tooltip.style.visibility = "visible";
    };

    box.onpointerleave = () => {
      tooltip.style.visibility = "hidden";
      marker.setAttribute("visibility", "hidden");
    };
  }

  // The "Show the numbers" table under a chart
  function drawTable(box) {
    const chart = CHARTS[box.dataset.t];
    const lines = [...chart.lines].reverse();

    const headings = lines.map((line) => `<th>${line.name}</th>`).join("");
    const rows = allX(chart)
      .map((x) => {
        const cells = lines.map((line) => {
          const point = line.points.find((p) => p[0] === x);
          return `<td>${point ? chart.formatValue(point[1]) : ""}</td>`;
        });
        return `<tr><td>${withCommas(x)}</td>${cells.join("")}</tr>`;
      })
      .join("");

    box.innerHTML = `
      <details>
        <summary>Show the numbers</summary>
        <table><tr><th>${chart.xLabel}</th>${headings}</tr>${rows}</table>
      </details>`;
  }

  // Draw each chart when its page opens, and again if its width changes
  const lastWidth = new Map();
  const resizeObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const width = target.clientWidth;
      if (width && width !== lastWidth.get(target)) {
        lastWidth.set(target, width);
        drawChart(target);
      }
    }
  });
  document.querySelectorAll(".ch").forEach((box) => resizeObserver.observe(box));
  document.querySelectorAll("[data-t]").forEach(drawTable);
}
