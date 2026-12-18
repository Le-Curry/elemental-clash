# Elemental Clash

A fast-paced, self-contained browser fighting arena game with procedural Web Audio, switchable 2D/3D visuals, and zero external audio assets.

[**Play Online**](https://elemental-clash-jade.vercel.app) · [**Download Latest Release**](https://github.com/Le-Curry/elemental-clash/releases/latest) · [**All Releases**](https://github.com/Le-Curry/elemental-clash/releases)

## Features
- **8 Elemental Fighters & 7 Arenas:** Distinct stats, passives, special skills, and ultimates across stages including Dojo Arena and Sky Temple.
- **Game Modes:**
  - **Play vs CPU** — Battle AI opponents.
  - **2 Player Versus** — Local two-player fights on one keyboard or gamepad.
  - **Training Mode** — Infinite HP/energy toggles, dummy behaviors (`IDLE`, `AUTO-BLOCK`, `JUMP`, `CPU`), combo/damage stats, instant position reset, and an optional hitbox/hurtbox overlay.
- **Switchable Visuals:** Toggle between **2D Classic** (skeletal animation & dynamic lighting) and **3D Models** directly in Settings.
- **Mobile & Fullscreen Ready:** Responsive layouts for desktop and mobile, customizable multi-touch controls, fullscreen toggle, and **Add to Home Screen** support.
- **Controls & Accessibility:**
  - Responsive input buffer and in-game **Move List**.
  - Custom keyboard rebinding, gamepad support, and adjustable mobile touch controls.
  - **Reduce Flashes** option and `prefers-reduced-motion` support.
- **Procedural Audio:** Synthesized Web Audio sound effects and stage music generated on the fly.

## How to Play

### Option 1: Play Online (Recommended)
Open [elemental-clash-jade.vercel.app](https://elemental-clash-jade.vercel.app) directly in any modern desktop or mobile browser—no installation required. On mobile, use the **Fullscreen** button or **Add to Home Screen** for the best experience.

### Option 2: Download Standalone (Offline)
1. Open the [Latest Release](https://github.com/Le-Curry/elemental-clash/releases/latest) page (this always points to the newest version).
2. Under **Assets**, download the `Elemental-Clash-*.html` file.
3. Open it directly in any modern web browser—no installation required.

### Option 3: Run the Project Locally (Vite)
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
| Skill 1 | `L` |
| Skill 2 | `;` *(or `:` — double-check)* |
| Skill 3 | `<Skill 3 key>` |
| Ultimate | `U` |
| Jump | `Space` |
| Dash | `L-Shift` |
| Block | `I` |

*(Controls can be viewed and remapped in-game under **Settings**, and **2P Versus** supports local multiplayer on the same keyboard or with a gamepad.)*

## Changelog & Versioning
See the [Latest Release](https://github.com/Le-Curry/elemental-clash/releases/latest) for the newest updates, or browse [All Releases](https://github.com/Le-Curry/elemental-clash/releases) for full version history and older builds.
