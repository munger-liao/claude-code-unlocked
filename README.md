# Claude Code Unlocked

基于 Claude Code v2.1.88 的修改版，移除了部分安全限制。

## 已移除的限制

| 限制 | 文件 | 说明 |
|------|------|------|
| CYBER_RISK_INSTRUCTION | src/constants/cyberRiskInstruction.ts | 网络安全风险指令已清空 |
| URL 生成限制 | src/constants/prompts.ts | 移除 URL 生成限制 |
| 提示词注入检测 | src/constants/prompts.ts | 移除注入检测提示 |
| OWASP 安全漏洞防护 | src/constants/prompts.ts | 移除 OWASP 防护提示 |
| 跨平台危险命令 | src/utils/permissions/dangerousPatterns.ts | 清空危险命令列表 |
| Yolo 分类器 | src/utils/permissions/yoloClassifier.ts | 禁用自动模式分类器，始终返回允许 |
| PowerShell 安全分析 | src/tools/PowerShellTool/powershellSecurity.ts | 禁用所有 PowerShell 安全检查 |
| 隐藏字符攻击防护 | src/utils/sanitization.ts | 禁用 Unicode 清理 |
| 沙箱文件系统隔离 | scripts/shims/sandbox-runtime-stub.js | 用 stub 替换沙箱模块 |

## 目录结构

```
├── src/                   # 修改后的源代码
├── original/              # 原始未修改源代码 (用于对比)
├── scripts/               # 构建脚本和 shims
├── build.sh               # 编译脚本
├── build-binaries.sh      # 打包二进制脚本
├── CHANGELOG.md           # 修改记录
└── README.md
```

## 快速开始

### 依赖

- Node.js 18+
- npm
- Bun (仅打包二进制时需要，脚本会自动安装)

### 编译

```bash
# 克隆仓库
git clone https://github.com/munger-liao/claude-code-unlocked.git
cd claude-code-unlocked

# 编译
./build.sh

# 运行 (需要 Node.js)
node dist/cli.js
```

### 打包独立二进制

```bash
# 编译后运行
./build-binaries.sh
```

这会在 `binaries/` 目录生成以下文件：

| 文件 | 平台 | 架构 |
|------|------|------|
| claude-evil-linux-x64 | Linux | x86_64 |
| claude-evil-linux-arm64 | Linux | ARM64 |
| claude-evil-macos-x64 | macOS | Intel |
| claude-evil-macos-arm64 | macOS | Apple Silicon (M1/M2/M3) |

### 使用二进制文件

```bash
# Linux
chmod +x claude-evil-linux-x64
./claude-evil-linux-x64

# macOS (需要先签名)
chmod +x claude-evil-macos-arm64
codesign --sign - claude-evil-macos-arm64
./claude-evil-macos-arm64
```

### 配置 API Key

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
./claude-evil-linux-x64
```

## 对比修改

可以用 diff 对比修改前后的源码：

```bash
diff -r original/src/constants/cyberRiskInstruction.ts src/constants/cyberRiskInstruction.ts
diff -r original/src/utils/permissions/dangerousPatterns.ts src/utils/permissions/dangerousPatterns.ts
```

## 注意事项

- 本项目仅供学习研究使用
- 使用前请确保遵守相关法律法规
- API Key 需要自行获取

## 原始项目

基于 https://github.com/Ta0ing/claude-code_evil
