/// <reference types="vite/client" />

interface AppBuildInfo {
  commitHash: string;
  commitDate: string;
  recentCommits: string[];
  buildTime: string;
}

declare const __APP_BUILD_INFO__: AppBuildInfo;
