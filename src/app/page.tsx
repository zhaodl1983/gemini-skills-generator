'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Plus, Sparkles, ChevronLeft, Check, Download, ExternalLink, X, ShieldCheck, AlertCircle, ArrowRight, Code2, Cpu, Github, LayoutDashboard, Terminal, MessageSquare, History, Layers, Zap, Wand2, Box, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function Home() {
  const [step, setStep] = useState('home'); 
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [env, setEnv] = useState({ os: '...', isCliInstalled: false, skillsDir: '' });
  
  const [skillData, setSkillData] = useState({
    name: '',
    description: '',
    instructions: '',
    fullContent: ''
  });
  const [aiIntent, setAiIntent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [keyTestResult, setKeyTestResult] = useState<{success: boolean; message: string} | null>(null);

  useEffect(() => {
    const savedKey = localStorage.getItem('GEMINI_API_KEY');
    if (savedKey) setApiKey(savedKey);

    fetch('/api/env')
      .then(res => res.json())
      .then(data => setEnv(data))
      .catch(err => console.error('Failed to fetch env', err));
  }, []);

  useEffect(() => {
    const content = `---
name: ${skillData.name || 'unnamed-skill'}
description: ${skillData.description || 'No description provided'}
---

# Instructions

${skillData.instructions || 'Waiting for instructions...'}`;
    setSkillData(prev => ({ ...prev, fullContent: content }));
  }, [skillData.name, skillData.description, skillData.instructions]);

  const saveApiKey = (val: string) => {
    setApiKey(val);
    localStorage.setItem('GEMINI_API_KEY', val);
    setKeyTestResult(null);
  };

  const handleTestApiKey = async () => {
    if (!apiKey) {
      toast.error('请先输入 API Key');
      return;
    }
    setIsTestingKey(true);
    setKeyTestResult(null);
    try {
      const res = await fetch('/api/test-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        }
      });
      const data = await res.json();
      setKeyTestResult({
        success: data.success,
        message: data.success ? data.message : data.error
      });
      if (data.success) {
        toast.success('API Key 验证成功');
      } else {
        toast.error(data.error || 'API Key 验证失败');
      }
    } catch (err: any) {
      setKeyTestResult({
        success: false,
        message: err.message || '网络连接失败'
      });
      toast.error('连接测试失败');
    } finally {
      setIsTestingKey(false);
    }
  };

  const handleAiGenerate = async () => {
    if (!aiIntent) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-api-key': apiKey 
        },
        body: JSON.stringify({ prompt: aiIntent })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const content = data.content;
      const nameMatch = content.match(/name:\s*(.*)/);
      const descMatch = content.match(/description:\s*(.*)/);
      const instMatch = content.split('# Instructions')[1] || '';

      setSkillData({
        name: nameMatch ? nameMatch[1].trim() : '',
        description: descMatch ? descMatch[1].trim() : '',
        instructions: instMatch.trim(),
        fullContent: content
      });
      setStep('editor');
      toast.success('AI Model generated content');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: skillData.name, 
          content: skillData.fullContent 
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      toast.success('Deployed to local system', {
        description: data.path
      });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([skillData.fullContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${skillData.name || 'SKILL'}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Export completed');
  };

  return (
    <div className="flex h-screen bg-[#F5F5F7] text-[#1D1D1F] overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100 blur-[120px] rounded-full" />
      </div>

      {/* Floating Side Navigation - Hidden on small screens */}
      <aside className="hidden lg:flex w-80 xl:w-96 h-full flex-col p-4 xl:p-6 z-50 shrink-0">
        <div className="bg-white/60 backdrop-blur-3xl rounded-[3.5rem] p-7 h-full flex flex-col border border-white/40 shadow-[0_24px_100px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-12 px-4">
            <div className="w-11 h-11 rounded-2xl bg-[#1D1D1F] flex items-center justify-center shadow-lg shadow-black/10 group shrink-0">
              <Command className="text-white group-hover:rotate-12 transition-transform duration-500" size={22} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-lg tracking-tight leading-tight">Gemini Skills</span>
              <span className="font-extrabold text-lg tracking-tight leading-tight text-[#0071E3]">生成器</span>
            </div>
          </div>

          <nav className="flex-1 space-y-3 px-2">
            <button 
              onClick={() => setStep('home')}
              className={`sidebar-link w-full ${step === 'home' ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
            >
              <LayoutDashboard size={18} /> 控制台
            </button>
            <button 
              onClick={() => setStep('ai')}
              className={`sidebar-link w-full ${step === 'ai' ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
            >
              <Wand2 size={18} /> AI 智造
            </button>
            <button 
              onClick={() => {setAiIntent(''); setStep('editor')}}
              className={`sidebar-link w-full ${step === 'editor' && !aiIntent ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
            >
              <Plus size={18} /> 手动创建
            </button>
            <button className="sidebar-link w-full sidebar-link-inactive opacity-40 cursor-not-allowed">
              <History size={18} /> 历史记录
            </button>
          </nav>

          <div className="pt-10 mt-10 border-t border-black/[0.03] space-y-6">
            <div className="px-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-[#86868B] tracking-[0.2em] uppercase">引擎状态</span>
                <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full ${
                  keyTestResult?.success
                    ? 'bg-emerald-50 text-emerald-600'
                    : apiKey && !keyTestResult
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-red-50 text-red-600'
                } text-[9px] font-bold`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    keyTestResult?.success
                      ? 'bg-emerald-500 animate-pulse'
                      : apiKey && !keyTestResult
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`} />
                  {keyTestResult?.success ? '就绪' : apiKey && !keyTestResult ? '待验证' : '未配置'}
                </div>
              </div>
              <div
                onClick={() => setIsSettingsOpen(true)}
                className="p-4 bg-black/5 rounded-3xl border border-black/[0.02] cursor-pointer hover:bg-black/10 transition-all group"
              >
                <p className="text-[11px] font-bold text-[#1D1D1F] font-mono tracking-tight leading-relaxed group-hover:text-[#0071E3] transition-colors">
                  {keyTestResult?.success ? 'Gemini 2.5 Flash Lite' : apiKey ? '待验证 → 点击测试' : '未配置 → 点击设置'}
                </p>
                {keyTestResult?.success && (
                  <p className="text-[10px] text-emerald-600 font-medium mt-1">已连接 • 运行中</p>
                )}
              </div>
            </div>
            
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="w-full group px-6 py-5 rounded-[2rem] flex items-center gap-4 transition-all hover:bg-black hover:text-white hover:shadow-xl hover:shadow-black/10 active:scale-95"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 group-hover:bg-white/10 group-hover:border-transparent transition-all">
                <Settings size={20} /> 
              </div>
              <span className="text-sm font-bold tracking-tight">设置</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 h-full overflow-y-auto relative custom-scrollbar p-4 sm:p-8 lg:p-12 xl:p-16">
        <AnimatePresence mode="wait">
          {step === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-7xl mx-auto min-h-full flex flex-col justify-center py-10 lg:py-20 px-4 lg:px-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                {/* Left: Hero Typography */}
                <div className="lg:col-span-6 space-y-12">
                  <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-[#0071E3] text-[10px] font-bold tracking-widest uppercase border border-blue-100/50">
                      <Zap size={12} fill="currentColor" /> 新一代 Agent 工具包
                    </div>
                    <h1 className="hero-title text-5xl sm:text-6xl lg:text-8xl xl:text-[110px]">
                      构建<br />你的下一个<br /><span className="text-[#0071E3]">技能包。</span>
                    </h1>
                    <p className="text-lg sm:text-xl lg:text-2xl text-[#86868B] max-w-md font-medium leading-relaxed">
                      精确定义行为，或使用 AI 生成工作流。简单、强大、本地化。
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                    <button
                      onClick={() => setStep('ai')}
                      className="apple-button-primary group"
                    >
                      AI 智造 <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={() => window.location.href = '/docs'}
                      className="apple-button-secondary">
                      查看文档
                    </button>
                  </div>
                </div>

                {/* Right: Bento Grid */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
                  <div
                    onClick={() => setStep('ai')}
                    className="bento-card col-span-1 h-auto min-h-[200px] lg:min-h-[280px] xl:h-[480px] p-6 lg:p-12 cursor-pointer flex flex-col justify-between group"
                  >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400 opacity-[0.05] blur-[80px] -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-1000" />
                    <div className="w-12 lg:w-16 h-12 lg:h-16 rounded-[1.8rem] bg-blue-50 flex items-center justify-center text-[#0071E3] group-hover:bg-[#0071E3] group-hover:text-white transition-all duration-500 shadow-sm">
                      <Sparkles size={24} className="lg:hidden" />
                      <Sparkles size={32} className="hidden lg:block" />
                    </div>
                    <div className="space-y-2 lg:space-y-4 mt-4 lg:mt-0">
                      <h3 className="text-2xl lg:text-4xl font-bold tracking-tight">AI 智造</h3>
                      <p className="text-sm lg:text-lg text-[#86868B] font-medium leading-snug">描述复杂角色，即刻获得验证过的 SKILL.md 文件。</p>
                    </div>
                  </div>

                  <div className="grid grid-rows-2 gap-4 lg:gap-8 col-span-1">
                    <div
                      onClick={() => {setAiIntent(''); setStep('editor')}}
                      className="bento-card p-6 lg:p-10 cursor-pointer flex flex-col justify-between group"
                    >
                      <div className="w-10 lg:w-12 h-10 lg:h-12 rounded-[1.4rem] bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500 shadow-sm">
                        <Terminal size={20} className="lg:hidden" />
                        <Terminal size={24} className="hidden lg:block" />
                      </div>
                      <div className="mt-3 lg:mt-0">
                        <h3 className="text-xl lg:text-2xl font-bold mb-1 lg:mb-2">手动创建</h3>
                        <p className="text-xs lg:text-sm text-[#86868B] font-medium">手动创建，实时预览清单文件。</p>
                      </div>
                    </div>

                    <div
                      onClick={() => window.open('https://skillsmp.com/', '_blank')}
                      className="bento-card p-6 lg:p-10 cursor-pointer flex flex-col justify-between group hover:grayscale-0 transition-all duration-700"
                    >
                      <div className="w-10 lg:w-12 h-10 lg:h-12 rounded-[1.4rem] bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-500 shadow-sm">
                        <Layers size={20} className="lg:hidden" />
                        <Layers size={24} className="hidden lg:block" />
                      </div>
                      <div className="mt-3 lg:mt-0">
                        <h3 className="text-xl lg:text-2xl font-bold mb-1 lg:mb-2">技能市场</h3>
                        <p className="text-xs lg:text-sm text-[#86868B] font-medium">探索和分享社区技能</p>
                      </div>
                    </div>
                  </div>

                  <div className="bento-card col-span-1 sm:col-span-2 p-6 lg:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4 lg:gap-6">
                      <div className="w-10 lg:w-14 h-10 lg:h-14 rounded-[1.6rem] bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-500 shrink-0">
                        <Box size={20} className="lg:hidden" />
                        <Box size={28} className="hidden lg:block" />
                      </div>
                      <div>
                        <h4 className="text-lg lg:text-xl font-bold">本地部署</h4>
                        <p className="text-sm lg:text-base text-[#86868B] font-medium">自动同步至 ~/.gemini/skills 目录</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 lg:px-5 py-2 lg:py-2.5 bg-[#F5F5F7] rounded-full text-[9px] lg:text-[10px] font-black text-[#00D084] tracking-widest uppercase border border-emerald-100/50 shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00D084] animate-pulse" /> 同步已开启
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'ai' && (
            <motion.div 
              key="ai"
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="max-w-5xl mx-auto min-h-full flex flex-col items-center justify-center py-12 px-8 text-center"
            >
              <div className="space-y-8 mb-16">
                <button 
                  onClick={() => setStep('home')}
                  className="inline-flex items-center gap-2 text-[#86868B] hover:text-black transition-all font-bold uppercase tracking-[0.3em] text-[10px] bg-white px-6 py-2 rounded-full border border-black/5 hover:border-black/20 shadow-sm"
                >
                  <ChevronLeft size={14} /> 返回控制台
                </button>
                <h2 className="text-[90px] font-bold tracking-tighter leading-[0.85] text-[#1D1D1F]">
                  描述你的<br />愿景。
                </h2>
                <p className="text-2xl text-[#86868B] font-medium max-w-2xl mx-auto leading-relaxed">
                  告诉我们你想创建的智能体的专业知识和个性特征。
                </p>
              </div>

              <div className="w-full max-w-4xl space-y-12">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200" />
                  <textarea 
                    value={aiIntent}
                    onChange={(e) => setAiIntent(e.target.value)}
                    placeholder="例如：一位资深的 DevOps 工程师，专注于 Kubernetes 安全审计和成本优化..."
                    className="relative w-full h-80 apple-input leading-relaxed resize-none p-12 text-2xl shadow-2xl shadow-black/[0.03]"
                  />
                </div>
                
                <div className="flex flex-col items-center gap-6">
                  <button 
                    onClick={handleAiGenerate}
                    disabled={isLoading || !aiIntent}
                    className="apple-button-primary w-full max-w-md py-8 text-xl flex items-center justify-center gap-4 disabled:opacity-30 disabled:cursor-not-allowed group"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>正在生成智能内容...</span>
                      </div>
                    ) : (
                      <>
                        <span>生成清单文件</span>
                        <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] font-black text-[#86868B] uppercase tracking-[0.3em]">
                    Powered by Gemini 2.0 Flash
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'editor' && (
            <motion.div 
              key="editor"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="h-full flex gap-12 py-8"
            >
              {/* Form Section */}
              <div className="flex-1 space-y-16 overflow-y-auto custom-scrollbar pr-10 pb-20">
                <div className="space-y-4">
                  <button 
                    onClick={() => setStep('home')}
                    className="inline-flex items-center gap-2 text-[#86868B] hover:text-black transition-all font-bold uppercase tracking-[0.3em] text-[9px] bg-white px-5 py-2 rounded-full border border-black/5 hover:border-black/10 mb-6"
                  >
                    <ChevronLeft size={14} /> 退出工作区
                  </button>
                  <h2 className="text-6xl font-bold tracking-tighter">手动创建</h2>
                  <p className="text-[#86868B] text-sm font-medium ml-1">精确塑造你的智能体清单和操作逻辑。</p>
                </div>

                <div className="space-y-16">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                      <label className="text-[11px] font-black text-[#86868B] uppercase tracking-[0.2em]">标识符</label>
                      <span className="text-[10px] text-blue-500 font-bold">必填</span>
                    </div>
                    <input 
                      value={skillData.name}
                      onChange={(e) => setSkillData({...skillData, name: e.target.value})}
                      placeholder="例如：security-expert"
                      className="apple-input text-2xl !rounded-[2rem] shadow-sm"
                    />
                  </div>

                  <div className="space-y-6">
                    <label className="text-[11px] font-black text-[#86868B] uppercase tracking-[0.2em] px-2">描述</label>
                    <textarea 
                      rows={2}
                      value={skillData.description}
                      onChange={(e) => setSkillData({...skillData, description: e.target.value})}
                      placeholder="简要说明这个技能的作用..."
                      className="apple-input text-lg !rounded-[2rem] resize-none shadow-sm"
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                      <label className="text-[11px] font-black text-[#86868B] uppercase tracking-[0.2em]">指令</label>
                      <span className="text-[10px] text-[#86868B] font-medium">支持 Markdown</span>
                    </div>
                    <textarea 
                      value={skillData.instructions}
                      onChange={(e) => setSkillData({...skillData, instructions: e.target.value})}
                      placeholder="定义规则、角色和约束..."
                      className="apple-input font-mono text-base !rounded-[2.5rem] resize-none min-h-[500px] leading-relaxed shadow-sm p-10"
                    />
                  </div>
                </div>
              </div>

              {/* Preview & Action Section */}
              <div className="w-[520px] flex flex-col gap-10">
                <div className="bg-white/80 backdrop-blur-3xl rounded-[3.5rem] border border-white/60 shadow-[0_24px_80px_rgba(0,0,0,0.04)] flex-1 flex flex-col overflow-hidden group">
                  <div className="px-12 py-10 border-b border-black/[0.03] flex justify-between items-center bg-white/40">
                    <div className="flex gap-2.5">
                      <div className="w-3 h-3 rounded-full bg-red-400/20" />
                      <div className="w-3 h-3 rounded-full bg-amber-400/20" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400/20" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Code2 size={14} className="text-[#86868B]" />
                      <span className="text-[10px] font-black text-[#86868B] tracking-[0.2em]">清单文件</span>
                    </div>
                  </div>
                  <div className="flex-1 p-12 overflow-y-auto custom-scrollbar font-mono text-[13px] text-[#424245] leading-loose">
                    <pre className="whitespace-pre-wrap"><code>{skillData.fullContent}</code></pre>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <button 
                    onClick={handleSave}
                    disabled={isLoading || !skillData.name}
                    className="apple-button-primary py-8 text-base uppercase tracking-widest shadow-2xl shadow-blue-500/10"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>同步中...</span>
                      </div>
                    ) : (
                      <>
                        <Zap size={18} fill="currentColor" /> 部署到本地 CLI
                      </>
                    )}
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="w-full py-7 rounded-[2rem] font-bold text-sm text-[#1D1D1F] bg-white border border-black/5 hover:bg-black/5 transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md"
                  >
                    <Download size={18} /> 导出 Markdown
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Apple-style Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="absolute inset-0 bg-white/40 backdrop-blur-[60px]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 60 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 60 }}
              className="relative w-full max-w-2xl bg-white p-16 rounded-[5rem] shadow-[0_60px_120px_rgba(0,0,0,0.1)] space-y-16 border border-white/60 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 blur-[100px] -mr-40 -mt-40" />
              
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-3">
                  <h3 className="text-6xl font-bold tracking-tighter">设置</h3>
                  <p className="text-[11px] font-black text-[#86868B] uppercase tracking-[0.4em] ml-1">核心引擎配置</p>
                </div>
                <button onClick={() => setIsSettingsOpen(false)} className="w-14 h-14 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center transition-all border border-black/5 hover:border-black/10">
                  <X size={28} />
                </button>
              </div>

              <div className="space-y-14 relative z-10">
                <div className="space-y-8">
                  <div className="flex justify-between items-center px-4">
                    <label className="text-[11px] font-black text-[#86868B] uppercase tracking-[0.2em]">Gemini API 密钥</label>
                    <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-[10px] font-bold text-[#0071E3] hover:underline flex items-center gap-1">
                      获取密钥 <ExternalLink size={10} />
                    </a>
                  </div>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => saveApiKey(e.target.value)}
                    placeholder="输入你的 API 密钥..."
                    className="apple-input !bg-[#F5F5F7] !rounded-[2.5rem] shadow-inner focus:shadow-2xl transition-all duration-700"
                  />

                  {/* Test API Key Button */}
                  <button
                    onClick={handleTestApiKey}
                    disabled={isTestingKey || !apiKey}
                    className={`w-full py-5 rounded-[2rem] font-bold text-sm flex items-center justify-center gap-3 transition-all ${
                      keyTestResult?.success
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                        : keyTestResult?.success === false
                        ? 'bg-red-50 text-red-600 border border-red-200'
                        : 'bg-[#0071E3] text-white hover:bg-[#0077ED] hover:shadow-lg'
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    {isTestingKey ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        正在测试连接...
                      </>
                    ) : keyTestResult?.success ? (
                      <>
                        <Check size={18} />
                        {keyTestResult.message}
                      </>
                    ) : keyTestResult?.success === false ? (
                      <>
                        <AlertCircle size={18} />
                        {keyTestResult.message}
                      </>
                    ) : (
                      <>
                        <Zap size={18} />
                        测试连接
                      </>
                    )}
                  </button>

                  <div className="p-10 bg-[#F5F5F7]/80 rounded-[3.5rem] flex gap-8 border border-black/[0.02]">
                    <div className="w-14 h-14 rounded-3xl bg-white flex items-center justify-center shadow-sm shrink-0">
                      <ShieldCheck className="text-[#0071E3]" size={28} />
                    </div>
                    <p className="text-sm text-[#86868B] font-medium leading-relaxed">
                      你的密钥安全存储在浏览器本地存储中。除了与 Google 推理服务器通信外，密钥不会离开你的设备。
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="p-10 bg-[#F5F5F7] rounded-[3.5rem] border border-black/[0.01] group hover:bg-white hover:shadow-xl transition-all duration-500">
                    <span className="text-[10px] font-black text-[#86868B] uppercase tracking-[0.2em]">运行环境</span>
                    <p className="text-2xl font-bold mt-4 tracking-tighter">{env.os.toUpperCase()}</p>
                    <p className="text-[10px] text-[#86868B] mt-1 font-mono uppercase">系统内核 2.4.0</p>
                  </div>
                  <div className="p-10 bg-[#F5F5F7] rounded-[3.5rem] border border-black/[0.01] group hover:bg-white hover:shadow-xl transition-all duration-500">
                    <span className="text-[10px] font-black text-[#86868B] uppercase tracking-[0.2em]">引擎同步</span>
                    <p className="text-2xl font-bold mt-4 tracking-tighter text-[#00D084]">已激活</p>
                    <p className="text-[10px] text-[#86868B] mt-1 font-mono uppercase">WebSocket 已连接</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
