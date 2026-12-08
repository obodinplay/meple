import { cp, readdir, realpath, unlink } from "node:fs/promises";
import path from "node:path";

// Next.js falls back to Windows junctions when symlinks are unavailable.
// Prisma packages the standalone directory for Linux, so copy their targets.
if (process.platform === "win32") {
  const root = await realpath(".next/standalone");
  const entries = await readdir(root, { recursive: true, withFileTypes: true });

  for (const entry of entries.filter((entry) => entry.isSymbolicLink())) {
    const link = path.join(entry.parentPath, entry.name);
    const target = await realpath(link);
    const relative = path.relative(root, target);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
      throw new Error(`Unexpected link outside standalone output at ${link}`);
    }

    await unlink(link);
    await cp(target, link, { recursive: true, dereference: true });
  }
}
