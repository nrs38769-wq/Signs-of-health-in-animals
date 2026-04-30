import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { BrainCircuit, Sparkles, Loader2, AlertTriangle, Activity } from 'lucide-react';
import { AnimalHealthData } from '../types';

interface AIInsightsProps {
  animal: AnimalHealthData;
}

export function AIInsights({ animal }: AIInsightsProps) {
  const [insights, setInsights] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  const generateInsights = async () => {
    setLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Based on the following vital signs and prevalent abnormalities for a ${animal.name}, suggest 3-4 potential differential diagnoses.
      
      Vitals Background:
      Pulse: ${JSON.stringify(animal.vitals.pulse)}
      Respiratory Rate: ${JSON.stringify(animal.vitals.respiratory)}
      Temperature: ${JSON.stringify(animal.vitals.temperature)}
      
      Observed Abnormalities / Symptoms:
      - ${animal.abnormalities.join('\n- ')}
      
      Please format the response as a clear, professional medical note, using succinct bullet points for the differential diagnoses, followed by a brief tip for clinical evaluation. Try to be very concise and avoid long paragraphs.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert veterinary diagnostic AI assistant. Provide concise, professional, and accurate differential diagnoses based on provided symptoms.",
          temperature: 0.2,
        }
      });
      
      setInsights(response.text.trim());
      setHasGenerated(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate insights.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC] rounded-2xl border border-indigo-100/50 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-800 tracking-tight">AI Diagnostic Insights</h4>
            <div className="text-[10px] font-mono uppercase text-slate-500 tracking-widest mt-0.5">Gemini Medical Analysis</div>
          </div>
        </div>
        
        {!hasGenerated && !loading && (
          <button 
            onClick={generateInsights}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full text-xs font-bold tracking-wide hover:bg-indigo-700 transition-[#colors,transform] active:scale-95 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Generate Differentials
          </button>
        )}
      </div>

      {loading && (
        <div className="py-8 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400">Analyzing Symptoms...</div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-red-800">Generation Failed</div>
            <div className="text-xs text-red-600 mt-1 leading-relaxed">{error}</div>
          </div>
        </div>
      )}

      {hasGenerated && insights && (
        <div className="pt-4 border-t border-indigo-100/50 mt-4">
          <div className="markdown-body text-sm text-slate-700 leading-relaxed font-medium space-y-3 prose prose-slate prose-sm prose-p:!my-2 prose-ul:!my-2 prose-li:!my-0.5">
            {insights.split('\n').map((line, i) => {
              line = line.trim();
              if (line.startsWith('* **') || line.startsWith('- **')) {
                const parts = line.split('**');
                return (
                  <div key={i} className="flex gap-2 items-start mt-2">
                    <Activity className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900">{parts[1]}</span>
                      {parts.slice(2).join('**').replace(/^- |^\* /, '')}
                    </div>
                  </div>
                );
              }
              if (line.startsWith('*') || line.startsWith('-')) {
                return (
                  <div key={i} className="flex gap-2 items-start mt-1 pl-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0 mt-1.5" />
                    <span className="text-slate-600">{line.replace(/^- |^\* /, '')}</span>
                  </div>
                );
              }
              if (line.startsWith('#')) return <div key={i} className="font-bold text-slate-900 mt-4 mb-2">{line.replace(/^#+\s*/, '')}</div>;
              if (!line) return <div key={i} className="h-2" />;
              return <div key={i}>{line.replace(/\*\*/g, '')}</div>;
            })}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-400">Not for actual medical diagnosis</div>
            <button 
              onClick={generateInsights}
              className="text-[10px] font-bold text-indigo-500 hover:text-indigo-600 uppercase tracking-widest transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Retry Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
