// Everyone you can meet, in the order you meet them.
// ai:   speed m/s, react s, skill 0-1 (clean contact), err (unforced mistakes), ease (how much spare time
//       their shots leave you, in seconds: lower is crueller), grit (chance to get up), rate (special shots)
// look: read by body.js
export const CIRCUITS = [
  { id: 'minor', name: 'Rec Center Circuit', court: 'gym' },
  { id: 'major', name: 'Downtown Circuit', court: 'club' },
  { id: 'world', name: 'World Circuit', court: 'arena' },
  { id: 'title', name: 'Championship', court: 'throne' },
]

export const ROSTER = [
  {
    id: 'doug', head: 'WAFFLES TOASTED', pitch: 140, acts: { win: 'laugh', point: 'pump', tell: 'laugh' }, name: 'Doug Waffles', nick: 'The Weekend Dad', circuit: 'minor', court: 'gym', target: 5, pace: 0.86,
    from: 'His garage', age: 47, record: '1 win, 98 losses', fact: 'Got the gym membership for his birthday. Eleven years ago.',
    weak: { kind: 'lob', tip: 'Doug cannot track a high ball. Lob him and watch him spin.' },
    special: { name: 'The Moonball', tip: 'He giggles before a Moonball. It bounces sky high, so back up and wait for it.', type: 'lob', env: { floor: 0.95 }, speed: 0.95, tell: 0.7 },
    ai: { speed: 3.3, react: 0.5, skill: 0.4, err: 0.13, ease: 0.95, spread: 0.3, power: 0, grit: 0.1, recover: 0.35, rate: 0.12, love: { lob: 0.25 } },
    say: { intro: 'Hey champ! Go easy on the knees, okay?', win: 'Wait, I won? Somebody call my wife!', lose: 'Worth it. Who wants orange slices?', point: ['Dad power!', 'Still got it!', 'Was that legal?'], hurt: ['Ow, my back.', 'Time out? No?', 'I need a juice box.'] },
    look: { skin: '#f0b98f', hair: 'balding', hairColor: '#8a5a34', shirt: '#f4c542', shorts: '#3d6bb3', socks: '#ffffff', shoes: '#e9e9e4', trim: '#d9432f', belly: 1, build: 0.35, height: 0.99, head: 1.04, nose: 1.35, moustache: 'broom', glasses: 'square', band: '#ffffff', print: 'dad', racquet: '#5aa9e6' },
  },
  {
    id: 'wallace', head: 'FULL TILT', pitch: 210, acts: { win: 'dance', point: 'jump', tell: 'point' }, name: 'Wallace Bankshot', nick: 'The Human Pinball', circuit: 'minor', court: 'gym', target: 5, pace: 0.9,
    from: 'An arcade basement', age: 24, record: '9 wins, 14 losses', fact: 'Has never once hit a ball in a straight line on purpose.',
    weak: { kind: 'middle', tip: 'All angles, no middle. Hit it straight up the center and he ties himself in knots.' },
    special: { name: 'Tilt!', tip: 'When he winks, the ball is about to zigzag. Hold the middle and wait it out.', type: 'drive', env: { zig: 15 }, speed: 0.92, tell: 0.6 },
    ai: { speed: 3.85, react: 0.42, skill: 0.5, err: 0.1, ease: 0.78, spread: 0.28, power: 0.2, grit: 0.2, recover: 0.45, rate: 0.17, love: { wide: 0.5 } },
    say: { intro: 'Angles, my friend. It is all angles.', win: 'High score! Put my initials in.', lose: 'Tilt. Totally tilted.', point: ['Bank it!', 'Off the glass!', 'Bonus ball!'], hurt: ['Straight is boring!', 'That is not an angle!', 'Rude geometry!'] },
    look: { skin: '#c98a5e', hair: 'curly', hairColor: '#2b1c18', shirt: '#7b3fd0', shorts: '#23232b', socks: '#ff8a3c', shoes: '#ff8a3c', trim: '#ffd23f', belly: 0, build: 0.05, height: 1.04, head: 1, nose: 1, glasses: 'goggles', print: 'target', racquet: '#ffd23f' },
  },
  {
    id: 'nana', head: 'GRANDMA GROUNDED', pitch: 290, acts: { win: 'bow', point: 'laugh', tell: 'laugh' }, name: 'Nana Thunder', nick: 'Sweet as Pie', circuit: 'minor', court: 'gym', target: 5, pace: 0.9,
    from: 'Two doors down', age: 78, record: '212 wins, 6 naps', fact: 'Brought cookies. The cookies are a trap.',
    weak: { kind: 'power', tip: 'She has all the touch in the world and none of the hurry. Load up a full power drive.' },
    special: { name: 'The Purl Drop', tip: 'A big wind-up and a sweet smile means a tiny drop shot. Sprint forward!', type: 'kill', env: {}, speed: 0.62, tell: 0.55, y: 0.5 },
    ai: { speed: 3.9, react: 0.4, skill: 0.55, err: 0.1, ease: 0.66, spread: 0.26, power: 0, grit: 0.35, recover: 0.7, rate: 0.22, love: { lob: 0.3, kill: 0.15 } },
    say: { intro: 'You look thin, dear. Are you eating?', win: 'Do put a sweater on before you cry.', lose: 'Oh, well played! Take a cookie.', point: ['Bless your heart.', 'Mind the corner, dear.', 'Too slow, sweetie.'], hurt: ['Goodness me!', 'Where are my glasses?', 'In my day that was rude!'] },
    look: { skin: '#f3cdb4', hair: 'bun', hairColor: '#e8e6ee', shirt: '#e889b0', shorts: '#7a5aa8', socks: '#ffffff', shoes: '#ffffff', trim: '#ffffff', belly: 0.45, build: 0.1, height: 0.86, head: 1.1, nose: 1.1, glasses: 'round', old: 1, lashes: 1, print: 'flower', racquet: '#e889b0' },
  },
  {
    id: 'max', head: 'PROTEIN SHAKEN', pitch: 100, acts: { win: 'flex', point: 'flex', tell: 'kiss' }, name: 'Max Protein', nick: 'The Human Bench Press', circuit: 'major', court: 'club', target: 7, pace: 0.98,
    from: 'The squat rack', age: 29, record: '31 wins, 5 broken walls', fact: 'Skips leg day. Skips it loudly.',
    weak: { kind: 'run', tip: 'Big engine, tiny tank. Send him left, right, left and he runs out of puff.' },
    special: { name: 'Protein Cannon', tip: 'When he kisses his bicep, get deep. It is pure speed, dead straight.', type: 'drive', env: {}, speed: 1.42, tell: 0.6 },
    ai: { speed: 4.1, react: 0.32, skill: 0.62, err: 0.08, ease: 0.5, spread: 0.24, power: 1.6, grit: 0.45, recover: 0.6, rate: 0.24, love: { drive: 0.4 } },
    say: { intro: 'Bro. Do you even lift racquets?', win: 'Gains! Emotional gains!', lose: 'Must have been a rest day.', point: ['Boom, bro!', 'Light weight!', 'Feel that pump?'], hurt: ['Need... scoop...', 'Bro, my cardio.', 'Spot me!'] },
    look: { skin: '#e0a070', hair: 'flat', hairColor: '#e5b84c', shirt: '#1f1f26', shorts: '#e23b3b', socks: '#1f1f26', shoes: '#e23b3b', trim: '#f4f4f4', belly: -0.1, build: 1, height: 1.08, head: 0.9, nose: 1.05, jaw: 1.35, tank: 1, print: 'bolt', racquet: '#e23b3b' },
  },
  {
    id: 'dj', head: 'RECORD SCRATCHED', pitch: 235, acts: { win: 'dance', point: 'dance', tell: 'hands' }, name: 'DJ Ricochet', nick: 'Drops Everything', circuit: 'major', court: 'club', target: 7, pace: 1.0,
    from: 'The after party', age: 31, record: '40 wins, 11 noise complaints', fact: 'Only plays at 120 beats per minute.',
    weak: { kind: 'variety', tip: 'She plays in rhythm. Use a different shot every time and she loses the beat.' },
    special: { name: 'Drop the Bass', tip: 'Hands in the air means the ball will hang, then drop. Do not swing early!', type: 'drive', env: { freeze: { after: 0.36, dur: 0.6 } }, speed: 1.05, tell: 0.6 },
    ai: { speed: 4.45, react: 0.29, skill: 0.66, err: 0.075, ease: 0.42, spread: 0.24, power: 0.6, grit: 0.45, recover: 0.7, rate: 0.27, love: { wide: 0.2 } },
    say: { intro: 'You hear that? That is your exit music.', win: 'Encore? You could not handle one.', lose: 'Okay. That was a banger.', point: ['Wicka wicka!', 'Drop it!', 'Run it back!'], hurt: ['Record scratch!', 'Off beat, off beat!', 'Who killed the music?'] },
    look: { skin: '#7a4a30', hair: 'puffs', hairColor: '#1d1420', shirt: '#13b8a6', shorts: '#1b1b2a', socks: '#ff4fa3', shoes: '#f5f5f5', trim: '#ff4fa3', belly: 0, build: 0.12, height: 0.97, head: 1.05, nose: 0.9, lashes: 1, headphones: '#ff4fa3', print: 'wave', racquet: '#13b8a6' },
  },
  {
    id: 'penny', head: 'BOOKS BALANCED', pitch: 250, acts: { win: 'point', point: 'shrug', tell: 'point' }, name: 'Penny Ledger', nick: 'The Auditor', circuit: 'major', court: 'club', target: 7, pace: 1.02,
    from: 'Floor 14, Compliance', age: 38, record: '87 wins, 0 receipts missing', fact: 'Has a spreadsheet about you. It has tabs.',
    weak: { kind: 'variety', tip: 'She books every shot you repeat. Mix all three shots and her forecast falls apart.' },
    special: { name: 'Final Audit', tip: 'She clicks her pen, then finds the corner you are farthest from. Move the moment you hear it.', type: 'drive', env: {}, speed: 1.12, tell: 0.5, cruel: 1 },
    ai: { speed: 4.75, react: 0.25, skill: 0.78, err: 0.045, ease: 0.34, spread: 0.16, power: 0.5, grit: 0.5, recover: 0.95, rate: 0.26, love: {} },
    say: { intro: 'I have reviewed your footwork. There are findings.', win: 'Case closed. Sign here, and here.', lose: 'This will be appealed in writing.', point: ['As projected.', 'Deductible.', 'Noted for the file.'], hurt: ['An irregularity!', 'That was not forecast.', 'Recalculating.'] },
    look: { skin: '#e8b593', hair: 'bob', hairColor: '#7c2f1f', shirt: '#f2f2f0', shorts: '#2c3a55', socks: '#2c3a55', shoes: '#2c3a55', trim: '#2c3a55', belly: 0, build: 0, height: 1.0, head: 1, nose: 1, glasses: 'square', lashes: 1, print: 'tie', racquet: '#c9ced8' },
  },
  {
    id: 'count', head: 'COUNT COUNTED OUT', pitch: 115, acts: { win: 'laugh', point: 'bow', tell: 'hands' }, name: 'Count Backhand', nick: 'Lord of the Low Shot', circuit: 'world', court: 'castle', target: 9, pace: 1.05,
    from: 'A castle with one court', age: 642, record: 'Wins mostly at night', fact: 'The mirror on the back wall makes him very uncomfortable.',
    weak: { kind: 'lob', tip: 'Those ceiling lights are awfully bright. Lob it and make him look up.' },
    special: { name: 'Lights Out', tip: 'When his cape flares, the lights die. Follow the glow of the ball.', type: 'drive', env: {}, view: 'dark', speed: 1.08, tell: 0.6 },
    ai: { speed: 4.95, react: 0.23, skill: 0.78, err: 0.055, ease: 0.27, spread: 0.18, power: 0.8, grit: 0.6, recover: 0.85, rate: 0.28, love: { kill: 0.35 } },
    say: { intro: 'I vant... to win this in straight points.', win: 'Fangs for the match.', lose: 'Back to the box. Vat a pain in the neck.', point: ['Bleh! Bleh!', 'Delicious.', 'Batter up. I am the bat.'], hurt: ['Hisss!', 'My eyes!', 'Too bright!'] },
    look: { skin: '#cfd3e6', hair: 'widow', hairColor: '#14121c', shirt: '#f0ece4', shorts: '#17141f', socks: '#17141f', shoes: '#17141f', trim: '#a3122b', belly: 0, build: 0.1, height: 1.08, head: 1.0, nose: 1.25, jaw: 0.85, ears: 1.5, fangs: 1, cape: '#17141f', capeIn: '#a3122b', eye: '#c21d2f', print: 'medal', racquet: '#a3122b' },
  },
  {
    id: 'unit', head: 'MACHINE UNPLUGGED', pitch: 85, acts: { win: 'dance', point: 'pump', tell: 'rage' }, name: 'R4-LLY', nick: 'The Return Machine', circuit: 'world', court: 'lab', target: 9, pace: 1.08,
    from: 'Aisle 9', age: 2, record: '1,024 wins, 1 blue screen', fact: 'Was supposed to be a dishwasher.',
    weak: { kind: 'long', tip: 'It gets everything back, but it runs hot. Keep the rally going past eight shots and it overheats.' },
    special: { name: 'Overclock', tip: 'Red eyes mean a curveball that bends hard. Wait for it to turn before you commit.', type: 'drive', env: { curve: 26 }, speed: 1.15, tell: 0.5 },
    ai: { speed: 5.3, react: 0.13, skill: 0.88, err: 0.02, ease: 0.3, spread: 0.12, power: 1, grit: 0.6, recover: 1, rate: 0.27, love: { drive: 0.2 } },
    say: { intro: 'HELLO. YOUR LOSS HAS BEEN PRE-INSTALLED.', win: 'HA. HA. HA. LAUGHTER COMPLETE.', lose: 'PLEASE DO NOT UNPLUG. PLEASE.', point: ['RETURN SUCCESSFUL.', 'BEEP. THAT IS GLOATING.', 'SKILL ISSUE DETECTED.'], hurt: ['ERROR 404: BALL.', 'FAN SPEED: MAXIMUM.', 'WARM. TOO WARM.'] },
    look: { robot: 1, skin: '#c3ccd6', hair: 'antenna', hairColor: '#ff5a36', shirt: '#dfe6ec', shorts: '#4b5563', socks: '#9aa6b2', shoes: '#ff5a36', trim: '#ff5a36', belly: 0.3, build: 0.5, height: 1.0, head: 1.08, nose: 0, print: 'gauge', racquet: '#ff5a36' },
  },
  {
    id: 'zam', head: 'RABBIT, MEET HAT', pitch: 160, acts: { win: 'bow', point: 'laugh', tell: 'bow' }, name: 'The Great Zambini', nick: 'Now You See It', circuit: 'world', court: 'arena', target: 9, pace: 1.1,
    from: 'Behind the curtain', age: 'A magician never tells', record: 'Pick a number', fact: 'Sawed his last opponent in half. Won 11 to 0 and 11 to 0.',
    weak: { kind: 'backhand', tip: 'His cards are up his left sleeve. Make him hit backhands and they spill out.' },
    special: { name: 'Three Ball Monte', tip: 'After the flourish there are three balls. Only the real one has a shadow.', type: 'drive', env: {}, view: 'decoys', speed: 1.05, tell: 0.55 },
    ai: { speed: 5.3, react: 0.2, skill: 0.84, err: 0.04, ease: 0.2, spread: 0.16, power: 1, grit: 0.65, recover: 0.95, rate: 0.32, love: { wide: 0.3, kill: 0.15 } },
    say: { intro: 'Watch closely. Your lead will vanish.', win: 'Ta-da! And now, your dignity: gone!', lose: 'How did you do that? No, really. How?', point: ['Abracadabra!', 'Is this your card?', 'Poof!'], hurt: ['The rabbit saw that!', 'Wrong sleeve!', 'Smoke bomb! Smoke bomb!'] },
    look: { skin: '#b87a52', hair: 'slick', hairColor: '#241a22', shirt: '#1c5b46', shorts: '#15151c', socks: '#f0c040', shoes: '#15151c', trim: '#f0c040', belly: 0.1, build: 0.15, height: 1.05, head: 1.02, nose: 1.2, moustache: 'curl', hat: '#15151c', cape: '#1c5b46', capeIn: '#f0c040', print: 'vest', racquet: '#f0c040' },
  },
  {
    id: 'titania', head: 'VOLT SHOCKED', pitch: 200, acts: { win: 'point', point: 'flex', tell: 'rage' }, name: 'Titania Volt', nick: 'The Undefeated', circuit: 'title', court: 'throne', target: 11, pace: 1.12,
    from: 'The top', age: 33, record: '500 wins, 0 losses', fact: 'The last person to take a point off her got a plaque.',
    weak: { kind: 'perfect', tip: 'No bad habits. Only perfect timing hurts her, so watch the ring and wait for gold.' },
    special: { name: 'Thunderclap', tip: 'Lightning in her eyes, then speed and curve together. A perfect return stuns her.', type: 'drive', env: { curve: 17 }, speed: 1.36, tell: 0.45 },
    ai: { speed: 5.5, react: 0.18, skill: 0.88, err: 0.035, ease: 0.19, spread: 0.14, power: 1.2, grit: 0.75, recover: 1, rate: 0.28, love: { kill: 0.2 }, rage: 1 },
    say: { intro: 'You climbed all this way to look up at me.', win: 'Five hundred and one.', lose: 'Finally. Somebody made it interesting.', point: ['Next.', 'Is that all?', 'Kneel.'], hurt: ['Good. Again.', 'You felt that?', 'Now I am awake.'] },
    look: { skin: '#8d5a3b', hair: 'pony', hairColor: '#f4f0ff', shirt: '#f0b429', shorts: '#1a1036', socks: '#f0b429', shoes: '#1a1036', trim: '#ffffff', belly: 0, build: 0.55, height: 1.12, head: 0.95, nose: 0.95, lashes: 1, band: '#f0b429', print: 'crown', eye: '#3fd0ff', racquet: '#f0b429', aura: '#ffd34d' },
  },
  {
    id: 'shadow', head: 'NEW CHAMP BEATS SELF', pitch: 70, acts: { win: 'point', point: 'shrug', tell: 'rage' }, name: 'Your Shadow', nick: 'It Knows Your Moves', circuit: 'title', court: 'void', target: 11, pace: 1.14, secret: 1,
    from: 'Behind you', age: 'Same as you', record: 'Never missed a workout', fact: 'Appears only to champions.',
    weak: { kind: 'variety', tip: 'It copies you. So stop being you: change the shot every time.' },
    special: { name: 'Eclipse', tip: 'Dark and fast, with a bend at the end. Follow the glow and trust your feet.', type: 'drive', env: { curve: 14 }, view: 'dark', speed: 1.3, tell: 0.42 },
    ai: { speed: 5.7, react: 0.16, skill: 0.9, err: 0.03, ease: 0.16, spread: 0.14, power: 1.4, grit: 0.8, recover: 1, rate: 0.3, love: { kill: 0.2, wide: 0.2 }, rage: 1 },
    say: { intro: '...', win: '...', lose: '...!', point: ['...', '. . .', '...'], hurt: ['!', '...?', '!!'] },
    look: { shadow: 1, skin: '#1a1c2c', hair: 'short', hairColor: '#0c0d16', shirt: '#14162a', shorts: '#0c0d16', socks: '#14162a', shoes: '#0c0d16', trim: '#7df9ff', belly: 0, build: 0.3, height: 1.02, head: 1, nose: 1, eye: '#7df9ff', band: '#7df9ff', print: 'none', racquet: '#7df9ff', aura: '#4be3ff' },
  },
]
export const byId = (id) => ROSTER.find((r) => r.id === id)

export const COACH = { id: 'coach', name: 'Coach Marge', look: { skin: '#a8693f', hair: 'short', hairColor: '#c9c4cc', shirt: '#d9432f', shorts: '#22242e', socks: '#ffffff', shoes: '#ffffff', trim: '#ffffff', belly: 0.55, build: 0.3, height: 0.93, head: 1.08, nose: 1.1, old: 0.6, lashes: 1, band: '#ffffff', print: 'whistle', racquet: '#ffffff' } }

export const TRAINING = [
  { id: 'foot', name: 'Footwork', text: 'Run faster', max: 5 },
  { id: 'power', name: 'Power', text: 'Hit harder and hurt more', max: 5 },
  { id: 'control', name: 'Control', text: 'Wider perfect timing, fewer mistakes', max: 5 },
  { id: 'heart', name: 'Heart', text: 'Take less damage and get up quicker', max: 5 },
]
export const humanStats = (up = {}) => ({
  speed: 5.05 + (up.foot || 0) * 0.17,
  power: (up.power || 0) * 0.45,
  control: up.control || 0,
  heart: up.heart || 0,
  reach: 1.3,
})

export const ITEMS = {
  big: { name: 'Mega Racquet', color: '#ffb020', text: 'Your racquet is the size of a door', kind: 'self', dur: 10 },
  rocket: { name: 'Rocket Shoes', color: '#ff5a36', text: 'Go, go, go', kind: 'self', dur: 8 },
  bubble: { name: 'Second Chance', color: '#7fd8ff', text: 'Saves you from one lost point', kind: 'self', dur: 40 },
  fire: { name: 'Fireball', color: '#ff3d1f', text: 'Your next shot is on fire', kind: 'ball' },
  curve: { name: 'Banana Curve', color: '#b6f04a', text: 'Your next shot bends', kind: 'ball' },
  beach: { name: 'Beach Ball', color: '#ff7ac0', text: 'Your next shot is huge and floaty', kind: 'ball' },
  triple: { name: 'Triple Trouble', color: '#c99bff', text: 'Your next shot brings two fakes', kind: 'ball' },
  freeze: { name: 'Brain Freeze', color: '#9be8ff', text: 'Freezes them solid', kind: 'foe', dur: 1.25 },
  chicken: { name: 'Chicken', color: '#fff2c8', text: 'They are a chicken now', kind: 'foe', dur: 6 },
  shrink: { name: 'Shrink Ray', color: '#8affc1', text: 'Tiny opponent, tiny arms', kind: 'foe', dur: 8 },
  peel: { name: 'Banana Peel', color: '#ffe14a', text: 'Drops at your feet. Lead them over it', kind: 'trap' },
}
export const COURT_EVENTS = {
  moon: { name: 'Moon Gravity', text: 'Everything floats' },
  bumpers: { name: 'Pinball Wall', text: 'Mind the bumpers' },
  ice: { name: 'Fresh Ice', text: 'No brakes' },
  heads: { name: 'Big Heads', text: 'No reason. Just heads' },
  disco: { name: 'Disco Inferno', text: 'Both of you get rocket shoes' },
  bouncy: { name: 'Super Bouncy', text: 'The floor is a trampoline' },
}
