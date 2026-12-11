#!/usr/bin/env bash
# Puppet Theatre (c) 2026 nqkane, https://github.com/nqkane. MIT License, see LICENSE.
# new_show.sh <target-dir> — start a show: copies the template and the kit (lib + vendored three.js and font) so the
# folder is self-contained and can be served or hosted as it is.
set -euo pipefail
[ $# -ge 1 ] || { echo "usage: new_show.sh <target-dir>"; exit 2; }
here="$(cd "$(dirname "$0")/.." && pwd)"; dst="$1"
mkdir -p "$dst"
[ -e "$dst/show.js" ] && { echo "$dst/show.js exists: not overwriting"; exit 1; }
cp "$here/assets/template/index.html" "$here/assets/template/show.js" "$dst/"
cp -r "$here/assets/lib" "$here/assets/vendor" "$dst/"
echo "created $dst — serve it (python3 -m http.server -d \"$dst\") or capture it (node $here/scripts/capture.mjs \"$dst\" all --sheet)"
