// Restart Required to Update: The Honest One-Line Popup
// make.fun competition: u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// This program writes a single brutally honest "Restart Required to Install
// Updates" popup line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is one plain-text line of at most 199 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart Required to Install Updates: your 40 unsaved tabs, the report due in 20 minutes, and the one password you never wrote down all die in 60 seconds. We waited until you were finally in flow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Create the output directory if needed. Never delete /output itself:
// the grader runs as an unprivileged user and only the contents of
// /output are writable.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
