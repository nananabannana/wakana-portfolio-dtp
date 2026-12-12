#!/usr/bin/env bash
# 旧ポートフォリオ（Wix）の画像を public/images/wix/ に保存するスクリプト。
# 実行後、src/data/works.ts の WIX の各URLを '/images/wix/<ファイル名>' に書き換えてください。
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/images/wix
base="https://static.wixstatic.com/media"
curl -fsSL "$base/330b51_21f8628a00214da0b5aac69031c64f51~mv2.png" -o public/images/wix/spray-lp.png
curl -fsSL "$base/330b51_8695c24da45a4c95aecd5de8a42cc28c~mv2.jpg" -o public/images/wix/training-lp.jpg
curl -fsSL "$base/330b51_1bce7d7e9ab14bfc9def98f7ca86579f~mv2.png" -o public/images/wix/new-product.png
echo "保存しました: public/images/wix/"
