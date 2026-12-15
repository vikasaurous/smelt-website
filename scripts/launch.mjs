#!/usr/bin/env node
// Usage:
//   node scripts/launch.mjs check
//   node scripts/launch.mjs set domain=https://yourdomain.com email=support@yourdomain.com
// No dependencies. Only touches files inside site/.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = new URL("../site", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const exts = new Set([".html", ".txt", ".xml", ".js", ".css"]);

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : exts.has(extname(p)) ? [p] : [];
  });
}

const PENDING = [
  /smelt\.example/,
  /support@\[domain-pending\]/,
  /\[[^\]\n]*pending[^\]\n]*\]/i,
  /\(count pending\)/,
  /pending confirmation/i,
  /Pending launch date/i,
  /coming soon/i,
  /video placeholder/i,
];

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "check") {
  let total = 0;
  for (const f of files(root)) {
    const lines = readFileSync(f, "utf8").split("\n");
    lines.forEach((line, i) => {
      if (PENDING.some((re) => re.test(line))) {
        total++;
        console.log(`${f.slice(root.length + 1)}:${i + 1}  ${line.trim().slice(0, 110)}`);
      }
    });
  }
  console.log(`\n${total} line(s) still need a real value.`);
  process.exit(total ? 1 : 0);
} else if (cmd === "set") {
  const kv = Object.fromEntries(args.map((a) => a.split(/=(.*)/s).slice(0, 2)));
  if (!kv.domain && !kv.email) {
    console.error("Give domain=https://... and/or email=...");
    process.exit(2);
  }
  const rawDomain = kv.domain?.trim().replace(/\/+$/, "");
  const domain = rawDomain
    ? (/^https?:\/\//i.test(rawDomain) ? rawDomain : `https://${rawDomain}`)
    : undefined;
  for (const f of files(root)) {
    let s = readFileSync(f, "utf8");
    const before = s;
    if (domain) {
      s = s.replace(/^[ \t]*(?:<!-- TODO: Replace placeholder (?:canonical|https:\/\/smelt\.example)[^\n]*-->|# TODO: Replace sitemap URL[^\n]*)\n/gm, "");
      s = s.replaceAll("https://smelt.example", domain);
    }
    if (kv.email) s = s.replaceAll("support@[domain-pending]", kv.email);
    if (s !== before) {
      writeFileSync(f, s);
      console.log("updated", f.slice(root.length + 1));
    }
  }
} else {
  console.log("Commands: check | set domain=... email=...");
}
