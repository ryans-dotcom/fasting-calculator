// Stands in for net.js where a page may not talk to anyone else, such as a games site that seals each game in.
// scripts/build-saltwind-upload.mjs swaps it in. Split screen and the computer pilots do not need the real one.
export const SOLO = true;
export const now = () => performance.now() / 1000;
export const newCode = () => '';
export const cleanCode = () => '';
export class Net {
  constructor() { this.on = false; this.peers = new Map(); this.me = { n: '', u: '', l: {}, e: [], g: null, s: null }; this.code = null; }
  async leave() {} update() {} event() {} flush() {} time() { return 0; }
}
