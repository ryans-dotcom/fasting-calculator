// A competent surfer for the title screen: climbs, snaps, sits in the tube, now and then goes for an air.
export class Autopilot {
  constructor(calm = false) { this.calm = calm; this.d = -1; this.cut = 0; this.wantAir = 0; this.n = 0; }
  read(s) {
    const o = { steer: 0, pump: 0, stall: 0, trick: 0, trickPress: 0 };
    if (s.mode === 'paddle') { o.trickPress = s.takeoff > -1.6 ? 1 : 0; return o; }
    if (s.mode === 'air') { o.steer = s.airT < .42 ? 1 : 0; o.trick = 1; return o; }
    if (s.mode !== 'ride') return o; const T = s.T, fy = s.fr.p.fy;
    if (s.inBarrel > .3 || T > .5) { const v = fy - (this.fy ?? fy); this.fy = fy; o.steer = Math.max(-.7, Math.min(.7, (.34 - fy) * 2.6 - v * 40)); o.stall = T < .7 && s.inBarrel > .3 ? 1 : 0; o.pump = T > 1.25 ? 1 : 0; return o; } this.fy = fy;
    if (this.calm) { o.pump = T > -1.2 ? 1 : 0; o.stall = T < -2.6 ? 1 : 0; return o; }
    if (T < -4.4 && !this.cut) this.cut = 1; if (this.cut) { if (Math.abs(s.th) > 2.3 || T > -2.6) this.cut = 0; o.steer = -1; return o; }
    if (T > .1) { o.steer = fy < .3 ? .4 : fy > .6 ? -.5 : 0; o.pump = 1; return o; }
    if (fy < .2 && this.d < 0) { this.d = 1; this.n++; this.wantAir = this.n % 4 === 3; } if (fy > .84 || s.lipLock > 0) this.d = -1;
    o.steer = this.d > 0 ? .9 : -.8; o.pump = T > -1.2 && s.stamina > .2 ? 1 : 0; o.trick = this.d > 0 && this.wantAir && fy > .55 ? 1 : 0; return o;
  }
}
