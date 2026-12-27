// Verifies the static Music Awards site before a "production" publish.
const fs = require("fs");
const path = require("path");

const htmlPath = path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(htmlPath, "utf8");

const required = [
  "<title>Music Awards · Adam Stanco</title>",
  'data-year="2026"',
  'id="panel-2026"',
  'id="panel-2025"',
  "https://open.spotify.com/album/4RZYD8Q0pCPCs2cuW4CK4k",
  "https://open.spotify.com/track/5sdqwzp1kSHHqTFsyfhrZW",
  "https://open.spotify.com/track/75kgR8V9p8sCqPzBB9ID9u",
  "https://open.spotify.com/track/46odPfzMypgxCBMUPmdKxr",
  "https://open.spotify.com/track/4JQMbQK6139mYC1osRQK0b",
  "https://open.spotify.com/track/3TwEwFAEwWsNszs1KyygNg",
  "https://open.spotify.com/track/5o0irNTd67SrpigtecFYrd",
  "https://open.spotify.com/track/2xcQzoMgFfbvCjhVaQRNo4",
  "https://open.spotify.com/track/4b1hBlMNH5mLnJfRhvBzhH",
  "https://open.spotify.com/track/5aVBxVa0kz9uzv0F4gwdEn",
  "https://open.spotify.com/track/2qDDbYmRMDTSWElnDKsqVa",
  "Even in Arcadia",
  "Blood Of Your Empire",
  "Destroy Me",
  "White Devil",
  "Lacerations",
  "Spared From The Guillotine",
];

const missing = required.filter((snippet) => !html.includes(snippet));
if (missing.length) {
  console.error("Build verification failed. Missing:");
  for (const snippet of missing) console.error(" -", snippet);
  process.exit(1);
}

if (/open\.spotify\.com\/search/.test(html)) {
  console.error("Build verification failed: generic Spotify search links are not allowed.");
  process.exit(1);
}

console.log("Music Awards site verified.");
