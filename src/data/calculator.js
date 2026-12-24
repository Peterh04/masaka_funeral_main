// Extra options used only by the cost calculator.
// Services (package, embalming, transport...) come from data/services.js.
// NOTE: Coffin C is priced below Coffin B on the live site. Confirm with the client.
export const coffins = [
  { id: "coffin-a", name: "Coffin A", price: 500000 },
  { id: "coffin-b", name: "Coffin B", price: 850000 },
  { id: "coffin-c", name: "Coffin C", price: 800000 },
  { id: "coffin-d", name: "Coffin D", price: 1500000 },
  { id: "coffin-e", name: "Coffin E", price: 1000000 },
  { id: "coffin-f", name: "Coffin F", price: 3500000 },
  { id: "coffin-g", name: "Coffin G", price: 6500000 },
];

export const graves = [
  { id: "bricks-cement", name: "Bricks and cement", price: 1000000 },
  { id: "tiles", name: "Tiles", price: 1500000 },
  { id: "half-bricks", name: "Half bricks", price: 1800000 },
];
