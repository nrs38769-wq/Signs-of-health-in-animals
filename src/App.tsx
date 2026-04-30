import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  Maximize
} from 'lucide-react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { animalData } from './data';
import { AnimalHealthData } from './types';
import { cn } from './lib/utils';
import VitalsCharts from './components/VitalsCharts';
import Quiz from './components/Quiz';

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

export default function App() {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalHealthData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'reference' | 'analytics' | 'assessment'>('overview');

  const filteredAnimals = animalData.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="dashboard-root" className="min-h-screen bg-[#F5F5F4] text-[#1A1A1A] font-sans selection:bg-[#E4E3E0] selection:text-[#1A1A1A] pb-20">
      {/* Editorial Header */}
      <header id="main-header" className="relative px-6 py-12 md:px-12 md:py-24 border-b border-[#1A1A1A]/10 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=2688" 
            alt="Veterinary Clinic Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/80 md:bg-gradient-to-r md:from-white md:via-white/90 md:to-transparent backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase opacity-50">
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

      {/* Tab Navigation */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#1A1A1A]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center overflow-x-auto no-scrollbar">
          {[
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
                  ? "border-[#1A1A1A] text-[#1A1A1A]" 
                  : "text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F9FAFB]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <AnimatePresence mode="wait">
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
                    className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-700"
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
              <div className="flex items-end justify-between border-b-2 border-[#1A1A1A] pb-4">
                <h2 className="text-4xl font-bold tracking-tighter">SPECIES REFERENCE</h2>
                <div className="text-[11px] font-mono uppercase opacity-50 bg-[#F3F4F6] px-3 py-1 rounded-full">{filteredAnimals.length} Entities Found</div>
              </div>
              
              {filteredAnimals.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#F3F4F6] rounded-full mx-auto flex items-center justify-center">
                    <Search className="w-6 h-6 text-[#9CA3AF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">No species found</h3>
                  <p className="text-[#6B7280]">Try adjusting your search criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {filteredAnimals.map((animal, idx) => (
                    <motion.button
                      id={`card-${animal.id}`}
                      key={animal.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedAnimal(animal)}
                      className="group p-6 bg-white border border-[#D1D5DB]/40 rounded-3xl hover:border-[#1A1A1A] shadow-sm hover:shadow-xl transition-all text-left flex flex-col justify-between aspect-square relative overflow-hidden"
                    >
                      <img 
                        src={animal.imageUrl} 
                        alt={animal.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="relative z-10 flex justify-between items-start">
                        <div className="p-4 bg-[#F9FAFB] rounded-2xl group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-300 shadow-sm">
                          <SpeciesIcon name={animal.name} className="w-6 h-6" />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-2">
                          <ChevronRight className="w-4 h-4 text-[#1A1A1A]" />
                        </div>
                      </div>
                      <div className="relative z-10">
                        <div className="text-sm font-mono uppercase tracking-widest text-[#6B7280] mb-1">{animal.category}</div>
                        <div className="text-2xl font-bold tracking-tight text-[#1A1A1A]">{animal.name}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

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
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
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

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2">
                    <Wind className="w-5 h-5 text-[#4B5563]" />
                    <div className="text-[10px] font-mono uppercase opacity-50">Respiratory</div>
                    <div className="text-xl font-bold font-mono">
                      {selectedAnimal.vitals.respiratory.min}-{selectedAnimal.vitals.respiratory.max}
                    </div>
                  </div>
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2">
                    <HeartPulse className="w-5 h-5 text-[#4B5563]" />
                    <div className="text-[10px] font-mono uppercase opacity-50">Pulse</div>
                    <div className="text-xl font-bold font-mono">
                      {"min" in selectedAnimal.vitals.pulse 
                        ? `${selectedAnimal.vitals.pulse.min}-${selectedAnimal.vitals.pulse.max}`
                        : "Detailed"}
                    </div>
                  </div>
                  <div className="p-4 bg-[#F9FAFB] rounded-2xl space-y-2">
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
                      {selectedAnimal.abnormalities.map((ab, i) => (
                        <li key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[#EF4444]/10 bg-[#FEF2F2]">
                          <AlertCircle className="w-4 h-4 text-[#EF4444] mt-0.5 shrink-0" />
                          <span className="text-[#B91C1C] text-sm leading-relaxed font-medium">{ab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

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
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                                            referrerPolicy="no-referrer"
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
