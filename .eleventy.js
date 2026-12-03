module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/main.js");
  eleventyConfig.addPassthroughCopy("src/site.css");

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
