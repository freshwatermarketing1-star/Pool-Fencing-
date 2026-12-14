import { cp, mkdir, rm } from "node:fs/promises";
import { build } from "esbuild";

const outputDir = "dist";

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

for (const file of [
  "index.html",
  "pool-fence-landing.html",
  "favicon.png",
  "favicon-transparent.png",
]) {
  await cp(file, `${outputDir}/${file}`);
}

await build({
  entryPoints: ["speed-insights.js"],
  bundle: true,
  minify: true,
  outfile: `${outputDir}/speed-insights.js`,
});
