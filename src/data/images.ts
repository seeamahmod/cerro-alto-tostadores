import manifest from "./image-manifest.json";

export type ImageName = keyof typeof manifest;

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, query: "?url", import: "default" });

/** Object-position for photos whose subject sits off centre, so no frame cuts it. */
const focus: Partial<Record<ImageName, string>> = {
  daniela: "60% 0%",
  darkcup: "62% 50%",
  grinder: "50% 8%",
  libardo: "50% 0%",
  pourover: "50% 48%",
  "two-cups": "50% 62%",
  scale: "34% 50%",
  segundo: "50% 0%",
  server: "50% 52%",
};

/** Full photo, its size, and the lighter phone version when there is one. */
export function imageFiles(name: ImageName) {
  return {
    ...manifest[name],
    focus: focus[name],
    src: files[`../assets/img/${name}.webp`],
    phone: files[`../assets/img/${name}-phone.webp`] as string | undefined,
  };
}
