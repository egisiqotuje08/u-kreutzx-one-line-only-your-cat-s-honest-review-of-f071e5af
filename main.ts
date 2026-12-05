import { writeFileSync, mkdirSync } from "node:fs";

const line = "Two stars as a hunter: twelve years and you've never caught one thing, so I bring you half a mouse to start small.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
