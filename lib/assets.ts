import fs from "node:fs";
import path from "node:path";

/** True when a site-relative public URL points at a real file. */
export function publicFileExists(publicUrl: string | null | undefined): boolean {
  if (!publicUrl || !publicUrl.startsWith("/") || publicUrl.startsWith("//")) {
    return false;
  }

  const relative = publicUrl.slice(1);
  if (relative.includes("\0") || relative.split("/").includes("..")) {
    return false;
  }

  const filePath = path.join(process.cwd(), "public", relative);
  try {
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

export function mediaUrl(url: string) {
  return process.env.PAGES_BUILD ? `/woven-index${url}` : url;
}
