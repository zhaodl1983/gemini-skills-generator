import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

export async function POST(req: Request) {
  const { name, content } = await req.json();

  if (!name || !content) {
    return NextResponse.json({ error: '技能名称和内容不能为空' }, { status: 400 });
  }

  // 清洗名称，防止路径穿越
  const safeName = name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase();
  const homeDir = os.homedir();
  const targetDir = path.join(homeDir, '.gemini', 'skills', safeName);
  const filePath = path.join(targetDir, 'SKILL.md');

  try {
    // 递归创建目录
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // 写入文件
    fs.writeFileSync(filePath, content, 'utf8');

    return NextResponse.json({ 
      success: true, 
      path: filePath 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: `保存失败: ${error.message}` 
    }, { status: 500 });
  }
}
