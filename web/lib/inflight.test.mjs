import assert from "node:assert/strict";
import { test } from "node:test";
import { claim, release } from "./inflight.mjs";

test("first claim succeeds", () => {
  const lock = { current: false };
  assert.equal(claim(lock), true);
  assert.equal(lock.current, true);
});

test("second claim fails while the lock is held", () => {
  const lock = { current: false };
  assert.equal(claim(lock), true);
  assert.equal(claim(lock), false);
  assert.equal(lock.current, true);
});

test("release lets the next claim succeed", () => {
  const lock = { current: false };
  assert.equal(claim(lock), true);
  release(lock);
  assert.equal(lock.current, false);
  assert.equal(claim(lock), true);
});
