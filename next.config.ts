import type { NextConfig } from "next";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER ?? "";
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const isUserSite = repositoryName === `${repositoryOwner}.github.io`;
const assetPrefix = isGitHubPages && repositoryName && !isUserSite
  ? `/${repositoryName}`
  : "";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  assetPrefix,
  trailingSlash: isGitHubPages,
};

export default nextConfig;
