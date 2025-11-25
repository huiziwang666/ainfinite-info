import React from 'react';

const Welcome: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-white via-slate-50 to-white py-20 print:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Section */}
        <div className="mb-28 text-center">
          <div className="relative inline-block mb-16">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-black text-brand-navy leading-tight relative z-10">
              欢迎来到 <span className="text-brand-gold">AInfinite</span>
            </h2>
            <div className="absolute -bottom-3 left-0 right-0 h-5 bg-brand-gold/20 -z-10 rounded-full"></div>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl border-2 border-brand-gold/30 p-12 md:p-16 hover:shadow-3xl transition-all duration-300 hover:scale-[1.02]">
              
              <div className="mb-10">
                <p className="text-2xl md:text-3xl font-black text-brand-gold mb-6">
                  感谢您选择 AInfinite！
                </p>
                
                <div className="h-1 w-20 bg-brand-gold/50 mx-auto rounded-full mb-8"></div>
                
                <p className="text-xl md:text-2xl font-bold text-slate-700 mb-6">
                  我们的使命：
                </p>
                
                <p className="text-3xl md:text-4xl font-black text-brand-navy mb-10 leading-tight">
                  帮助每个孩子成长为<br />AI 时代自信的创造者
                </p>
              </div>
              
              <div className="space-y-6 text-left max-w-3xl mx-auto">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white font-black">1</div>
                  <p className="text-lg md:text-xl text-slate-800 leading-relaxed">
                    不仅仅是技术的<span className="font-black text-brand-navy">使用者</span>，更是<span className="font-black text-brand-gold">建造者、思考者、发明家和问题解决者</span>。
                  </p>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-navy flex items-center justify-center text-brand-gold font-black">2</div>
                  <p className="text-lg md:text-xl text-slate-800 leading-relaxed">
                    通过<span className="font-black text-brand-gold bg-brand-navy/5 px-2 py-1 rounded">有趣的、动手实践的项目式学习</span>，探索人工智能、机器人、编程、工程和创意设计。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div id="philosophy" className="text-center mb-24">
          <h2 className="text-6xl md:text-7xl font-black text-brand-navy mb-8 leading-tight">
            我们的教学理念
          </h2>
          <div className="h-2 w-36 bg-brand-gold mx-auto rounded-full mb-5"></div>
          <p className="text-2xl md:text-3xl text-slate-600 font-semibold">Philosophy of Learning</p>
        </div>

        {/* MIT 4Ps - First in Philosophy Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-brand-gold/10 to-amber-50 rounded-3xl border-2 border-brand-gold/40 shadow-2xl p-12 max-w-5xl mx-auto hover:shadow-3xl transition-shadow duration-300">
            <div className="text-center mb-10">
              <p className="text-3xl md:text-4xl font-black text-slate-800 mb-3">
                MIT Media Lab 的 4Ps 学习法
              </p>
              <div className="h-1 w-20 bg-brand-gold mx-auto rounded-full mb-3"></div>
              <p className="text-base text-slate-600 italic">
                Inspired by Joi Ito, Director of MIT Media Lab
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
                <div className="text-5xl font-black text-brand-gold mb-3">P</div>
                <p className="text-lg font-black text-brand-navy mb-2">PROJECTS</p>
                <div className="h-0.5 w-12 bg-brand-gold mx-auto mb-3"></div>
                <p className="text-sm text-slate-700 font-semibold">项目驱动</p>
                <p className="text-xs text-slate-600 mt-1">在实践中学习</p>
              </div>
              <div className="text-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
                <div className="text-5xl font-black text-brand-navy mb-3">P</div>
                <p className="text-lg font-black text-brand-navy mb-2">PEERS</p>
                <div className="h-0.5 w-12 bg-brand-navy mx-auto mb-3"></div>
                <p className="text-sm text-slate-700 font-semibold">同伴学习</p>
                <p className="text-xs text-slate-600 mt-1">互相教学成长</p>
              </div>
              <div className="text-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
                <div className="text-5xl font-black text-brand-gold mb-3">P</div>
                <p className="text-lg font-black text-brand-navy mb-2">PASSION</p>
                <div className="h-0.5 w-12 bg-brand-gold mx-auto mb-3"></div>
                <p className="text-sm text-slate-700 font-semibold">兴趣驱动</p>
                <p className="text-xs text-slate-600 mt-1">做你热爱的事</p>
              </div>
              <div className="text-center bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
                <div className="text-5xl font-black text-brand-navy mb-3">P</div>
                <p className="text-lg font-black text-brand-navy mb-2">PLAY</p>
                <div className="h-0.5 w-12 bg-brand-navy mx-auto mb-3"></div>
                <p className="text-sm text-slate-700 font-semibold">玩中学习</p>
                <p className="text-xs text-slate-600 mt-1">让学习充满乐趣</p>
              </div>
            </div>
          </div>
        </div>

{/* Combined Philosophy Card */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-xl border-2 border-slate-200 p-10 md:p-12 hover:shadow-2xl transition-shadow duration-300">
            
            {/* Best Learning Conditions */}
            <div className="mb-10">
              <h3 className="text-2xl md:text-3xl font-black text-brand-navy mb-6 text-center leading-tight">
                孩子们在以下情况下学得最好：
              </h3>
              
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                    <span className="text-xl text-brand-gold">✓</span>
                  </div>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">感到安全</span>
                    <span className="text-xs text-slate-600">在无压力的环境中自由探索</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-navy/20 flex items-center justify-center">
                    <span className="text-xl text-brand-navy">✓</span>
                  </div>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">充满好奇</span>
                    <span className="text-xs text-slate-600">对世界保持探索的热情</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                    <span className="text-xl text-brand-gold">✓</span>
                  </div>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">为自己的创作感到自豪</span>
                    <span className="text-xs text-slate-600">从成就中获得自信和动力</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-brand-gold/30"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-gradient-to-br from-white to-slate-50 px-4 py-1 text-sm font-black text-brand-gold">
                  因此
                </span>
              </div>
            </div>

            {/* What We Build */}
            <div>
              <div className="text-center mb-6">
                <p className="text-lg font-black text-slate-700 mb-2">我们不说教。我们不灌输。</p>
                <div className="h-1 w-16 bg-brand-gold mx-auto rounded-full mb-4"></div>
                <p className="text-2xl md:text-3xl font-black text-brand-navy mb-6">我们培养思维习惯：</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-gold flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">好奇心</span>
                    <span className="text-xs text-slate-600">持续探索未知的动力</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-navy flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">问题解决能力</span>
                    <span className="text-xs text-slate-600">面对挑战的策略思维</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-gold flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">创造力</span>
                    <span className="text-xs text-slate-600">独特想法的表达能力</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-navy flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">自信心</span>
                    <span className="text-xs text-slate-600">相信自己能够成功</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-gold flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">协作能力</span>
                    <span className="text-xs text-slate-600">与他人有效合作共赢</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-navy flex-shrink-0 mt-1.5"></span>
                  <div>
                    <span className="text-base font-bold text-slate-800 block mb-1">复原力</span>
                    <span className="text-xs text-slate-600">从挫折中学习和成长</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="bg-gradient-to-r from-brand-navy via-brand-navy to-brand-navy/90 rounded-3xl shadow-2xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="text-5xl mb-6">🌟</div>
            <p className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-relaxed mb-4">
              我们教授人工智能和技术，
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-relaxed mb-4">
              不是作为一门学科，
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-relaxed">
              而是作为一种
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl font-black text-brand-gold leading-relaxed mt-6">
              思考和探索世界的方式
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;

