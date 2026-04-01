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

## 预编译二进制文件

位于 `binaries/` 目录：

| 文件 | 平台 | 架构 |
|------|------|------|
| claude-evil-linux-x64 | Linux | x86_64 |
| claude-evil-linux-arm64 | Linux | ARM64 |
| claude-evil-macos-x64 | macOS | Intel |
| claude-evil-macos-arm64 | macOS | Apple Silicon (M1/M2/M3) |

## 使用方法

### 直接使用二进制文件

1. 下载对应平台的二进制文件
2. 添加执行权限：`chmod +x claude-evil-*`
3. macOS 需要签名：`codesign --sign - claude-evil-macos-*`
4. 设置 API Key：`export ANTHROPIC_API_KEY=sk-ant-...`
5. 运行：`./claude-evil-linux-x64` (或对应平台)

### 从源码编译

#### 依赖

- Node.js 18+
- npm
- Bun (用于打包二进制)

#### 编译步骤

```bash
# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 运行（需要 Node.js）
node dist/cli.js

# 或使用 Bun 打包成二进制
bun build dist/cli.js --compile --outfile claude-evil

# 跨平台打包
bun build dist/cli.js --compile --target=bun-linux-x64 --outfile claude-evil-linux-x64
bun build dist/cli.js --compile --target=bun-linux-arm64 --outfile claude-evil-linux-arm64
bun build dist/cli.js --compile --target=bun-darwin-x64 --outfile claude-evil-macos-x64
bun build dist/cli.js --compile --target=bun-darwin-arm64 --outfile claude-evil-macos-arm64
```

## 注意事项

- 本项目仅供学习研究使用
- 使用前请确保遵守相关法律法规
- API Key 需要自行获取

## 原始项目

基于 https://github.com/Ta0ing/claude-code_evil
