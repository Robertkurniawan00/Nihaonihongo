import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(SRC_DIR);
const codeFiles = files.filter((f) => /\.(ts|tsx)$/.test(f));

const contents = new Map(files.map((f) => [f, fs.readFileSync(f, "utf8")]));

const errors = [];

// 1. Banned gimmick / cartoon / third-party reference tokens
const BANNED_PATTERNS = [
  /\bDoraemon\b/i,
  /\bMascotBuddy\b/,
  /\bSparkleBurst\b/,
  /\bOmikuji\b/i,
  /\bGacha\b/i,
  /\bPochi\b/,
  /\bBaoBao\b/,
  /\bBoss HP\b/i,
  /\bPlayer HP\b/i,
  /\bMigii\b/i,
  /\bconfettiFloat\b/,
  /\bbounceJoy\b/,
];

// Exclude deliberate legacy theme migration coercion in storage.ts
for (const [filePath, text] of contents) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  for (const re of BANNED_PATTERNS) {
    if (rel === "src/utils/storage.ts" && re.source === "\\bDoraemon\\b") {
      // Allow single migration guard coercing legacy saved theme to "dark"
      const badLines = text
        .split(/\r?\n/)
        .map((line, idx) => ({ line, num: idx + 1 }))
        .filter(({ line }) => re.test(line) && !line.includes('parsed.theme === "doraemon"'));
      for (const hit of badLines) {
        errors.push(`[BANNED] ${rel}:${hit.num} matched ${re}: ${hit.line.trim()}`);
      }
      continue;
    }
    const lines = text.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (re.test(line)) {
        errors.push(`[BANNED] ${rel}:${idx + 1} matched ${re}: ${line.trim()}`);
      }
    });
  }
}

// 2. Legacy dark-only zinc utility classes (surfaces must use semantic tokens)
const LEGACY_ZINC_RE =
  /\b(?:bg-zinc-(?:950|900|800|200|100)|bg-white\b|border-zinc-(?:800|700)|text-zinc-(?:100|200|300|400|500))/;
for (const filePath of files) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const lines = contents.get(filePath).split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (LEGACY_ZINC_RE.test(line)) {
      errors.push(`[LEGACY_ZINC] ${rel}:${idx + 1}: ${line.trim()}`);
    }
  });
}

// 3. Dead value exports check across src/ (heuristic identifier scan)
const allSources = codeFiles.map((f) => ({
  file: f,
  rel: path.relative(ROOT, f).replace(/\\/g, "/"),
  text: contents.get(f),
}));
const testDir = path.join(ROOT, "tests");
const testText = fs.existsSync(testDir)
  ? fs
      .readdirSync(testDir)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => fs.readFileSync(path.join(testDir, f), "utf8"))
      .join("\n")
  : "";

const EXPORT_VALUE_RE = /^export\s+(?:async\s+)?(?:function|const|let|class|enum)\s+([A-Za-z_][A-Za-z0-9_]*)\b/gm;
const deadExports = [];
for (const { file, rel, text } of allSources) {
  if (rel === "src/main.tsx" || rel === "src/App.tsx") continue;
  let m;
  while ((m = EXPORT_VALUE_RE.exec(text)) !== null) {
    const name = m[1];
    const wordRe = new RegExp(`\\b${name}\\b`);
    const usedElsewhere = allSources.some((other) => other.file !== file && wordRe.test(other.text));
    const usedInTests = wordRe.test(testText);
    if (!usedElsewhere && !usedInTests) {
      deadExports.push(`${rel}: ${name}`);
    }
  }
}

for (const d of deadExports) {
  errors.push(`[DEAD_EXPORT] ${d}`);
}

if (errors.length > 0) {
  console.error(`Audit failed with ${errors.length} issue(s):`);
  for (const err of errors) {
    console.error("  " + err);
  }
  process.exit(1);
}

console.log(
  `Audit passed: ${files.length} src files checked, 0 banned tokens, 0 legacy zinc classes, 0 dead value exports.`
);
