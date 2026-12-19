import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = path.join(root, "content", "blog");
const outputFile = path.join(root, "data", "blog-posts.generated.json");

const fileNames = fs.existsSync(blogDir)
  ? fs
      .readdirSync(blogDir)
      .filter((fileName) => /\.(md|mdx)$/.test(fileName))
      .sort()
  : [];

const entries = fileNames.map((fileName) => ({
  fileName,
  raw: fs.readFileSync(path.join(blogDir, fileName), "utf8"),
}));

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify(entries, null, 2)}\n`);

console.log(`Blog: ${entries.length} artículos empaquetados en ${outputFile}`);
