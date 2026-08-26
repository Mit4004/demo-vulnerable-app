const test = require("node:test");
const assert = require("node:assert/strict");

// This require happens inside the test (not hoisted to the top of the file)
// so that a broken module load surfaces as a normal test failure rather
// than crashing the whole test file before it can even start.
test("fetchClient exposes a callable fetch function", () => {
  const { fetch } = require("../src/fetchClient");
  assert.equal(typeof fetch, "function");
});
