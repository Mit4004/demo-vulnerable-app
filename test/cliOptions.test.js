const test = require("node:test");
const assert = require("node:assert/strict");
const { parseOptions } = require("../src/cliOptions");

test("parseOptions falls back to the default port", () => {
  const opts = parseOptions([]);
  assert.equal(opts.port, 3000);
});

test("parseOptions honors an explicit --port flag", () => {
  const opts = parseOptions(["--port", "4000"]);
  assert.equal(opts.port, 4000);
});
