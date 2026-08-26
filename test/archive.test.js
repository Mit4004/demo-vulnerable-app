const test = require("node:test");
const assert = require("node:assert/strict");
const { getArchiveApi } = require("../src/archive");

test("archive API exposes create, extract, and list", () => {
  const api = getArchiveApi();
  assert.equal(typeof api.create, "function");
  assert.equal(typeof api.extract, "function");
  assert.equal(typeof api.list, "function");
});
