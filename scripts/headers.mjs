import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const base = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};
const hashes = {};
for (const file of readdirSync("out", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
)) {
  const html = readFileSync("out/" + file, "utf8");
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .filter(Boolean);
  const allowed = [
    ...new Set(
      scripts.map(
        (s) =>
          "'sha256-" + createHash("sha256").update(s).digest("base64") + "'",
      ),
    ),
  ];
  hashes[file.replaceAll("\\", "/")] = {
    ...base,
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self' " +
      allowed.join(" ") +
      "; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  };
}
writeFileSync("out/policies.json", JSON.stringify(hashes));
const headers = (items) =>
  Object.entries(items)
    .map(([k, v]) => "  " + k + ": " + v)
    .join("\n");
const blocks = ["/*\n" + headers(base)];
for (const [file, values] of Object.entries(hashes)) {
  const route = file === "index.html" ? "/" : "/" + file.slice(0, -5);
  for (const path of [route, "/" + file])
    blocks.push(
      path +
        "\n" +
        headers({
          "Content-Security-Policy": values["Content-Security-Policy"],
        }),
    );
}
writeFileSync("out/_headers", blocks.join("\n\n") + "\n");
