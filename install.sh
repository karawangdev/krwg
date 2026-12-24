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

echo "==> Installing kw launcher..."
git clone --depth 1 https://github.com/karawangdev/kw.git "$TMPD/kw"
cp "$TMPD/kw/kw" "$PREFIX/kw"
chmod +x "$PREFIX/wangc" "$PREFIX/karac" "$PREFIX/kw"

echo ""
echo "Installed to $PREFIX:"
"$PREFIX/kw" --version
case ":$PATH:" in
    *":$PREFIX:"*) ;;
    *) echo "Tip: add 'export PATH=\"$PREFIX:\$PATH\"' to your shell profile." ;;
esac
