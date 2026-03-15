# Product Definition: Gemini Skills 生成器

## Vision
为 Gemini CLI 用户提供一个极简、直观的 Web 界面，消除创建 Agent Skill 的技术门槛。

## Product Name
- **中文名**: Gemini Skills 生成器
- **英文名**: Gemini Skills Generator
- **Tagline**: 新一代 Agent 工具包

## Target Audience
- 零基础 AI 用户
- 开发者希望快速原型化 Skill 的场景

## Core Value Props
- **可视化配置**：告别 YAML 和 Markdown 格式错误
- **AI 赋能**：通过对话生成复杂的 Skill 指令
- **无缝集成**：一键同步到本地 `~/.gemini/skills`
- **即时验证**：API Key 连接状态实时反馈

## Key Features

### 1. 系统配置
- API Key 管理与验证
- 一键测试连接功能
- 引擎状态实时联动显示

### 2. 双模式创建
- **AI 智造**: 自然语言描述 → 自动生成 SKILL.md
- **手动创建**: 表单填写 → 实时预览

### 3. 部署与导出
- 一键部署到本地 Gemini CLI
- Markdown 文件下载导出

### 4. 文档与资源
- 本地 Skills 规范文档
- 技能市场外链 (skillsmp.com)

## UI Design Principles
- **Apple 风格**: 毛玻璃效果、超大圆角、优雅动画
- **响应式**: 适配桌面和平板设备
- **深色品牌色**: #0071E3 (蓝色主色调)
- **状态反馈**: 三态颜色系统（绿/黄/红）

## Pages
1. **控制台首页** (`/`) - Bento Grid 布局的功能入口
2. **AI 智造页面** - 自然语言输入与生成
3. **手动创建编辑器** - 表单输入与实时预览
4. **设置弹窗** - API Key 配置与系统信息
5. **文档页面** (`/docs`) - Skills 规范说明
