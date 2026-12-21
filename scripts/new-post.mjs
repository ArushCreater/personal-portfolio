#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rawArgs = process.argv.slice(2);

if (rawArgs.length === 0 || rawArgs.includes("--help") || rawArgs.includes("-h")) {
  console.log(`Usage: npm run new-post -- "Your Post Title"

Options:
  --tag <name>    Add a tag (can be passed multiple times)
  --draft         Create the post with draft: true
  --help, -h      Show this help message

Example:
  npm run new-post -- "Notes on Agent Evals" --tag AI --tag Evaluation
`);
  process.exit(0);
}

const tags = [];
const titleParts = [];
let draft = false;

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === "--draft") {
    draft = true;
  } else if (arg === "--tag" && rawArgs[i + 1]) {
    tags.push(rawArgs[i + 1]);
    i += 1;
  } else {
    titleParts.push(arg);
  }
}

const title = titleParts.join(" ").trim();
if (!title) {
  console.error("Error: Please provide a post title.");
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, "")
  .trim()
  .replace(/\s+/g, "-")
  .replace(/-+/g, "-");

const today = new Date().toISOString().slice(0, 10);
const postsDir = path.join(process.cwd(), "content", "posts");
fs.mkdirSync(postsDir, { recursive: true });

const targetPath = path.join(postsDir, `${slug}.mdx`);
if (fs.existsSync(targetPath)) {
  console.error(`Error: ${targetPath} already exists.`);
  process.exit(1);
}

const tagList = tags.length > 0 ? tags : ["Engineering"];
const escapedTitle = title.replace(/"/g, '\\"');
const tagsYaml = tagList.map((t) => `"${t.replace(/"/g, '\\"')}"`).join(", ");

const template = `---
title: "${escapedTitle}"
date: "${today}"
summary: "A concise one-sentence summary of what this post covers."
tags: [${tagsYaml}]
eyebrow: "FIELD NOTE"
featured: false
draft: ${draft}
---

Write your opening paragraph here. Lead with the concrete question you were trying to answer before jumping into the system or implementation.

## The problem

Describe the constraint, failure mode, or operational context that made this worth solving.

## What I tried

Walk through the approach, trade-offs, and any measurements you collected.

\`\`\`python
# Add a clean, reproducible code snippet
def evaluate(examples):
    return sum(item["ok"] for item in examples) / len(examples)
\`\`\`

## What held up

Summarize the takeaway, including where the approach still falls short.
`;

fs.writeFileSync(targetPath, template, "utf8");
console.log(`Created ${path.relative(process.cwd(), targetPath)}`);
