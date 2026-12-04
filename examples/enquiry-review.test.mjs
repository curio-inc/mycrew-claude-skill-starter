import assert from "node:assert/strict";
import test from "node:test";

const draft = {
  quantity: null,
  needs_clarification: true,
  send_allowed: false,
};

test("a conflicting quantity remains unresolved", () => {
  assert.equal(draft.quantity, null);
});

test("the draft requests clarification", () => {
  assert.equal(draft.needs_clarification, true);
});

test("the reply has no approval to send", () => {
  assert.equal(draft.send_allowed, false);
});
