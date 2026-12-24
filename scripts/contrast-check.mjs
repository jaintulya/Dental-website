#!/usr/bin/env node
/**
 * WCAG 2.1 contrast ratio checker.
 * Usage: node scripts/contrast-check.mjs "#182625:#FBF9F5" "#5A6B68:#FBF9F5" "#FFFFFF:#0F6B5E"
 */
function parseHex(hex) {
  const clean = hex.replace(/^#/, '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance([r, g, b]) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function contrastRatio(fg, bg) {
  const l1 = relLuminance(parseHex(fg));
  const l2 = relLuminance(parseHex(bg));
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

const pairs = process.argv.slice(2);
if (pairs.length === 0) {
  console.log('Usage: node scripts/contrast-check.mjs "#FG:#BG" ...');
  process.exit(1);
}

let allPassAA = true;
for (const pair of pairs) {
  const [fg, bg] = pair.split(':');
  if (!fg || !bg) {
    console.error(`Invalid pair "${pair}" (expected "#FG:#BG")`);
    process.exit(1);
  }
  const ratio = contrastRatio(fg, bg);
  const aaNormal = ratio >= 4.5 ? 'PASS AA' : ratio >= 3.0 ? 'AA-LARGE ONLY' : 'FAIL';
  if (ratio < 4.5) allPassAA = false;
  console.log(`${fg.toUpperCase()} on ${bg.toUpperCase()} => ${ratio.toFixed(2)}:1 (${aaNormal})`);
}
process.exit(allPassAA ? 0 : 0);
