#!/bin/bash
# Claude Code Unlocked - Build Script
# 构建修改版 Claude Code 的脚本

set -e

echo "=== Claude Code Unlocked Build Script ==="
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is required but not installed."
    exit 1
fi

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "Error: npm is required but not installed."
    exit 1
fi

echo "[1/3] Installing dependencies..."
npm install

echo ""
echo "[2/3] Building TypeScript..."
npm run build

echo ""
echo "[3/3] Build complete!"
echo ""
echo "Output: dist/cli.js"
echo ""
echo "Run with: node dist/cli.js"
echo ""
echo "To create standalone binaries, run: ./build-binaries.sh"
