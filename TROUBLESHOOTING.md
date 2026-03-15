# Gemini API 连接排错记录 (Troubleshooting)

## 问题描述
在本地开发环境下，测试 Gemini API 连通性时持续提示 `连接错误` 或 `500 Internal Server Error`，后端日志显示 `fetch failed` 或 `Connect Timeout Error (UND_ERR_CONNECT_TIMEOUT)`。

## 核心原因
1.  **硬编码代理冲突**：后端代码曾将代理地址硬编码为 `http://127.0.0.1:7890`。当用户未开启该端口的代理或使用不同端口时，导致请求强制失败。
2.  **环境变量兼容性缺失**：Node.js 进程在读取系统代理环境变量时，最初仅尝试读取大写变量（如 `HTTPS_PROXY`），而忽略了用户在终端中常用的的小写变量（如 `https_proxy`），导致即使配置了代理，系统仍尝试“直连” Google API 从而超时。
3.  **fetch 引擎差异**：Node.js 18+ 内置的 `undici` 引擎对传统的 `https-proxy-agent` 支持不佳，导致代理配置未真正生效。

## 排查思路
1.  **日志定位**：通过增加后端 `console.error` 捕获详细堆栈，确认失败点在服务端的 `fetch` 阶段，排除了前端输入和 API Key 本身的问题。
2.  **代码检索**：全局检索 API 路由（`test-key` 和 `generate`），确认存在硬编码的代理逻辑。
3.  **逻辑重构**：将硬编码修改为“环境变量驱动”，并实现“有代理走代理，无代理尝试直连”的自适应逻辑。
4.  **变量兼容**：针对日志中出现的 `no proxy configured`，进一步排查发现是由于大小写环境变量读取不一致导致的。
5.  **类型验证**：引入 `undici` 的 `ProxyAgent` 并进行严格的类型检查，确保代理配置被底层引擎正确接受。

## 修复方案
- **受影响文件**：
    - `src/app/api/test-key/route.ts`
    - `src/app/api/generate/route.ts`
- **关键逻辑实现**：
    - 同时支持大写 (`HTTPS_PROXY`, `HTTP_PROXY`, `ALL_PROXY`) 和小写 (`https_proxy`, `http_proxy`, `all_proxy`) 环境变量。
    - 引入 `undici` 的 `ProxyAgent` 和 `setGlobalDispatcher` 确保 Next.js 内置 fetch 能够正确转发请求。
    - 增加请求超时控制（12-30秒），提升系统健壮性。

## 结果
- **状态**：已修复。
- **验证**：API Key 测试连接成功，AI 智造功能恢复正常。
- **建议**：在不同网络环境下切换时，请确保终端已执行 `export https_proxy=...` 或系统全局代理已开启。
