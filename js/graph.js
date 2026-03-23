let charts = {};

export function drawGraph(ctx, labels, data, label) {

  const canvasId = ctx.canvas.id;

  // destroy old chart
  if (charts[canvasId]) {
    charts[canvasId].destroy();
  }

  const isShear = label.toLowerCase().includes("shear");

  charts[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: label,
        data: data,
        borderWidth: 3,
        borderColor: isShear ? '#38bdf8' : '#f59e0b',
        backgroundColor: isShear
          ? 'rgba(56,189,248,0.15)'
          : 'rgba(245,158,11,0.15)',
        fill: true,
        tension: 0.3,
        pointRadius: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          title: {
            display: true,
            text: "Beam Length (m)"
          }
        },
        y: {
          title: {
            display: true,
            text: isShear ? "Shear Force (N)" : "Bending Moment (Nm)"
          }
        }
      }
    }
  });

  return charts[canvasId];
}