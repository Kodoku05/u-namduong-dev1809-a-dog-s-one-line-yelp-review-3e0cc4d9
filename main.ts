import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Five stars: the floor served cheese today and nobody moved for four whole seconds. I ate it anyway. I have applied for a full-time position under the table.", "utf8");
// Revised twice: the dog's Yelp review stands.
