import React from 'react';

const ParentSupport: React.FC = () => {
  const supportItems = [
    {
      icon: '🌟',
      title: '鼓励好奇心',
      titleEn: 'Encouraging Curiosity',
      description: '每周问问您的孩子："你今天建造了什么？"',
      descriptionEn: 'Ask your child what they built each week.',
      color: 'bg-brand-gold'
    },
    {
      icon: '💪',
      title: '支持独立性',
      titleEn: 'Supporting Independence',
      description: '在帮助之前，让他们先尝试一下——适度的挑战能培养思考能力。',
      descriptionEn: 'Let them struggle a little before helping — struggle builds thinking power.',
      color: 'bg-brand-navy'
    },
    {
      icon: '💬',
      title: '避免"压力型问题"',
      titleEn: 'Avoiding "Pressure Questions"',
      description: null,
      descriptionEn: null,
      color: 'bg-brand-gold',
      specialContent: {
        instead: '不要问',
        insteadEn: 'Instead of',
        question1: '"你学到了什么？"',
        question1En: '"What did you learn?"',
        ask: '而是问',
        askEn: 'ask',
        question2: '"你今天发现或尝试了什么？"',
        question2En: '"What did you discover or try today?"'
      }
    },
    {
      icon: '⏰',
      title: '准时到达',
      titleEn: 'Bringing Them On Time',
      description: '我们以入场仪式开始，这为整节课定下基调。',
      descriptionEn: 'We start with an entry ritual that sets the tone.',
      color: 'bg-brand-navy'
    },
    {
      icon: '🤝',
      title: '告知任何敏感事项',
      titleEn: 'Letting Us Know About Any Sensitivities',
      description: '（噪音、情绪、注意力、转换等）',
      descriptionEn: '(Noise, emotions, attention, transitions, etc.)',
      color: 'bg-brand-gold'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-white via-slate-50 to-white py-20 print:py-8 border-t-2 border-brand-gold/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-navy mb-6 leading-tight">
            家长支持
          </h2>
          <div className="h-2 w-28 bg-brand-gold mx-auto rounded-full mb-5"></div>
          <p className="text-2xl md:text-3xl font-bold text-slate-700 mb-4">
            我们需要您的支持
          </p>
          <p className="text-xl md:text-2xl text-slate-600 italic">
            What We Need from Parents
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-gradient-to-br from-brand-navy to-brand-navy/90 rounded-3xl shadow-2xl p-10 md:p-12 mb-16 text-center">
          <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed mb-2">
            为了让您的孩子获得良好的体验
          </p>
          <p className="text-xl md:text-2xl font-semibold text-brand-gold">
            我们需要您的支持：
          </p>
          <p className="text-base text-slate-300 italic mt-4">
            To make the experience great for your child, we ask for your support in:
          </p>
        </div>

        {/* Support Items */}
        <div className="space-y-8">
          {supportItems.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 hover:shadow-2xl hover:border-brand-gold/30 transition-all duration-300 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-start gap-6 p-8">
                {/* Icon */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-4xl">{item.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-8 h-8 rounded-full ${item.color} text-white flex items-center justify-center font-black text-sm`}>
                      ✓
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-brand-navy">
                      {item.title}
                    </h3>
                  </div>
                  
                  <p className="text-base md:text-lg font-semibold text-brand-gold mb-4 italic">
                    {item.titleEn}
                  </p>

                  {item.specialContent ? (
                    // Special content for "Avoiding Pressure Questions"
                    <div className="space-y-4">
                      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <p className="text-sm font-bold text-slate-600 mb-2">{item.specialContent.instead}</p>
                        <p className="text-base md:text-lg font-semibold text-slate-800 line-through">
                          {item.specialContent.question1}
                        </p>
                        <p className="text-sm text-slate-500 italic">{item.specialContent.question1En}</p>
                      </div>
                      
                      <div className="flex items-center justify-center">
                        <div className={`${item.color} text-white px-6 py-2 rounded-full font-black text-lg shadow-md`}>
                          {item.specialContent.ask} / {item.specialContent.askEn}
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                        <p className="text-sm font-bold text-slate-600 mb-2">推荐问法</p>
                        <p className="text-base md:text-lg font-bold text-slate-800">
                          {item.specialContent.question2}
                        </p>
                        <p className="text-sm text-slate-500 italic">{item.specialContent.question2En}</p>
                      </div>
                    </div>
                  ) : (
                    // Regular content
                    <div>
                      <p className="text-lg md:text-xl text-slate-800 leading-relaxed font-medium mb-2">
                        {item.description}
                      </p>
                      <p className="text-base text-slate-600 italic">
                        {item.descriptionEn}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-brand-gold to-amber-500 rounded-3xl shadow-2xl p-10 md:p-12 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-5xl">🙏</span>
            <h3 className="text-3xl md:text-4xl font-black text-white">
              感谢您的支持与配合！
            </h3>
            <span className="text-5xl">❤️</span>
          </div>
          <p className="text-xl md:text-2xl font-semibold text-white/90 mb-4">
            您的参与和理解是孩子成功学习的关键
          </p>
          <p className="text-lg text-white/80 italic">
            Thank you for your support and cooperation!<br />
            Your involvement and understanding are key to your child's success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ParentSupport;

