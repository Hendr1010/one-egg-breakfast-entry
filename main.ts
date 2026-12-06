// One Egg, One Legendary Breakfast — entry program.
//
// Writes the finished breakfast photograph to /output/entry.png and checks
// it against the same gate the sealed scorer enforces: a whole PNG or JPEG,
// at most 1,048,576 bytes and at most 1024 by 1024 pixels.
//
// The photograph itself is entry.png next to this file. It is a JPEG image
// (the gate accepts PNG or JPEG by content) of the "Yolk Lava Mountain":
// one egg on a crispy potato rosti mountain, the yolk cut so it flows down
// like lava, chilli oil, herbs, steam, toast soldiers. The file is copied
// byte-for-byte; nothing is re-encoded here, so the judged bytes are exactly
// the bytes that were made and inspected during the build.

import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

function fail(message) {
  console.error(`entry: ${message}`);
  process.exit(1);
}

function pngDimensions(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) return null;
    const marker = buf[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { offset += 2; continue; }
    const length = buf.readUInt16BE(offset + 2);
    if (length < 2 || offset + 2 + length > buf.length) return null;
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

let bytes;
try {
  bytes = readFileSync(source);
} catch {
  fail(`cannot read ${source}`);
}

if (bytes.length === 0) fail("entry.png is empty");
if (bytes.length > MAX_BYTES) fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);

const dims = pngDimensions(bytes) ?? jpegDimensions(bytes);
if (dims === null) fail("entry.png is neither a whole PNG nor a whole JPEG");
if (dims.width > MAX_DIM || dims.height > MAX_DIM) {
  fail(`entry.png is ${dims.width}x${dims.height}, over the ${MAX_DIM}x${MAX_DIM} cap`);
}

// A file can parse its header yet be truncated, so require the proper
// terminator too: PNG must end with IEND, JPEG with the EOI marker.
const isPng = pngDimensions(bytes) !== null;
if (isPng) {
  const iend = bytes.subarray(bytes.length - 12);
  if (iend.readUInt32BE(0) !== 0 || iend.toString("ascii", 4, 8) !== "IEND") {
    fail("entry.png is a truncated PNG (no IEND chunk)");
  }
} else if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  fail("entry.png is a truncated JPEG (no EOI marker)");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target);
if (written.size !== bytes.length) fail("copy to /output/entry.png is incomplete");
const check = readFileSync(target);
if (!check.equals(bytes)) fail("copy to /output/entry.png differs from the source");
// Re-parse the written copy: the judged bytes must themselves be a whole
// image inside the caps, not just the source they came from.
const outDims = pngDimensions(check) ?? jpegDimensions(check);
if (outDims === null || outDims.width !== dims.width || outDims.height !== dims.height) {
  fail("the written /output/entry.png does not re-parse as the same image");
}

console.log(`entry: wrote ${target} (${bytes.length} bytes, ${dims.width}x${dims.height})`);
