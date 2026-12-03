
const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Aloe Vera", moisture: 30 },
  { name: "Cactus", moisture: 12 },
  { name: "Peace Lily", moisture: 45 },
];

// Plants with moisture below 30 need water.
// Exactly 30 does not need water.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
