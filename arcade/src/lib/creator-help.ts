/**
 * Everything a creator (or their AI) needs to know to make a game work here, in one place.
 * The upload page, the guide and /guide.txt all read from this file, so they cannot disagree.
 */

/** The one line that puts a game on the leaderboard. */
export const SCORE_LINE = 'window.postHighScore?.(score)'

export const SCORE_ASK = `Each time a round ends (game over, win or time up), call ${SCORE_LINE} once, with the final score as a plain number. The website uses it for the leaderboard.`

/** For a game that already works and only needs a leaderboard. */
export const SCORE_PROMPT = `My game goes on a website with leaderboards. Please add this to it:

${SCORE_ASK}

Do not change anything else. Then give me the complete file again.`

/** For a new game, or one that needs packaging. */
export const AI_PROMPT = `I want to publish this game on a website for browser games. Please make it fit these rules and give me the finished result:

1. Give me ONE complete HTML file with all CSS and JavaScript inside it. If the game needs separate image, sound or model files, put everything in one folder with index.html at the top level and use relative paths like "images/ship.png". Never start a path with a slash.
2. Make the game fill the whole browser window and resize with it. Use devicePixelRatio so it is sharp on high-resolution screens.
3. Support keyboard and mouse, and also touch controls for phones.
4. ${SCORE_ASK} Also show the score on the screen as "Score: 123" while playing. Skip this if the game has no score.
5. Save progress with localStorage, not with a server or IndexedDB.
6. Start sound only after the first click, tap or key press.
7. If you use a library, load it from cdnjs.cloudflare.com, cdn.jsdelivr.net or unpkg.com with a fixed version number.
8. Do not use an online service while playing: no logins, no outside servers, no AI services, no API keys. Do not add ads, trackers or links to other sites.
9. Use only original names, art and music.`

/** A complete tiny game that follows every rule. Shown in the guide, and small enough to read. */
export const EXAMPLE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dot Dash</title>
<style>html, body { margin: 0; height: 100%; overflow: hidden; background: #1d1640 } canvas { display: block; touch-action: none }</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c = document.getElementById('c'), x = c.getContext('2d')
let W, H, dot = { x: 0, y: 0, r: 40 }, score = 0, left = 0, last = 0
let best = Number(localStorage.getItem('best') || 0)          // saves work by themselves

function resize() {                                           // fills any screen, sharply
  const d = devicePixelRatio || 1
  W = innerWidth; H = innerHeight
  c.width = W * d; c.height = H * d
  c.style.width = W + 'px'; c.style.height = H + 'px'
  x.setTransform(d, 0, 0, d, 0, 0)
  move()
}
function move() { dot.x = 50 + Math.random() * (W - 100); dot.y = 90 + Math.random() * (H - 140) }

c.addEventListener('pointerdown', (e) => {                    // finger and mouse in one
  if (left <= 0) { score = 0; left = 15; return move() }
  if (Math.hypot(e.clientX - dot.x, e.clientY - dot.y) < dot.r) { score++; move() }
})

function gameOver() {
  best = Math.max(best, score)
  localStorage.setItem('best', best)
  ${SCORE_LINE}                        // puts it on the leaderboard
}

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now   // same speed on every screen
  if (left > 0 && (left -= dt) <= 0) gameOver()
  x.fillStyle = '#1d1640'; x.fillRect(0, 0, W, H)
  x.fillStyle = '#ffc53d'; x.beginPath(); x.arc(dot.x, dot.y, dot.r, 0, 7); x.fill()
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 24px sans-serif'
  x.fillText('Score: ' + score, W / 2, 40)
  x.fillText(left > 0 ? Math.ceil(left) + ' seconds left' : 'Tap to start. Best: ' + best, W / 2, 72)
  requestAnimationFrame(frame)
}
addEventListener('resize', resize); resize(); requestAnimationFrame(frame)
</script>
</body>
</html>`

/** What a saved score setting means, in words. "@coins" is a number on the screen, "best" a saved one. */
export const scoreSource = (key: string) =>
  !key ? 'The game reports it' : key.startsWith('@') ? `“${key[1].toUpperCase()}${key.slice(2)}” on the game’s screen` : `The best score it saves as “${key}”`
