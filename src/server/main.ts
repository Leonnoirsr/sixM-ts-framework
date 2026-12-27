// Server-side resource logic (TypeScript → Luau)
// push repo

net_on("example:event", (src: number) => {
  print(`[server] Event from player ${src}`);
});
