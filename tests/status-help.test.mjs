import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const dashboard = readFileSync(new URL("../app/dashboard/page.tsx", import.meta.url), "utf8");
const help = readFileSync(new URL("../app/dashboard/status-help.tsx", import.meta.url), "utf8");

test("dashboard uses a single health summary and keeps explanatory copy in help", () => {
  assert.match(dashboard, /<StatusSummary platforms=\{createdPlatforms\} \/>/);
  assert.doesNotMatch(dashboard, /Health checks run every 2 seconds/);
  assert.match(help, /label="How status works"/);
  assert.match(help, /Days count from recovery after a full outage/);
  assert.match(help, /Partial failure/);
});

test("info popover carries the check interval and uptime definitions", () => {
  assert.match(help, /aria-expanded=\{open\}/);
  assert.match(help, /Health checks run every 2 seconds\. HTTP 2xx responses are healthy\./);
  assert.match(help, /two consecutive failed checks and recovers after one successful check/);
  assert.match(help, /Uptime is the share of checks that succeeded in the last 30 days\. Unknown results are not counted\./);
  assert.match(help, /event\.key === "Escape"/);
});
