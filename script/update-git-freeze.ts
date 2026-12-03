#!/usr/bin/env -S bun run --

import { $ } from "bun";
import { recordVersion } from "./lib/record-version";

const { sha } = await (
  await fetch("https://api.github.com/repos/lgarron/git-freeze/commits/HEAD")
).json();

await $`mkdir -p ./linux-arm64/`;
for (const fileName of ["git-abandon", "git-freeze", "git-thaw"]) {
  await $`curl "https://raw.githubusercontent.com/lgarron/git-freeze/${sha}/bin/${fileName}" --output ./linux-arm64/${fileName}`;
  await $`chmod +x ./linux-arm64/${fileName}`;
}

await recordVersion("git-freeze", sha);
