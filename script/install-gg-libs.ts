#!/usr/bin/env -S bun run --

import { $ } from "bun";

await $`apt update`;
await $`apt install -y libgtk-3-dev libwebkit2gtk-4.1-dev`;
