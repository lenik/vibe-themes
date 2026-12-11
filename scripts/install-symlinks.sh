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

mkdir -p "$bindir" "$datadir/bash-completion/completions" "$pkgdatadir" "$mandir/man1" "$infodir"

sudo ln -sfn "${BUILD_ROOT}/some_puff1" "$bindir/some_puff1"
sudo ln -sfn "${BUILD_ROOT}/some_puff1.js" "$pkgdatadir/some_puff1.js"
sudo ln -sfn "${BUILD_ROOT}/commons.js" "$pkgdatadir/commons.js"
sudo ln -sfn "${BUILD_ROOT}/i18n.js" "$pkgdatadir/i18n.js"
sudo ln -sfn "${BUILD_ROOT}/some_puff1.1" "$mandir/man1/some_puff1.1"
sudo ln -sfn "${BUILD_ROOT}/some_puff1.info" "$infodir/some_puff1.info"
sudo ln -sfn "${SOURCE_ROOT}/some_puff1.bash" "$datadir/bash-completion/completions/some_puff1"

printf "Symlinks installed under %s\n" "$prefix"
