# Skill Builder Pro ✨

一个为 Gemini CLI 量身定制的极简 Agent Skill 可视化构建工具。

![UI Preview Placeholder](https://via.placeholder.com/800x450.png?text=Skill+Builder+Pro+Apple+Style+UI)

## 特性
- **Apple 级审美**：基于 Next.js + Tailwind CSS + Framer Motion 打造的现代化界面。
- **双模式创建**：支持手动精确定义，或通过 Gemini AI 协助生成。
- **本地集成**：自动识别 `~/.gemini/skills` 目录，支持一键导入。
- **环境自检**：实时检测操作系统及 Gemini CLI 安装状态。
- **隐私保护**：API Key 仅存储在本地浏览器的 `localStorage` 中。

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动应用
```bash
npm run dev
```
打开浏览器访问 [http://localhost:3000](http://localhost:3000)。

### 3. 配置 API Key
在界面右上角点击 **设置** 图标，输入您的 Gemini API Key 即可开启 AI 协助功能。

## 技术栈
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Lucide Icons
- **Motion**: Framer Motion, Sonner (Toast)
- **Backend**: Next.js API Routes (Node.js)

## 开发者
由 Gemini CLI 驱动完成。
