#!/usr/bin/env -S bun run --

import { exit } from "node:process";
import { $, file } from "bun";

let exitCode = 0;

const versionsJSON: Record<string, string> =
  await file("./versions.json").json();
async function checkVersion(key: string, shellPromise: $.ShellPromise) {
  const versionString = (await shellPromise.text()).trim();
  console.log(`[${key}] ${versionString}`);

  const expected = versionsJSON[key];
  if (expected !== versionString) {
    console.log(`[${key}] ❌ Expected: ${expected}`);
    exitCode = 1;
  }
}

await checkVersion("bun", $`./linux-arm64/bun --version`);
await checkVersion("fish", $`./linux-arm64/fish --version`);
await checkVersion("mak", $`./linux-arm64/mak --version`);
await checkVersion("repo", $`./linux-arm64/repo --version`);
await checkVersion("toml2json", $`./linux-arm64/toml2json --version`);
await checkVersion("cargo-bump", $`./linux-arm64/cargo-bump --version`);

await import("./install-gg-libs");
await checkVersion("gg", $`./linux-arm64/gg --version`);

exit(exitCode);

// Can't check `git-freeze` against the scripts themselves.
// TODO: write the hash into the files?
