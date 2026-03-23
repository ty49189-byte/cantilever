// REACTIONS (Cantilever)
export function calculateReactions(beam) {
  let totalLoad = 0;
  let moment = 0;

  beam.loads.forEach(load => {
    if (load.type === "point") {
      totalLoad += load.magnitude;
      moment += load.magnitude * load.position;
    }
  });

  return {
    reactionForce: totalLoad,
    fixedMoment: moment
  };
}


// SHEAR FORCE
export function getShearForce(beam, x) {
  let reactions = calculateReactions(beam);

  let shear = reactions.reactionForce;

  beam.loads.forEach(load => {
    if (load.type === "point" && x >= load.position) {
      shear -= load.magnitude;
    }
  });

  return shear;
}


// BENDING MOMENT
export function getBendingMoment(beam, x) {
  let reactions = calculateReactions(beam);

  let moment = reactions.fixedMoment;

  beam.loads.forEach(load => {
    if (load.type === "point" && x >= load.position) {
      moment -= load.magnitude * (x - load.position);
    }
  });

  return moment;
}