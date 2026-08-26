const express = require("express");
const { buildGreeting } = require("./greeting");
const { parseOptions } = require("./cliOptions");
const { getArchiveApi } = require("./archive");
const { fetch } = require("./fetchClient");

const options = parseOptions(process.argv.slice(2));
const app = express();

app.get("/", (req, res) => {
  res.json(buildGreeting("world", { archiveApiLoaded: typeof getArchiveApi().create === "function" }));
});

app.get("/health", (req, res) => {
  res.json({ ok: true, fetchAvailable: typeof fetch === "function" });
});

if (require.main === module) {
  app.listen(options.port, () => {
    console.log(`demo-vulnerable-app listening on :${options.port}`);
  });
}

module.exports = { app };
