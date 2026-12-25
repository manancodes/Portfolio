export const worlds = {
  arcane: "Astrarium",
  coast: "Afterglow",
  neon: "Cyberpunk",
  ronin: "Ronin",
};
export type World = keyof typeof worlds;
export const names = Object.keys(worlds) as World[];
export const worldKey = "manan-world";
export const descriptions: Record<World, string> = {
  arcane: "Owl post & enchanted pages",
  coast: "South Beach & midnight drives",
  neon: "Night vision & neon flight",
  ronin: "Sumi-e ink & scarlet leaves",
};
export const currentWorld = () =>
  (document.documentElement.dataset.world || "arcane") as World;
