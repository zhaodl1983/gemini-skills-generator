import { NextResponse } from 'next/server';
import { ProxyAgent } from 'undici';

export async function POST(req: Request) {
  const apiKey = req.headers.get('x-api-key');
  
  if (!apiKey) {
    return NextResponse.json({ success: false, error: '请先输入 API Key' }, { status: 401 });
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
    const requestInit: RequestInit = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'Hello' }] }]
      })
    };

    let response: Response;
    if (proxyUrl) {
      console.log(`📡 [Backend] Attempting fetch via proxy: ${proxyUrl}`);
      try {
        response = await fetch(url, {
          ...requestInit,
          dispatcher: new ProxyAgent(proxyUrl),
        } as RequestInit);
      } catch (proxyError: any) {
        console.error(`⚠️ [Backend] Proxy request failed, fallback to direct: ${proxyError.message}`);
        response = await fetch(url, requestInit);
      }
    } else {
      console.log('📡 [Backend] Attempting direct fetch (no proxy configured)');
      response = await fetch(url, requestInit);
    }
    
    const data = await response.json();

    if (data.error) {
      return NextResponse.json({ success: false, error: data.error.message }, { status: 400 });
    }

    if (data.candidates && data.candidates[0]) {
      return NextResponse.json({ success: true, message: '连接成功！' });
    }

    return NextResponse.json({ success: false, error: '响应格式不正确' }, { status: 500 });

  } catch (error: any) {
    console.error('❌ [API ERROR]:', error.message);
    return NextResponse.json({
      success: false,
      error: `连接失败: ${error.message}`
    }, { status: 500 });
  }
}
