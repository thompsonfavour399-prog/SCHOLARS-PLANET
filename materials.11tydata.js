// Single markdown materials get their own page, unless a same-title item in
// _data/batchMaterials.json already covers them.
const fs = require("fs");
const path = require("path");

function batchTitles() {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "_data", "batchMaterials.json"), "utf8"));
    return new Set((raw.materials || []).map((m) => String((m && m.title) || "").trim().toLowerCase()));
  } catch (e) {
    return new Set();
  }
}
const titles = batchTitles();

module.exports = {
  layout: "materialpost.njk",
  eleventyComputed: {
    permalink: (data) =>
      titles.has(String(data.title || "").trim().toLowerCase()) ? false : "/materials/" + data.page.fileSlug + "/",
  },
};
