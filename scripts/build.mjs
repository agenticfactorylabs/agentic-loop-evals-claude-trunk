// Stamps the build date into public/index.html's footer, since there is no bundler to do it.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { withBuildDate } from "../src/build-date.mjs";

const target = fileURLToPath(new URL("../public/index.html", import.meta.url));

const html = await readFile(target, "utf8");
await writeFile(target, withBuildDate(html, new Date()));
