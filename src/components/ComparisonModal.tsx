import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimalHealthData } from '../types';
import { AIInsights } from './AIInsights';
import { X, HeartPulse, Wind, Thermometer, AlertCircle, Info, Activity, Droplet, Bone, Eye, Layers, Brain } from 'lucide-react';

const getAbnormalityTag = (text: string) => {
  const lower = text.toLowerCase();
  if (lower.includes('feces') || lower.includes('digestive') || lower.includes('diarrhea') || lower.includes('constipation') || lower.includes('abdominal') || lower.includes('colic') || lower.includes('rumen') || lower.includes('vomit') || lower.includes('weight loss')) {
    return { label: 'Gastrointestinal', color: 'bg-orange-50 text-orange-700 border-orange-200', iconColor: 'text-orange-600', icon: Activity };
  }
  if (lower.includes('urine') || lower.includes('renal') || lower.includes('kidney') || lower.includes('drinking')) {
    return { label: 'Renal / Urinary', color: 'bg-yellow-50 text-yellow-700 border-yellow-200', iconColor: 'text-yellow-600', icon: Droplet };
  }
  if (lower.includes('respiratory') || lower.includes('discharge') || lower.includes('sneezing') || lower.includes('breath') || lower.includes('nares') || lower.includes('cough') || lower.includes('panting')) {
    return { label: 'Respiratory', color: 'bg-blue-50 text-blue-700 border-blue-200', iconColor: 'text-blue-600', icon: Wind };
  }
  if (lower.includes('lameness') || lower.includes('deformity') || lower.includes('stance') || lower.includes('locomotion') || lower.includes('hoof') || lower.includes('gait') || lower.includes('joint') || lower.includes('bone') || lower.includes('limp')) {
    return { label: 'Orthopedic', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', iconColor: 'text-emerald-600', icon: Bone };
  }
  if (lower.includes('eye') || lower.includes('blindness') || lower.includes('ear') || lower.includes('aural') || lower.includes('vision') || lower.includes('ocular')) {
    return { label: 'EENT', color: 'bg-purple-50 text-purple-700 border-purple-200', iconColor: 'text-purple-600', icon: Eye };
  }
  if (lower.includes('ulcer') || lower.includes('abscess') || lower.includes('swelling') || lower.includes('skin') || lower.includes('fleece') || lower.includes('feather') || lower.includes('dermatitis') || lower.includes('coat') || lower.includes('lesion') || lower.includes('pad')) {
    return { label: 'Dermatological', color: 'bg-amber-50 text-amber-700 border-amber-200', iconColor: 'text-amber-600', icon: Layers };
  }
  if (lower.includes('mucous') || lower.includes('anaemia') || lower.includes('cyanosed') || lower.includes('pale') || lower.includes('heart') || lower.includes('pulse') || lower.includes('blood') || lower.includes('gum')) {
    return { label: 'Cardiovascular / Systemic', color: 'bg-rose-50 text-rose-700 border-rose-200', iconColor: 'text-rose-600', icon: HeartPulse };
  }
  if (lower.includes('neurological') || lower.includes('seizure') || lower.includes('tremor') || lower.includes('head tilt') || lower.includes('lethargy') || lower.includes('weakness')) {
    return { label: 'Neurological / General', color: 'bg-indigo-50 text-indigo-700 border-indigo-200', iconColor: 'text-indigo-600', icon: Brain };
  }
  return { label: 'Clinical Sign', color: 'bg-slate-50 text-slate-700 border-slate-200', iconColor: 'text-slate-600', icon: AlertCircle };
};

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  selection: AnimalHealthData[];
}

export default function ComparisonModal({ isOpen, onClose, selection }: ComparisonModalProps) {
  if (selection.length !== 2) return null;

  const [animal1, animal2] = selection;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto"
            onClick={onClose}
          >
            <div className="min-h-screen py-10 px-4 md:px-10 flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#F9FAFB] w-full max-w-6xl rounded-[2.5rem] shadow-2xl pointer-events-auto overflow-hidden relative flex flex-col"
                onClick={e => e.stopPropagation()}
              >
                {/* Header */}
                <div className="bg-white border-b border-slate-200 px-8 py-6 flex items-center justify-between sticky top-0 z-20">
                  <div>
                    <h2 className="text-2xl font-black tracking-tighter text-slate-900">SPECIES COMPARISON</h2>
                    <p className="text-sm font-mono text-slate-500 uppercase tracking-widest mt-1">Cross-Reference Analysis</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
                  {/* Profiles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
                    {[animal1, animal2].map((animal) => (
                      <div key={`profile-${animal.id}`} className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                          <img src={animal.imageUrl} alt={animal.name} className="w-full h-full object-cover saturate-[0.85] contrast-[0.95]" loading="lazy" decoding="async" />
                        </div>
                        <div>
                          <div className="text-xs font-mono tracking-widest text-[#6B7280] uppercase mb-1">{animal.category}</div>
                          <h3 className="text-3xl font-black tracking-tight text-[#1A1A1A]">{animal.name}</h3>
                          <div className="text-sm font-medium italic text-slate-500">{animal.scientificName || ''}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Shared Vitals Comparison */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-emerald-500 pl-3 text-emerald-700">Vitals Cross-Reference</h4>
                    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden hidden md:block">
                      {/* Desktop Grid Layout */}
                      <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200/60 p-4">
                        <div className="font-bold text-slate-500 text-xs uppercase tracking-widest">Vital Sign</div>
                        <div className="font-bold text-slate-800 text-sm text-center">{animal1.name}</div>
                        <div className="font-bold text-slate-800 text-sm text-center">{animal2.name}</div>
                      </div>
                      <div className="grid grid-cols-3 items-center divide-x divide-slate-200/60 border-b border-slate-200/60 p-4 hover:bg-slate-50/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <HeartPulse className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Pulse</span>
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {'min' in animal1.vitals.pulse 
                            ? `${animal1.vitals.pulse.min}-${animal1.vitals.pulse.max} ${animal1.vitals.pulse.unit}`
                            : 'adult' in animal1.vitals.pulse && animal1.vitals.pulse.adult 
                              ? `${animal1.vitals.pulse.adult.min}-${animal1.vitals.pulse.adult.max} ${animal1.vitals.pulse.adult.unit}`
                              : 'N/A'}
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {'min' in animal2.vitals.pulse 
                            ? `${animal2.vitals.pulse.min}-${animal2.vitals.pulse.max} ${animal2.vitals.pulse.unit}`
                            : 'adult' in animal2.vitals.pulse && animal2.vitals.pulse.adult 
                              ? `${animal2.vitals.pulse.adult.min}-${animal2.vitals.pulse.adult.max} ${animal2.vitals.pulse.adult.unit}`
                              : 'N/A'}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 items-center divide-x divide-slate-200/60 border-b border-slate-200/60 p-4 hover:bg-slate-50/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                            <Wind className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Respiration</span>
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {`${animal1.vitals.respiratory.min}-${animal1.vitals.respiratory.max} ${animal1.vitals.respiratory.unit}`}
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {`${animal2.vitals.respiratory.min}-${animal2.vitals.respiratory.max} ${animal2.vitals.respiratory.unit}`}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 items-center divide-x divide-slate-200/60 p-4 hover:bg-slate-50/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
                            <Thermometer className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Temperature</span>
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {'min' in animal1.vitals.temperature 
                            ? `${animal1.vitals.temperature.min}-${animal1.vitals.temperature.max} ${animal1.vitals.temperature.unit}`
                            : 'adult' in animal1.vitals.temperature && animal1.vitals.temperature.adult 
                              ? `${animal1.vitals.temperature.adult.min}-${animal1.vitals.temperature.adult.max} ${animal1.vitals.temperature.adult.unit}`
                              : 'N/A'}
                        </div>
                        <div className="px-4 text-center font-mono text-slate-900 font-bold">
                          {'min' in animal2.vitals.temperature 
                            ? `${animal2.vitals.temperature.min}-${animal2.vitals.temperature.max} ${animal2.vitals.temperature.unit}`
                            : 'adult' in animal2.vitals.temperature && animal2.vitals.temperature.adult 
                              ? `${animal2.vitals.temperature.adult.min}-${animal2.vitals.temperature.adult.max} ${animal2.vitals.temperature.adult.unit}`
                              : 'N/A'}
                        </div>
                      </div>
                    </div>
                    
                    {/* Mobile List Layout */}
                    <div className="md:hidden space-y-3">
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                          <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                            <HeartPulse className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Pulse</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal1.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {'min' in animal1.vitals.pulse ? `${animal1.vitals.pulse.min}-${animal1.vitals.pulse.max} ${animal1.vitals.pulse.unit}` : 'adult' in animal1.vitals.pulse && animal1.vitals.pulse.adult ? `${animal1.vitals.pulse.adult.min}-${animal1.vitals.pulse.adult.max} ${animal1.vitals.pulse.adult.unit}` : 'N/A'}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal2.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {'min' in animal2.vitals.pulse ? `${animal2.vitals.pulse.min}-${animal2.vitals.pulse.max} ${animal2.vitals.pulse.unit}` : 'adult' in animal2.vitals.pulse && animal2.vitals.pulse.adult ? `${animal2.vitals.pulse.adult.min}-${animal2.vitals.pulse.adult.max} ${animal2.vitals.pulse.adult.unit}` : 'N/A'}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                            <Wind className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Respiration</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal1.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {`${animal1.vitals.respiratory.min}-${animal1.vitals.respiratory.max} ${animal1.vitals.respiratory.unit}`}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal2.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {`${animal2.vitals.respiratory.min}-${animal2.vitals.respiratory.max} ${animal2.vitals.respiratory.unit}`}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                          <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
                            <Thermometer className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-slate-700 text-sm">Temperature</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal1.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {'min' in animal1.vitals.temperature ? `${animal1.vitals.temperature.min}-${animal1.vitals.temperature.max} ${animal1.vitals.temperature.unit}` : 'adult' in animal1.vitals.temperature && animal1.vitals.temperature.adult ? `${animal1.vitals.temperature.adult.min}-${animal1.vitals.temperature.adult.max} ${animal1.vitals.temperature.adult.unit}` : 'N/A'}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 mb-1">{animal2.name}</div>
                            <div className="font-mono text-sm text-slate-900 font-bold">
                              {'min' in animal2.vitals.temperature ? `${animal2.vitals.temperature.min}-${animal2.vitals.temperature.max} ${animal2.vitals.temperature.unit}` : 'adult' in animal2.vitals.temperature && animal2.vitals.temperature.adult ? `${animal2.vitals.temperature.adult.min}-${animal2.vitals.temperature.adult.max} ${animal2.vitals.temperature.adult.unit}` : 'N/A'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rest of the Content */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                    {/* Vertical Divider */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />

                    {[animal1, animal2].map((animal, i) => (
                      <div key={`rest-${animal.id}`} className="space-y-8">
                        {/* Abnormalities */}
                        <div className="space-y-4">
                          <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-amber-500 pl-3 text-amber-700">Prevalent Abnormalities</h4>
                          <ul className="grid gap-3">
                            {animal.abnormalities.map((ab, i) => {
                              const tag = getAbnormalityTag(ab);
                              const TagIcon = tag.icon;
                              
                              const visual = animal.abnormalityVisuals?.find(v => {
                                const vL = v.label.toLowerCase();
                                const aL = ab.toLowerCase();
                                if (vL.includes('colic') && aL.includes('feces')) return true;
                                if (vL.includes('recumbency') && aL.includes('recumbency')) return true;
                                if (vL.includes('ulcer') && aL.includes('ulcer')) return true;
                                if (vL.includes('anemia') && aL.includes('anaemia')) return true;
                                if (vL.includes('fleece') && aL.includes('separation')) return true;
                                if (vL.includes('hump') && aL.includes('hump')) return true;
                                if (vL.includes('lesion') && aL.includes('pad')) return true;
                                if (vL.includes('cloudiness') && aL.includes('eye')) return true;
                                if (vL.includes('aural') && aL.includes('ear')) return true;
                                if (vL.includes('gingival') && aL.includes('faeces')) return true;
                                if (vL.includes('exudate') && aL.includes('nasal')) return true;
                                if (vL.includes('mite') && aL.includes('mange')) return true;
                                if (vL.includes('abscess') && aL.includes('abscess')) return true;
                                if (vL.includes('comb') && aL.includes('comb')) return true;
                                if (vL.includes('plumage') && aL.includes('feather')) return true;
                                return vL.split(/[\s()\/]+/).filter(w => w.length > 3).some(w => aL.includes(w));
                              });
                              
                              return (
                                <li key={i} className="flex flex-col gap-2 p-4 rounded-xl border border-slate-200/60 bg-[#F9FAFB]/50 hover:border-slate-300 transition-colors">
                                  <div className="flex items-start gap-3">
                                    <div className={`w-6 h-6 shrink-0 rounded-full ${tag.color} shadow-sm flex items-center justify-center mt-0.5 relative group/icon cursor-help`}>
                                      <TagIcon className={`w-3.5 h-3.5 ${tag.iconColor}`} />
                                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-[10px] font-bold text-white bg-slate-800 rounded opacity-0 pointer-events-none group-hover/icon:opacity-100 transition-opacity z-10 scale-95 group-hover/icon:scale-100 shadow-sm">
                                        {tag.label}
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                                      </div>
                                    </div>
                                    <div className="flex flex-col gap-1.5 flex-1">
                                      <span className="text-sm font-medium leading-relaxed text-slate-800">{ab}</span>
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className={`text-[9px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded border ${tag.color}`}>
                                          {tag.label}
                                        </span>
                                        {(ab.toLowerCase().includes('severe') || tag.label === 'Cardiovascular / Systemic' || tag.label === 'Neurological / General' || ab.toLowerCase().includes('shock') || ab.toLowerCase().includes('distress')) && (
                                          <span className="text-[9px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded border bg-red-50 border-red-200 text-red-600 flex items-center gap-1">
                                            <AlertCircle className="w-2.5 h-2.5" /> Critical Sign
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {visual && (
                                    <div className="ml-9 mt-2 group relative rounded-xl overflow-hidden h-36 max-w-[240px] border border-slate-200 shadow-sm bg-slate-50">
                                      <img 
                                        src={visual.imageUrl} 
                                        alt={visual.label} 
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 saturate-[0.85] contrast-[0.95]" 
                                        referrerPolicy="no-referrer"
                                        loading="lazy"
                                        decoding="async"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                                      <div className="absolute bottom-2 left-2 right-2 text-white transform transition-transform duration-500 group-hover:-translate-y-1 z-10">
                                        <div className="text-[10px] font-bold leading-tight group-hover:text-pink-200 transition-colors drop-shadow-md">{visual.label}</div>
                                      </div>
                                    </div>
                                  )}
                                </li>
                              )
                            })}
                          </ul>
                        </div>

                        {/* Description */}
                        <div className="space-y-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/60">
                          <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-indigo-500 pl-3 text-indigo-700">Clinical Focus</h4>
                          <p className="text-slate-600 text-sm leading-relaxed">{animal.scientificDetails}</p>
                        </div>

                        <AIInsights animal={animal} />

                        {/* Diagnostic Images */}
                        {animal.diagnosticImages && animal.diagnosticImages.length > 0 && (
                          <div className="space-y-6 mt-8 pt-6 border-t border-slate-200/60">
                            {animal.diagnosticImages.map((categoryGroup, idx) => (
                              <div key={idx} className="space-y-4">
                                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-indigo-500 pl-3 text-indigo-600">
                                  {categoryGroup.category}
                                </h4>
                                <div className="flex flex-col gap-4">
                                  {categoryGroup.images.map((visual, vIdx) => (
                                    <div key={vIdx} className="relative aspect-[4/3] rounded-2xl group border border-indigo-100 shadow-sm overflow-hidden bg-slate-50 w-full max-w-[280px]">
                                      <img 
                                        src={visual.imageUrl} 
                                        alt={visual.label}
                                        className="absolute inset-0 w-full h-full object-cover saturate-[0.85] contrast-[0.95]"
                                        referrerPolicy="no-referrer"
                                        loading="lazy"
                                        decoding="async"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                                      {visual.hotspots && visual.hotspots.map((hotspot, hIdx) => (
                                        <div 
                                          key={hIdx} 
                                          className="absolute group/hotspot transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto cursor-help"
                                          style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                                        >
                                          <button className="w-4 h-4 rounded-full bg-white/90 shadow-[0_0_10px_rgba(0,0,0,0.3)] border-2 border-indigo-500 animate-[pulse_2s_ease-in-out_infinite] group-hover/hotspot:animate-none flex items-center justify-center cursor-pointer transition-transform group-hover/hotspot:scale-110">
                                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                                          </button>
                                          <div className="absolute opacity-0 scale-95 pointer-events-none group-hover/hotspot:opacity-100 group-hover/hotspot:scale-100 transition-all duration-200 z-30 bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-slate-800 rounded shadow-xl border border-slate-700 p-2 origin-bottom">
                                            <p className="text-[10px] font-bold text-white mb-0.5">{hotspot.label}</p>
                                            <p className="text-[9px] text-slate-300 leading-relaxed">{hotspot.description}</p>
                                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 transform rotate-45" />
                                          </div>
                                        </div>
                                      ))}

                                      <div className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none z-10">
                                        <span className="text-white text-xs font-bold tracking-tight leading-tight drop-shadow-md">{visual.label}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
