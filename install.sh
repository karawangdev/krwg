#!/bin/sh
# One-line installer for KarawangDev language suite (wangc + karac + kw)
set -eu

PREFIX="${PREFIX:-$HOME/.local/bin}"
TMPD="$(mktemp -d "${TMPDIR:-/tmp}/kw_install_XXXXXX")"
trap 'rm -rf "$TMPD"' EXIT

command -v cc >/dev/null 2>&1 || { echo "error: C compiler 'cc' is required" >&2; exit 1; }
command -v git >/dev/null 2>&1 || { echo "error: 'git' is required" >&2; exit 1; }

mkdir -p "$PREFIX"

echo "==> Installing wangc (Wang .wg)..."
git clone --depth 1 https://github.com/karawangdev/wang.git "$TMPD/wang"
make -C "$TMPD/wang" >/dev/null
cp "$TMPD/wang/wangc" "$PREFIX/wangc"

echo "==> Installing karac (Kara .kr)..."
git clone --depth 1 https://github.com/karawangdev/kara.git "$TMPD/kara"
make -C "$TMPD/kara" >/dev/null
cp "$TMPD/kara/karac" "$PREFIX/karac"

echo "==> Installing krwg launcher (with 'kw' alias)..."
git clone --depth 1 https://github.com/karawangdev/krwg.git "$TMPD/krwg"
cp "$TMPD/krwg/krwg" "$PREFIX/krwg"
chmod +x "$PREFIX/wangc" "$PREFIX/karac" "$PREFIX/krwg"
ln -sf "$PREFIX/krwg" "$PREFIX/kw"

echo ""
echo "Installed to $PREFIX (commands: krwg, kw, wangc, karac):"
"$PREFIX/krwg" --version
case ":$PATH:" in
    *":$PREFIX:"*) ;;
    *) echo "Tip: add 'export PATH=\"$PREFIX:\$PATH\"' to your shell profile." ;;
esac
