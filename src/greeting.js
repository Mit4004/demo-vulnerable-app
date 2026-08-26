const merge = require("lodash/merge");

function buildGreeting(name, overrides) {
  return merge({ greeting: "Hello", name }, overrides);
}

module.exports = { buildGreeting };
