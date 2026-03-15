# 🚀 Skills Creator 部署指南

Skills Creator 是一个专为 Gemini CLI 打造的 Skill 自动化生成与管理工具。本指南将帮助你快速搭建并运行本项目。

## 1. 前置要求

在开始之前，请确保你的环境中已安装：
- [Node.js](https://nodejs.org/) (建议 v18.0.0 或更高版本)
- [npm](https://www.npmjs.com/) 或 [yarn](https://yarnpkg.com/)

## 2. 获取 Gemini API Key

本项目需要配合 Google Gemini 模型使用。如果你还没有 API Key，请按照以下步骤操作：

1.  访问 [Google AI Studio](https://aistudio.google.com/)。
2.  登录你的 Google 账号。
3.  点击左侧菜单的 **"Get API key"**。
4.  点击 **"Create API key in new project"**。
5.  复制生成的 API Key，妥善保存。

## 3. 快速开始

### 步骤 1: 克隆或解压项目
将项目源码下载并进入项目根目录。

### 步骤 2: 安装依赖
```bash
npm install
# 或者使用 yarn
yarn install
```

### 步骤 3: 环境变量配置（可选）
如果你在访问 Google 接口时需要使用代理，可以复制 `.env.example` 为 `.env` 并配置代理地址：
```bash
cp .env.example .env
```
然后在 `.env` 中修改：
```env
HTTP_PROXY=http://你的代理地址:端口
```

### 步骤 4: 启动开发服务器
```bash
npm run dev
```
启动成功后，在浏览器访问 `http://localhost:3000`。

## 4. 使用说明

1.  **配置 Key**: 进入应用后，点击页面右上角（或设置区域）的 API 配置项。
2.  **填入 Key**: 将你在第 2 步中获得的 **Gemini API Key** 填入并保存。Key 会安全地存储在你的浏览器本地（LocalStorage），不会上传到服务器。
3.  **开始创作**: 输入你的 Skill 需求，点击生成，即可获得符合 Gemini CLI 规范的 Skill 文档。

## 5. 生产环境部署

如果你希望将应用部署到 Vercel 或服务器：

### 部署到 Vercel
1.  将代码推送到 GitHub。
2.  在 [Vercel](https://vercel.com/) 中导入该仓库。
3.  点击部署即可，无需额外配置环境变量（除非需要代理）。

### 自行托管
```bash
npm run build
npm run start
```

---
*提示：请保护好你的 API Key，不要分享给他人。*
