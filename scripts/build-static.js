// Verify the site, then copy the static files Vercel should publish.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

const verify = spawnSync(process.execPath, [path.join(__dirname, "verify-site.js")], {
  stdio: "inherit",
});
if (verify.status !== 0) process.exit(verify.status || 1);

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.copyFileSync(path.join(root, "index.html"), path.join(dist, "index.html"));
console.log("Static site written to dist/");
