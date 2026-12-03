module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/main.js");
  eleventyConfig.addPassthroughCopy("src/site.css");

  const basePath = process.env.ELEVENTY_PATH_PREFIX;

  return {
    pathPrefix: basePath ? `${basePath.replace(/\/$/, "")}/` : "/",
    dir: {
      input: "src",
      output: "_site"
    }
  };
};
