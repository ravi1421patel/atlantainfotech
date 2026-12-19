const isGitHubPages =
  process.env.NEXT_PUBLIC_SITE_URL?.includes("github.io/atlantainfotech") ?? false;
const basePath = isGitHubPages ? "/atlantainfotech" : "";
export function localImage(path: string): string {
  return basePath + (path.startsWith("/") ? path : "/" + path);
}
