import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Entry point for the Boost X submission. The entry itself is the list of
// public quote posts in POSTS.json, one per make.fun pool post; this
// program sanity-checks that list and copies it into the output directory
// unchanged for the grader.
const STATUS_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function loadPosts(dir: string): string[] {
  const raw = readFileSync(join(dir, "POSTS.json"), "utf8");
  const data = JSON.parse(raw) as { posts?: unknown };
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return data.posts as string[];
}

function checkPosts(posts: string[]): string {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected 1 to 4 posts, got ${posts.length}`);
  }
  const authors = new Set<string>();
  for (const post of posts) {
    const match = STATUS_URL.exec(post);
    if (!match) {
      throw new Error(`not an X status URL: ${post}`);
    }
    authors.add(match[2].toLowerCase());
  }
  if (authors.size !== 1) {
    throw new Error("every post must come from the same X account");
  }
  return [...authors][0];
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const posts = loadPosts(botDir);
const author = checkPosts(posts);
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`ready: ${posts.length} quote posts by @${author}`);
