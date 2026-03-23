import { Beam } from './js/beam.js';
import { calculateReactions, getShearForce, getBendingMoment } from './js/calculations.js';
import { drawGraph } from './js/graph.js';

let loads = [];

// =======================
// ADD LOAD
// =======================
window.addLoad = function () {
  const value = Number(document.getElementById('loadValue').value);
  const position = Number(document.getElementById('loadPosition').value);

  if (isNaN(value) || isNaN(position)) {
    alert("Enter valid load and position");
    return;
  }

  loads.push({ magnitude: value, position });

  const list = document.getElementById('loadList');
  const item = document.createElement('li');
  item.textContent = `Load: ${value} N at ${position} m`;
  list.appendChild(item);
};

// =======================
// RUN SIMULATION
// =======================
window.runSimulation = function () {
  const length = Number(document.getElementById('length').value);

  if (!length || length <= 0) {
    alert("Enter valid beam length");
    return;
  }

  if (loads.length === 0) {
    alert("Add at least one load");
    return;
  }

  const beam = new Beam(length);

  loads.forEach(l => {
    beam.addPointLoad(l.position, l.magnitude);
  });

  const reactions = calculateReactions(beam);

  let labels = [];
  let sfData = [];
  let bmData = [];

  const steps = 100;
  const dx = length / steps;

  for (let i = 0; i <= steps; i++) {
    let x = i * dx;

    labels.push(x.toFixed(2));
    sfData.push(getShearForce(beam, x));
    bmData.push(getBendingMoment(beam, x));
  }

  // DRAW GRAPHS
  drawGraph(
    document.getElementById('sfChart').getContext('2d'),
    labels,
    sfData,
    "Shear Force"
  );

  drawGraph(
    document.getElementById('bmChart').getContext('2d'),
    labels,
    bmData,
    "Bending Moment"
  );

  // VISUALS
  renderBeam(length);
  animateBeam(length);
};

// =======================
// LOAD ARROWS
// =======================
function renderBeam(length) {
  const beamDiv = document.getElementById('beamCanvas');
  beamDiv.innerHTML = "";

  loads.forEach(load => {
    const arrow = document.createElement('div');
    arrow.classList.add('load');

    const percent = (load.position / length) * 100;
    arrow.style.left = percent + "%";

    beamDiv.appendChild(arrow);
  });
}

// =======================
// 🔥 BEAM BENDING ANIMATION
// =======================
function animateBeam(length) {
  const beam = document.getElementById('beamCanvas');

  let time = 0;

  function deform() {
    time += 0.05;

    let transform = "perspective(500px) ";

    loads.forEach(load => {
      const influence = load.magnitude / 500; // scale factor
      transform += `rotateZ(${Math.sin(time) * influence}deg) `;
    });

    beam.style.transform = transform;

    requestAnimationFrame(deform);
  }

  deform();
}