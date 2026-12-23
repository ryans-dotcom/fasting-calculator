import { bakeBand } from './heights.js';
onmessage = (e) => {
  const { HN, CELL, HALF, z0, z1 } = e.data;
  const b = bakeBand(HN, CELL, HALF, z0, z1);
  postMessage(b, [b.h.buffer, b.nrm.buffer, b.col.buffer, b.grow.buffer, b.ids.buffer]);
};
