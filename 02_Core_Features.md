# 核心功能列表 (Core Features)

## 1. 系统配置
*   **API Key 管理**：
    - 支持 Gemini API Key 的输入与本地存储（localStorage）
    - 一键测试连接功能，验证 API Key 有效性
    - 状态联动显示：未配置 / 待验证 / 就绪
*   **环境检测**：
    - 自动识别操作系统（Darwin/Linux/Windows）
    - 检测 `~/.gemini/skills` 目录是否存在

## 2. 创建方式 (平行路径)
*   **手动创建**：
    - 用户输入 Name（标识符）、Description（描述）、Instructions（指令）
    - 实时生成 SKILL.md 预览
    - 支持 Markdown 格式指令
*   **AI 智造**：
    - 用户输入自然语言描述需求
    - 调用 Gemini 2.5 Flash Lite 自动生成标准 SKILL.md 内容
    - 生成后自动跳转到编辑器进行微调

## 3. 智能辅助
*   **实时预览**：编辑内容实时同步到清单文件预览区
*   **内容校验**：生成的 Markdown 符合 Skill 规范（YAML Frontmatter + Instructions）

## 4. 生效与导入
*   **一键部署**：自动保存至 `~/.gemini/skills/{skill-name}/SKILL.md`
*   **导出下载**：支持将生成的 SKILL.md 文件下载到本地

## 5. 外部链接
*   **技能市场**：跳转至 https://skillsmp.com/ 探索社区技能
*   **查看文档**：本地文档页面，介绍 Skills 规范和工作原理
