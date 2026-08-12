import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { movies } from "./data/movies";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER ?? "";
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const isUserSite = repositoryName === `${repositoryOwner}.github.io`;
const assetPrefix = isGitHubPages && repositoryName && !isUserSite
  ? `/${repositoryName}`
  : "";
const githubPagesUrl = isGitHubPages && repositoryOwner && repositoryName
  ? `https://${repositoryOwner.toLowerCase()}.github.io${assetPrefix}/`
  : undefined;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: githubPagesUrl ? new URL(githubPagesUrl) : undefined,
  title: "片刻｜B站公开电影索引",
  description: "从 B 站公开投稿中整理的电影目录，支持搜索、筛选并直达原视频。",
  icons: {
    icon: `${assetPrefix}/favicon.svg`,
    shortcut: `${assetPrefix}/favicon.svg`,
  },
  openGraph: {
    title: "片刻｜B站公开电影索引",
    description: `${movies.length} 条公开电影投稿，一站搜索并直达 B 站原视频。`,
    type: "website",
    images: [{
      url: `${assetPrefix}/og.png`,
      width: 1200,
      height: 630,
      alt: "片刻 B站公开电影索引",
    }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
