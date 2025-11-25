import React from 'react';

const ClassStructure: React.FC = () => {
  const schedule = [
    {
      time: '2分钟',
      title: '欢迎仪式',
      titleEn: 'Welcome Ritual',
      description: '简短的安定程序，帮助过渡到"学习模式"——平静身体，专注思维。',
      color: 'bg-brand-gold',
      icon: '👋'
    },
    {
      time: '5分钟',
      title: '迷你演示',
      titleEn: 'Mini Demo',
      description: '快速而令人兴奋的演示，介绍本周的概念或挑战。',
      color: 'bg-brand-navy',
      icon: '🎬'
    },
    {
      time: '15分钟',
      title: '引导式构建/编程',
      titleEn: 'Guided Building / Coding',
      description: '循序渐进的动手实践，学生学习基本技能、技术或逻辑。',
      color: 'bg-brand-gold',
      icon: '🔧'
    },
    {
      time: '15分钟',
      title: '独立探索',
      titleEn: 'Independent Exploration',
      description: '孩子们自由实验、调试、扩展想法，并个性化他们的创作。',
      color: 'bg-brand-navy',
      icon: '🚀'
    },
    {
      time: '10分钟',
      title: '展示与分享',
      titleEn: 'Presentation / Show & Tell',
      description: '学生分享他们的进展或最终作品。这培养了沟通能力、自信心和对自己工作的自豪感。',
      color: 'bg-brand-gold',
      icon: '💬'
    },
    {
      time: '5分钟',
      title: '迷你项目展示',
      titleEn: 'Mini Project Showcase to Spark Curiosity',
      description: '一个简短的"灵感时刻"，学生看到高级示例、有趣的演示或同伴的成就，激发新想法。',
      color: 'bg-brand-navy',
      icon: '✨'
    },
    {
      time: '5分钟',
      title: 'AI 助手时间 – Dr. Infinity',
      titleEn: 'AI Assistant Time – Dr. Infinity',
      description: '孩子们与 Dr. Infinity 互动，提问、测试想法、探索更深层次的概念，加强探究式思维。',
      color: 'bg-brand-gold',
      icon: '🤖'
    },
    {
      time: '3分钟',
      title: '结束与整理',
      titleEn: 'Closing & Cleanup',
      description: '快速回顾我们完成的内容，团队清理以重置空间。',
      color: 'bg-brand-navy',
      icon: '🧹'
    }
  ];

  const totalMinutes = schedule.reduce((sum, item) => sum + parseInt(item.time), 0);

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 py-20 print:py-8 border-t-2 border-brand-gold/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-navy mb-6 leading-tight">
            课程结构
          </h2>
          <div className="h-2 w-28 bg-brand-gold mx-auto rounded-full mb-5"></div>
          <p className="text-2xl md:text-3xl font-bold text-slate-700 mb-3">
            每周课堂安排（共 {totalMinutes} 分钟）
          </p>
          <p className="text-lg md:text-xl font-semibold text-brand-gold mt-4 italic">
            What to Expect Each Week
          </p>
        </div>

        {/* Timeline/Schedule */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-12 md:left-20 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-navy via-brand-gold to-brand-navy"></div>
          
          <div className="space-y-8">
            {schedule.map((item, index) => {
              // Calculate cumulative time
              const startTime = schedule.slice(0, index).reduce((sum, s) => sum + parseInt(s.time), 0);
              const endTime = startTime + parseInt(item.time);
              
              return (
                <div key={index} className="relative flex gap-6 md:gap-8 items-start">
                  {/* Timeline Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full ${item.color} flex items-center justify-center shadow-xl border-4 border-white`}>
                      <span className="text-4xl md:text-5xl">{item.icon}</span>
                    </div>
                    {/* Time Badge */}
                    <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 ${item.color} text-white px-3 py-1 rounded-full shadow-lg`}>
                      <span className="text-xs font-black">{item.time}</span>
                    </div>
                  </div>
                  
                  {/* Content Card */}
                  <div className="flex-grow bg-white rounded-xl shadow-lg border-2 border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden pt-2">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs font-black ${item.color.replace('bg-', 'text-')} px-2 py-1 bg-slate-100 rounded`}>
                              环节 {index + 1}
                            </span>
                            <span className="text-xs font-semibold text-slate-500">
                              {startTime}分 - {endTime}分
                            </span>
                          </div>
                          <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-sm md:text-base font-semibold text-brand-gold italic">
                            {item.titleEn}
                          </p>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="h-2 bg-slate-100">
                      <div 
                        className={`h-full ${item.color}`}
                        style={{ width: `${(parseInt(item.time) / totalMinutes) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Highlights */}
        <div className="bg-gradient-to-r from-brand-navy to-brand-navy/90 rounded-3xl shadow-2xl p-10 md:p-12 mt-16">
          <h3 className="text-3xl md:text-4xl font-black text-brand-gold mb-8 text-center">
            课堂亮点
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 text-white">
            <div className="text-center">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="text-lg font-bold mb-2">结构化学习</h4>
              <p className="text-sm text-slate-300">
                从引导到独立探索的渐进式学习路径
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="text-lg font-bold mb-2">展示与分享</h4>
              <p className="text-sm text-slate-300">
                每节课都有机会分享成果，建立自信
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-3">🤖</div>
              <h4 className="text-lg font-bold mb-2">AI 助手支持</h4>
              <p className="text-sm text-slate-300">
                Dr. Infinity 随时提供个性化帮助
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassStructure;

