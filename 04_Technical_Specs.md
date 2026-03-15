# 技术规格与 API 设计 (Technical Specs)

## 1. 技术架构

### 前端
- **框架**: Next.js 14+ (App Router)
- **样式**: Tailwind CSS 3.3+
- **组件库**: 自定义 Apple 风格组件
- **图标**: Lucide React
- **动画**: Framer Motion
- **通知**: Sonner (Toast)

### 后端
- **运行时**: Node.js (Next.js API Routes)
- **文件系统**: Node.js `fs` 模块
- **AI 模型**: Gemini 2.5 Flash Lite

## 2. API 接口设计

### GET /api/env
获取系统环境信息。

**响应:**
```json
{
  "os": "darwin",
  "isCliInstalled": true,
  "skillsDirExists": true,
  "skillsDir": "/Users/xxx/.gemini/skills"
}
```

### POST /api/test-key
测试 Gemini API Key 有效性。

**请求头:**
- `x-api-key`: Gemini API Key

**响应（成功）:**
```json
{
  "success": true,
  "message": "连接成功！API Key 有效。"
}
```

**响应（失败）:**
```json
{
  "success": false,
  "error": "API Key 无效或已过期"
}
```

### POST /api/generate
使用 AI 生成 SKILL.md 内容。

**请求头:**
- `x-api-key`: Gemini API Key
- `Content-Type`: application/json

**请求体:**
```json
{
  "prompt": "用户的自然语言需求描述"
}
```

**响应:**
```json
{
  "content": "---\nname: xxx\ndescription: xxx\n---\n\n# Instructions\n..."
}
```

### POST /api/save
保存 Skill 到本地文件系统。

**请求体:**
```json
{
  "name": "skill-name",
  "content": "SKILL.md 完整内容"
}
```

**响应:**
```json
{
  "success": true,
  "path": "/Users/xxx/.gemini/skills/skill-name/SKILL.md"
}
```

## 3. Prompt Engineering (Skill 生成指令)

系统 Prompt 模板:
```
你是一个资深的 Gemini CLI Agent Skill 架构师。
你的任务是根据用户的需求，生成一个符合规范的 SKILL.md 文件内容。

规范要求：
1. 必须包含 YAML Frontmatter (name 和 description)。
2. 必须包含 # Instructions 标题。
3. 指令必须清晰、具体，使用祈使句。
4. 输出必须仅包含 Markdown 内容。

用户需求：{用户输入的需求}
```

## 4. 状态管理

使用 React useState 管理以下状态:
- `step`: 当前页面 ('home' | 'ai' | 'editor')
- `isSettingsOpen`: 设置弹窗开关
- `apiKey`: Gemini API Key
- `env`: 环境信息
- `skillData`: 技能数据 (name, description, instructions, fullContent)
- `aiIntent`: AI 生成的用户输入
- `isLoading`: 加载状态
- `isTestingKey`: API Key 测试中
- `keyTestResult`: API Key 测试结果

## 5. 本地存储

- `GEMINI_API_KEY`: 存储在浏览器 localStorage
- Skills 文件: 存储在 `~/.gemini/skills/{name}/SKILL.md`

## 6. 文件结构

```
src/
├── app/
│   ├── api/
│   │   ├── env/route.ts        # 环境检测 API
│   │   ├── generate/route.ts   # AI 生成 API
│   │   ├── save/route.ts       # 保存技能 API
│   │   └── test-key/route.ts   # API Key 测试 API
│   ├── docs/page.tsx           # 文档页面
│   ├── globals.css             # 全局样式
│   ├── layout.tsx              # 根布局
│   └── page.tsx                # 主页面
├── tailwind.config.js          # Tailwind 配置
└── postcss.config.js           # PostCSS 配置
```
