import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  Globe, 
  Layout, 
  Settings as SettingsIcon,
  ChevronRight,
  Info,
  Server
} from 'lucide-react';
import { SectionType } from '../hooks/useAI';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  onGenerate: (prompt: string, type: SectionType, model: 'gemini' | 'ollama') => void;
  loading: boolean;
  ollamaEndpoint: string;
  setOllamaEndpoint: (url: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  onGenerate, 
  loading,
  ollamaEndpoint,
  setOllamaEndpoint
}) => {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<SectionType>('hero');
  const [modelType, setModelType] = useState<'gemini' | 'ollama'>('gemini');

  const sectionTypes: { id: SectionType; label: string; icon: any }[] = [
    { id: 'hero', label: 'Hero Section', icon: Layout },
    { id: 'features', label: 'Features Grid', icon: Sparkles },
    { id: 'pricing', label: 'Pricing Table', icon: Layout },
    { id: 'contact', label: 'Contact form', icon: Globe },
  ];

  return (
    <div className="w-[320px] h-full bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-20 shadow-xl overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-bottom border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
          <Sparkles size={24} />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight">Elementor AI</h1>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Local + Cloud</span>
        </div>
      </div>

      {/* Model Selection */}
      <div className="px-6 py-6 border-b border-slate-100">
        <label className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-3 block">Choose AI Engine</label>
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
          <button
            onClick={() => setModelType('gemini')}
            className={cn(
              "py-2 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-all",
              modelType === 'gemini' ? "bg-white shadow text-blue-600" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <Globe size={14} />
            Gemini
          </button>
          <button
            onClick={() => setModelType('ollama')}
            className={cn(
              "py-2 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-all",
              modelType === 'ollama' ? "bg-white shadow text-purple-600" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <Cpu size={14} />
            Ollama
          </button>
        </div>
      </div>

      {/* Prompt Area */}
      <div className="p-6 flex-1">
        <div className="mb-6">
          <label className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 block">What are we building?</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A modern software agency specializing in AI automation..."
            className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
          />
        </div>

        <div className="mb-6">
          <label className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 block">Section Template</label>
          <div className="space-y-1">
            {sectionTypes.map((item) => (
              <button
                key={item.id}
                onClick={() => setType(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all text-left",
                  type === item.id 
                    ? "bg-blue-50 text-blue-600 font-medium border border-blue-100" 
                    : "text-slate-600 hover:bg-slate-50 border border-transparent"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {modelType === 'ollama' && (
          <div className="mb-6 p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-2 text-purple-700">
              <Server size={14} />
              <span className="text-xs font-bold uppercase tracking-wider">Ollama Config</span>
            </div>
            <input 
              value={ollamaEndpoint}
              onChange={(e) => setOllamaEndpoint(e.target.value)}
              className="w-full bg-white border border-purple-200 rounded-lg px-3 py-2 text-xs font-mono text-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
            <p className="mt-2 text-[10px] text-purple-500 leading-relaxed">
              Ensure Ollama is running and OLLAMA_ORIGINS="*" is set in your env.
            </p>
          </div>
        )}
      </div>

      {/* Action */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <button
          onClick={() => onGenerate(prompt, type, modelType)}
          disabled={loading || !prompt}
          className={cn(
            "w-full py-3.5 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:grayscale",
            modelType === 'gemini' 
              ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200" 
              : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200"
          )}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles size={18} />
              Generate Section
            </>
          )}
        </button>
      </div>

      {/* Footer Settings */}
      <div className="px-6 py-4 flex items-center justify-between text-slate-400">
        <button className="flex items-center gap-2 hover:text-slate-600 transition-colors">
          <SettingsIcon size={14} />
          <span className="text-[11px] font-medium uppercase tracking-wider">Editor Settings</span>
        </button>
        <div className="flex items-center gap-1">
          <div className={cn("w-2 h-2 rounded-full", loading ? "bg-yellow-400 animate-pulse" : "bg-green-400")} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{loading ? 'Processing' : 'Ready'}</span>
        </div>
      </div>
    </div>
  );
};
