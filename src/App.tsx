import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AIInsights } from './components/AIInsights';
import { 
  Activity, 
  Wind, 
  HeartPulse, 
  Thermometer, 
  ChevronRight, 
  Info, 
  AlertCircle,
  Globe,
  Database,
  Search,
  Bird,
  Cat,
  Dog,
  Rabbit,
  Stethoscope,
  ZoomIn,
  ZoomOut,
  Maximize,
  Scale,
  CheckCircle2,
  X,
  Droplet,
  Bone,
  Eye,
  Layers,
  Brain,
  Star,
  WifiOff,
  Sun,
  Moon
} from 'lucide-react';

import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { animalData } from './data';
import { AnimalHealthData } from './types';
import { cn } from './lib/utils';
import VitalsCharts from './components/VitalsCharts';
import Quiz from './components/Quiz';

import ExecutiveBrief from './components/ExecutiveBrief';
import ComparisonModal from './components/ComparisonModal';

// Fallback icons for missing ones
const SpeciesIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name.toLowerCase()) {
    case 'dog': return <Dog className={className} />;
    case 'cat': return <Cat className={className} />;
    case 'rabbit': return <Rabbit className={className} />;
    case 'poultry': return <Bird className={className} />;
    default: return <Database className={className} />;
  }
};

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

export default function App() {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalHealthData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'brief' | 'overview' | 'reference' | 'analytics' | 'assessment'>('brief');
  const [compareMode, setCompareMode] = useState(false);
  const [compareSelection, setCompareSelection] = useState<AnimalHealthData[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [viewOfflineGuide, setViewOfflineGuide] = useState(false);
  const [offlineData, setOfflineData] = useState<any[]>([]);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('animalFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('animalFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Save critical minimalist data to localStorage for field use
    const fieldGuideData = animalData.map(a => ({
      id: a.id,
      name: a.name,
      vitals: a.vitals,
      abnormalities: a.abnormalities
    }));
    localStorage.setItem('vet-field-guide', JSON.stringify(fieldGuideData));

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleFavorite = (e: React.MouseEvent, animalId: string) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(animalId) ? prev.filter(id => id !== animalId) : [...prev, animalId]
    );
  };

  const categories = Array.from(new Set(animalData.map(a => a.category)));

  const filteredAnimals = animalData.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Favorites' 
      ? favorites.includes(a.id)
      : categoryFilter === 'Visual Anomalies'
        ? a.diagnosticImages?.some(group => group.category.includes('Visual'))
        : categoryFilter 
          ? a.category === categoryFilter 
          : true;
    return matchesSearch && matchesCategory;
  });

  const toggleCompareSelection = (animal: AnimalHealthData) => {
    setCompareSelection(prev => {
      const isSelected = prev.find(a => a.id === animal.id);
      if (isSelected) {
        return prev.filter(a => a.id !== animal.id);
      } else if (prev.length < 2) {
        return [...prev, animal];
      }
      return prev;
    });
  };

  return (
    <div id="dashboard-root" className="min-h-screen bg-[#F5F5F4] dark:bg-slate-950 text-[#1A1A1A] dark:text-slate-100 font-sans selection:bg-[#E4E3E0] selection:text-[#1A1A1A] pb-20 transition-colors duration-300">
      <AnimatePresence>
        {isOffline && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-amber-500 text-white overflow-hidden origin-top"
          >
            <div className="px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-50">
              <div className="flex items-center gap-3">
                <WifiOff className="w-5 h-5 shrink-0" />
                <div className="text-sm font-bold tracking-wide">
                  Offline Mode Detected: Using cached PWA Service Worker.
                </div>
              </div>
              <button 
                onClick={() => {
                  const data = localStorage.getItem('vet-field-guide');
                  if (data) setOfflineData(JSON.parse(data));
                  setViewOfflineGuide(true);
                }}
                className="whitespace-nowrap px-4 py-1.5 bg-white text-amber-600 rounded-full text-xs font-black uppercase tracking-widest hover:bg-amber-50 transition-colors shadow-sm"
              >
                Open Text-Only Field Guide
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Header */}
      <header id="main-header" className="relative px-6 py-12 md:px-12 md:py-24 border-b border-[#1A1A1A]/10 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=2688" 
                    alt="Veterinary Clinic Background" 
                    className="w-full h-full object-cover saturate-[0.85] contrast-[0.95]"
                    loading="lazy"
                    decoding="async"
                  />
          <div className="absolute inset-0 bg-white/80 md:bg-gradient-to-r md:from-white md:via-white/90 md:to-transparent backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 relative">
            <div className="absolute -top-12 left-0 sm:static sm:-top-auto mb-4 flex items-center">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-amber-400 shadow-sm hover:shadow-md transition-all relative z-50 overflow-hidden group"
                aria-label="Toggle dark mode"
              >
                <div className="relative w-full h-full">
                  <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${isDarkMode ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
                    <Moon className="w-5 h-5 fill-current" />
                  </span>
                  <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${isDarkMode ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'}`}>
                    <Sun className="w-5 h-5" />
                  </span>
                </div>
              </button>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase opacity-50 dark:text-slate-300">
              <Globe className="w-3 h-3" />
              Veterinary Standards Research 2026
            </div>
            <h1 id="main-title" className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.85] text-[#1A1A1A] drop-shadow-sm">
              VET<span className="text-[#6B7280]">VITAL</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#4B5563] max-w-2xl font-medium tracking-tight">
              A comprehensive clinical reference for global animal health standards and soundness diagnostics.
            </p>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#1A1A1A] transition-colors" />
            <input 
              type="text" 
              placeholder="Search Species..."
              className="w-full md:w-80 h-14 pl-12 pr-6 rounded-full border border-[#D1D5DB] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] transition-all bg-[#F9FAFB] shadow-inner"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if(e.target.value && activeTab !== 'reference') {
                  setActiveTab('reference'); // auto-switch to reference tab on search
                }
              }}
            />
          </div>
        </div>
      </header>

      {isOffline && (
        <div className="max-w-7xl mx-auto px-6 mt-8 mb-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Database className="w-32 h-32" />
            </div>
            <div className="flex flex-col sm:flex-row flex-start gap-5 relative z-10">
              <div className="bg-amber-100 p-3 rounded-full shrink-0 self-start">
                <Database className="w-6 h-6 text-amber-600" />
              </div>
              <div className="space-y-4 max-w-3xl">
                <div>
                  <h3 className="text-xl font-bold text-amber-900 tracking-tight">Offline Field Guide Available</h3>
                  <p className="text-amber-800 text-sm leading-relaxed mt-1">
                    Network connectivity is currently lost. To ensure you have access to critical information in the field, we've loaded a text-only, fast-access guide straight from your device's memory.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="bg-white/60 p-4 rounded-xl border border-amber-200/50">
                    <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2 border-b border-amber-200 pb-2">Includes</div>
                    <ul className="space-y-1 text-sm text-amber-800 font-medium">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Critical Vitals (Temp, Pulse, Resp)</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Key Abnormalities</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400" /> All Species Data</li>
                    </ul>
                  </div>
                  <div className="flex items-start">
                    <button 
                      onClick={() => {
                        const data = localStorage.getItem('vet-field-guide');
                        if (data) setOfflineData(JSON.parse(data));
                        setViewOfflineGuide(true);
                      }}
                      className="w-full sm:w-auto mt-2 inline-flex items-center justify-center gap-2 bg-amber-500 text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-amber-600 transition-all shadow-sm hover:shadow active:scale-95"
                    >
                      <Layers className="w-5 h-5" />
                      Access Field Guide
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-[#1A1A1A]/10 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center overflow-x-auto no-scrollbar">
          {[
            { id: 'brief', label: 'Executive Brief' },
            { id: 'overview', label: 'Overview' },
            { id: 'reference', label: 'Clinical Reference' },
            { id: 'analytics', label: 'Vitals Analytics' },
            { id: 'assessment', label: 'Knowledge Assessment' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "whitespace-nowrap px-6 py-5 text-sm font-bold tracking-widest uppercase transition-all border-b-2 border-transparent",
                activeTab === tab.id 
                  ? "border-[#1A1A1A] text-[#1A1A1A] dark:border-amber-400 dark:text-amber-400" 
                  : "text-[#6B7280] dark:text-slate-400 hover:text-[#1A1A1A] dark:hover:text-slate-200 hover:bg-[#F9FAFB] dark:hover:bg-slate-800/50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'brief' && (
            <ExecutiveBrief key="brief" />
          )}
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {/* Core Themes / Findings */}
              <section id="findings" className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-8 bg-white border border-[#1A1A1A]/5 rounded-3xl space-y-4 shadow-sm relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 w-12 h-12 bg-[#EFF6FF] rounded-2xl flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-[#3B82F6]" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold tracking-tight">Clinical Foundation</h3>
                    <p className="text-[#6B7280] leading-relaxed mt-2">
                      Health is defined as maximal physiological performance achieved through the synergy of all systemic functions.
                    </p>
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="p-8 bg-[#1A1A1A] text-white rounded-3xl space-y-4 shadow-xl overflow-hidden relative"
                >
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <Activity className="w-48 h-48" />
                  </div>
                  <div className="relative z-10 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold tracking-tight">Soundness Triangle</h3>
                    <p className="text-[#9CA3AF] leading-relaxed mt-2">
                      The balance between <strong>Alertness</strong>, <strong>Conformation</strong>, and <strong>Vital Constants</strong> determines clinical soundness.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="p-8 bg-white border border-[#1A1A1A]/5 rounded-3xl space-y-4 shadow-sm overflow-hidden relative group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1628009368231-7bb7cbcb8122?auto=format&fit=crop&q=80&w=400" 
                    alt="Veterinary Examination" 
                    className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-700 saturate-[0.85] contrast-[0.95]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="relative z-10 w-12 h-12 bg-[#FEF2F2] rounded-2xl flex items-center justify-center shadow-inner">
                    <AlertCircle className="w-6 h-6 text-[#EF4444]" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold tracking-tight">Red Flag Indicators</h3>
                    <p className="text-[#6B7280] leading-relaxed mt-2">
                      Abnormal nasal discharges and mucous membrane discolorations serve as primary cross-species warning signals.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="p-8 bg-white border border-[#1A1A1A]/5 rounded-3xl space-y-4 shadow-sm relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 w-12 h-12 bg-[#F0FDF4] rounded-2xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-[#16A34A]" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold tracking-tight">Global Welfare</h3>
                    <p className="text-[#6B7280] leading-relaxed mt-2">
                      Standardizing soundness metrics across borders ensures consistent quality in international trade and animal ethics.
                    </p>
                  </div>
                </motion.div>
              </section>

              {/* Global Veterinary Training Video */}
              <section id="training-video" className="py-12 border-t border-[#1A1A1A]/10 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-1 bg-[#1A1A1A]"></div>
                  <h2 className="text-4xl font-bold tracking-tighter uppercase italic">Examination Techniques</h2>
                </div>
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1 w-full bg-black rounded-3xl aspect-video overflow-hidden shadow-2xl relative group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/5a22W8LpSxE" 
                      title="Veterinary Clinical Examination" 
                      frameBorder="0" 
                      className="relative z-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="md:w-1/3 flex flex-col justify-center space-y-6">
                    <div className="bg-[#FEF2F2] text-[#EF4444] px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase inline-flex self-start items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
                      Featured Resource
                    </div>
                    <h3 className="text-3xl font-bold tracking-tight leading-tight">Mastering Cross-Species Soundness</h3>
                    <p className="text-[#6B7280] leading-relaxed text-lg">
                      Watch renowned international veterinary practitioners demonstrate essential diagnostic steps for evaluating clinical soundness in farm variables and domestic pets. These videos showcase practical palpation, visual inspections, and auscultatory techniques.
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'reference' && (
            <motion.div 
              key="reference"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 min-h-[500px]"
            >
              <div className="flex flex-col space-y-6 border-b border-slate-200 pb-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-slate-900">SPECIES DIRECTORY</h2>
                      <div className="text-[10px] font-bold tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-100 uppercase px-3 py-1 rounded-full">{filteredAnimals.length} Entities Found</div>
                    </div>
                    <p className="text-slate-500 font-medium">Select an animal to view detailed clinical standards, or compare side-by-side.</p>
                  </div>
                  <button
                    onClick={() => {
                      setCompareMode(!compareMode);
                      if (compareMode) setCompareSelection([]);
                    }}
                    className={cn(
                      "flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-sm shrink-0",
                      compareMode ? "bg-indigo-600 text-white shadow-indigo-200" : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:text-indigo-700"
                    )}
                  >
                    <Scale className="w-4 h-4" />
                    {compareMode ? 'Exit Compare Mode' : 'Compare Species'}
                  </button>
                </div>

                {/* Category Filters */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                  <button
                    onClick={() => setCategoryFilter(null)}
                    className={cn(
                      "whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-colors border",
                      categoryFilter === null 
                        ? "bg-slate-800 text-white border-slate-800" 
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    All Types
                  </button>
                  <button
                    onClick={() => setCategoryFilter('Favorites')}
                    className={cn(
                      "whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-colors border flex items-center gap-1.5",
                      categoryFilter === 'Favorites' 
                        ? "bg-amber-50 border-amber-200 text-amber-700" 
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    <Star className={cn("w-3.5 h-3.5", categoryFilter === 'Favorites' ? "fill-amber-500 text-amber-500" : "text-amber-500")} />
                    Favorites
                  </button>
                  <button
                    onClick={() => setCategoryFilter('Visual Anomalies')}
                    className={cn(
                      "whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-colors border flex items-center gap-1.5",
                      categoryFilter === 'Visual Anomalies'
                        ? "bg-rose-50 border-rose-200 text-rose-700" 
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    <Eye className={cn("w-3.5 h-3.5", categoryFilter === 'Visual Anomalies' ? "text-rose-500" : "text-slate-400")} />
                    Visual Anomalies
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={cn(
                        "whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-colors border",
                        categoryFilter === cat 
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/40 dark:border-indigo-700 dark:text-indigo-300" 
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              
              {filteredAnimals.length === 0 ? (
                <div className="py-24 text-center space-y-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900/50 rounded-full mx-auto flex items-center justify-center border border-slate-100 dark:border-slate-700">
                    <Search className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">No species found</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">No results match your current search and filters.</p>
                  </div>
                  <button 
                    onClick={() => { setSearchTerm(''); setCategoryFilter(null); }}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold tracking-wide rounded-full hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredAnimals.map((animal, idx) => {
                    const isSelectedForCompare = compareSelection.find(a => a.id === animal.id);
                    return (
                    <motion.div
                      id={`card-${animal.id}`}
                      key={animal.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => compareMode ? toggleCompareSelection(animal) : setSelectedAnimal(animal)}
                      className={cn(
                        "group flex flex-col bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[1.5rem] hover:border-indigo-300 dark:hover:border-indigo-500 shadow-sm hover:shadow-xl transition-all text-left relative overflow-hidden h-[360px] cursor-pointer",
                        compareMode && isSelectedForCompare && "ring-4 ring-indigo-500 dark:ring-indigo-400 border-indigo-500 dark:border-indigo-400 shadow-indigo-100 dark:shadow-indigo-900/20"
                      )}
                    >
                      <div className="relative w-full h-44 overflow-hidden bg-slate-100 shrink-0">
                        {compareMode && isSelectedForCompare && (
                          <div className="absolute inset-0 bg-indigo-500/20 dark:bg-indigo-500/30 z-10 pointer-events-none transition-opacity" />
                        )}
                        {compareMode && isSelectedForCompare && (
                          <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none z-20 overflow-hidden">
                            <div className="absolute top-0 right-0 w-0 h-0 border-t-[80px] border-l-[80px] border-t-indigo-600 dark:border-t-indigo-500 border-l-transparent shadow-lg text-white">
                            </div>
                            <CheckCircle2 className="absolute top-3 right-3 w-6 h-6 text-white drop-shadow-md" />
                          </div>
                        )}
                        <img 
                          src={animal.imageUrl} 
                          alt={animal.name}
                          className={cn(
                            "absolute inset-0 w-full h-full object-cover transition-transform duration-700 saturate-[0.85] contrast-[0.95]",
                            (compareMode && isSelectedForCompare) ? "scale-105" : "group-hover:scale-105"
                          )}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        
                        <div className="absolute top-3 right-3 z-10">
                          <button
                            onClick={(e) => toggleFavorite(e, animal.id)}
                            className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-amber-500 transition-all shadow-sm"
                          >
                            <Star className={cn("w-4 h-4", favorites.includes(animal.id) ? "fill-amber-400 text-amber-500" : "")} />
                          </button>
                        </div>
                        
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end transition-transform duration-300 group-hover:-translate-y-8 z-20">
                          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-white/20 backdrop-blur-md rounded-full border border-white/20">
                            {animal.category}
                          </div>
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-sm shrink-0",
                            (compareMode && isSelectedForCompare) ? "bg-indigo-600 dark:bg-indigo-500 border-indigo-500 scale-110" : ""
                          )}>
                             <SpeciesIcon name={animal.name} className="w-5 h-5 text-white drop-shadow-sm" />
                          </div>
                        </div>

                        {/* Scientific Name Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-slate-900/70 backdrop-blur-sm py-2 px-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 border-t border-white/10 flex items-center justify-center">
                          <span className="text-white/90 text-xs font-serif italic tracking-wider">{animal.scientificName}</span>
                        </div>
                      </div>
                      
                      <div className="p-6 flex-1 flex flex-col justify-between bg-white dark:bg-slate-800 relative z-10">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-amber-400 transition-colors">{animal.name}</h3>
                          </div>
                          <div className="text-sm font-medium italic text-slate-500 dark:text-slate-400 line-clamp-1">{animal.scientificName || 'Scientific name pending'}</div>
                        </div>
                        
                        <div className="mt-4 flex items-center justify-between text-sm">
                          <div className="flex -space-x-2">
                            <div className="relative group/tooltip">
                              <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/40 border-2 border-white dark:border-slate-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 hover:z-10 hover:scale-110 transition-transform"><HeartPulse className="w-3.5 h-3.5" /></div>
                              <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 dark:bg-slate-700 text-white text-[10px] font-bold tracking-wide rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 shadow-sm">
                                Heart Rate (Beats per minute)
                              </div>
                            </div>
                            <div className="relative group/tooltip">
                              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/40 border-2 border-white dark:border-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:z-10 hover:scale-110 transition-transform"><Wind className="w-3.5 h-3.5" /></div>
                              <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 dark:bg-slate-700 text-white text-[10px] font-bold tracking-wide rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 shadow-sm">
                                Respiration (Breaths per minute)
                              </div>
                            </div>
                            <div className="relative group/tooltip">
                              <div className="w-8 h-8 rounded-full bg-rose-50 dark:bg-rose-900/40 border-2 border-white dark:border-slate-800 flex items-center justify-center text-rose-600 dark:text-rose-400 hover:z-10 hover:scale-110 transition-transform"><Thermometer className="w-3.5 h-3.5" /></div>
                              <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 dark:bg-slate-700 text-white text-[10px] font-bold tracking-wide rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50 shadow-sm">
                                Core Body Temperature
                              </div>
                            </div>
                          </div>
                          {!compareMode && (
                             <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-400 dark:text-slate-300 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-all font-semibold translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0">
                               <ChevronRight className="w-4 h-4" />
                             </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )})}
                </div>
              )}
            </motion.div>
          )}

          <AnimatePresence>
            {compareMode && (
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-6"
              >
                <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-200 p-3 flex flex-col sm:flex-row items-center justify-between gap-4 py-3 px-6">
                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-sm font-bold tracking-widest uppercase text-slate-500 hidden sm:inline-block">Compare:</span>
                    <div className="flex gap-2 items-center text-sm font-semibold text-slate-800">
                      {compareSelection.length > 0 ? (
                        <>
                          <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full flex items-center gap-2">
                            {compareSelection[0].name}
                            <button onClick={() => toggleCompareSelection(compareSelection[0])} className="hover:text-indigo-900"><X className="w-3 h-3" /></button>
                          </span>
                          {compareSelection.length > 1 ? (
                            <>
                              <span className="text-slate-300 font-mono italic">vs</span>
                              <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full flex items-center gap-2">
                                {compareSelection[1].name}
                                <button onClick={() => toggleCompareSelection(compareSelection[1])} className="hover:text-indigo-900"><X className="w-3 h-3" /></button>
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="text-slate-300 font-mono italic">vs</span>
                              <span className="text-indigo-400 italic">Select a 2nd species...</span>
                            </>
                          )}
                        </>
                      ) : (
                        <span className="text-slate-400 italic">Select 2 species to compare...</span>
                      )}
                    </div>
                  </div>
                  <button
                    disabled={compareSelection.length !== 2}
                    onClick={() => setShowComparison(true)}
                    className="whitespace-nowrap px-6 py-3 bg-[#1A1A1A] text-white rounded-full font-bold tracking-widest uppercase text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black transition-colors"
                  >
                    View Comparison
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeTab === 'analytics' && (
            <motion.div 
              key="analytics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-1 bg-[#1A1A1A]"></div>
                <h2 className="text-4xl font-bold tracking-tighter uppercase italic">Vitals Diagnostics</h2>
              </div>
              <p className="text-[#6B7280] max-w-2xl text-lg">
                Interactive visualization of vital signs across different domestic and farm species. Use the tabs below to switch between respiratory rate, pulse, and temperature measurements.
              </p>
              <VitalsCharts />
            </motion.div>
          )}

          {activeTab === 'assessment' && (
            <motion.div 
              key="assessment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8 text-center space-y-3">
                <h2 className="text-4xl font-bold tracking-tighter">Clinical Knowledge Assessment</h2>
                <p className="text-[#6B7280] max-w-2xl mx-auto text-lg">
                  Test your understanding of veterinary clinical examinations, vital ranges, and morphological abnormalities across different species.
                </p>
              </div>
              <Quiz />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <ComparisonModal 
        isOpen={showComparison} 
        onClose={() => setShowComparison(false)} 
        selection={compareSelection} 
      />

      {/* Offline Field Guide Modal (From LocalStorage) */}
      <AnimatePresence>
        {viewOfflineGuide && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewOfflineGuide(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 sm:p-8 bg-amber-500 text-white flex justify-between items-center shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    <h2 className="text-2xl font-black tracking-tight">Offline Field Guide</h2>
                  </div>
                  <p className="text-amber-100 font-medium text-sm">Loaded purely from device Local Storage.</p>
                </div>
                <button 
                  onClick={() => setViewOfflineGuide(false)}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto bg-slate-50 flex-1 space-y-6">
                {offlineData.map((animal: any) => (
                  <div key={animal.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="text-xl font-black text-slate-800 border-b border-slate-100 pb-2">{animal.name}</h3>
                    
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-slate-50 p-2 text-center rounded-lg border border-slate-100">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Resp</div>
                        <div className="font-mono font-bold text-slate-700">{animal.vitals.respiratory.min}-{animal.vitals.respiratory.max}</div>
                      </div>
                      <div className="bg-slate-50 p-2 text-center rounded-lg border border-slate-100">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Pulse</div>
                        <div className="font-mono font-bold text-slate-700">
                          {animal.vitals.pulse.min ? `${animal.vitals.pulse.min}-${animal.vitals.pulse.max}` : 'Var'}
                        </div>
                      </div>
                      <div className="bg-slate-50 p-2 text-center rounded-lg border border-slate-100">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Temp</div>
                        <div className="font-mono font-bold text-slate-700">
                          {animal.vitals.temperature.min ? `${animal.vitals.temperature.min}-${animal.vitals.temperature.max}` : 'Var'}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-rose-600 uppercase tracking-widest pl-2 border-l-2 border-rose-500">Key Abnormalities</div>
                      <ul className="space-y-1">
                        {animal.abnormalities.map((ab: string, i: number) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="text-rose-400 mt-1">•</span>
                            <span>{ab}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Slide-over Detail Panel */}
      <AnimatePresence>
        {selectedAnimal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setSelectedAnimal(null)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-white z-50 shadow-2xl overflow-y-auto"
            >
              <div id="detail-panel" className="p-12 space-y-12">
                <button 
                  onClick={() => setSelectedAnimal(null)}
                  className="p-2 hover:bg-[#F3F4F6] rounded-full transition-colors mb-4"
                >
                  <ChevronRight className="w-6 h-6 rotate-180" />
                </button>

                <div className="relative w-full h-64 rounded-3xl overflow-hidden mb-8">
                  <img 
                    src={selectedAnimal.imageUrl} 
                    alt={selectedAnimal.name} 
                    className="w-full h-full object-cover saturate-[0.85] contrast-[0.95]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="text-sm font-mono tracking-widest opacity-80 uppercase">{selectedAnimal.category} Category</div>
                    <h2 className="text-5xl font-bold tracking-tighter leading-none">{selectedAnimal.name}</h2>
                    <div className="text-sm opacity-80 italic mt-1">{selectedAnimal.scientificName || ''}</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="px-4 py-2 border border-[#1A1A1A] rounded-full text-xs font-bold uppercase tracking-widest">Soundness Check</div>
                  <div className="px-4 py-2 bg-[#F3F4F6] rounded-full text-xs font-bold uppercase tracking-widest">Clinical Standard</div>
                </div>

                <div className="text-[#4B5563] leading-relaxed">
                  {selectedAnimal.scientificDetails}
                </div>

                <AIInsights animal={selectedAnimal} />

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2 relative group cursor-help">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-[10px] font-bold text-white bg-slate-800 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-10 scale-95 group-hover:scale-100 shadow-sm">
                      Breaths per minute (at rest)
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                    </div>
                    <Wind className="w-5 h-5 text-[#4B5563]" />
                    <div className="text-[10px] font-mono uppercase opacity-50">Respiratory</div>
                    <div className="text-xl font-bold font-mono">
                      {selectedAnimal.vitals.respiratory.min}-{selectedAnimal.vitals.respiratory.max}
                    </div>
                  </div>
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2 relative group cursor-help">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-[10px] font-bold text-white bg-slate-800 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-10 scale-95 group-hover:scale-100 shadow-sm">
                      Beats per minute (at rest)
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                    </div>
                    <HeartPulse className="w-5 h-5 text-[#4B5563]" />
                    <div className="text-[10px] font-mono uppercase opacity-50">Pulse</div>
                    <div className="text-xl font-bold font-mono">
                      {"min" in selectedAnimal.vitals.pulse 
                        ? `${selectedAnimal.vitals.pulse.min}-${selectedAnimal.vitals.pulse.max}`
                        : "Detailed"}
                    </div>
                  </div>
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2 relative group cursor-help">
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-[10px] font-bold text-white bg-slate-800 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-10 scale-95 group-hover:scale-100 shadow-sm">
                      Normal body temperature (Celsius)
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
                    </div>
                    <Thermometer className="w-5 h-5 text-[#4B5563]" />
                    <div className="text-[10px] font-mono uppercase opacity-50">Temp</div>
                    <div className="text-xl font-bold font-mono">
                      {"min" in selectedAnimal.vitals.temperature
                        ? `${selectedAnimal.vitals.temperature.min}-${selectedAnimal.vitals.temperature.max}`
                        : "Detailed"}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-[#1A1A1A] pl-3">General Indicators</h4>
                    <ul className="grid gap-3">
                      {selectedAnimal.generalSigns.map((sign, i) => (
                        <li key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[#D1D5DB]/30 bg-[#F9FAFB]/50">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                          <span className="text-[#4B5563] text-sm leading-relaxed">{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-[#EF4444] pl-3 text-[#EF4444]">Abnormalities / Red Flags</h4>
                    
                    <ul className="grid gap-3">
                      {selectedAnimal.abnormalities.map((ab, i) => {
                        const tag = getAbnormalityTag(ab);
                        const TagIcon = tag.icon;
                        return (
                        <li key={i} className="flex flex-col gap-2 p-4 rounded-xl border border-slate-200/60 bg-[#F9FAFB]/50">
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
                        </li>
                        )
                      })}
                    </ul>
                  </div>

                  <AIInsights animal={selectedAnimal} />

                  {selectedAnimal.abnormalityVisuals && selectedAnimal.abnormalityVisuals.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-pink-500 pl-3 text-pink-600">Visual Anomalies</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedAnimal.abnormalityVisuals.map((visual, i) => (
                          <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-slate-200 shadow-sm bg-[#F3F4F6]">
                            <img 
                              src={visual.imageUrl} 
                              alt={visual.label} 
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 saturate-[0.85] contrast-[0.95]" 
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-4 left-4 right-4 text-white transform transition-transform duration-500 group-hover:-translate-y-1 z-10">
                              <div className="text-sm font-bold leading-tight drop-shadow-md group-hover:text-pink-200 transition-colors">{visual.label}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedAnimal.diagnosticImages && selectedAnimal.diagnosticImages.length > 0 && (
                    <div className="space-y-8 mt-8 pt-8 border-t border-[#1A1A1A]/10">
                      {selectedAnimal.diagnosticImages.map((categoryGroup, idx) => (
                        <div key={idx} className="space-y-4">
                          <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-indigo-500 pl-3 text-indigo-600">
                            {categoryGroup.category}
                          </h4>
                          <div className="grid grid-cols-2 gap-4">
                            {categoryGroup.images.map((visual, vIdx) => (
                              <div key={vIdx} className="relative aspect-[4/3] rounded-2xl group border border-indigo-100 shadow-sm overflow-hidden bg-slate-50">
                                <TransformWrapper initialScale={1} centerOnInit>
                                  {({ zoomIn, zoomOut, resetTransform }) => (
                                    <>
                                      <div className="absolute top-2 right-2 z-50 flex flex-col sm:flex-row gap-1 bg-white/90 p-1 rounded-lg shadow-sm backdrop-blur-sm pointer-events-auto opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                        <button onClick={() => zoomIn()} className="p-1.5 hover:bg-slate-100 rounded text-slate-700 transition-colors" title="Zoom In" aria-label="Zoom In">
                                          <ZoomIn className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => zoomOut()} className="p-1.5 hover:bg-slate-100 rounded text-slate-700 transition-colors" title="Zoom Out" aria-label="Zoom Out">
                                          <ZoomOut className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => resetTransform()} className="p-1.5 hover:bg-slate-100 rounded text-slate-700 transition-colors" title="Reset Zoom" aria-label="Reset Zoom">
                                          <Maximize className="w-4 h-4" />
                                        </button>
                                      </div>
                                      
                                      <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
                                        <div className="relative w-full h-full">
                                          <img 
                                            src={visual.imageUrl} 
                                            alt={visual.label}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 saturate-[0.85] contrast-[0.95]"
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
                                              <button className="w-5 h-5 rounded-full bg-white/90 shadow-[0_0_10px_rgba(0,0,0,0.3)] border-2 border-indigo-500 animate-[pulse_2s_ease-in-out_infinite] group-hover/hotspot:animate-none flex items-center justify-center cursor-pointer transition-transform group-hover/hotspot:scale-110">
                                                <div className="w-2 h-2 rounded-full bg-indigo-600" />
                                              </button>
                                              <div className="absolute opacity-0 scale-95 pointer-events-none group-hover/hotspot:opacity-100 group-hover/hotspot:scale-100 group-hover/hotspot:pointer-events-auto transition-all duration-200 z-30 bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-white rounded-lg shadow-xl border border-slate-200 p-3 origin-bottom">
                                                <p className="text-xs font-bold text-slate-800 mb-1">{hotspot.label}</p>
                                                <p className="text-[10px] text-slate-600 leading-relaxed">{hotspot.description}</p>
                                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-slate-200 transform rotate-45" />
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </TransformComponent>

                                      <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-1 pointer-events-none z-10">
                                        <span className="text-white text-sm font-bold tracking-tight leading-tight drop-shadow-md">{visual.label}</span>
                                      </div>
                                    </>
                                  )}
                                </TransformWrapper>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedAnimal.examinationMethods && selectedAnimal.examinationMethods.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold border-l-4 border-[#3B82F6] pl-3 text-[#3B82F6]">Examination Methodology</h4>
                      <div className="p-6 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] space-y-4 text-sm text-[#1E40AF]">
                        {selectedAnimal.examinationMethods.map((method, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                            <p>{method}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedAnimal.searchQuery && (
                    <div className="mt-8 pt-8 border-t border-[#1A1A1A]/10">
                      <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold mb-4">Clinical Resources</h4>
                      <a 
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedAnimal.searchQuery)}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between p-4 bg-[#F9FAFB] hover:bg-[#1A1A1A] hover:text-white transition-all rounded-2xl border border-[#D1D5DB]/30"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                          </div>
                          <div>
                            <div className="font-bold">Search Clinical Videos</div>
                            <div className="text-xs opacity-60">Find real examination footage on YouTube</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 opacity-40 group-hover:opacity-100" />
                      </a>
                    </div>
                  )}
                </div>

                {selectedAnimal.mucousMembrane && (
                  <div className="p-8 bg-[#1A1A1A] text-white rounded-3xl space-y-3">
                    <h4 className="text-[10px] font-mono tracking-widest uppercase text-white/50">Diagnostic Membrane Standard</h4>
                    <p className="text-xl italic font-serif leading-relaxed">
                      "{selectedAnimal.mucousMembrane}"
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-20 px-6 md:px-12 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <div className="text-4xl font-bold tracking-tighter">VETVITAL</div>
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-[#1A1A1A] transition-all cursor-pointer">
                <Globe className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-[#1A1A1A] transition-all cursor-pointer">
                <Info className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-20">
            <div className="space-y-6">
              <div className="text-[10px] font-mono tracking-widest uppercase text-white/40">Conference Contact</div>
              <div className="space-y-2 text-sm font-medium">
                <div>Global Vet Summit 2026</div>
                <div className="text-white/60 underline underline-offset-4">info@vetsummit.org</div>
              </div>
            </div>
            <div className="space-y-6 text-right">
              <div className="text-[10px] font-mono tracking-widest uppercase text-white/40">Diagnostic Source</div>
              <div className="space-y-2 text-sm font-medium">
                <div>Animal Behaviour Research (251)</div>
                <div className="text-white/60 italic">Examination of Soundness</div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/10 text-[10px] font-mono tracking-[0.2em] uppercase text-white/20">
          © 2026 VetVital Clinical Systems. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
