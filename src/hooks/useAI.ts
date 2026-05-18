import { useState, useCallback } from 'react';

export type SectionType = 'hero' | 'features' | 'pricing' | 'contact' | 'footer';

export interface AISection {
  id: string;
  type: SectionType;
  title: string;
  subtitle?: string;
  elements: any[];
  style?: string;
}

export function useAI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateWithGemini = async (prompt: string, sectionType: SectionType): Promise<AISection | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/generate-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, sectionType }),
      });
      
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate');
      }

      const data = await response.json();
      return {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      };
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const generateWithOllama = async (prompt: string, sectionType: SectionType, endpoint: string): Promise<AISection | null> => {
    setLoading(true);
    setError(null);
    try {
      const systemPrompt = `You are a web designer. Generate a JSON section config for a ${sectionType} section. 
      Topic: ${prompt}. Return ONLY valid JSON.
      Format: { "type": "${sectionType}", "title": "...", "subtitle": "...", "elements": [] }`;

      const response = await fetch(`${endpoint}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama3', // Default or user choice
          prompt: systemPrompt,
          stream: false,
          format: 'json'
        }),
      });

      if (!response.ok) {
         throw new Error('Ollama failed. Make sure it is running and OLLAMA_ORIGINS="*" is set.');
      }

      const data = await response.json();
      const sectionData = JSON.parse(data.response);
      
      return {
        ...sectionData,
        id: Math.random().toString(36).substr(2, 9),
      };
    } catch (err: any) {
      setError(err.message + ". Check CORS settings for Ollama.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, generateWithGemini, generateWithOllama };
}
