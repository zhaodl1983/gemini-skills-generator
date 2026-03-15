import { NextResponse } from 'next/server';
import { ProxyAgent } from 'undici';

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const apiKey = req.headers.get('x-api-key');

  if (!apiKey) {
    return NextResponse.json({ error: '请先在设置中配置 API Key' }, { status: 401 });
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;
    const proxyUrl =
      process.env.HTTPS_PROXY ||
      process.env.HTTP_PROXY ||
      process.env.ALL_PROXY ||
      process.env.https_proxy ||
      process.env.http_proxy ||
      process.env.all_proxy;
    const systemPrompt = `你是一个资深的 Gemini CLI Agent Skill 架构师。
你的任务是根据用户的需求，生成一个符合规范的 SKILL.md 文件内容。

规范要求：
1. 必须包含 YAML Frontmatter (name 和 description)。
2. 必须包含 # Instructions 标题。
3. 指令必须清晰、具体，使用祈使句。
4. 输出必须仅包含 Markdown 内容。

用户需求：${prompt}`;

    const requestInit: RequestInit = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt }] }]
      })
    };

    let response: Response;
    if (proxyUrl) {
      try {
        response = await fetch(url, {
          ...requestInit,
          dispatcher: new ProxyAgent(proxyUrl),
        } as RequestInit);
      } catch {
        response = await fetch(url, requestInit);
      }
    } else {
      response = await fetch(url, requestInit);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    const content = data.candidates[0].content.parts[0].text;
    return NextResponse.json({ content });
  } catch (error: any) {
    console.error('❌ [Generate Error]:', error.message);
    return NextResponse.json({ 
      error: `AI 生成失败: ${error.message}` 
    }, { status: 500 });
  }
}
