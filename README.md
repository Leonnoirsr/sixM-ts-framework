# SixM TypeScript Framework

Write SixM resources in **TypeScript**. Client and server logic are transpiled to Luau; the UI is a real React + TypeScript app that runs in SixM’s NUI browser.

This starter aims to cover the documented SixM resource API surface (as of late 2026) with type definitions so you can stay in TypeScript.

---

## What you get

| Layer              | You write               | What runs          |
|--------------------|-------------------------|--------------------|
| UI (NUI)           | React + TypeScript      | Real JavaScript    |
| Client logic       | TypeScript              | Transpiled Luau    |
| Server logic       | TypeScript              | Transpiled Luau    |

---

## Prerequisites

- Node.js 18+
- SixM runner + server

---

## Quick start

```bash
npm install
npm run build
```

Copy `dist/` into your server’s `resources/` folder, then:

```
refresh
start sixm-ts-framework
```

---

## Typed API surface

`types/sixm.d.ts` declares the majority of the currently documented resource APIs, including:

- Networking (`net_emit` / `net_on`)
- Players, commands, input
- UI notifications, panels, game notices
- Animation (including prop attachment)
- Teleport, skin, health, ragdoll, screen fade
- Cars (repair, doors, seats, lights, engine)
- Phone apps and screens
- Map markers
- NUI (SendNUIMessage, RegisterNUICallback, focus, visibility, rect, persistence)
- Server: zones (`set_zone`), store, spawn_car, world time/weather/traffic, voice channels, admin checks

Add more declarations as you discover or need them.

---

## Project structure

```
src/
  client/     # Client TypeScript (→ Luau)
  server/     # Server TypeScript (→ Luau)
  shared/     # Shared types
  nui/        # React frontend
types/
  sixm.d.ts   # SixM API stubs
dist/         # Built resource (generated)
```

---

## Writing code

```ts
// Client
register_command("hello", () => {
  ui.notify("Hello from TypeScript");
});

// Server
net_on("my:event", (src: number, data: any) => {
  notice(src, "Received");
});
```

NUI communication uses the standard message / callback pattern. See `src/nui/src/hooks/useNuiEvent.ts`.

---

## Limitations (current SixM)

- Scripts cannot call raw game natives. Use the provided functions or a native mod.
- No CreateObject / CreatePed from resources (native mod required for persistent props).
- Interior instancing is done with zones (`set_zone`).
- No databases, HTTP requests, or streaming of custom assets.
- Event rate limits and memory caps apply (see official docs).

---

## Mapping from SixM docs

The docs show Luau. Write the TypeScript equivalent using the names in `sixm.d.ts`. Most translations are straightforward (function syntax, tables → objects).

---

## License

MIT
# sixM-ts-framework
