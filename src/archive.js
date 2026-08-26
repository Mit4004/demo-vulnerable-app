const tar = require("tar");

function getArchiveApi() {
  return { create: tar.create, extract: tar.extract, list: tar.list };
}

module.exports = { getArchiveApi };
