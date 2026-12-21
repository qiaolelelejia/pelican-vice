# Pelican Vice

**Steal bikes. Kick birds. Chase the sunset.**

A funny, golden-hour, free-roaming 3D caper about a pelican on a bicycle, a coast full of worse-behaved pelicans, and a pawn shop that asks no questions. Built as a self-contained browser game with Three.js, procedural audio and an original cast, city, look and soundtrack. The **Golden Hour** remaster adds a live 3D title card, sunset cinematography, a bloom-lit skyline, polished HUD instruments and a lot more street life.

![Pelican Vice — Golden Hour title card](docs/pelican-vice-title.png)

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

The title card is a live 3D sunset vista on Pelican Pier: Duke waits with Sunny D. on the boardwalk while the lamps, string lights, ocean and cloud deck move behind the logo. Press **Enter / Space**, or tap **START RIDING**, and the lights cut to Marigold Mile: you are already rolling on **Sunny D.** with **Babs Beakman** and her mint cruiser right ahead. **HOW TO PLAY** opens a compact illustrated primer; **Esc** closes it. After a bust or a pause, the title card stays out of the way and you are back on the street immediately.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Start from the title card | `Enter` / `Space` or click **START RIDING** | tap **START RIDING** |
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
- **Street life** — sunset-painted retro cruisers and a delivery van parked along the storefronts, café parasols outside Krill's, flower planters and surfboards leaned against the stucco, and warm drifting bokeh over the boardwalk and pier.

![Chase on Marigold Mile](docs/pelican-vice-chase.png)

## The Golden Hour remaster

- **Cinematic title card** — a giant cream-and-mango *PELICAN VICE* lockup with an illustrated sun, the "Steal bikes. Kick birds. Chase the sunset." tagline, a live 3D hero on the pier, a gradient **START RIDING / KEEP RIDING** button, **HOW TO PLAY**, sound toggle, and a career strip (rank, career banked, best haul, bikes lifted). It uses your saved career and keyboard focus states, and it scales down cleanly to phone landscape and portrait.
- **Golden-hour art direction** — a custom-dusk sky shader with apricot horizon, rose haze, periwinkle zenith and sun-kissed clouds; a molten low sun; warm key light against a cool lavender fill; cooler indigo asphalt; longer palm shadows; a custom animated ocean with amber sun glitter.
- **Filmic finish** — desktop high-quality rendering goes through a HDR `EffectComposer` with 4× MSAA, `UnrealBloomPass` and `OutputPass` for window, neon and lamp glow, plus a subtle film-grain and warm vignette grade. If a machine can't hold its frame rate, the game first drops resolution, then automatically trades the bloom pass for direct rendering so the ride stays responsive.
- **Richer street** — six bespoke pastel parking-lane vehicles (including a bakery delivery van), round café tables under striped parasols, tiled planters with blooms, a leaning surfboard rack, glow sprites on every street lamp and two drifting bokeh layers along the promenade and pier.
- **Recomposed camera** — the chase camera sits lower and closer, so Duke fills more of the frame, the skyline and palms have more headroom, and boost / speed changes read like a title shot.
- **HUD instruments, not boxes** — a gold-accented glass design with a lettered logo, a larger bank figure, a new radar chamber with a big italic speedometer, a ride card with four live stat bars (top speed, acceleration, grip, nitro), a glowing snatch/cyan kick prompt system, and a left-hand bulletin stack for rewards, updates and patrol tips on desktop.
- **Onboarding that respects returning players** — first-timers get the welcome toast; returning players see **KEEP RIDING** with their best shift; the title screen's **How to Play** panel covers snatch, kick, heat and fencing in four cards.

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

- Phones get a purpose-built HUD: a compact golden-hour title card, large steering and pedal/brake pads, a double-row action cluster with glow-aware **SNATCH** and **KICK** states, a compact radar, and the same contextual prompt chips.
- Both landscape and portrait are supported and tested at 844×390, 667×375 and 390×844; the pause card fits without horizontal overflow and keeps its actions reachable.
- `prefers-reduced-motion` turns off the non-essential looping CSS animations.
- Keyboard, mouse and touch all use the same action functions and the same rules.
- Quality: `?quality=low` forces a lighter build (no shadows, no bloom, reduced DPR and fewer ambient props). Low-core / low-memory devices switch to this automatically. Frame rate below 25 fps drops render scale, then trades the bloom pass for direct rendering if needed.
- On touch devices, the pause menu swaps the keyboard legend for a touch legend and lets hybrid laptops cycle **TOUCH CONTROLS: AUTO / ON / OFF**.

## Sound

There are no audio files. Everything is synthesized live with the Web Audio API.

- **Adaptive original soundtrack:** *Marigold Cruise* for cruising and *Heatwave (Pursuit Mix)* while the patrol is on your tail. A 104→116 BPM funk/synth arrangement with synthesized kick, clap, hats, shaker, FM bass, electric piano comping, lush pads, steel-drum-style melody, delay throws, fills and a rising hot pursuit arrangement.
- **Synthesized sound effects:** pelican squawks, bicycle bell, snatch whoosh + cash arpeggio, tail-kick thump, wall crashes, boost ignition and wind-down, splash, cash register fanfare, rank-up jingle, clean-getaway chime, a two-tone patrol siren that follows the chase, and a sad-trombone busted sting.
- Music and SFX volumes, mute, touch preference and your best shift are saved in `localStorage`. The radio chip says **TAP FOR SOUND** before browser audio is unlocked and **ON AIR** afterwards.

## Under the hood

- **Three.js r170 + Vite 6**, no runtime network dependencies. Fonts (Bungee, Lilita One, Outfit) are bundled locally. Post-processing uses `EffectComposer`, `RenderPass`, `UnrealBloomPass` and `OutputPass` from Three's addons; parked cars use `RoundedBoxGeometry`.
- **GitHub Pages deployment:** the production build is served from the `gh-pages` branch. Vite uses relative asset paths (`base: './'`), so the game works from the `/pelican-vice/` project-page URL on GitHub Pages.
- Custom sky shader, animated ocean shader, procedural buildings with instanced windows, merged palm meshes, string lights, Ferris wheel, pier, beach set-dressing, seagulls, sailboats and clouds.
- Golden-hour dressing lives in `src/ambient.js`; the title card stages a live 3D hero view with a drifting camera, slow pedalling loop and the real pier set behind the HTML artwork. Title and How-to-Play art is inline HTML/CSS in the same single-page shell.
- Procedural pelican + bicycle builder: 10 distinct characters and 9 ride types from shared geometric primitives, with gradients via vertex colours, world-tag badges, target rings and a 3D bouncing target pointer.
- Draw-call discipline: static world geometry is merged into material and vertex-coloured batches; rigs merge rigid sub-pivots while keeping wheels, cranks, wings, legs, pouch, etc. independently animated. Desktop scene went from ~4.3k draw calls to roughly 1k at 1440×900.
- **No image or audio assets were downloaded** for the game. Every picture, model, texture, logo, track and noise is generated in code. The only third-party assets are the three libraries and bundled open-source fonts.

### Project map

```
index.html            UI shell, inline SVG brand + modal markup
src/main.js           game loop, physics, AI, wanted system, HUD, radar, title card, post-processing, touch, persistence
src/roads.js          street constants, cycles/routes, road graph, ray/AABB helpers
src/world.js          surface build, markings, world assembly
src/buildings.js      architecture, signs, storefronts, skyline
src/props.js          palms, lamps, beach, pier, Ferris wheel, fence alley
src/ambient.js        parked retro cars, café terraces, planters, surfboards, lamp glows, drifting bokeh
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
pnpm run test:flow       # 26 checks: title start + riding, steering, boost, snatch, heat, evade, fence, kick, bust, restart, pause
pnpm run test:title      # 12 checks: title card, How to Play focus/Esc, Enter to start, pause/restart never re-open title
pnpm run test:extra      # 18 checks: arrows/reverse, click prompts, fence gating, camera occlusion, swap warning, patrol kick, persistence
pnpm run test:mobile     #  9 checks each in phone landscape and portrait (including the phone title screen)
pnpm run test:autopilot  #  real keyboard chase & snatch of Babs without teleport
```

Last run: **title 12/12, flow 26/26, extra 18/18, mobile 9/9 landscape, mobile 9/9 portrait, autopilot grabbed Babs in ~3 s, no console errors.** The Windows Chrome + Intel UHD 730 headless check measured ~24 fps with bloom at 1280×720 in title mode, 60 fps in low quality, and the automatic bloom fallback engaged cleanly during longer play sessions.

![Pause menu](docs/pelican-vice-pause.png)

![Pelican Vice on a phone](docs/pelican-vice-mobile.png)

![How to Play panel](docs/pelican-vice-howto.png)
