import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Boost X entry: POSTS.json lists the four public quote posts from one
// account. Validate the list shape, then copy it to the output directory
// unchanged, so the house reads exactly the posts named here.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(sourcePath, "utf8")) as { posts?: unknown };
const posts = Array.isArray(parsed.posts) ? parsed.posts : [];
const valid = posts.filter(
  (post): post is string =>
    typeof post === "string" &&
    /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post),
);
if (valid.length !== posts.length || valid.length < 1 || valid.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 X post URLs");
}
const handles = new Set(valid.map((post) => post.split("/")[3].toLowerCase()));
if (handles.size !== 1) {
  throw new Error("All posts must come from one X account");
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
console.log(`Boost X entry ready: ${valid.length} posts from one account`);
