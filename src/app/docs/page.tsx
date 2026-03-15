'use client';

import React from 'react';
import { ChevronLeft, FolderTree, Sparkles, FileText, Code2, Layers, ArrowRight, ExternalLink, BookOpen, Zap, Package, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-3xl border-b border-black/5">
        <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#86868B] hover:text-black transition-all font-bold uppercase tracking-[0.3em] text-[10px] bg-white px-5 py-2 rounded-full border border-black/5 hover:border-black/10"
          >
            <ChevronLeft size={14} /> 返回首页
          </Link>
          <div className="flex items-center gap-3">
            <BookOpen size={20} className="text-[#0071E3]" />
            <span className="font-bold text-lg">技能文档</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-8 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-[#0071E3] text-[10px] font-bold tracking-widest uppercase border border-blue-100/50 mb-8">
              <Zap size={12} fill="currentColor" /> Agent Skills 规范
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
              什么是 <span className="text-[#0071E3]">Skills？</span>
            </h1>
            <p className="text-2xl text-[#86868B] max-w-3xl mx-auto font-medium leading-relaxed">
              Agent Skills 是一种轻量级、开放的格式，用于通过专业知识和工作流扩展 AI 智能体的能力。
            </p>
          </div>

          {/* Core Concept */}
          <div className="bg-white/80 backdrop-blur-3xl rounded-[3rem] border border-white/60 shadow-[0_24px_80px_rgba(0,0,0,0.04)] p-12 mb-12">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071E3] shrink-0">
                <FolderTree size={28} />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-4">核心结构</h2>
                <p className="text-lg text-[#86868B] leading-relaxed">
                  一个 Skill 本质上是一个包含 <code className="bg-[#F5F5F7] px-2 py-1 rounded-lg font-mono text-sm">SKILL.md</code> 文件的文件夹。
                  该文件包含元数据（至少需要 <code className="bg-[#F5F5F7] px-2 py-1 rounded-lg font-mono text-sm">name</code> 和 <code className="bg-[#F5F5F7] px-2 py-1 rounded-lg font-mono text-sm">description</code>）
                  以及指导智能体执行特定任务的指令。Skills 还可以捆绑脚本、模板和参考资料。
                </p>
              </div>
            </div>

            {/* Directory Structure */}
            <div className="bg-[#1D1D1F] rounded-[2rem] p-8 font-mono text-sm text-white/90 overflow-x-auto">
              <div className="text-[#86868B] text-xs mb-4 uppercase tracking-widest">目录结构</div>
              <pre className="leading-loose">
{`my-skill/
├── SKILL.md          # 必需：指令 + 元数据
├── scripts/          # 可选：可执行代码
├── references/       # 可选：参考文档
└── assets/           # 可选：模板、资源`}
              </pre>
            </div>
          </div>

          {/* How Skills Work */}
          <div className="mb-12">
            <h2 className="text-4xl font-bold tracking-tight mb-8 text-center">Skills 工作原理</h2>
            <p className="text-xl text-[#86868B] text-center mb-12 max-w-2xl mx-auto">
              Skills 使用<span className="text-[#0071E3] font-semibold">渐进式披露</span>来高效管理上下文
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                  <span className="font-bold text-lg">1</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">发现</h3>
                <p className="text-[#86868B] leading-relaxed">
                  启动时，智能体仅加载每个可用 Skill 的名称和描述，足以判断何时可能相关。
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                  <span className="font-bold text-lg">2</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">激活</h3>
                <p className="text-[#86868B] leading-relaxed">
                  当任务与某个 Skill 的描述匹配时，智能体会将完整的 SKILL.md 指令读入上下文。
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#0071E3] mb-6 group-hover:bg-[#0071E3] group-hover:text-white transition-all duration-500">
                  <span className="font-bold text-lg">3</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">执行</h3>
                <p className="text-[#86868B] leading-relaxed">
                  智能体遵循指令执行任务，根据需要加载引用的文件或执行捆绑的代码。
                </p>
              </div>
            </div>
          </div>

          {/* SKILL.md File */}
          <div className="bg-white/80 backdrop-blur-3xl rounded-[3rem] border border-white/60 shadow-[0_24px_80px_rgba(0,0,0,0.04)] p-12 mb-12">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                <FileText size={28} />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-4">SKILL.md 文件</h2>
                <p className="text-lg text-[#86868B] leading-relaxed">
                  每个 Skill 都以一个包含 YAML 前置元数据和 Markdown 指令的 <code className="bg-[#F5F5F7] px-2 py-1 rounded-lg font-mono text-sm">SKILL.md</code> 文件开始。
                </p>
              </div>
            </div>

            {/* Code Example */}
            <div className="bg-[#1D1D1F] rounded-[2rem] p-8 font-mono text-sm text-white/90 overflow-x-auto mb-8">
              <div className="text-[#86868B] text-xs mb-4 uppercase tracking-widest">SKILL.md 示例</div>
              <pre className="leading-loose">
{`---
name: pdf-processing
description: 从 PDF 文件中提取文本和表格，填写表单，合并文档。
---

# PDF 处理

## 何时使用此技能
当用户需要处理 PDF 文件时使用此技能...

## 如何提取文本
1. 使用 pdfplumber 进行文本提取...

## 如何填写表单
...`}
              </pre>
            </div>

            {/* Required Fields */}
            <div className="bg-[#F5F5F7] rounded-[2rem] p-8">
              <h4 className="font-bold text-lg mb-4">必需的前置元数据</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#0071E3]" />
                  <code className="bg-white px-3 py-1 rounded-lg font-mono text-sm">name</code>
                  <span className="text-[#86868B]">— 简短的标识符</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#0071E3]" />
                  <code className="bg-white px-3 py-1 rounded-lg font-mono text-sm">description</code>
                  <span className="text-[#86868B]">— 描述何时使用此技能</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Advantages */}
          <div className="mb-12">
            <h2 className="text-4xl font-bold tracking-tight mb-8 text-center">格式优势</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-[1.4rem] bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">自文档化</h3>
                <p className="text-[#86868B] leading-relaxed">
                  技能作者或用户可以阅读 SKILL.md 并理解其功能，使技能易于审核和改进。
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-[1.4rem] bg-amber-50 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                  <Layers size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">可扩展</h3>
                <p className="text-[#86868B] leading-relaxed">
                  技能的复杂度可以从纯文本指令到可执行代码、资源和模板不等。
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-sm p-10 group hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 rounded-[1.4rem] bg-blue-50 flex items-center justify-center text-[#0071E3] mb-6 group-hover:bg-[#0071E3] group-hover:text-white transition-all duration-500">
                  <Share2 size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">可移植</h3>
                <p className="text-[#86868B] leading-relaxed">
                  技能只是文件，因此易于编辑、版本控制和分享。
                </p>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-br from-[#0071E3] to-[#5856D6] rounded-[3rem] p-12 text-white">
            <h2 className="text-4xl font-bold tracking-tight mb-8 text-center">下一步</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="https://agentskills.io/specification"
                target="_blank"
                className="bg-white/10 backdrop-blur-xl rounded-[2rem] p-8 hover:bg-white/20 transition-all group flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-lg mb-2">查看规范</h4>
                  <p className="text-white/70 text-sm">了解完整的格式规范</p>
                </div>
                <ExternalLink size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="https://agentskills.io/integrate-skills"
                target="_blank"
                className="bg-white/10 backdrop-blur-xl rounded-[2rem] p-8 hover:bg-white/20 transition-all group flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-lg mb-2">集成技能支持</h4>
                  <p className="text-white/70 text-sm">为你的智能体添加技能支持</p>
                </div>
                <ExternalLink size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="https://github.com/anthropics/skills"
                target="_blank"
                className="bg-white/10 backdrop-blur-xl rounded-[2rem] p-8 hover:bg-white/20 transition-all group flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-lg mb-2">示例技能</h4>
                  <p className="text-white/70 text-sm">在 GitHub 上查看示例</p>
                </div>
                <ExternalLink size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices"
                target="_blank"
                className="bg-white/10 backdrop-blur-xl rounded-[2rem] p-8 hover:bg-white/20 transition-all group flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-lg mb-2">最佳实践</h4>
                  <p className="text-white/70 text-sm">阅读编写有效技能的最佳实践</p>
                </div>
                <ExternalLink size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-16">
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-[#1D1D1F] text-white px-10 py-5 rounded-full font-bold hover:bg-black hover:shadow-xl transition-all active:scale-95"
            >
              <ChevronLeft size={18} /> 返回技能工坊
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
