# Tech Stack: Gemini Skills 生成器

## Frontend

### Framework
- **Next.js 14+** (App Router)
- **React 18+** (Client Components)
- **TypeScript 5+**

### Styling
- **Tailwind CSS 3.3+**
- **PostCSS** with Autoprefixer
- 自定义 Apple 风格组件类:
  - `.bento-card` - Bento Grid 卡片
  - `.sidebar-link` - 侧边栏链接
  - `.hero-title` - 大标题
  - `.apple-button-primary` - 主按钮
  - `.apple-button-secondary` - 次按钮
  - `.apple-input` - 输入框

### UI Components
- **Lucide React** - 图标库
- **Framer Motion** - 动画效果
- **Sonner** - Toast 通知

### Design Tokens
```css
--bg: #F5F5F7;          /* 背景色 */
--card-bg: #FFFFFF;     /* 卡片背景 */
--text: #1D1D1F;        /* 主文字色 */
--text-muted: #86868B;  /* 次要文字色 */
--accent: #0071E3;      /* 品牌蓝色 */
```

## Backend (Local API)

### Runtime
- **Node.js** (Next.js API Routes)

### File System
- Node.js `fs` module
- Node.js `os` module
- Node.js `path` module

### External APIs
- **Gemini API**: `https://generativelanguage.googleapis.com/v1beta/`
- **Model**: `gemini-2.5-flash-lite`

## Data Storage

### Client-side
- **localStorage**: API Key 持久化存储

### Server-side
- **File System**: `~/.gemini/skills/` 目录

## Environment

### Supported Platforms
- macOS (Darwin)
- Linux
- Windows

### CLI Integration
- Gemini CLI (`~/.gemini/skills`)

## Dependencies

### Production
```json
{
  "next": "latest",
  "react": "latest",
  "react-dom": "latest",
  "framer-motion": "^10.16.0",
  "lucide-react": "^0.300.0",
  "sonner": "^2.0.7",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

### Development
```json
{
  "typescript": "^5",
  "tailwindcss": "^3.3.0",
  "postcss": "^8",
  "autoprefixer": "^10.0.1",
  "@types/react": "^18",
  "@types/react-dom": "^18",
  "@types/node": "^20"
}
```

## Build & Run

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务
npm run start
```
