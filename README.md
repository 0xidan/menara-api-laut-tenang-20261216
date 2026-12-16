# MENARA API & LAUT TENANG — two pictures, eight secrets, three places

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/0xidan/menara-api-laut-tenang-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/0xidan/menara-api-laut-tenang-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete offline spot-the-difference game for the
[make.fun best spot the difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

**The idea:** three places drawn entirely in procedural canvas — a
lighthouse harbour at dawn (*menara api fajar*), a snowy cable-car
crossing (*kereta gantung salju*), and a desert oasis at dusk
(*oasis senja*). Each level shows two near-identical pictures side by
side with **8 programmed differences** hiding in the details: a flag
that swaps red for teal, a sun that shrinks, a gondola repainted
purple, a camel whose blanket changes colour, a lantern going dark.

- Click a difference in **either** picture — a pulsing marker with a ✓
  lands on **both**, and the big red **SISA** counter ticks down
- 2:30 / 2:20 / 2:10 per level, wrong clicks cost −5 seconds and shake
  the frame, 3 limited hints ring the hiding spot in gold
- Score rewards speed; stars grade your mistakes; confetti and a score
  breakdown close each level, with a final total across all three
- Keyboard play: arrows move a crosshair, Enter marks, H hints, 1/2/3 levels
- Synthesized sound, zero assets, zero network — static files under `game/`

## Play

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. Mouse and
keyboard both work. Screenshots are real renders of the game's own
`?shot=` states (`cover`, `level2`, `win`, `menu`) at 1280×820.

## Layout

- `game/src/content.js` — the three levels and their 24 differences
- `game/src/scene-menara.js` / `scene-gondola.js` / `scene-oasis.js` —
  one procedural scene each; `alt=true` applies that level's differences
- `game/src/helpers.js` — shared canvas drawing primitives
- `game/src/main.js` — game state, markers, timer, hints, screens
- `game/src/sound.js` — WebAudio synth, no audio files
- `main.ts` (Node 22) + `vendor/makefun-game.ts` — the make.fun kit entry
