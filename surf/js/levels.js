// The six breaks. Everything that makes one place different from another lives here.
const D = Math.PI / 180;

export const LEVELS = [
  {
    id: 'palmera', name: 'Palmera Point', region: 'Tropical point break', size: '1.8 m', mood: 'Mellow morning, light offshore',
    blurb: 'Warm, clear and forgiving. A long left that wraps around the palms, with one small tube section on the inside.',
    flip: 0, difficulty: .2, assist: 1.15, board: 'fish',
    wave: { height: 1.85, peel: 5.7, hollow: .30, length: 350, plan: [{ kind: 'wall', len: 70 }, { kind: 'tube', len: 44, hollow: .86, size: 1.06 }, { kind: 'wall', len: 52, hollow: .22, size: .94 }, { kind: 'ramp', len: 34, hollow: .5, size: 1.08 }] },
    ocean: { wind: 4.2, fetch: 50, dir: -1.4, chop: 1.05, amp: .85 }, windZ: -2.0,
    sky: { id: 'lagoon', sunU: .5951, el: 47, az: .95, sun: [7.6, 7.0, 6.1] },
    water: { uAbsorb: [.40, .068, .050], uScatter: [.006, .066, .078], uDeep: [.004, .05, .08], uRough: .055 },
    exp: .92, fog: .000075, grade: { sat: 1.10, con: 1.04, high: [1.02, 1.0, .97], shadow: [.96, 1.0, 1.04] },
    shore: 190, floor: { depth: 2.7, relief: 1, cover: .62, tint: [1.05, 1, .92], tex: 'coral_ground_02' }, coral: 1,
    terrain: { sector: [-1.0, 3.5], r0: 120, r1: 9000, mat: { green: [.60, .92, .38], sand: [1.25, 1.12, .92], rock: [.8, .7, .6], slope: .60, beach: 3.6 },
      glsl: `float land(vec2 p){float w=(fbmT(p*.0021+3.,3)-.5)*170.;float s=smax(p.y-250.-w-p.x*.02,p.x-1650.-w*1.4+p.y*.35,300.);s=smax(s,-length((p-vec2(-520.,330.))*vec2(.55,1.))+300.+w*.4,120.);
        float h=min(s*.055,3.2)+smoothstep(20.,90.,s)*2.*fbmT(p*.03,3);h+=smoothstep(70.,900.,s)*(20.+330.*eroded(p*.00115+vec2(2.3,.4),9)*smoothstep(150.,2600.,s+400.));
        vec2 c=p-vec2(4300.,1500.);float r=length(c)/2500.;float v=pow(max(0.,1.-r),2.1)*1500.*(.88+.24*eroded(p*.0012,8));v-=smoothstep(.12,.0,r)*300.;h=max(h,v-60.);
        h=max(h,stack(p,vec2(2300.,-980.),300.,110.,4.));h=max(h,stack(p,vec2(2750.,-820.),150.,70.,7.));return h;}` },
    plants: { palm: { n: 420, z: [4, 170], h: [2.0, 40], size: [.8, 1.35] } },
    props: ['huts', 'sailboat', 'outrigger'], life: { fish: ['tang', 'fusilier', 'parrot', 'idol'], schools: 7, turtle: 2, dolphin: 3, gull: 9, pelican: 3, ray: 1 },
    music: { root: 57, mode: [0, 2, 4, 7, 9], tempo: 92, mood: 'bright' },
    goals: [{ t: 'heat', v: 9, label: 'Score 9.0 in a heat' }, { t: 'turns', v: 3, label: 'Land 3 big turns on one wave' }, { t: 'barrel', v: 1, label: 'Get covered up for 1 second' }],
  },
  {
    id: 'temple', name: 'Temple Cliffs', region: 'Reef under limestone cliffs', size: '2.6 m', mood: 'Golden hour, clean lines',
    blurb: 'Long, fast walls racing under the temple as the sun goes down. Built for big turns.',
    flip: 0, difficulty: .4, assist: 1, board: 'short', unlock: 2,
    wave: { height: 2.65, peel: 6.9, hollow: .5, length: 430, plan: [{ kind: 'wall', len: 80, hollow: .42 }, { kind: 'ramp', len: 36, hollow: .6, size: 1.08 }, { kind: 'tube', len: 58, hollow: .98 }, { kind: 'wall', len: 60, hollow: .38, size: .95 }] },
    ocean: { wind: 4.6, fetch: 70, dir: -1.5, chop: 1.05, amp: .9 }, windZ: -2.6,
    sky: { id: 'sunset', sunU: .6046, el: 6, az: -.30, sun: [8.6, 4.7, 2.0] },
    water: { uAbsorb: [.36, .105, .085], uScatter: [.010, .062, .060], uDeep: [.01, .045, .055], uRough: .06 },
    exp: .95, fog: .00011, grade: { sat: 1.08, con: 1.05, high: [1.04, .99, .93], shadow: [.97, .97, 1.05] },
    shore: 170, floor: { depth: 3.2, relief: 1.1, cover: .8, tint: [1, .95, .85], tex: 'coral_gravel' }, coral: .8,
    terrain: { sector: [-.9, 3.6], r0: 110, r1: 8000, mat: { green: [.62, .70, .36], sand: [1.1, .98, .82], rock: [1.55, 1.32, 1.05], slope: .80, beach: 3.2, strata: .8 },
      glsl: `float land(vec2 p){float w=(fbmT(p*.0034+9.,3)-.5)*330.+(fbmT(p*.021,3)-.5)*46.;float s=smax(p.y-300.-w,p.x-1500.-w*1.2+p.y*.30,220.);
        float fl=(fbmT(p*.045+3.,4)-.5)*16.;float top=78.+46.*(fbmT(p*.0022+1.,4)-.3);float h=min(s*.05,2.4)*smoothstep(-20.,20.,s)-smoothstep(10.,-60.,s)*18.;
        float c=smoothstep(26.,44.,s+fl)*.72+smoothstep(50.,74.,s+fl*1.4)*.28;h=mix(h,top,c)+c*7.*(fbmT(p*.02,4)-.5)+smoothstep(80.,1900.,s)*120.*eroded(p*.0014,7);
        h=max(h,stack(p,vec2(760.,210.),46.,62.,2.));h=max(h,stack(p,vec2(1080.,60.),58.,74.,5.));h=max(h,stack(p,vec2(900.,120.),22.,34.,8.));
        vec2 v=p-vec2(5200.,1900.);h=max(h,pow(max(0.,1.-length(v)/2700.),1.7)*1500.*(.9+.2*eroded(p*.001,7))-50.);return h;}` },
    plants: { palm: { n: 160, z: [90, 420], h: [40, 200], size: [.7, 1.1] }, bush: { n: 500, z: [50, 400], h: [40, 200], size: [.8, 2.2] } },
    props: ['temple', 'jukung'], life: { fish: ['idol', 'fusilier', 'tang', 'jack'], schools: 6, turtle: 2, gull: 6, bat: 26, ray: 2, shark: 1 },
    music: { root: 50, mode: [0, 1, 5, 7, 8], tempo: 84, mood: 'warm' },
    goals: [{ t: 'heat', v: 11, label: 'Score 11.0 in a heat' }, { t: 'air', v: 1, label: 'Land an air' }, { t: 'combo', v: 5, label: 'Link a 5-trick combo' }],
  },
  {
    id: 'cathedral', name: 'Cathedral Pass', region: 'Heavy reef slab', size: '4 m', mood: 'Glassy, deep offshore trades',
    blurb: 'The swell comes out of deep water and folds onto shallow coral. The tube is as wide as it is tall, and it does not wait for you.',
    flip: 0, difficulty: .62, assist: 1, board: 'short', unlock: 5,
    wave: { height: 4.1, peel: 8.4, hollow: .95, length: 460, plan: [{ kind: 'tube', len: 90, hollow: 1.08 }, { kind: 'wall', len: 34, hollow: .62, size: .96 }, { kind: 'tube', len: 70, hollow: 1.12, size: 1.06 }] },
    ocean: { wind: 4.4, fetch: 90, dir: -1.55, chop: .95, amp: .85 }, windZ: -3.0,
    sky: { id: 'cathedral', sunU: .6373, el: 27, az: 2.45, sun: [7.4, 6.4, 5.0] },
    water: { uAbsorb: [.40, .062, .040], uScatter: [.004, .060, .088], uDeep: [.003, .045, .085], uRough: .045 },
    exp: .98, fog: .00013, grade: { sat: 1.10, con: 1.05, high: [1.02, 1.0, .97], shadow: [.95, 1.0, 1.06] },
    shore: 150, floor: { depth: 2.9, relief: 1.0, cover: .95, tint: [1.05, 1, .95], tex: 'coral_ground_02' }, coral: 1.3,
    terrain: { sector: [-.7, 3.4], r0: 200, r1: 9000, mat: { green: [.42, .80, .32], sand: [1.2, 1.1, .92], rock: [.7, .7, .62], rockSat: .6, slope: .34, beach: 3 },
      glsl: `float land(vec2 p){float w=(fbmT(p*.0014+5.,3)-.5)*340.;float s=smax(p.y-560.-w,p.x-1900.-w+p.y*.55,420.);float h=min(s*.05,3.4)+smoothstep(20.,200.,s)*8.*fbmT(p*.012,3);
        vec2 q=p*.00072+vec2(1.7,.6);q+=.18*vec2(fbmT(p*.0011,3),fbmT(p*.0011+7.,3));float r=ridged(q,8);float e=eroded(p*.0017,9);float big=fbmT(p*.00055+2.,3);
        float m=(.35+1.3*big)*(pow(r,1.1)*1350.+e*420.);m=m-max(m-900.,0.)*.45;h+=smoothstep(110.,1500.,s)*m;
        return h;}` },
    mist: [[1500, 330, 1300, 1500, 170, .75], [2600, 470, 1500, 2100, 260, .8], [900, 250, 1700, 1300, 150, .65], [3300, 380, 700, 1900, 200, .6], [-600, 300, 1800, 1500, 180, .6]],
    plants: { palm: { n: 420, z: [8, 420], h: [1.6, 60], size: [.9, 1.5] } },
    props: ['channelBoats', 'huts'], life: { fish: ['fusilier', 'parrot', 'tang', 'jack', 'idol'], schools: 8, turtle: 2, shark: 3, gull: 5, pelican: 0, whale: 1, ray: 2, dolphin: 2 },
    music: { root: 48, mode: [0, 3, 5, 7, 10], tempo: 78, mood: 'deep' },
    goals: [{ t: 'heat', v: 12, label: 'Score 12.0 in a heat' }, { t: 'barrel', v: 3, label: 'Ride a tube for 3 seconds' }, { t: 'barrelTotal', v: 8, label: 'Spend 8 seconds in the tube in one heat' }],
  },
  {
    id: 'aurora', name: 'Aurora Fjord', region: 'Arctic river-mouth right', size: '2.9 m', mood: 'Minus eight, northern lights',
    blurb: 'Black water, snow on the beach and green fire overhead. The orcas are usually just curious.',
    flip: 1, difficulty: .5, assist: 1, board: 'short', unlock: 8,
    wave: { height: 2.9, peel: 7.1, hollow: .62, length: 450, plan: [{ kind: 'wall', len: 60, hollow: .5 }, { kind: 'tube', len: 62, hollow: 1.02 }, { kind: 'ramp', len: 36, hollow: .66, size: 1.1 }, { kind: 'wall', len: 60, hollow: .45 }] },
    ocean: { wind: 4.4, fetch: 70, dir: -1.45, chop: 1.0, amp: .85 }, windZ: -2.8,
    sky: { id: 'aurora', sunU: .6007, el: 26, az: 2.35, sun: [.80, .98, 1.25], tint: [.16, .21, .30], aurora: 1.15, disc: .25, moon: .9, ambient: 2.5, gain: .8 },
    water: { uAbsorb: [.42, .13, .12], uScatter: [.010, .060, .068], uDeep: [.005, .030, .042], uRough: .05 },
    exp: 1.5, fog: .00010, grade: { sat: 1.08, con: 1.04, high: [1.0, 1.02, 1.02], shadow: [.90, 1.0, 1.12] },
    shore: 140, floor: { depth: 3.6, relief: 1.0, cover: .85, tint: [.45, .5, .42], tex: 'coral_gravel' }, coral: 0, kelp: 1,
    terrain: { sector: [-2.7, 3.55], r0: 150, r1: 9000, mat: { green: [.20, .27, .20], sand: [.42, .42, .45], rock: [.62, .68, .80], rockSat: .25, slope: .58, beach: 2.6, snow: 60, treeTop: 230, amb: 1.25 },
      glsl: `float land(vec2 p){float w=(fbmT(p*.0017+2.,3)-.5)*300.;float s=smax(p.y-330.-w,p.x-2600.-w+abs(p.y+300.)*.25,300.);s=smax(s,-p.y-2100.-w+p.x*.05,300.);float h=min(s*.06,3.)+smoothstep(10.,120.,s)*5.*fbmT(p*.016,3);
        float r=ridged(p*.00058+vec2(3.1,1.2),8),e=eroded(p*.0015+4.,9),big=fbmT(p*.0005+6.,3);float m=(.35+1.3*big)*(pow(r,1.1)*1250.+e*460.);m-=max(m-950.,0.)*.4;h+=smoothstep(80.,1250.,s)*m;return h;}` },
    plants: { fir: { n: 900, z: [18, 420], h: [2.6, 190], size: [.7, 1.5] } },
    props: ['cabins', 'trawler'], weather: 'snow', life: { fish: ['herring', 'cod'], schools: 6, orca: 4, gull: 5, seal: 2, puffin: 0, whale: 0 },
    music: { root: 52, mode: [0, 2, 3, 7, 8], tempo: 72, mood: 'cold' },
    goals: [{ t: 'heat', v: 12.5, label: 'Score 12.5 in a heat' }, { t: 'rot', v: 360, label: 'Land a full-rotation air' }, { t: 'ride', v: 35, label: 'Ride one wave for 35 seconds' }],
  },
  {
    id: 'moonglow', name: 'Moonglow Bay', region: 'Night surf among limestone towers', size: '2.4 m', mood: 'Full moon, living light',
    blurb: 'Every turn lights up. Plankton burn blue wherever the water is torn, so the brightest line is the most radical one.',
    flip: 1, difficulty: .45, assist: 1.05, board: 'fish', unlock: 11,
    wave: { height: 2.45, peel: 6.5, hollow: .6, length: 420, plan: [{ kind: 'tube', len: 50, hollow: 1.0 }, { kind: 'wall', len: 64, hollow: .4 }, { kind: 'ramp', len: 36, hollow: .62, size: 1.1 }] },
    ocean: { wind: 3.6, fetch: 50, dir: -1.45, chop: 1.0, amp: .8 }, windZ: -1.8,
    sky: { id: 'glow', sunU: .599, el: 16, az: -.42, sun: [.95, 1.08, 1.38], tint: [.13, .17, .25], disc: .16, moon: 1.1, ambient: 3.0, gain: .85 },
    water: { uAbsorb: [.34, .10, .075], uScatter: [.007, .050, .080], uDeep: [.003, .025, .05], uRough: .05 }, glow: .85,
    exp: 1.45, fog: .00012, grade: { sat: 1.12, con: 1.05, high: [.98, 1.0, 1.04], shadow: [.92, .98, 1.14] },
    shore: 150, floor: { depth: 2.8, relief: 1, cover: .8, tint: [.8, .95, 1.1], tex: 'coral_ground_02' }, coral: 1, glowCoral: 1,
    terrain: { sector: [-1.6, 3.6], r0: 130, r1: 8000, mat: { green: [.34, .52, .36], sand: [1, .95, .9], rock: [1.1, 1.08, 1.05], slope: .55, beach: 3, strata: .7, amb: 2.7 },
      glsl: `float tower(vec2 p,vec2 c,float r,float h,float s){vec2 d=p-c;float l=length(d)+(fbmT(p*.03+s,4)-.5)*r*1.0+(fbmT(p*.12+s,3)-.5)*r*.25;float e=smoothstep(r,r*.80,l),q=min(max(l,0.)/r,1.);return e*h*(.14+.42*fbmT(p*.022+s*3.,4)+.78*sqrt(1.-q*q))-(1.-e)*20.;}
        float karst(vec2 p,float g,float s,float amt){vec2 id=floor(p/g);float h=-20.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 k=id+vec2(i,j);vec3 r=hash32(k+s);if(r.z>amt)continue;vec2 c=(k+.2+.6*r.xy)*g;h=max(h,tower(p,c,g*(.14+.16*r.x),g*(.30+.42*r.y),r.z*50.));}return h;}
        float land(vec2 p){float w=(fbmT(p*.003+4.,3)-.5)*160.;float s=smax(p.y-300.-w,p.x-3300.-w,200.);float h=min(s*.05,3.)+smoothstep(30.,140.,s)*8.*fbmT(p*.012,3)-smoothstep(0.,-80.,s)*15.;
        h=max(h,karst(p,430.,3.,step(520.,p.x)*step(-1500.,-p.y)*step(-2400.,p.y)*.55));h=max(h,smoothstep(60.,160.,s)*karst(p,360.,8.,.8));return h;}` },
    plants: { palm: { n: 260, z: [5, 120], h: [1.8, 30], size: [.8, 1.3] } },
    props: ['lanterns', 'longtails', 'bonfire'], weather: 'motes', life: { fish: ['lantern', 'idol'], schools: 7, jelly: 26, ray: 3, turtle: 1, dolphin: 3, bat: 14 },
    music: { root: 45, mode: [0, 3, 5, 7, 10], tempo: 80, mood: 'night' },
    goals: [{ t: 'heat', v: 13, label: 'Score 13.0 in a heat' }, { t: 'combo', v: 7, label: 'Link a 7-trick combo' }, { t: 'barrel', v: 2.5, label: 'Ride a glowing tube for 2.5 seconds' }],
  },
  {
    id: 'leviathan', name: 'Leviathan', region: 'Storm-swell giant', size: '13 m', mood: 'Force eight, lightning offshore',
    blurb: 'Once a decade the canyon off the lighthouse focuses a storm into this. Take the gun, set your line early, and do not look back.',
    flip: 0, difficulty: .7, assist: 1.1, board: 'gun', unlock: 14,
    wave: { height: 13, peel: 12.2, hollow: .42, length: 720, plan: [{ kind: 'wall', len: 170, hollow: .36 }, { kind: 'tube', len: 130, hollow: .85, size: 1.05 }, { kind: 'wall', len: 140, hollow: .30, size: .95 }] },
    ocean: { wind: 9.5, fetch: 160, dir: -1.2, chop: 1.1, amp: .95 }, windZ: -5.5,
    sky: { id: 'storm', sunU: .255, el: 46, az: .6, sun: [1.9, 1.95, 1.95], disc: 0, ambient: 1.25 },
    water: { uAbsorb: [.30, .115, .115], uScatter: [.016, .068, .066], uDeep: [.012, .040, .045], uRough: .085 },
    exp: 1.12, fog: .00030, grade: { sat: .94, con: 1.07, high: [.99, 1.0, 1.01], shadow: [.94, 1.0, 1.04] },
    shore: 260, floor: { depth: 13, relief: 1.6, cover: .8, tint: [.45, .45, .42], tex: 'coral_gravel' }, coral: 0, kelp: .5,
    terrain: { sector: [-1.1, 3.4], r0: 260, r1: 9000, mat: { green: [.42, .52, .30], sand: [.5, .48, .45], rock: [.75, .76, .76], rockSat: .3, slope: .78, beach: 1.5, strata: .7, forest: .25 },
      glsl: `float land(vec2 p){float w=(fbmT(p*.0021+6.,3)-.5)*420.+(fbmT(p*.013,3)-.5)*60.;float s=smax(p.y-620.-w,p.x-2300.-w+p.y*.35,300.);float fl=(fbmT(p*.03+3.,4)-.5)*30.;float top=125.+90.*(fbmT(p*.0016+1.,4)-.3);
        float h=-smoothstep(10.,-60.,s)*25.+smoothstep(-10.,14.,s+fl)*5.;float c=smoothstep(14.,46.,s+fl)*.75+smoothstep(56.,96.,s+fl)*.25;h=mix(h,top,c)+c*10.*(fbmT(p*.014,4)-.5)+smoothstep(100.,2400.,s)*260.*eroded(p*.0011,8);
        h=max(h,stack(p,vec2(1180.,330.),88.,96.,2.));h=max(h,stack(p,vec2(1420.,120.),52.,88.,5.));h=max(h,stack(p,vec2(1560.,30.),34.,56.,8.));h=max(h,stack(p,vec2(640.,470.),44.,60.,3.));return h;}` },
    mist: [[1300, 120, 700, 1700, 130, .7], [2200, 170, 900, 2300, 170, .75], [500, 130, 900, 1500, 130, .6], [2600, 120, -400, 2200, 130, .5]],
    props: ['lighthouse', 'helicopter'], weather: 'rain', storm: 1, life: { fish: ['cod', 'jack'], schools: 5, gull: 12, whale: 1, orca: 0, seal: 0 },
    music: { root: 43, mode: [0, 1, 3, 7, 8], tempo: 96, mood: 'storm' },
    goals: [{ t: 'heat', v: 14, label: 'Score 14.0 in a heat' }, { t: 'speed', v: 100, label: 'Hit 100 km/h' }, { t: 'finish', v: 1, label: 'Make it to the end of the bank' }],
  },
];

export const levelById = (id) => LEVELS.find((l) => l.id === id);
