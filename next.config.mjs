/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const isGithubPages = process.env.DEPLOY_TARGET === "gh-pages";

const nextConfig = {
  basePath: isGithubPages ? "/SYSTEMMINDS" : "",
  assetPrefix: isGithubPages ? "/SYSTEMMINDS/" : "",
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

 