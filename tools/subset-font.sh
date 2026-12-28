#!/bin/sh
# Rebuild fonts/huninn-subset.woff2 after adding new characters to the text.
# Needs: pip install fonttools brotli
set -e
cd "$(dirname "$0")/.."
TTF="${1:-/tmp/Huninn-Regular.ttf}"
[ -f "$TTF" ] || curl -fsSL -o "$TTF" https://raw.githubusercontent.com/google/fonts/main/ofl/huninn/Huninn-Regular.ttf
cat index.html js/app.js js/data.js js/photos.js > /tmp/huninn-chars.txt
pyftsubset "$TTF" --text-file=/tmp/huninn-chars.txt --unicodes=U+0020-007E,U+00A0-00FF,U+2013,U+2018-201D,U+2026,U+3001,U+3002,U+5E74,U+6708,U+65E5,U+9031,U+4E00,U+4E8C,U+4E09,U+56DB,U+4E94,U+516D --flavor=woff2 --output-file=fonts/huninn-subset.woff2
