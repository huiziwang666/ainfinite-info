import React from 'react';

const ClassroomRules: React.FC = () => {
  const rules = [
    {
      number: '1',
      title: '安全第一',
      titleEn: 'Safety First',
      description: '始终将安全放在首位，保护自己和他人。',
      icon: '🛡️',
      color: 'bg-brand-gold'
    },
    {
      number: '2',
      title: '老师说"停"就停！',
      titleEn: 'Freeze When the Teacher Says "Freeze!"',
      description: '听到指令立即停下，保持专注和纪律。',
      icon: '✋',
      color: 'bg-brand-navy'
    },
    {
      number: '3',
      title: '做创造者，不做破坏者',
      titleEn: 'Be a Maker, Not a Breaker',
      description: '用心构建，爱护工具和材料。',
      icon: '🔨',
      color: 'bg-brand-gold'
    },
    {
      number: '4',
      title: '专注于自己的项目',
      titleEn: 'Focus on Your Own Project',
      description: '尊重他人空间，集中精力完成自己的作品。',
      icon: '🎯',
      color: 'bg-brand-navy'
    },
    {
      number: '5',
      title: '工作时保持轻声',
      titleEn: 'Quiet Voices While Working',
      description: '小声交流，为每个人创造良好的学习环境。',
      icon: '🤫',
      color: 'bg-brand-gold'
    },
    {
      number: '6',
      title: '先尝试，再提问',
      titleEn: 'Try First, Ask Second',
      description: '勇敢尝试，遇到困难再寻求帮助。',
      icon: '💪',
      color: 'bg-brand-navy'
    },
    {
      number: '7',
      title: '完美收尾——一起清理',
      titleEn: 'Finish Strong — Clean Up Together',
      description: '团队合作，整理空间，为下一次学习做好准备。',
      icon: '🧹',
      color: 'bg-brand-gold'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 py-20 print:py-8 border-t-2 border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-navy mb-6 leading-tight">
            课堂规则
          </h2>
          <div className="h-2 w-28 bg-brand-gold mx-auto rounded-full mb-5"></div>
          <p className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
            Classroom Rules
          </p>
          <p className="text-lg md:text-xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
            为了确保安全和高效的学习环境，我们遵循 <span className="font-black text-brand-gold">7 条简单、儿童友好的规则</span>：
          </p>
          <p className="text-base text-slate-500 italic mt-3">
            To ensure a safe and productive learning environment, we follow 7 simple, child-friendly rules.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          
          {/* Left: Image */}
          <div className="flex items-center justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-gold/40 hover:scale-105 transition-transform duration-300">
              <img 
                src="/class_rules.jpeg" 
                alt="Classroom Rules" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right: Rules List */}
          <div className="space-y-4">
            {rules.map((rule, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md border-2 border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden"
              >
                <div className="flex items-start gap-4 p-5">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full ${rule.color} text-white flex items-center justify-center shadow-lg`}>
                    <span className="text-2xl">{rule.icon}</span>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-black ${rule.color.replace('bg-', 'text-')} px-2 py-1 bg-slate-100 rounded`}>
                        规则 {rule.number}
                      </span>
                    </div>
                    <h3 className="text-lg md:text-xl font-black text-slate-900 mb-1 leading-tight">
                      {rule.title}
                    </h3>
                    <p className="text-xs md:text-sm font-semibold text-brand-gold mb-2 italic">
                      {rule.titleEn}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Message */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-brand-navy to-brand-navy/90 rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl mb-3">🌟</div>
            <h4 className="text-lg font-black text-brand-gold mb-2">清晰明确</h4>
            <p className="text-sm text-slate-300">
              规则简单易懂，孩子们容易记住和遵守
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-brand-gold to-brand-gold/90 rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl mb-3">🤝</div>
            <h4 className="text-lg font-black text-white mb-2">相互尊重</h4>
            <p className="text-sm text-white/90">
              营造安全、友好的学习氛围
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-brand-navy to-brand-navy/90 rounded-xl p-6 text-center shadow-lg">
            <div className="text-4xl mb-3">🚀</div>
            <h4 className="text-lg font-black text-brand-gold mb-2">共同成长</h4>
            <p className="text-sm text-slate-300">
              在规则框架内自由探索和创造
            </p>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-gold/30 p-8 text-center">
          <p className="text-xl md:text-2xl font-black text-brand-navy mb-2">
            遵守规则 = 快乐学习 ✨
          </p>
          <p className="text-base text-slate-600">
            这些规则帮助每个孩子在安全、尊重和充满创意的环境中茁壮成长。
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClassroomRules;

