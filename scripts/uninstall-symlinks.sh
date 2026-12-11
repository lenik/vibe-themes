#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Generated/maintained for meson run_target; invoked as:
#   bash scripts/<name>.sh <SOURCE_ROOT> <BUILD_ROOT>
set -euo pipefail
SOURCE_ROOT="${1:-${MESON_SOURCE_ROOT:-.}}"
BUILD_ROOT="${2:-${MESON_BUILD_ROOT:-.}}"
prefix="@0@"
bindir="@1@"
datadir="@2@"
pkgdatadir="@3@"
mandir="@4@"
infodir="@5@"

for p in \
    "$bindir/some_puff1" \
    "$pkgdatadir/some_puff1.js" \
    "$pkgdatadir/commons.js" \
    "$pkgdatadir/i18n.js" \
    "$mandir/man1/some_puff1.1" \
    "$infodir/some_puff1.info" \
    "$datadir/bash-completion/completions/some_puff1"
do
    if [ -L "$p" ]; then
        sudo rm -f "$p"
        printf "Removed %s\n" "$p"
    else
        printf "Skipped (not a symlink): %s\n" "$p"
    fi
done
