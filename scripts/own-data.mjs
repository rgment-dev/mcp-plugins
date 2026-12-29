import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// A released Tisty ignores TISTY_PROFILE, so its three folders are named one by one: miss one and it opens the person's own.
export function ownData() {
  const home = mkdtempSync(join(tmpdir(), "tisty-own-"));
  return {
    env: {
      TISTY_DATA: join(home, "data"),
      TISTY_CONFIG: join(home, "config"),
      TISTY_CACHE: join(home, "cache"),
    },
    remove: () => rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }),
  };
}
