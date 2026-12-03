#!/usr/bin/env -S bun run --

import { $ } from "bun";
import { recordVersion } from "./lib/record-version";

await $`cargo install --force --root ./.temp/mak/ --git https://github.com/lgarron/mak`;
await $`mkdir -p ./linux-arm64/`;
await $`cp ./.temp/mak/bin/mak ./linux-arm64/mak`;

// TODO: why does this output `fake` rather than `mak` on Linux?
await recordVersion(
  "mak",
  (await $`./linux-arm64/mak --version`.text()).trim(),
);
