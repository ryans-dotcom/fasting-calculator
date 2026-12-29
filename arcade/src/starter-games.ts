import type { CategoryId } from './lib/categories.ts'

export const STUDIO_ID = 'studio'
export const STUDIO_NAME = 'Insert-Prompt-Studio'

export interface StarterGame {
  slug: string
  title: string
  category: CategoryId
  tags: string[]
  description: string
  controls: string
  orientation: 'any' | 'landscape' | 'portrait'
  mobile: boolean
  featured?: boolean
}

export const STARTER_GAMES: StarterGame[] = [
  {
    slug: 'tannenboom', title: 'O Tannenboom', category: 'arcade', tags: ['christmas', 'launch', 'cannon', 'explosions', 'upgrades', 'distance'], featured: true, orientation: 'any', mobile: true,
    description: 'Load a Christmas tree into a cannon and fire it over the rooftops. Glide on tinsel wings, climb cloud staircases, dive through wreaths and hitch a ride on a comet. Ornaments are worth up to five times more in outer space, and the higher you are, the harder you can slam back down for a huge burst of speed. Bounce off dynamite, cocoa geysers, ski jumps and one very patient reindeer, finish goals to unlock new trees, and try to reach the North Pole, 5,000 meters away. Stay out of the wood chipper.',
    controls: 'Mouse or arrow keys: aim. Click or Space: fire when the power is high\nIn the air, click or Space: firecracker boost\nHold the mouse or Up: glide\nDown, from 50 m up or more: meteor slam\nPhone: drag to aim, tap to boost, hold to glide, swipe down to slam',
  },
  {
    slug: 'glimmerdeep', title: 'Glimmerdeep', category: 'arcade', tags: ['one-button', 'firefly', 'cave', 'flying', 'endless', 'daily'], featured: true, orientation: 'any', mobile: true,
    description: 'The cave is pitch dark until you fly through it. Hold to rise and let go to sink, and every mushroom, crystal and fern you pass lights up and plays a note. Your own glow is your fuel, so gather motes, rescue lost fireflies and skim the walls for more. Five glowing worlds, from mossy tunnels to ember veins, and a daily cave that is the same for everyone.',
    controls: 'Hold the mouse, Space or Up: rise\nLet go: sink\nPhone: hold anywhere to rise',
  },
  {
    slug: 'skyribbon', title: 'Skyribbon', category: 'puzzle', tags: ['drawing', 'physics', 'sledding', 'aurora', 'polar-bear', 'cozy'], featured: true, orientation: 'any', mobile: true,
    description: 'Paint ribbons of northern lights across the night sky, then let a polar bear cub ride them home on a little red sled. Green ribbons glide, pink ones boost and blue ones bounce. Solve eighteen nights with as little light as you can, try a new sky every day, or draw without limits.',
    controls: 'Drag to paint a ribbon\n1, 2, 3: glide, boost, bounce. E: eraser. Z: undo\nSpace or Ride: let go of the sled\nPhone: drag to paint and use the buttons',
  },
  {
    slug: 'comet-court', title: 'Comet Court', category: 'sports', tags: ['3d', 'ball', 'space', 'bosses', 'paddle', 'spin'], featured: true, orientation: 'any', mobile: true,
    description: 'A glass court in deep space, one comet and five giant rivals. Swipe your paddle as you hit to put spin on the ball and curve it round them. Beat a moth who hides among decoys, a whale who bends gravity, a clockwork owl, a pair of sun twins and the Comet Queen, and pick an upgrade after every win.',
    controls: 'Mouse: move the paddle, and swipe as you hit to curve the shot\nClick or Space: serve, or arm a Smash\nPhone: drag to move, tap to serve, press Smash when it is ready',
  },
  {
    slug: 'pufferpop', title: 'Pufferpop', category: 'puzzle', tags: ['chain-reaction', 'ocean', 'fish', 'aiming', 'physics', 'cute'], orientation: 'any', mobile: true,
    description: 'Spit one pearl at one pufferfish. It deflates, zooms off the way its nose points and pops every puffer it touches, and they do the same. Read the reef, find the first domino and watch it all go. Spiky, double, bubbled and golden puffers, currents, special pearls, forty reefs and a new one every day.',
    controls: 'Move the mouse to aim, further away for more power. Click to spit\nArrow keys and Space also work. R: start the reef again\nPhone: drag to aim, let go to spit',
  },
  {
    slug: 'kitetail', title: 'Kitetail', category: 'platformer', tags: ['running', 'momentum', 'fox', 'speedrun', 'kite', 'flow'], featured: true, orientation: 'any', mobile: true,
    description: 'A fox cub, a kite and a very long hill. Dive down slopes to gather speed, launch off the ramps, glide on rising wind and land smoothly to grow a rainbow tail behind you. The longer the tail, the faster you fly. Eight painted courses from golden hour to lantern night, with medals, a daily course and your own ghost to race.',
    controls: 'Space or Up: jump. Hold it to glide\nDown: dive downhill, and roll on the ground\nR: start again\nPhone: right thumb jumps and glides, left thumb dives and rolls',
  },
  {
    slug: 'tumblebot', title: 'Tumblebot', category: 'weird', tags: ['ragdoll', 'robot', 'physics', 'toys', 'sandbox', 'combo'], orientation: 'any', mobile: true,
    description: 'The curtain is up and this little robot lives to fall over. Fling, bounce, float and rocket Tumblebot around the stage for ninety seconds while the crowd shouts requests. Mix your toys and stay off the floor for huge combos, then spend your bolts on fourteen toys, silly hats, fresh paint and new stages. Every landing is a happy one.',
    controls: 'Mouse: grab and fling the robot, or click to use a toy\n1 to 9, or Q and E: change toy\nPhone: drag to fling, tap to use the chosen toy',
  },
  {
    slug: 'dust-bunny-siege', title: 'Dust Bunny Siege', category: 'strategy', tags: ['tower-defense', 'maze', 'desk', 'stationery', 'bunnies', 'bosses'], featured: true, orientation: 'any', mobile: true,
    description: 'It is late, your desk is a mess, and the dust bunnies want the last cookie. Build a maze out of your own stationery: rubber band slingers, sticky tape, staplers, ink bombs, a fan, a magnifying glass, a music box and a tiny vacuum. The longer the path, the better. Five desks, a boss every eighth wave and a new desk every day.',
    controls: 'Click a tool, then click the desk to place it\nClick a placed tool to upgrade or sell it\n1 to 8: choose a tool. N: next wave. F: faster\nPhone: tap a tool, then tap the desk',
  },
  {
    slug: 'inkdrop', title: 'Inkdrop', category: 'platformer', tags: ['precision', 'wall-jump', 'ink', 'minimal', 'replay', 'hard'], featured: true, orientation: 'any', mobile: true,
    description: 'You are one drop of ink on a clean sheet of paper, and nothing you do can be wiped away. Run, float and wall jump past thirsty red thorns to reach the seal. Every failed try leaves ink behind, and wet ink is faster to run on. When you finally make it, all your tries replay at once. Thirty pages, five painted chapters and a daily page.',
    controls: 'Arrow keys or A and D: run\nSpace or Up: jump. Hold it to float further\nJump against a wall to spring off it. R: try again\nPhone: thumb buttons on the screen',
  },
  {
    slug: 'deeper-mabel', title: 'Deeper, Mabel', category: 'adventure', tags: ['digging', 'mining', 'upgrades', 'mole', 'exploration', 'cozy'], featured: true, orientation: 'any', mobile: true,
    description: 'Something is rumbling under the village, and a voice on Nan\'s old radio keeps saying: deeper, Mabel. Drive a little drill pod down through roots, fossils, crystal caves, glowing mushrooms and ember rock. Sell what you find, build a better drill, and look for the twelve things Nan left behind. There is something at the bottom, and it purrs.',
    controls: 'Arrow keys or WASD: dig down and sideways, fly up\n1 to 4: dynamite, bungee home, fuel can, patch kit\nE, Enter or Space at the shed: upgrades\nPhone: hold and drag to steer',
  },
  {
    slug: 'puddlewick', title: 'Puddlewick', category: 'adventure', tags: ['life-sim', 'story', 'storybook', 'choices', 'cozy', 'mystery'], featured: true, orientation: 'any', mobile: true,
    description: 'You have thirty days in a crooked, rainy little town. Bake bread, fish, perform, mend watches and make friends with a hedgehog, an owl, a swan, a badger, an otter and a toad. But why does nobody talk about the moon, and why does the puddle by the harbour grow every night? Choose who you become at the Lantern Festival. Ten endings to find.',
    controls: 'Arrow keys or A and D: walk. Up or Enter: open a door\nClick a door to walk there and go in\nSpace or click: play the little games\nPhone: tap a door, or hold the street to walk',
  },
  {
    slug: 'scarab-slam', title: 'Scarab Slam', category: 'sports', tags: ['party', 'multiplayer', 'online', 'beetles', 'desert', 'physics'], featured: true, orientation: 'any', mobile: true,
    description: 'Beetles on dung balls, on a stone disc in the desert sky, and only one may stay. Roll to grow bigger and heavier, then bump everyone else off before the rings fall away. Climb the Sun Disc alone against eight rivals, each with a trick, a tell and a weak spot. Or play with up to four, on your own screens, with bots filling the empty seats.',
    controls: 'Arrow keys, WASD or hold the mouse: roll\nSpace or Dash: dash\nPhone: thumb to roll, button to dash',
  },
  {
    slug: 'gargoyle-grin', title: 'Gargoyle Grin', category: 'puzzle', tags: ['party', 'multiplayer', 'online', 'faces', 'funny', 'drawing'], orientation: 'any', mobile: true,
    description: 'A cathedral full of rubber-faced gargoyles is having its portrait painted. Pull noses, ears, brows and fangs until your face matches the golden one, before the candle burns out. Eight stone rivals each play a dirty trick, and each trick gives itself away. Up to four can pull faces together, each on their own screen.',
    controls: 'Mouse: drag the glowing dots\nSpace: next dot. Arrow keys: move it\nPhone: drag the dots with a finger',
  },
  {
    slug: 'cut-it-close', title: 'Cut It Close', category: 'action', tags: ['party', 'multiplayer', 'online', 'cookies', 'dodge', 'bakery'], orientation: 'any', mobile: true,
    description: 'You are a cookie. The giant cookie cutter is coming down. Get to a hole in its shadow before it lands, and stand as near the rim as you dare. The holes shrink, turn, slide and lie. Work through eight bakery rivals from a nervous gingerbread boy to the burnt one at the back of the oven, or be the last cookie standing among four.',
    controls: 'Arrow keys, WASD or hold the mouse: run\nSpace or Shove: dash, and push\nPhone: thumb to run, button to shove',
  },
  {
    slug: 'yak-attack', title: 'Yak Attack', category: 'action', tags: ['party', 'multiplayer', 'online', 'yaks', 'snow', 'dodge'], featured: true, orientation: 'any', mobile: true,
    description: 'Yaks come down the mountain pass, and they do not go round you. Slip through the gaps, spring over a woolly back, and stay on the ledge longer than everyone else. Eight mountain rivals each have a habit you can learn and beat. Play the climb alone, or bring up to four players together from separate computers and phones.',
    controls: 'Arrow keys, WASD or hold the mouse: run\nSpace or Leap: jump a yak, or shove a neighbor\nPhone: thumb to run, button to leap',
  },
  {
    slug: 'lilypanic', title: 'Lilypanic', category: 'arcade', tags: ['party', 'multiplayer', 'online', 'frogs', 'pond', 'reaction'], orientation: 'any', mobile: true,
    description: 'The Maestro holds up a flower. Six lily pads are about to sink, and yours had better be the seventh. Hop, shove and leap across the moonlit pond while the pads turn, the flowers trade places and the sign plays tricks. Eight pond rivals in the solo ladder, and room for four frogs online. The last one dry wins.',
    controls: 'Arrow keys, WASD or hold the mouse: hop about\nSpace or Leap: jump the gap, or shove\nPhone: thumb to hop, button to leap',
  },
  {
    slug: 'captain-puffin-says', title: 'Captain Puffin Says', category: 'arcade', tags: ['party', 'multiplayer', 'online', 'reaction', 'memory', 'puffin'], featured: true, orientation: 'any', mobile: true,
    description: 'Left, right, up, down. The captain gives the signal and the crew copies it, and whoever gets it wrong is slapped with a wet fish. Watch for bluffs, red flags that mean the opposite, and whole messages in one go. Eight captains to outlast alone, each with a giveaway, or one crew of up to four on separate screens.',
    controls: 'Arrow keys or WASD: raise your flags\nPhone: tap the arrows, or swipe',
  },
  {
    slug: 'teacup-derby', title: 'Teacup Derby', category: 'racing', tags: ['party', 'multiplayer', 'online', 'one-button', 'mice', 'slot-cars'], featured: true, orientation: 'any', mobile: true,
    description: 'Mice race china teacups on golden rails, between the cake stand and the teapot. There is one button. Hold it to go, and let go before the bend, or you will wear the tea. Beat eight rivals on four tables, from a nervous kitchen mouse to the cat who owns the house, or line up four cups with friends on their own screens.',
    controls: 'Hold Space, Up or the mouse: go\nLet go: slow down for the bend\nPhone: hold anywhere, or hold Go',
  },
  {
    slug: 'comet-skip', title: 'Comet Skip', category: 'arcade', tags: ['party', 'multiplayer', 'online', 'one-button', 'rhythm', 'space'], featured: true, orientation: 'any', mobile: true,
    description: 'Recess at Moon School. Two robots swing a comet, and you jump it. Tap to hop, hold to float, and read the colors: orange is fat, white has frozen at the top, and pink means a second one is coming. Every turn of the rope plays a note, so listen. Eight classmates to outlast, and a yard big enough for four players online.',
    controls: 'Space or click: tap to hop, hold to float\nPhone: tap to hop, hold to float',
  },
  {
    slug: 'night-overpass', title: 'Night Overpass', category: 'racing', tags: ['3d', 'driving', 'endless', 'neon'], featured: true, orientation: 'any', mobile: true,
    description: 'Late night, empty tank of patience, a city that never turns its lights off. Weave through traffic at silly speeds and pass as close as you dare. Near misses build your combo and fill your boost.',
    controls: 'Arrow keys or A and D: steer\nSpace or up arrow: boost\nPhone: drag to steer, two fingers to boost',
  },
  {
    slug: 'thistle-keep', title: 'Thistle Keep', category: 'strategy', tags: ['tower-defense', 'garden', 'bugs'], featured: true, orientation: 'any', mobile: true,
    description: 'Every bug in the county wants your roses. Plant thistles, puffballs, sundews and sunflowers along the path, upgrade the ones that work, and hold out for 20 waves. Then see how much longer you last.',
    controls: 'Click a plant card, then click the grass\nClick a plant to upgrade it or dig it up\n1 to 4: choose a plant. Space: send the next wave',
  },
  {
    slug: 'lantern-keeper', title: 'Lantern Keeper', category: 'action', tags: ['survival', 'roguelite', 'night'], featured: true, orientation: 'any', mobile: true,
    description: 'You have the only light for miles, and every moth in the dark has noticed. Keep walking, gather embers, and choose a new trick each time you level up. A moth queen turns up every minute, on the minute.',
    controls: 'WASD or arrow keys: walk\nSparks throw themselves\n1, 2, 3: pick an upgrade\nPhone: drag anywhere',
  },
  {
    slug: 'pocket-putt', title: 'Pocket Putt', category: 'sports', tags: ['mini-golf', 'physics', 'relaxing'], orientation: 'any', mobile: true,
    description: 'Nine tiny golf holes on nine tiny islands, with bumpers, a windmill, sliding walls and one very inconvenient pond. A round takes about four minutes. Beating your best takes the rest of the evening.',
    controls: 'Drag back anywhere, aim, and let go to putt',
  },
  {
    slug: 'moon-bakery', title: 'Moon Bakery', category: 'clicker', tags: ['idle', 'cozy', 'space'], orientation: 'any', mobile: true,
    description: 'Tap the moon pie. Hire moon mice. Then star ovens, comet couriers and a rocket with a fridge in it. Your kitchen keeps baking while you are away, and falling stars are always worth chasing.',
    controls: 'Click or tap the pie (or press Space)\nBuy helpers from the kitchen list\nClick falling stars',
  },
  {
    slug: 'chimney-fox', title: 'Chimney Fox', category: 'platformer', tags: ['one-button', 'climbing', 'endless'], orientation: 'any', mobile: true,
    description: 'One button, two walls, and soot that never stops rising. Leap from side to side, turn back in midair, and mind the nails. Bats do not share chimneys.',
    controls: 'Space, click or tap: leap to the other wall\nPress again in midair to turn back',
  },
  {
    slug: 'bend-light', title: 'Bend Light', category: 'puzzle', tags: ['logic', 'mirrors', 'minimal'], orientation: 'any', mobile: true,
    description: 'Turn the mirrors until every beam reaches the gem of its own color. It starts gently and grows without limit, because each level is built fresh as you arrive.',
    controls: 'Click or tap a mirror to turn it',
  },
  {
    slug: 'skyline-stack', title: 'Skyline Stack', category: 'arcade', tags: ['stacking', 'timing', 'one-button'], orientation: 'any', mobile: true,
    description: 'Drop each floor on top of the last one. Miss the edge and the extra slides off into the street. Three perfect drops in a row and your tower starts growing back.',
    controls: 'Space, click or tap: drop the floor',
  },
]
