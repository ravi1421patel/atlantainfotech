import type { NextConfig } from "next";

const repoName = "atlantainfotech";
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const config: NextConfig = {
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isGitHubPages
    ? {
        basePath: `/${repoName}`,
      }
    : {}),
};

export default config;
