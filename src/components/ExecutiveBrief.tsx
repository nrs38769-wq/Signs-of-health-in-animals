import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  TrendingUp, 
  AlertTriangle, 
  Globe, 
  Award, 
  Stethoscope,
  Microscope,
  Network
} from 'lucide-react';
import { animalData } from '../data';

export default function ExecutiveBrief() {
  const totalSpecies = animalData.length;
  const categories = [...new Set(animalData.map(a => a.category))];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-12 max-w-5xl mx-auto"
    >
      {/* Header Section */}
      <section className="text-center space-y-6 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold tracking-widest uppercase">
          <Globe className="w-4 h-4" />
          Global Conference Briefing
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Veterinary Diagnostics &<br/>Clinical Soundness 2026
        </h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          An executive overview of multi-species physiological standards, bridging the gap between empirical observation and global diagnostic frameworks.
        </p>
      </section>

      {/* Key Metrics Grid */}
      <section className="grid sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 flex flex-col items-center text-center group hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Network className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-1">{totalSpecies}</h3>
          <p className="text-sm font-bold tracking-widest uppercase text-slate-500">Studied Species</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 flex flex-col items-center text-center group hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Microscope className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-1">{categories.length}</h3>
          <p className="text-sm font-bold tracking-widest uppercase text-slate-500">Major Categories</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 flex flex-col items-center text-center group hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-1">Standardized</h3>
          <p className="text-sm font-bold tracking-widest uppercase text-slate-500">Clinical Baselines</p>
        </div>
      </section>

      {/* Main Insights Content */}
      <section className="grid lg:grid-cols-2 gap-8 md:gap-12 text-slate-700 leading-relaxed">
        <div className="space-y-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-500" />
            <div className="flex items-center gap-3 mb-4">
              <Stethoscope className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-bold text-slate-900">Physiological Adaptation & Diagnostic Complexity</h3>
            </div>
            <p>
              Veterinary practice demands highly adaptable diagnostic methodologies. From the complex, four-chambered foregut fermentation of <strong>ruminants</strong> to the obligate nasal breathing of <strong>lagomorphs</strong>, clinicians must navigate radical anatomical differences. Unique survival traits, such as prey species' evolutionary drive to mask illness, further obscure clinical baselines until diseases reach advanced stages.
            </p>
            <p className="mt-4">
              The establishment of stringent physiological standards—acknowledging variables from metabolic rates down to unique respiratory architectures (e.g., the unidirectional airflow of avian systems)—is critical to preventing late-stage interventions.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-amber-500" />
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
              <h3 className="text-xl font-bold text-slate-900">Prevalent Clinical Abnormalities</h3>
            </div>
            <p>
              Analysis across species reveals distinct vulnerability profiles. Farm and large animals (e.g., <strong>equines</strong> and <strong>camels</strong>) exhibit high susceptibility to gastrointestinal impactions and environmental lesions (like foot pad fistulas). In contrast, domestic companion animals express heavily breed-dependent and metabolic challenges, such as chronic kidney disease in aging felines and orthopedic structural faults in purebred canines.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Subtle shifts in stance act as primary indicators of orthopedic pain or GI distress.</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Visible mucous membrane pallor consistently forecasts severe anemia or parasitic burdens.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-3xl p-8 shadow-md border border-slate-800 text-slate-300">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Strategic Imperatives for 2026</h3>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-2 border-slate-700 pl-4">
                <h4 className="text-white font-semibold mb-1">Standardized Methodologies</h4>
                <p className="text-sm">Global implementation of uniform assessment techniques for respiration, pulse, and core temperature to build robust, interoperable data networks.</p>
              </div>
              
              <div className="border-l-2 border-slate-700 pl-4">
                <h4 className="text-white font-semibold mb-1">Integration of Predictive Visual Markers</h4>
                <p className="text-sm">Leveraging non-invasive proxy indicators—such as camelid hump volumes or avian comb coloration—to evaluate immune competence on a large scale.</p>
              </div>

              <div className="border-l-2 border-slate-700 pl-4">
                <h4 className="text-white font-semibold mb-1">Species-Specific Triage Protocols</h4>
                <p className="text-sm">Redefining acute emergencies based on anatomical limits (e.g., caecotrophy disruption in lagomorphs vs. gastric torsion in deep-chested canines).</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-3xl p-8 shadow-sm border border-emerald-100 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 opacity-10">
              <Award className="w-32 h-32 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-3 relative z-10">Concluding Summary</h3>
            <p className="text-emerald-800 relative z-10 font-medium">
              Elevating the precision of veterinary medicine relies on moving beyond empirical guesswork to systematic, cross-referenced physiological data. By consolidating cross-species frameworks into actionable dashboards—such as the VETVITAL platform—practitioners are empowered to execute earlier interventions, reducing diagnostic uncertainty and ultimately advancing global animal welfare.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
