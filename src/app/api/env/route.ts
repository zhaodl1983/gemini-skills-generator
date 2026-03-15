import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

export async function GET() {
  const homeDir = os.homedir();
  const skillsDir = path.join(homeDir, '.gemini', 'skills');
  
  const envStatus = {
    os: os.platform(),
    isCliInstalled: false,
    skillsDirExists: false,
    skillsDir: skillsDir
  };

  if (fs.existsSync(skillsDir)) {
    envStatus.isCliInstalled = true;
    envStatus.skillsDirExists = true;
  }

  return NextResponse.json(envStatus);
}
