// Creates one page per material that has a full article in _data/batchMaterials.json
const markdownIt = require("markdown-it");
const md = markdownIt({ html: true, linkify: true, breaks: false });

module.exports = class {
  data() {
    return {
      pagination: { data: "batchMaterialPages", size: 1, alias: "item" },
      permalink: (data) => `/materials/${data.item.slug}/`,
      layout: "materialpost.njk",
      eleventyExcludeFromCollections: true,
      eleventyComputed: {
        title: (d) => d.item.title,
        type: (d) => d.item.type,
        cost: (d) => d.item.cost,
        description: (d) => d.item.description,
        link: (d) => d.item.link,
        slug: (d) => d.item.slug,
      },
    };
  }
  render(data) {
    return md.render(data.item.body || "");
  }
};
