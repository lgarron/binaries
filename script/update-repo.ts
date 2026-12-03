#!/usr/bin/env -S bun run --

import { $ } from "bun";
import { recordVersion } from "./lib/record-version";

await $`cargo install --force --locked --root ./.temp/repo/ repo toml2json cargo-bump`;
await $`mkdir -p ./linux-arm64/`;
await $`cp ./.temp/repo/bin/repo ./linux-arm64/repo`;
await $`cp ./.temp/repo/bin/toml2json ./linux-arm64/toml2json`;
await $`cp ./.temp/repo/bin/cargo-bump ./linux-arm64/cargo-bump`;

await recordVersion(
  "repo",
  (await $`./linux-arm64/repo --version`.text()).trim(),
);
await recordVersion(
  "toml2json",
  (await $`./linux-arm64/toml2json --version`.text()).trim(),
);
await recordVersion(
  "cargo-bump",
  (await $`./linux-arm64/cargo-bump --version`.text()).trim(),
);
