# flight-game-20261220

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/zyy2169969551-hash/flight-game-20261220/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/zyy2169969551-hash/flight-game-20261220/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

Lumen Drift — Sky Lantern Courier: a hot-air balloon delivery game in a single offline page. You cannot steer a balloon, only heat it — burner up, vent down, hover near half heat — while the dusk wind carries you over a lantern-lit valley. Drop parachute parcels onto the beacon-marked rooftop (300 pts, 500 for a bullseye), gather drifting sky lanterns to refuel and build combos, and keep the envelope clear of lightning storm cells, dawn-patrol geese and hard landings. Each route the wind stiffens, storms thicken and the geese fly faster. Fully synthesised WebAudio burner roar, wind, chimes, thunder and honks; Canvas 2D parallax village, no assets, no network.

Controls: W/↑ burner, S/↓ vent, A/D trim against the wind, Space drop parcel, P pause, M mute, R restart. Mouse/touch: hold high to burn, low to vent, steer by pointer position, double-click to drop.

## Run it

```sh
node serve.ts   # or any static server over game/
# then open game/index.html in a desktop browser
```

The entry program checks the page, copies `game/` and `screenshots/` to `/output` and writes the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>
