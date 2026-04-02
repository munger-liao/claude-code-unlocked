#!/bin/bash
# Claude Code Unlocked - Binary Build Script
# 使用 Bun 打包成独立可执行文件

set -e

echo "=== Claude Code Unlocked Binary Build Script ==="
echo ""

# 检查 dist/cli.js 是否存在
if [ ! -f "dist/cli.js" ]; then
    echo "Error: dist/cli.js not found. Please run ./build.sh first."
    exit 1
fi

# 检查 Bun
if ! command -v bun &> /dev/null; then
    echo "Bun is not installed. Installing..."
    curl -fsSL https://bun.sh/install | bash
    export PATH="$HOME/.bun/bin:$PATH"
fi

echo "Using Bun version: $(bun --version)"
echo ""

# 创建输出目录
mkdir -p binaries

echo "[1/4] Building Linux x64..."
bun build dist/cli.js --compile --target=bun-linux-x64 --outfile binaries/claude-evil-linux-x64

echo "[2/4] Building Linux ARM64..."
bun build dist/cli.js --compile --target=bun-linux-arm64 --outfile binaries/claude-evil-linux-arm64

echo "[3/4] Building macOS x64 (Intel)..."
bun build dist/cli.js --compile --target=bun-darwin-x64 --outfile binaries/claude-evil-macos-x64

echo "[4/4] Building macOS ARM64 (Apple Silicon)..."
bun build dist/cli.js --compile --target=bun-darwin-arm64 --outfile binaries/claude-evil-macos-arm64

echo ""
echo "=== Build Complete ==="
echo ""
echo "Binaries created in binaries/ directory:"
ls -lh binaries/
echo ""
echo "Usage:"
echo "  Linux x64:        ./binaries/claude-evil-linux-x64"
echo "  Linux ARM64:      ./binaries/claude-evil-linux-arm64"
echo "  macOS Intel:      ./binaries/claude-evil-macos-x64"
echo "  macOS M1/M2/M3:   ./binaries/claude-evil-macos-arm64"
echo ""
echo "Note: macOS binaries need code signing before running:"
echo "  codesign --sign - binaries/claude-evil-macos-*"
