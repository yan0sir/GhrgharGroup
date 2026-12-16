// Fails if components use physical direction classes (ml-, pr-, left-, text-left…).
// Use logical ones instead (ms-, pe-, start-, text-start…) so Arabic RTL works later.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components"];
const pattern =
  /(?<![\w-])-?(?:m[lr]|p[lr]|left|right|text-left|text-right|rounded-[lr]|rounded-[tb][lr]|border-[lr]|scroll-m[lr]|scroll-p[lr])-[\w[\]./%-]+/g;

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(tsx|ts|jsx|js)$/.test(name)) files.push(path);
  }
};
roots.forEach(walk);

let problems = 0;
for (const file of files) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const match of line.matchAll(pattern)) {
        problems++;
        console.log(`${file}:${i + 1}  "${match[0]}" → use a logical property`);
      }
    });
}

if (problems) {
  console.log(`\n${problems} physical direction class(es) found.`);
  process.exit(1);
}
console.log("No physical direction classes found.");
