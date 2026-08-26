// node-fetch 3.x is ESM-only and dropped CommonJS support entirely, so this
// require() throws ERR_REQUIRE_ESM the moment this module is loaded on v3 —
// deliberately, this is the fixture's demo failure case (see docs/README).
const fetch = require("node-fetch");

module.exports = { fetch };
