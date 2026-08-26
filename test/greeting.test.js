const test = require("node:test");
const assert = require("node:assert/strict");
const { buildGreeting } = require("../src/greeting");

test("buildGreeting merges overrides into the base greeting", () => {
  const result = buildGreeting("Ada", { punctuation: "!" });
  assert.equal(result.greeting, "Hello");
  assert.equal(result.name, "Ada");
  assert.equal(result.punctuation, "!");
});
