import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pack } from "./discovery-pack.mjs";
import { specsA } from "./discovery-specs-a.mjs";
import { specsRest } from "./discovery-rest.mjs";
import { specsRestB } from "./discovery-rest-b.mjs";
import { specsRestC } from "./discovery-rest-c.mjs";
import { specsRestD } from "./discovery-rest-d.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "wiki", "data");
fs.mkdirSync(dir, { recursive: true });
const specs = [...specsA, ...specsRest, ...specsRestB, ...specsRestC, ...specsRestD];
const ids = specs.map((spec) => spec.id);
if (new Set(ids).size !== ids.length) throw new Error("ids repetidos");
for (const spec of specs) {
  const data = pack(spec);
  fs.writeFileSync(path.join(dir, `${spec.id}.json`), `${JSON.stringify(data, null, 2)}\n`);
  console.log(`${spec.id} resumen ${spec.summary.length} hojas ${data.wbs.filter((row) => row.leaf).length}`);
}
console.log(`sembrados ${specs.length}`);
