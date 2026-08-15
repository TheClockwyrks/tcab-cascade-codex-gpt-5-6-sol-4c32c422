# Cascade

Cascade is a polished, browser-only Draw Three Klondike solitaire game. It uses a hand-drawn Canvas 2D deck, deterministic seeded game logic, mouse and touch controls, and a card-painting victory cascade.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:4173`. To make the production static site, run `npm run build`; the result is in `dist/` and can be served by any static file server.

## Controls

- Click/tap the stock to turn three cards; tap the empty stock to recycle the waste.
- Drag face-up cards or ordered runs between tableau columns, or drag single cards to foundations.
- Double-click/double-tap the top waste or tableau card to send it to a legal foundation.
- Use **NEW GAME** for a fresh deal and **MENU** to return to the title.
- Press backtick (`` ` ``) to toggle the diagnostic overlay.

The game has no backend, network calls, accounts, timer, or scoring. `window.__cascade` exposes the documented deterministic automation interface for testing.
