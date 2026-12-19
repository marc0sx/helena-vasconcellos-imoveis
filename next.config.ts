import type { NextConfig } from "next";

// GITHUB_PAGES=true gera o site estático (pasta out/) para o GitHub Pages,
// que serve o site em https://<usuario>.github.io/<repositorio>/.
const githubPages = process.env.GITHUB_PAGES === "true";
const repositorio = "/helena-vasconcellos-imoveis";

const nextConfig: NextConfig = {
  ...(githubPages && {
    output: "export",
    basePath: repositorio,
    trailingSlash: true,
  }),
  images: {
    unoptimized: githubPages,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
