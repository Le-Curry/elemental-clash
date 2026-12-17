# Elemental Clash

A fast-paced, self-contained browser fighting arena game with procedural Web Audio, switchable 2D/3D visuals, and zero external audio assets.

## Features
- **8 Elemental Fighters & 7 Arenas:** Distinct stats, passives, special skills, and ultimates across stages including Dojo Arena and Sky Temple.
- **Game Modes:**
  - **Play vs CPU** — Battle AI opponents.
  - **2 Player Versus** — Local two-player fights on one keyboard or gamepad.
  - **Training Mode** — Infinite HP/energy toggles, dummy behaviors (`IDLE`, `AUTO-BLOCK`, `JUMP`, `CPU`), combo/damage stats, instant position reset, and an optional hitbox/hurtbox overlay.
- **Switchable Visuals:** Toggle between **2D Classic** (skeletal animation & dynamic lighting) and **3D Models** directly in Settings.
- **Controls & Accessibility:**
  - Responsive input buffer and in-game **Move List**.
  - Custom keyboard rebinding, gamepad support, and adjustable mobile touch controls.
  - **Reduce Flashes** option and `prefers-reduced-motion` support.
- **Procedural Audio:** Synthesized Web Audio sound effects and stage music generated on the fly.

## How to Play

### Option 1: Standalone (Recommended)
1. Download **`Elemental-Clash-v1.0.0.html`** from the [Releases](https://github.com/Le-Curry/elemental-clash/releases) page (or use `public/assets/aistudio/elemental_clash_8f8b9980.html`).
2. Open it directly in any modern browser—no installation required.

### Option 2: Run the Project Locally (Vite)
```bash
npm install
npm run dev
```
## Default Controls (Player 1)
| Action | Key |
| :--- | :--- |
| Move | `W` `A` `S` `D` |
| Light Attack | `J` |
| Heavy Attack | `K` |
| Special Skill | `L` |
| Ultimate | `U` |
| Jump | `Space` |
| Dash | `L-Shift` |
| Block | `I` |

*(Controls can be viewed and remapped in-game under **Settings**, and **2P Versus** supports local multiplayer on the same keyboard or with a gamepad.)*

## Changelog & Versioning
See [Releases](https://github.com/Le-Curry/elemental-clash/releases) for full release notes and downloadable builds.
