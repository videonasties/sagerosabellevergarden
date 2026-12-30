module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/main.js");
  eleventyConfig.addPassthroughCopy("src/site.css");
  // the garden: hand-coded sub-site, served as-is at /garden/
  eleventyConfig.addPassthroughCopy("src/garden");
  // …and kept out of the template pipeline so files keep their real names
  // (no liquid rendering, no pretty-URL folders for sage-web-index.html etc.)
  eleventyConfig.ignores.add("src/garden/**");

  // okay so you need 2 do this 4 github pages to work. path prefix && whatevr
  const pathPrefixArg = process.argv.find((arg) => arg.startsWith("--pathprefix="));
  const pathPrefix = pathPrefixArg ? pathPrefixArg.slice("--pathprefix=".length) : "/";
  const assetPrefix = pathPrefix === "/" ? "" : pathPrefix.replace(/\/+$/, "");

  eleventyConfig.addTransform("github-pages-path-prefix", function (content) {
    if (!this.page.outputPath.endsWith(".html")) return content;

    return content.replace(/\b(href|src)=(['"])\/(?!\/)/g, (_match, attribute, quote) => {
      return `${attribute}=${quote}${assetPrefix}/`;
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
};
