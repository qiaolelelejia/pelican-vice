# Pelican Vice

**Steal rides. Rule the coast.**

A funny, sun-soaked, free-roaming 3D caper about a pelican on a bicycle, a coast full of worse-behaved pelicans, and a pawn shop that asks no questions. Built as a self-contained browser game with Three.js, procedural audio and an original cast, city, look and soundtrack.

![Pelican Vice — Marigold Mile at 2:42 PM](docs/pelican-vice-start.png)

## Play now

**Play online:** **https://qiaolelelejia.github.io/pelican-vice/**

The published site is the production build from `dist/`, pushed to the `gh-pages` branch and served by GitHub Pages. To update it after source changes, run `pnpm run build` and publish the fresh contents of `dist/` to `gh-pages`.

For local development, the production build can also be served at **http://127.0.0.1:4173/**:

```bash
pnpm install
pnpm run build
pnpm run preview      # http://127.0.0.1:4173/
```

Or `pnpm run dev` for the Vite dev server at `http://127.0.0.1:5173/`.

You start already rolling on **Sunny D.**, on the Marigold Mile, with **Babs Beakman** and her mint cruiser right ahead. No splash screen, no start button.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Pedal forward | `W` / `↑` | hold **▲ PEDAL** |
| Brake, then back up | `S` / `↓` | hold **▼ BRAKE** |
| Steer left / right | `A` `D` / `←` `→` | **◀ ▶ TURN** |
| Fish-oil boost | hold `Space` / `Shift` | hold **» BOOST** |
| Snatch a ride | `E` | **✦ SNATCH** |
| Tail kick | `F` | **↯ KICK** |
| Pause / resume | `P` / `Esc` | pause button, top right |
| Ride again after a bust | `R` / `Enter` | **RIDE AGAIN** |
| Radio mute | click the radio chip | pause menu → Sound |

Steering is always relative to the rider's point of view: left is left, right is right, on every turn and even while reversing. Prompt chips at the bottom of the road are clickable/tappable too.

## The loop

1. **Find a ride.** Every marked pelican is fair game. Pull alongside and press `E` to snatch their bike — or press `F` to kick them clean off it. A kicked rider leaves a riderless bike rolling: scoop it up with `E`.
2. **Every ride is different.** Bikes have real handling differences: the Aero Guzzler is a fast road bike, Billworth Bomber is a punchy e-bike, Double Trouble is a long tandem, Royal Pouch comes with a parasol, and the Mayor's Golden Beak is gold-plated trouble.
3. **Become a problem.** Every lift raises heat and brings the Bay Patrol. They ride real road routes, flash their lights, shout at you and try to get close enough to cuff you.
4. **Get away with it.** Break line of sight for four seconds. Cut down a side street, duck around a block, hide in Big Tuna's alley, or kick a patrol to buy time. The HUD shows **PATROL BLIND** and a countdown while they're guessing. Slipping them earns a clean-getaway bonus.
5. **Fence it.** Ride into the golden ring in the alley beside **Big Tuna's Pawn & Pedals**. If you're clean — and not being watched — he pays the bike's full value and hands you a loaner. If the patrol is still on you, he won't touch it.
6. **Try for a bigger haul.** You can swap rides at any time; the prompt warns you when you're about to ditch something more expensive for a cheaper bike. The HUD goal is $15,000 in one shift, climbing through six ranks from *Sunburnt Rookie* to *Vice Bay Legend*.
7. **Consequences.** If the patrol gets close while you're slow, the **CUFFING IN PROGRESS** meter fills. Get busted and your shift ends: the banked cash is safe, your carried hot bike is impounded, career totals update, and one tap puts you back on the street with a fresh loaner and a new shift number.

## Around Vice Bay

- **Marigold Mile** — the coast boulevard: palms, pastel hotels, neon diners, arcades, surf shops and a skyline ahead.
- **Marigold Beach** — umbrellas, towels, beach balls, a big painted beach sign, volleyball court, sandcastle and four lifeguard towers.
- **Pelican Pier** — ride onto the boardwalk, weave past the kiosks and under the turning 12-gondola Ferris wheel; it's also a usefully remote place for losing a patrol.
- **Side streets and the back street** — patrolled by different bikes, home of the tandem, and the key to breaking line of sight. Also: alleys, Dumpsters, string lights, and a mural that says *No Questions. No Refunds.*
- **The sea** — custom animated water with rolling foam, sun glitter and glassy facets. It is not a bike lane; ride into it and you'll be rinsed, slowed and mocked.

![Chase on Marigold Mile](docs/pelican-vice-chase.png)

### The cast and their rides

| Pelican | Bike | Value | Swagger |
| --- | --- | --- | --- |
| **Duke Pellicano** (you) | Sunny D. | starter | Teal hibiscus shirt, backwards cap, aviators, coral cruiser |
| Babs Beakman | Mint Condition | $900 | Mint cruiser, sunhat, tumbling basket of flowers |
| Scooter McGee | Boom Box | $1,400 | Taxi-yellow cargo bike with an absurd rear boombox |
| Chad Krill | Aero Guzzler | $2,200 | Red race bike, drop bars, race number 7, no chill |
| Brenda Billworth | Billworth Bomber | $2,600 | Pink e-bike with delivery box, battery and ponytail |
| Franny Feathers +1 | Double Trouble | $3,500 | Teal tandem with two riders and a surfboard |
| Countess von Pouch | Royal Pouch | $4,800 | Purple vintage bike, giant hat, gold trim, parasol |
| Mayor Mortimer | Golden Beak | $8,000 | Gold chopper, top hat, sash, handlebar mustache, campaign flag |
| Bay Patrol | Interceptor | — | Navy caps, flashing lights, sirens, strong opinions |

Each rider has an animated pedalling rig with IK legs, wing-hands on the bars, a wobbling pouch, wagging tail, fluttering scarf and swaggering head turns. Lifted riders detach and tumble with their own physics while feathers, stars and dust fill the air.

## Touch, mobile and accessibility

- Phones get a purpose-built HUD: large steering and pedal/brake pads, a double-row action cluster, threshold-aware **SNATCH** and **KICK** buttons that light up when in range, a compact radar, and the same contextual prompt chips.
- Both landscape and portrait are supported and tested at 844×390, 667×375 and 390×844; the pause card fits without horizontal overflow and keeps its actions reachable.
- `prefers-reduced-motion` turns off the non-essential looping CSS animations.
- Keyboard, mouse and touch all use the same action functions and the same rules.
- Quality: `?quality=low` forces a lighter build (no shadows, reduced DPR and fewer ambient props). Low-core / low-memory devices switch to this automatically. Frame rate below 25 fps drops render scale further.
- On touch devices, the pause menu swaps the keyboard legend for a touch legend and lets hybrid laptops cycle **TOUCH CONTROLS: AUTO / ON / OFF**.

## Sound

There are no audio files. Everything is synthesized live with the Web Audio API.

- **Adaptive original soundtrack:** *Marigold Cruise* for cruising and *Heatwave (Pursuit Mix)* while the patrol is on your tail. A 104→116 BPM funk/synth arrangement with synthesized kick, clap, hats, shaker, FM bass, electric piano comping, lush pads, steel-drum-style melody, delay throws, fills and a rising hot pursuit arrangement.
- **Synthesized sound effects:** pelican squawks, bicycle bell, snatch whoosh + cash arpeggio, tail-kick thump, wall crashes, boost ignition and wind-down, splash, cash register fanfare, rank-up jingle, clean-getaway chime, a two-tone patrol siren that follows the chase, and a sad-trombone busted sting.
- Music and SFX volumes, mute, touch preference and your best shift are saved in `localStorage`. The radio chip says **TAP FOR SOUND** before browser audio is unlocked and **ON AIR** afterwards.

## Under the hood

- **Three.js r170 + Vite 6**, no runtime network dependencies. Fonts (Bungee, Lilita One, Outfit) are bundled locally.
- **GitHub Pages deployment:** the production build is served from the `gh-pages` branch. Vite uses relative asset paths (`base: './'`), so the game works from the `/pelican-vice/` project-page URL on GitHub Pages.
- Custom sky shader, animated ocean shader, procedural buildings with instanced windows, merged palm meshes, string lights, Ferris wheel, pier, beach set-dressing, seagulls, sailboats and clouds.
- Procedural pelican + bicycle builder: 10 distinct characters and 9 ride types from shared geometric primitives, with gradients via vertex colours, world-tag badges, target rings and a 3D bouncing target pointer.
- Draw-call discipline: static world geometry is merged into material and vertex-coloured batches; rigs merge rigid sub-pivots while keeping wheels, cranks, wings, legs, pouch, etc. independently animated. Desktop scene went from ~4.3k draw calls to roughly 1k at 1440×900.
- **No image or audio assets were downloaded** for the game. Every picture, model, texture, logo, track and noise is generated in code. The only third-party assets are the three libraries and bundled open-source fonts.

### Project map

```
index.html            UI shell, inline SVG brand + modal markup
src/main.js           game loop, physics, AI, wanted system, HUD, radar, touch, persistence
src/roads.js          street constants, cycles/routes, road graph, ray/AABB helpers
src/world.js          surface build, markings, world assembly
src/buildings.js      architecture, signs, storefronts, skyline
src/props.js          palms, lamps, beach, pier, Ferris wheel, fence alley
src/scenery.js        sky, ocean, sun, clouds, gulls, sailboats
src/actors.js         cast + bicycle factory, rigs, IK pedal/kick pose
src/fx.js             pooled particles, tumble/wreck physics
src/audio.js          adaptive music sequencer + synthesized SFX/siren
src/merge-utils.js    geometry batching (material + vertex-colour)
src/textures.js       procedural canvas textures, signs and sprites
src/styles.css        full responsive desktop / touch HUD + modal design
tests/                Playwright verification scripts
docs/                 final screenshots
```

## Verification

Tests use `playwright-core` against the local Chrome installation. Start `pnpm run preview` first, then:

```bash
pnpm run test:flow       # 25 checks: riding, steering, boost, snatch, heat, evade, fence, kick, bust, restart, pause
pnpm run test:extra      # 18 checks: arrows/reverse, click prompts, fence gating, camera occlusion, swap warning, patrol kick, persistence
pnpm run test:mobile     #  8 checks each in phone landscape and portrait
pnpm run test:autopilot  #  real keyboard chase & snatch of Babs without teleport
```

Last run: **flow 25/25, extra 18/18, mobile 8/8 landscape, mobile 8/8 portrait, autopilot grabbed Babs in ~4 s, no console errors.**

![Pause menu](docs/pelican-vice-pause.png)

![Pelican Vice on a phone](docs/pelican-vice-mobile.png)
