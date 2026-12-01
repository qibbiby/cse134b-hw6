export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/assets");
    eleventyConfig.addPassthroughCopy("src/portfolio.css");
    eleventyConfig.addPassthroughCopy("src/form.js");
    eleventyConfig.addPassthroughCopy("src/theme.js");
    eleventyConfig.addPassthroughCopy("src/useless-facts.js");
    eleventyConfig.addPassthroughCopy("src/github-repos.js");


    return {
        dir: {
            input: "src",
            output: "_site"
        }
    };
}