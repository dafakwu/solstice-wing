# Solstice Wing

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/dafakwu/solstice-wing/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/dafakwu/solstice-wing/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

An original golden-hour 3D canyon and archipelago flight game built for [make.fun's "Make the best flight game" bounty](https://make.fun/bounty/best-flight-game-20261219-1200) ($100 USDC).

## Features
- **3 Playable Sorties**: Canyon Slalom (8 luminous gates + runway landing), Storm Beacon Recon (4 alpine weather beacons in crosswinds), and Island Approach (precision PAPI glide-slope landing on Runway 27).
- **Chase & Cockpit Views**: Switch with `V` between the swept-wing twin-boom SW-09 Solstice chase camera and a sculpted cockpit with illuminated artificial horizon, IAS/ALT/HDG dials, and radar.
- **Flight Dynamics**: Lift, stall physics, induced turn drag, throttle/afterburner fuel burn, flaps (`F`), landing gear (`G`), airbrake (`B`), crosswinds, and graded touchdowns.
- **Zero Dependencies**: Pure static HTML5 Canvas, ES modules, and WebAudio under `game/`.

## Run locally
```bash
node serve.ts
```
Open `http://localhost:8000` in desktop Chrome.

Built for [make.fun](https://make.fun/r/nggyef01).
