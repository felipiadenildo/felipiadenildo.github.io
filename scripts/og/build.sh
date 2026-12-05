#!/usr/bin/env bash
# Renders scripts/og/og.html to public/og.jpg (1200x630 link preview) with headless Chrome and Pillow.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp --suffix=.png)"
google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --window-size=1200,630 \
  --screenshot="$tmp" "file://$here/og.html" 2>/dev/null
python3 -c "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=86, optimize=True, progressive=True)" \
  "$tmp" "$here/../../public/og.jpg"
rm -f "$tmp"
echo "wrote public/og.jpg"
