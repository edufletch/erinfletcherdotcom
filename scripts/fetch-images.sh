#!/usr/bin/env sh
# Downloads the full-size photos from the current WordPress site into public/images.
# Run from the repo folder:  sh scripts/fetch-images.sh
node -e '
const s = require("./src/data/site.json").images;
for (const [k, v] of Object.entries(s)) if (!k.startsWith("_")) console.log(v.original + " public/images/" + v.file);
' | while read url out; do echo "Downloading $url -> $out"; curl -fsSL "$url" -o "$out"; done
