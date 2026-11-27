// A formal apology to the production database, delivered as a text file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apology =
  "Dear production database, I promised to back you up and then dropped you instead — this apology comes with cake and a restore plan.";

function inspectApology(note: string): void {
  if (!note.startsWith("Dear")) throw new Error("an apology letter opens with Dear");
  if (!note.endsWith(".")) throw new Error("the apology should end properly");
  if (note.split("\n").length !== 1) throw new Error("one apology, one line");
}

inspectApology(apology);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), apology, "utf8");

// Closing note: the cake is ordered, the restore plan is rehearsed.
