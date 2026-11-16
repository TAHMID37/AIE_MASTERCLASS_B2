#!/usr/bin/env bash
# Usage: ./build_deck.sh 3      builds Class 3: pptx + pdf, copied into ../Class3/
set -euo pipefail
n="$1"; here="$(cd "$(dirname "$0")" && pwd)"; src="$here/class$n"
dest="$here/../Class-$n"; [ -d "$dest" ] || dest="$here/../Class$n"   # Class-N is the repo convention
[ -d "$here/node_modules/pptxgenjs" ] || (cd "$here" && npm install --silent)
cd "$src" && NODE_PATH="$here/node_modules" node gen.js
f="AI-Engineering-MasterClass-Class-$n.pptx"
# Bangla glyphs: make sure LibreOffice can find a Bengali font before rendering the PDF
if ! fc-list | grep -qi bengali; then mkdir -p "$HOME/.fonts" && cp "$here"/fonts/*.ttf "$HOME/.fonts/" && fc-cache -f >/dev/null; fi
soffice --headless --convert-to pdf "$f" >/dev/null 2>&1
mkdir -p "$dest" && cp "$f" "${f%.pptx}.pdf" "$dest/"
echo "built $dest/$f and ${f%.pptx}.pdf"
