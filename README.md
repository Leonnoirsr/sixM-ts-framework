# SixM TypeScript Framework

Write SixM / FasterMP resources in TypeScript. Client and server code compile to Luau. The UI is a React app that runs in the game browser.

You write TypeScript in `src/`. The build writes a normal SixM resource into `dist/`. Copy that folder into the server `resources` directory and start it like any other resource.

Official SixM docs are written in Luau: [docs.sixm.cc](https://docs.sixm.cc). Use those pages for the game APIs. This README explains how to call those APIs from this framework.

## Contents

- [What you need](#what-you-need)
- [Quick start](#quick-start)
- [Daily workflow](#daily-workflow)
- [How the pieces fit](#how-the-pieces-fit)
- [Project layout](#project-layout)
- [Imports](#imports)
- [The starter resource](#the-starter-resource)
- [Client, server, and shared](#client-server-and-shared)
- [Modules and boot](#modules-and-boot)
- [Commands](#commands)
- [Events](#events)
- [Requests](#requests)
- [Players](#players)
- [Database](#database)
- [HTTP](#http)
- [Store](#store)
- [Logging](#logging)
- [Timers and ticks](#timers-and-ticks)
- [NUI](#nui)
- [Lists from Luau](#lists-from-luau)
- [Raw SixM APIs](#raw-sixm-apis)
- [Types](#types)
- [Walkthrough: a jobs feature](#walkthrough-a-jobs-feature)
- [Common mistakes](#common-mistakes)
- [Limits](#limits)
- [License](#license)

## What you need

- Node.js and npm
- A local SixM / FasterMP server
- A code editor that understands TypeScript

Install dependencies once:

```bash
npm install
```

TypeScript is pinned to `6.0.2` because that is the version the Luau compiler uses. Leave that pin in place.

## Quick start

```bash
npm run build
```

That command:

1. Compiles `src/client` to `dist/client.luau`
2. Compiles `src/server` to `dist/server.luau`
3. Builds the React UI into `dist/nui`
4. Writes `dist/resource.toml`

Copy the whole `dist/` folder to your server as `resources/sixm-ts-framework`. The folder name is the resource name.

In the server console:

```
refresh
start sixm-ts-framework
```

Join the server and run `/ping`. You should see **Pong**.

After later changes, rebuild or keep `npm run dev` running, copy the new `dist/` if needed, then:

```
restart sixm-ts-framework
```

Do not edit files in `dist/`. Those files are generated.

## Daily workflow

```bash
npm run dev        # rebuild client, server, and NUI when you save
npm run dev:nui    # preview the React UI in a normal browser
npm run typecheck  # check client, server, and NUI types
npm run build      # production build into dist/
```

`npm run dev` watches all three sides. If you set `SIXM_RESOURCES` to the server `resources` folder, it also copies `dist/` to `resources/sixm-ts-framework` after changes. You still restart the resource in the server console so players receive the new scripts.

`npm run dev:nui` opens the UI at `http://localhost:5173`. In that preview, `fetchNui()` returns mock data, so you can build panels without launching the game.

`npm run typecheck` uses the split client and server configs. A client file that calls a server API fails here.

Other scripts:

```bash
npm run build:luau  # compile only client and server
npm run build:nui   # build only the React UI
```

## How the pieces fit

A SixM resource has three runtimes:

| Side | Where it runs | What it can do |
| --- | --- | --- |
| Client | Each player's game | UI notifications, input, NUI, local game helpers |
| Server | The host | Players, database, HTTP, authority checks |
| NUI | The in-game browser | React panels, buttons, forms |

Client and server do not share memory. They talk with events and requests. The client talks to NUI with `openNui()` and NUI callbacks.

```
Player types /jobs
        |
        v
Client command or NUI button
        |
        |  request("jobs:get")
        v
Server handle("jobs:get")
        |
        |  reads database, checks source
        v
Client receives the result and opens NUI
```

Put rules on the server. A player can change client code and send any event payload.

## Project layout

```
src/
  client/          Game-side helpers and the client entry file
    main.ts        Client startup
    command.ts     Slash commands
    events.ts      Typed net events
    rpc.ts         request()
    nui.ts         Open, close, and NUI callbacks
    player.ts      Local player helpers
    tick.ts        Per-frame work
  server/          Host-side helpers and the server entry file
    main.ts        Server startup
    command.ts     Slash commands
    events.ts      Typed net events
    rpc.ts         handle()
    players.ts     Player lookup and join/leave
    db.ts          Promise database helpers
    http.ts        Promise HTTP helper
  core/            Shared runtime helpers
    boot.ts        Start and stop modules
    module.ts      Module shape
    log.ts         Console logging
    store.ts       Resource store
    time.ts        after / every / cancel
    array.ts       asArray()
  shared/          Contracts both sides must agree on
    events.ts      Net event names and payloads
    requests.ts    Request names, arguments, and results
    nui.ts         Panel names and NUI callbacks
  modules/         Feature folders, when you want them
  nui/             React UI
    src/App.tsx    Mount panels here
    src/lib/       fetchNui, visibility, arrays
    src/components/Panel.tsx
types/
  client.d.ts      Client SixM APIs
  server.d.ts      Server SixM APIs
  shared.d.ts      APIs that exist on both sides
  editor.d.ts      Editor-only merged types
dist/              Built resource
```

`src/modules/` starts empty. Add a feature folder when a command in `main.ts` is no longer enough.

## Imports

Use these aliases:

| Alias | Points at | Use from |
| --- | --- | --- |
| `@client/*` | `src/client/*` | Client files |
| `@server/*` | `src/server/*` | Server files |
| `@core/*` | `src/core/*` | Client or server |
| `@shared/*` | `src/shared/*` | Client, server, or NUI |
| `@nui/*` | `src/nui/src/*` | NUI files |

```ts
import { command } from "@client/command";
import { query } from "@server/db";
import { boot } from "@core/boot";
import type { NuiPanels } from "@shared/nui";
```

Relative imports still work. Aliases stay readable once a feature lives several folders deep.

The workspace includes `.vscode/settings.json` so the editor uses the project's TypeScript version and prefers these aliases.

## The starter resource

The repo starts small on purpose.

`src/client/main.ts` boots no modules, registers the NUI close callback, and adds `/ping`.

`src/server/main.ts` boots no modules and logs `ready`.

`src/nui/src/App.tsx` shows a preview panel in the browser. In the built game UI it renders nothing until you add a panel.

`src/shared/events.ts` and `src/shared/requests.ts` start with empty contracts. Add names there before you call `emitNet`, `onNet`, `request`, or `handle`.

## Client, server, and shared

Client files are compiled with `types/client.d.ts`. They can call `ui.notify()`, `input.pressed()`, `me()`, and the other client APIs.

Server files are compiled with `types/server.d.ts`. They can call `notice()`, `player()`, `db`, `http`, and the other server APIs.

Shared files should hold contracts and pure helpers only. A shared file cannot call `ui.notify()` or `notice()`.

If the editor shows a server API inside a client file, trust `npm run typecheck`. The editor config is looser so you can open both sides at once. The build configs are strict.

## Modules and boot

A module is a named object with `start()` and optional `stop()`:

```ts
import { ResourceModule } from "@core/module";

export function createJobsModule(): ResourceModule {
  return {
    name: "jobs",
    start() {
      // register commands, events, requests, NUI callbacks
    },
    stop() {
      // clear timers or close UI if you need to
    },
  };
}
```

`boot()` starts modules in array order. When the resource stops, it calls `stop()` in reverse order.

```ts
import { boot } from "@core/boot";
import { createJobsModule } from "./modules/jobs/server/jobs.module";

boot([
  createJobsModule(),
]);
```

Modules are registered by hand. Creating a folder does not start it. Put client modules in `src/client/main.ts` and server modules in `src/server/main.ts`.

You can keep small resources in `main.ts`. Move a feature into `src/modules/<name>/` when it has its own commands, events, and UI.

A useful feature layout:

```
src/modules/jobs/
  client/jobs.module.ts
  server/jobs.module.ts
  server/jobs.service.ts
```

Keep handlers thin. Put rules in a service factory:

```ts
export function createJobsService() {
  function getJob(playerId: number): string {
    return "unemployed";
  }

  return { getJob };
}

export type JobsService = ReturnType<typeof createJobsService>;
```

## Commands

Client and server each have their own `command()` helper.

```ts
import { command } from "@client/command";

command("ping", {
  help: "Check that the resource is running",
  usage: "/ping",
  run(ctx) {
    ctx.reply("Pong");
  },
});
```

`ctx` contains:

| Field | Meaning |
| --- | --- |
| `source` | Player id. On the server, `0` means the server console. |
| `args` | Words after the command name |
| `raw` | The full command line |
| `reply(text)` | Client: game notification. Server: notice to that player, or `print` for the console. |

Server commands can be admin-only:

```ts
import { command } from "@server/command";

command("jobs", {
  help: "Show your job",
  restricted: true,
  run(ctx) {
    ctx.reply("No job assigned");
  },
});
```

`/ping` in the starter is a client command. Use a server command when the work needs player data, the database, or an authority check.

## Events

Events are one-way messages. Use them when the sender does not need an answer.

First declare the event in `src/shared/events.ts`. The value is a tuple of arguments:

```ts
export interface ClientToServerEvents {
  "jobs:request": [];
  "jobs:set": [job: string];
}

export interface ServerToClientEvents {
  "jobs:sync": [job: string];
}
```

Client:

```ts
import { emitNet, onNet } from "@client/events";

onNet("jobs:sync", (job) => {
  ui.notify(`Job: ${job}`);
});

emitNet("jobs:request");
emitNet("jobs:set", "taxi");
```

Server:

```ts
import { emitAll, emitNet, onNet } from "@server/events";

onNet("jobs:request", (source) => {
  emitNet(source, "jobs:sync", "taxi");
});

onNet("jobs:set", (source, job) => {
  emitAll("jobs:sync", job);
});
```

Client `emitNet` sends to the server. Server `emitNet` needs a player id first. `emitAll` sends to every player.

The compiler checks the event name and payload. If TypeScript says an event is not assignable to `never`, the name is missing from the shared contract.

On the server, trust the `source` argument SixM passes in. Ignore a player id sent by the client.

## Requests

Use a request when the client needs an answer. Declare it in `src/shared/requests.ts`:

```ts
export interface ClientRequests {
  "jobs:get": { args: []; result: string };
  "jobs:set": { args: [job: string]; result: boolean };
}
```

Server:

```ts
import { handle } from "@server/rpc";
import { getPlayer } from "@server/players";

handle("jobs:get", (source) => {
  const current = getPlayer(source);
  if (!current) {
    return "unemployed";
  }

  return "taxi";
});

handle("jobs:set", async (source, job) => {
  return job.length > 0;
});
```

Client:

```ts
import { request } from "@client/rpc";

const job = await request("jobs:get");
const saved = await request("jobs:set", "taxi");
```

`handle()` receives the real `source`. The handler can return a value or a Promise. If the handler throws, the client Promise rejects. If no handler is registered, or the server does not answer within 5 seconds, the client Promise rejects.

Call `handle()` during startup, usually from a module `start()` or from `src/server/main.ts`.

## Players

Server helpers:

```ts
import {
  getPlayer,
  getPlayers,
  isAdmin,
  onPlayerJoined,
  onPlayerLeft,
} from "@server/players";

onPlayerJoined((player) => {
  print(`${player.name} joined`);
});

onPlayerLeft((player, reason) => {
  print(`${player.name} left`);
});

const current = getPlayer(source);
const everyone = getPlayers();
const admin = isAdmin(source);
```

A server player has `id`, `name`, and optional fields such as `key`, `zone`, `pos`, `heading`, and `ping`.

Client helpers:

```ts
import { localPlayer, notify } from "@client/player";

const self = localPlayer();
notify("Hello");
```

`localPlayer()` returns `me()`, which can be `null` before the player is ready.

## Database

Database helpers live on the server. They wrap the official callback API and return Promises.

```ts
import { query } from "@server/db";

await query.run(
  "CREATE TABLE IF NOT EXISTS jobs (player_id INTEGER, name TEXT)",
);

const id = await query.insert(
  "INSERT INTO jobs (player_id, name) VALUES (?, ?)",
  [source, "taxi"],
);

const row = await query.one<{ name: string }>(
  "SELECT name FROM jobs WHERE player_id = ?",
  [source],
);

const rows = await query.all<{ name: string }>("SELECT name FROM jobs");
const count = await query.scalar<number>("SELECT COUNT(*) FROM jobs");

await query.run(
  "UPDATE jobs SET name = ? WHERE player_id = ?",
  ["medic", source],
);
```

| Helper | Result |
| --- | --- |
| `query.run` | `Promise<void>` |
| `query.insert` | `Promise<number>` inserted id |
| `query.one` | `Promise<T \| null>` |
| `query.all` | `Promise<T[]>` |
| `query.scalar` | `Promise<T \| null>` |

Pass values as an array or object. If the database reports an error, the Promise rejects.

`query.all()` already runs the result through `asArray()`, so an empty Luau table becomes `[]`.

The raw `db` global is still available if you want callbacks.

## HTTP

HTTP is server-only. SixM only allows hosts listed in the server network settings.

```ts
import { request } from "@server/http";

const response = await request("https://example.com/jobs");

const created = await request({
  url: "https://example.com/jobs",
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "taxi" }),
});

print(response.status);
print(response.body ?? "");
```

The result is `{ status, body, headers }`. A transport error rejects the Promise. A 404 still resolves, so check `status` yourself.

This `request()` is the HTTP helper. The client `request()` from `@client/rpc` is the game request helper. They live on different sides.

## Store

The store is a small key/value table owned by the resource. It is useful for counters and simple flags. It is not a database.

```ts
import { getStore, setStore } from "@core/store";

const count = getStore("count", 0);
setStore("count", count + 1);
```

`getStore` returns the fallback when the key is missing.

## Logging

```ts
import { log } from "@core/log";

log.info("jobs", "loaded");
log.warn("jobs", "missing row", { source });
log.error("jobs", "save failed");
```

Each line prints as `[level] scope: message`.

## Timers and ticks

```ts
import { after, every, cancel } from "@core/time";
import { onTick } from "@client/tick";

after(1000, () => {
  ui.notify("Ready");
});

const heartbeat = every(5000, () => {
  print("alive");
});

cancel(heartbeat);

onTick(() => {
  if (input.pressed("e")) {
    ui.notify("E");
  }
});
```

`after` and `every` return a timer id. Pass that id to `cancel`.

`onTick` runs every client frame. Keep the handler cheap. Read input or update a marker there. Do not query the database on every tick.

## NUI

NUI is the React app in `src/nui`. The game client opens a panel. React shows it. React calls back into the client with `fetchNui()`.

### 1. Declare the panel and callbacks

Edit `src/shared/nui.ts`:

```ts
export interface NuiPanels {
  preview: Record<string, never>;
  jobs: { title: string };
}

export interface NuiCallbacks {
  close: {
    payload: Record<string, never>;
    result: { ok: boolean };
  };
  "jobs:save": {
    payload: { job: string };
    result: { ok: boolean };
  };
}
```

Keep `preview` and `close`. The starter uses them.

### 2. Open the panel from the client

```ts
import { onNui, openNui } from "@client/nui";

openNui("jobs", { title: "Jobs" });

onNui("jobs:save", (data, cb) => {
  emitNet("jobs:set", data.job);
  cb({ ok: true });
});
```

`openNui` focuses the cursor and sends `{ action: "open", panel: "jobs", title: "Jobs" }` to React.

`src/client/main.ts` already calls `setupNui()`, which handles the `close` callback and releases focus.

Other client helpers:

| Helper | What it does |
| --- | --- |
| `openNui(panel, data?)` | Show a declared panel |
| `closeNui()` | Hide NUI and release focus |
| `sendNui(data)` | Send a custom message |
| `onNui(name, handler)` | Handle a declared callback |
| `setupNui()` | Register the default close handler |

### 3. Build the panel in React

```tsx
import { useState } from "react";
import { Panel } from "@nui/components/Panel";
import { fetchNui, useNuiEvent } from "@nui/lib/nui";
import { useNuiVisible } from "@nui/lib/useNuiVisible";

export function JobsPanel() {
  const { visible, close } = useNuiVisible("jobs");
  const [title, setTitle] = useState("Jobs");

  useNuiEvent<{ title?: string }>("open", (payload) => {
    if (payload.title) {
      setTitle(payload.title);
    }
  });

  if (!visible) {
    return null;
  }

  return (
    <Panel title={title} onClose={() => void close()}>
      <button
        type="button"
        onClick={() => void fetchNui("jobs:save", { job: "taxi" })}
      >
        Save
      </button>
    </Panel>
  );
}
```

`useNuiVisible("jobs")` becomes true when the client opens that panel. Escape and `close()` both call `fetchNui("close")`.

`fetchNui` posts to `/jobs:save` in game. In `npm run dev:nui`, it returns a mock `{ ok: true }`.

`useNuiEvent("open", handler)` listens for messages from the client. Use it when the panel needs the data passed to `openNui`.

### 4. Mount the panel

Edit `src/nui/src/App.tsx`:

```tsx
import { JobsPanel } from "./JobsPanel";

export default function App() {
  return (
    <>
      <JobsPanel />
    </>
  );
}
```

In production, a panel should return `null` until `useNuiVisible` says it is open. The starter `App` does that for the preview panel.

`Panel` is a simple titled box with an optional Close button. Replace it when you want a different look. Styles live in `src/nui/src/styles.css`.

## Lists from Luau

An empty Luau table can arrive in JavaScript as `{}`. Calling `.map()` on that value throws. Convert it first:

```ts
import { asArray } from "@core/array";

const rows = asArray<string>(payload.jobs);
```

NUI has the same helper at `src/nui/src/lib/array.ts`:

```ts
import { asArray } from "./lib/array";
```

`query.all()` already does this for database rows.

## Raw SixM APIs

The helpers sit on top of the official APIs. You can still call those APIs directly:

```ts
ui.notify("Hello");
net.emit("jobs:request");
db.all("SELECT * FROM jobs", (rows, err) => {
  if (err) print(err);
});
```

Prefer the helpers for commands, events, requests, database, HTTP, and NUI. Use the raw APIs for game features this framework does not wrap yet, such as `teleport.to()`, `car.repair()`, or `world.set_weather()`.

If a SixM function is missing from the type files, add it to `types/client.d.ts`, `types/server.d.ts`, or `types/shared.d.ts`. Keep client APIs out of the server file, and the reverse.

## Types

| File | Used by |
| --- | --- |
| `types/client.d.ts` | Client build and client typecheck |
| `types/server.d.ts` | Server build and server typecheck |
| `types/shared.d.ts` | Both sides |
| `types/editor.d.ts` | The editor only |
| `tsconfig.client.json` | Client compile |
| `tsconfig.server.json` | Server compile |
| `src/nui/tsconfig.json` | NUI typecheck |
| `tsconfig.json` | Editor |

Client and server code compiles to Luau, so it is not a Node or browser app. Packages that need `fs`, `process`, or the DOM will not run there. The NUI app is a real browser React app, so normal frontend packages are fine on that side.

Stick to TypeScript that the Luau compiler can emit: functions, objects, arrays, classes if you want them, `async` / `await`, and the helpers in this repo.

## Walkthrough: a jobs feature

This is the path from an empty contract to a working feature. The files below are examples for the README. Create them yourself when you build the feature.

### 1. Add the contracts

`src/shared/requests.ts`:

```ts
export interface ClientRequests {
  "jobs:get": { args: []; result: string };
}
```

`src/shared/nui.ts`:

```ts
export interface NuiPanels {
  preview: Record<string, never>;
  jobs: { title: string; job: string };
}

export interface NuiCallbacks {
  close: {
    payload: Record<string, never>;
    result: { ok: boolean };
  };
}
```

### 2. Handle the request on the server

`src/modules/jobs/server/jobs.module.ts`:

```ts
import { ResourceModule } from "@core/module";
import { handle } from "@server/rpc";

export function createJobsModule(): ResourceModule {
  return {
    name: "jobs",
    start() {
      handle("jobs:get", (_source) => {
        return "taxi";
      });
    },
  };
}
```

Register it in `src/server/main.ts`:

```ts
import { boot } from "@core/boot";
import { createJobsModule } from "./modules/jobs/server/jobs.module";

boot([
  createJobsModule(),
]);
```

### 3. Ask from the client and open NUI

`src/modules/jobs/client/jobs.module.ts`:

```ts
import { ResourceModule } from "@core/module";
import { command } from "@client/command";
import { openNui } from "@client/nui";
import { request } from "@client/rpc";

export function createJobsModule(): ResourceModule {
  return {
    name: "jobs",
    start() {
      command("jobs", {
        help: "Show your job",
        run(ctx) {
          void request("jobs:get").then((job) => {
            openNui("jobs", { title: "Jobs", job });
            ctx.reply(`Job: ${job}`);
          });
        },
      });
    },
  };
}
```

Register it in `src/client/main.ts` and keep the existing `setupNui()` call.

### 4. Show the panel

Create `src/nui/src/JobsPanel.tsx` with `useNuiVisible("jobs")`, then mount it from `App.tsx`.

### 5. Build and restart

```bash
npm run typecheck
npm run build
```

Restart the resource and run `/jobs`.

When the job should persist, replace the hard-coded `"taxi"` with `query.one()` inside the server handler.

## Common mistakes

**Calling a server API from a client file.** `notice()` and `query` exist only on the server. Send a request or event instead.

**Forgetting the shared contract.** `emitNet("jobs:sync", "taxi")` fails typecheck until `"jobs:sync"` is added to `ServerToClientEvents`.

**Trusting the client.** A client can send any job name. The server handler should check `source`, admin status, and the payload.

**Opening NUI without declaring the panel.** `openNui("jobs")` typechecks only after `jobs` exists in `NuiPanels`.

**Leaving a panel mounted in production.** If `App` always renders the panel, it stays on screen. Return `null` when `visible` is false.

**Editing `dist/`.** The next build overwrites it.

**Using Node packages on the client or server.** Those scripts run in SixM's Luau VM. Put browser libraries in the NUI app only.

**Doing heavy work in `onTick`.** The client has a tight time budget for each call.

## Limits

- Scripts cannot call raw game natives. They use the SixM APIs declared in `types/`.
- Check everything on the server. A client can send any event payload.
- Keep handlers short. Client calls have a tight time budget. Server calls have a larger one, and they still should not block.
- Never put secrets in client or NUI code. Players receive those files.
- HTTP works only from the server, and only to hosts the server owner allows.
- TypeScript stays on `6.0.2` because the Luau compiler requires that exact version.

## License

MIT
