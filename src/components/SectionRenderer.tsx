import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trash2, GripVertical, Settings } from 'lucide-react';
import { AISection } from '../hooks/useAI';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionRendererProps {
  section: AISection;
  onDelete: (id: string) => void;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({ section, onDelete }) => {
  const isHero = section.type === 'hero';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative mb-8 rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all bg-white shadow-sm"
    >
      {/* Elementor-like Handle */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-blue-500 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <div className="flex items-center gap-2 text-white">
          <GripVertical size={16} className="cursor-grab" />
          <span className="text-xs font-medium uppercase tracking-wider">
            Section: {section.type}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1 hover:bg-white/20 rounded transition-colors text-white">
            <Settings size={14} />
          </button>
          <button 
            onClick={() => onDelete(section.id)}
            className="p-1 hover:bg-white/20 rounded transition-colors text-white"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Content Rendering */}
      <div className={cn(
        "py-16 px-8 transition-all",
        isHero ? "bg-gradient-to-br from-slate-900 to-slate-800 text-white min-h-[400px] flex flex-col justify-center text-center" : "bg-white text-slate-800"
      )}>
        <div className="max-w-4xl mx-auto w-full">
          {section.subtitle && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block text-blue-500 font-semibold tracking-wider uppercase text-sm mb-4"
            >
              {section.subtitle}
            </motion.span>
          )}
          <h2 className={cn(
            "font-display leading-tight mb-6",
            isHero ? "text-5xl lg:text-7xl font-bold" : "text-3xl lg:text-4xl font-semibold"
          )}>
            {section.title}
          </h2>
          
          {section.elements && section.elements.length > 0 && (
            <div className={cn(
              "grid gap-8 mt-12",
              section.type === 'features' ? "md:grid-cols-3" : "grid-cols-1"
            )}>
              {section.elements.map((el: any, i: number) => (
                <div key={i} className={cn(
                  "p-6 rounded-xl border border-slate-200/20 backdrop-blur-sm",
                  isHero ? "bg-white/5" : "bg-slate-50"
                )}>
                  {el.icon && (
                    <div className="mb-4 text-blue-500"><Sparkles size={24} /></div>
                  )}
                  <h3 className="font-semibold text-lg mb-2">{el.title || el.name}</h3>
                  <p className="text-sm opacity-80">{el.description || el.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Section Divider Simulated */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-blue-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer">
        <span className="text-blue-500 font-bold">+</span>
      </div>
    </motion.div>
  );
};
