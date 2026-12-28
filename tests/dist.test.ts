import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vite-plus/test";

const assets = ".cloudflare/output/v1/workers/default/assets";

it("publishes the application script, stylesheet, and all local entry page assets", () => {
  const html = readFileSync(join(assets, "index.html"), "utf8");
  const files = Array.from(
    html.matchAll(/(?:src|href)="(\/(?!\/)[^"]+)"/g),
    ([, path]) => path,
  );

  expect(files).toContainEqual(expect.stringMatching(/\.js$/));
  expect(files).toContainEqual(expect.stringMatching(/\.css$/));
  for (const file of files) {
    expect(statSync(join(assets, file)).isFile()).toBe(true);
  }
});
