import fs from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(process.cwd());
const publicDir = path.join(projectRoot, "public");

const exts = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico"]);

function looksLikeBase64Text(s) {
  const t = s.trim();
  if (t.length < 64) return false;
  // allow base64 with newlines
  return /^[A-Za-z0-9+/=\r\n]+$/.test(t);
}

function detectMagic(buf) {
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.length >= 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf.length >= 5 && buf.toString("ascii", 0, 5) === "<?xml") return "xml";
  if (buf.length >= 4 && buf.toString("ascii", 0, 4) === "<svg") return "svg";
  return null;
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const out = [];
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

if (!fs.existsSync(publicDir)) {
  console.error(`No public/ directory found at ${publicDir}`);
  process.exit(1);
}

const files = walk(publicDir).filter((p) => exts.has(path.extname(p).toLowerCase()));

let converted = 0;
let skipped = 0;
let errors = 0;

for (const file of files) {
  try {
    const raw = fs.readFileSync(file);
    const magic = detectMagic(raw);
    if (magic) {
      skipped++;
      continue; // already a real binary image (or svg/xml)
    }

    const asText = raw.toString("utf8");
    if (!looksLikeBase64Text(asText)) {
      skipped++;
      continue;
    }

    const decoded = Buffer.from(asText.trim().replace(/\s+/g, ""), "base64");
    const decodedMagic = detectMagic(decoded);
    if (!decodedMagic) {
      skipped++;
      continue;
    }

    fs.writeFileSync(file, decoded);
    converted++;
    console.log(`Decoded ${path.relative(projectRoot, file)} -> ${decodedMagic.toUpperCase()}`);
  } catch (e) {
    errors++;
    console.error(`Error processing ${path.relative(projectRoot, file)}:`, e?.message ?? e);
  }
}

console.log(`\nDone. Converted: ${converted}, skipped: ${skipped}, errors: ${errors}`);
if (errors > 0) process.exit(1);

