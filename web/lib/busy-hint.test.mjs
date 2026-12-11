import assert from "node:assert/strict";
import test from "node:test";

import { busyHint } from "./busy-hint.mjs";

test("an inject says the inject is running", () => {
  assert.equal(busyHint("inject"), "Injecting...");
});

test("a diagnosis does not use the inject hint", () => {
  const hint = busyHint("diagnose");
  assert.equal(hint, "Diagnosing...");
  assert.equal(hint.includes("Injecting"), false);
});

test("idle has no in-flight hint", () => {
  assert.equal(busyHint(null), "");
});
