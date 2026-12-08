import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  service: {
    // Keep native modules in place when a local Next.js server is using them.
    install: "npm install --no-save --no-audit --no-fund",
    build: "npm run build && node scripts/prepare-standalone.mjs",
  },
});
