const minimist = require("minimist");

function parseOptions(argv) {
  return minimist(argv, { default: { port: 3000 } });
}

module.exports = { parseOptions };
