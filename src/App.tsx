import React from 'react';
import { Sidebar } from './components/Sidebar';
import { SectionRenderer } from './components/SectionRenderer';
import { useAI, AISection, SectionType } from './hooks/useAI';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Layout, MousePointer2, Plus, Monitor, Smartphone, Tablet, Sparkles, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { exportToElementor } from './lib/elementorExporter';

export default function App() {
  const [sections, setSections] = React.useState<AISection[]>([]);
  const [ollamaEndpoint, setOllamaEndpoint] = React.useState('http://localhost:11434');
  const { loading, error, generateWithGemini, generateWithOllama } = useAI();
  const [viewMode, setViewMode] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleGenerate = async (prompt: string, type: SectionType, modelType: 'gemini' | 'ollama') => {
    let result: AISection | null = null;
    
    if (modelType === 'gemini') {
      result = await generateWithGemini(prompt, type);
    } else {
      result = await generateWithOllama(prompt, type, ollamaEndpoint);
    }

    if (result) {
      setSections([...sections, result]);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: modelType === 'gemini' ? ['#2563eb', '#60a5fa'] : ['#9333ea', '#c084fc']
      });
    }
  };

  const deleteSection = (id: string) => {
    setSections(sections.filter(s => s.id !== id));
  };

  return (
    <div className="flex h-screen w-full bg-[#F1F3F5] overflow-hidden">
      <Sidebar 
        onGenerate={handleGenerate} 
        loading={loading}
        ollamaEndpoint={ollamaEndpoint}
        setOllamaEndpoint={setOllamaEndpoint}
      />

      {/* Main Preview Area */}
      <main className="flex-1 ml-[320px] flex flex-col h-full bg-[#EAEDF1]">
        {/* Toolbar */}
        <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Editing Mode: AI Content</span>
            </div>
          </div>

          {/* Viewport Toggles */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg gap-1">
            {[
              { id: 'desktop', icon: Monitor },
              { id: 'tablet', icon: Tablet },
              { id: 'mobile', icon: Smartphone },
            ].map(v => (
              <button
                key={v.id}
                onClick={() => setViewMode(v.id as any)}
                className={`p-2 rounded-md transition-all ${viewMode === v.id ? 'bg-white shadow text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <v.icon size={16} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
             <button 
               onClick={() => exportToElementor(sections)}
               className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors uppercase tracking-widest flex items-center gap-2"
             >
               <Download size={14} />
               Export JSON
             </button>
             <button className="px-5 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all uppercase tracking-widest">Publish</button>
          </div>
        </div>

        {/* Scrollable Canvas Container */}
        <div className="flex-1 overflow-y-auto p-12 flex justify-center items-start scroll-smooth">
          <div className={`transition-all duration-500 ${
            viewMode === 'desktop' ? 'w-full max-w-[1200px]' : 
            viewMode === 'tablet' ? 'w-[768px]' : 'w-[375px]'
          } bg-transparent`}>
            
            <AnimatePresence mode="popLayout">
              {sections.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full min-h-[600px] bg-white rounded-2xl shadow-sm border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-12 text-center"
                >
                  <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-500 mb-6">
                    <Layout size={40} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-800 mb-3">Your Canvas is Ready</h3>
                  <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                    Use the AI Assistant on the left to generate beautiful, responsive Elementor sections using 
                    <span className="font-semibold text-blue-600"> Gemini Cloud</span> or your 
                    <span className="font-semibold text-purple-600"> Local Ollama</span> model.
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span className="flex items-center gap-2"><MousePointer2 size={14} /> Drag & Drop</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-2"><Sparkles size={14} /> AI Generation</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="flex items-center gap-2"><Monitor size={14} /> Fully Responsive</span>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col">
                  {sections.map((section, index) => (
                    <SectionRenderer 
                      key={section.id} 
                      section={section} 
                      onDelete={deleteSection}
                    />
                  ))}
                  <div className="h-64 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-all cursor-pointer group">
                    <div className="flex flex-col items-center gap-2 transition-transform group-hover:scale-110">
                      <div className="w-10 h-10 rounded-full bg-slate-200/50 flex items-center justify-center">
                        <Plus size={24} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest">Add New Section</span>
                    </div>
                  </div>
                </div>
              )}
            </AnimatePresence>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3"
              >
                <div className="p-1 bg-red-100 text-red-600 rounded">
                  <Info size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-red-800 uppercase tracking-wider mb-1">AI Generation Error</h4>
                  <p className="text-sm text-red-600 leading-relaxed">{error}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
