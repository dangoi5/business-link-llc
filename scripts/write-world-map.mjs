import { writeFile } from "node:fs/promises";
import world from "@svg-maps/world";

const payload = {
  viewBox: world.viewBox,
  locations: world.locations.map(({ id, path }) => ({ id, path })),
};

await writeFile(new URL("../public/world-map.json", import.meta.url), JSON.stringify(payload));
