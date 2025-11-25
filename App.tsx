import React from 'react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Welcome from './components/Welcome';
import ClassStructure from './components/ClassStructure';
import DrInfinity from './components/DrInfinity';
import ClassroomRules from './components/ClassroomRules';
import ParentSupport from './components/ParentSupport';
import ModuleCard from './components/ModuleCard';
import ComparisonTable from './components/ComparisonTable';
import { MODULES } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 font-sans text-slate-900 flex flex-col print:bg-white">
      <Navigation />
      
      <main className="flex-grow pt-16 print:pt-8"> {/* Add padding top for fixed nav */}
        <Hero />
        
        <div id="welcome">
          <Welcome />
        </div>
        
        {/* Print Header (only visible when printing) */}
        <div className="hidden print:block print:compact-print-header border-b-2 border-black">
          <div className="max-w-full mx-auto px-4 text-center">
            <h1 className="text-3xl font-black text-black mb-1">AInfinite Innovation Society</h1>
            <h2 className="text-xl font-bold text-black mb-1">AI 时代的五大核心能力矩阵</h2>
            <p className="text-xs text-black">构建不可替代的竞争力 · 打造 Future Ready Kids</p>
          </div>
        </div>
        
        {/* Screen View - 2-3 Layout */}
        <div id="modules" className="max-w-[1400px] mx-auto px-6 py-24 print:hidden bg-white border-t-2 border-brand-gold/20">
           {/* Section Title */}
           <div className="text-center mb-20">
             <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-navy mb-6 leading-tight">
               五大核心能力矩阵
             </h2>
             <div className="h-2 w-32 bg-brand-gold mx-auto rounded-full mb-5"></div>
             <p className="text-2xl md:text-3xl font-bold text-slate-700">
               培养 AI 时代不可替代的核心竞争力
             </p>
           </div>
           
           {/* Top Row - 2 Cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 max-w-5xl mx-auto">
            {MODULES.slice(0, 2).map((module) => (
              <ModuleCard key={module.id} data={module} />
            ))}
           </div>
           
           {/* Bottom Row - 3 Cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {MODULES.slice(2, 5).map((module) => (
              <ModuleCard key={module.id} data={module} />
            ))}
           </div>
        </div>

        {/* Print View - 2-3 Layout */}
        <div className="hidden print:block print:cards-wrapper max-w-full px-4 py-2">
          {/* Top Row: 2 Cards */}
          <div className="print:row-top">
            {MODULES.slice(0, 2).map((module) => (
              <ModuleCard key={module.id} data={module} />
            ))}
          </div>
          
          {/* Bottom Row: 3 Cards */}
          <div className="print:row-bottom">
            {MODULES.slice(2, 5).map((module) => (
              <ModuleCard key={module.id} data={module} />
            ))}
          </div>
        </div>

        <ComparisonTable />
        
        <div id="class-structure">
          <ClassStructure />
        </div>
        
        <div id="dr-infinity">
          <DrInfinity />
        </div>
        
        <div id="classroom-rules">
          <ClassroomRules />
        </div>
        
        <div id="parent-support">
          <ParentSupport />
        </div>
      </main>

      <footer className="bg-brand-navy text-slate-300 py-8 border-t-4 border-brand-gold print:hidden">
        <div className="max-w-7xl mx-auto px-4 text-center flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
          <div className="flex items-center gap-3">
               <div className="bg-white p-2 rounded-lg shadow-md">
                 <img src="/new-logo.png" alt="AInfinite Logo" className="w-6 h-6" />
               </div>
               <span className="font-black text-white text-base">AInfinite Innovation Society</span>
          </div>
          <p className="font-semibold">© {new Date().getFullYear()} All rights reserved. | Future Ready Education</p>
        </div>
      </footer>
    </div>
  );
};

export default App;