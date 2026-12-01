export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy({
        "../portfolio.css": "portfolio.css"
    });

    eleventyConfig.addPassthroughCopy({
        "../assets": "assets"
    });
}