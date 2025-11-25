import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-24 flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 print:hidden min-h-[85vh]">
      {/* Animated Background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-navy/5 rounded-full blur-3xl opacity-50 z-0 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-gold/10 rounded-full blur-3xl opacity-50 z-0 animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-3xl opacity-30 z-0 animate-pulse" style={{animationDelay: '2s'}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        
        {/* Logo Card */}
        <div className="inline-flex items-center gap-6 mb-16 bg-white/95 backdrop-blur-sm px-12 py-6 rounded-3xl shadow-2xl border-2 border-brand-gold/40 hover:scale-[1.02] hover:shadow-3xl transition-all duration-500">
          <div className="relative">
            <img src="/new-logo.png" alt="AInfinite Logo" className="w-16 h-16 md:w-20 md:h-20 relative z-10" />
            <div className="absolute inset-0 bg-brand-gold/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-3xl md:text-4xl font-black text-brand-navy leading-none tracking-tight mb-2">AInfinite Innovation Society</span>
            <span className="text-base md:text-lg font-bold text-brand-gold uppercase tracking-[0.3em] leading-none">Future Ready Education</span>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-brand-navy tracking-tight mb-10 leading-[1.05]">
          <span className="inline-block hover:scale-105 transition-transform duration-300">AI</span>
          <span className="inline-block mx-2">时代的</span>
          <br className="hidden md:block" />
          <span className="inline-block bg-gradient-to-r from-brand-gold to-amber-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">五大核心能力矩阵</span>
        </h1>
        
        {/* Subtitle */}
        <div className="max-w-5xl mx-auto mb-14">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-700 mb-6 leading-relaxed">
            构建不可替代的竞争力
          </p>
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-brand-gold to-amber-500 px-8 py-4 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300">
            <span className="text-3xl">✨</span>
            <span className="text-2xl md:text-3xl font-black text-white tracking-wide">打造 Future Ready Kids</span>
            <span className="text-3xl">🚀</span>
          </div>
        </div>

        {/* Five Modules */}
        <div className="inline-flex flex-wrap justify-center gap-5 md:gap-10 py-6 px-12 bg-white/95 backdrop-blur-sm rounded-3xl border-2 border-brand-gold/40 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
           <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-default group">
             <span className="text-2xl md:text-3xl font-black text-brand-gold group-hover:text-brand-navy transition-colors">Creator</span>
             <div className="h-1 w-0 group-hover:w-full bg-brand-gold rounded-full transition-all duration-300"></div>
           </div>
           
           <span className="text-brand-navy/20 font-bold text-3xl self-center">•</span>
           
           <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-default group">
             <span className="text-2xl md:text-3xl font-black text-brand-navy group-hover:text-brand-gold transition-colors">Maker</span>
             <div className="h-1 w-0 group-hover:w-full bg-brand-navy rounded-full transition-all duration-300"></div>
           </div>
           
           <span className="text-brand-navy/20 font-bold text-3xl self-center">•</span>
           
           <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-default group">
             <span className="text-2xl md:text-3xl font-black text-brand-gold group-hover:text-brand-navy transition-colors">Coder</span>
             <div className="h-1 w-0 group-hover:w-full bg-brand-gold rounded-full transition-all duration-300"></div>
           </div>
           
           <span className="text-brand-navy/20 font-bold text-3xl self-center">•</span>
           
           <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-default group">
             <span className="text-2xl md:text-3xl font-black text-brand-navy group-hover:text-brand-gold transition-colors">Thinker</span>
             <div className="h-1 w-0 group-hover:w-full bg-brand-navy rounded-full transition-all duration-300"></div>
           </div>
           
           <span className="text-brand-navy/20 font-bold text-3xl self-center">•</span>
           
           <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-default group">
             <span className="text-2xl md:text-3xl font-black text-brand-gold group-hover:text-brand-navy transition-colors">Lab</span>
             <div className="h-1 w-0 group-hover:w-full bg-brand-gold rounded-full transition-all duration-300"></div>
           </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce">
          <div className="inline-block">
            <svg className="w-8 h-8 text-brand-gold" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;