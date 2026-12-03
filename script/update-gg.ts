#!/usr/bin/env -S bun run --

import { $ } from "bun";
import { recordVersion } from "./lib/record-version";

await import("./install-gg-libs");

await $`cargo install --force --locked --root ./.temp/gg/ gg-cli`;
await $`mkdir -p ./linux-arm64/`;
await $`cp ./.temp/gg/bin/gg ./linux-arm64/gg`;

await recordVersion("gg", (await $`gg --version`.text()).trim());
