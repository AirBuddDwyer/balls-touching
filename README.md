# It's Not Gay Unless Balls Are Touching

[Play on Strictly Propane](https://strictlypropane.cc/balls/)

Six holes of mini golf on a pool table. Get the white ball as close as you can to the numbered ball. Touch it at any point and the shot is a foul.

You get three tries per hole. Keep a result early or take another shot. Your smallest clean gap counts, even if a later shot goes wrong. Three fouls on one hole cost 2,000 mm. The lowest total wins. Clean rounds qualify for a personal record in this browser.

## Play

Drag anywhere toward your shot, then release. Drag farther for more power. Watch the percentage by the cue or adjust the power slider. The dotted path follows rebounds to the predicted stop ring. A red X marks a shot that would touch the numbered ball.

| Key | Action |
| --- | --- |
| Left / Right or A / D | Turn |
| Up / Down or W / S | Change power |
| Shift | Fine adjustments |
| Space | Shoot or continue |
| R | Retry a shot |
| Esc / M | Pause / mute |

## Run locally

Open `index.html` with the included `three.min.js` beside it in a WebGL 2 browser. No build or server is required. Run `node physics.test.cjs` to check contact, near misses, rebounds and a playable route through each hole.

## Physics

The balls are 72 mm in diameter. Their centers move on a level 1.8 × 0.8 m table at 120 simulation steps per second. Each shot starts in pure roll with constant rolling resistance. The solver checks the entire path to the first collision, applies a normal impulse and simulates the remaining time. Cushions and posts have a coefficient of restitution of 0.82. Equal-mass ball collisions use 0.94. The score measures edge-to-edge distance at rest. The model omits sliding, side spin and jumps.

Built with the [Omarchy](https://omarchy.org/) Game Vibes template and [three.js](https://threejs.org/). Their license notices are included.
