import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import { loadBindings, transform } from "next/dist/build/swc/index.js";
import * as status from "../app/lib/status.ts";
import * as checkTime from "../app/lib/check-time.ts";

const require = createRequire(import.meta.url);
await loadBindings();
const { code } = await transform(readFileSync(new URL("../app/dashboard/status-help.tsx", import.meta.url), "utf8"), {
  filename: "status-help.tsx",
  jsc: { parser: { syntax: "typescript", tsx: true }, transform: { react: { runtime: "automatic" } } },
  module: { type: "commonjs" },
});
export const statusHelp = {};
runInNewContext(code, { exports: statusHelp, require(name) {
  if (name === "../lib/status") return status;
  if (name === "../lib/check-time") return checkTime;
  return require(name);
} });
