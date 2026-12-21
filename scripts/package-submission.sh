#!/usr/bin/env bash
# Usage: ./scripts/package-submission.sh path/to/app-release.apk YourName
set -euo pipefail

fail() { echo "Error: $1" >&2; exit 1; }

[ $# -eq 2 ] || fail "usage: $0 path/to/app-release.apk YourName"
[[ "$1" == *.apk && -f "$1" ]] || fail "APK not found: $1"
[[ "$2" =~ ^[A-Za-z0-9_-]+$ ]] || fail "use only letters, numbers, - and _ in the name"
apk="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
cd "$(dirname "$0")/.."

[ -z "$(git status --porcelain)" ] || fail "commit your changes first; only committed code is packaged"
shots=$(find screenshots -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) | wc -l | tr -d ' ')
[ "$shots" -ge 4 ] || fail "add at least 4 screenshots to screenshots/ (found $shots)"
while read -r image; do
  [ -f "$image" ] || fail "README.md shows $image, but the file is missing"
done < <(grep -oE 'screenshots/[A-Za-z0-9_-]+\.(png|jpg)' README.md)
! grep -q '_fill in_' TEST_NOTES.md || fail "fill in the phone details in TEST_NOTES.md"

name="ReactNative_Chat_Assignment_$2"
out="submission/$name"
[ ! -e "$out" ] && [ ! -e "$out.zip" ] || fail "$out already exists; move or delete it first"

mkdir -p "$out/source"
cp "$apk" "$out/app-release.apk"
git archive HEAD | tar -x -C "$out/source"
cp -R screenshots "$out/screenshots"
cp README.md TEST_NOTES.md "$out/"
(cd submission && zip -qr "$name.zip" "$name")
echo "Created $out.zip"
