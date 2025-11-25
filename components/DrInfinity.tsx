import React from 'react';

const DrInfinity: React.FC = () => {
  const features = [
    {
      icon: '💬',
      title: '用儿童友好的语言回答问题',
      description: '用孩子能理解的方式解释复杂概念',
      color: 'bg-brand-gold'
    },
    {
      icon: '✨',
      title: '激发好奇心',
      description: '引导孩子提出更多有趣的问题',
      color: 'bg-brand-navy'
    },
    {
      icon: '🔍',
      title: '引导探索',
      description: '帮助孩子发现新的学习路径',
      color: 'bg-brand-gold'
    },
    {
      icon: '🤔',
      title: '提出更深层次的问题',
      description: '培养批判性思维和深度思考',
      color: 'bg-brand-navy'
    },
    {
      icon: '🧠',
      title: '鼓励思考，而非死记硬背',
      description: '注重理解过程，而不是记忆答案',
      color: 'bg-brand-gold'
    },
    {
      icon: '🎉',
      title: '庆祝努力和创造力',
      description: '认可每一次尝试和创新',
      color: 'bg-brand-navy'
    }
  ];

  return (
    <div className="bg-white py-20 print:py-8 border-t-2 border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-navy mb-6 leading-tight">
            认识 Dr. Infinity
          </h2>
          <div className="h-2 w-28 bg-brand-gold mx-auto rounded-full mb-5"></div>
          <p className="text-3xl md:text-4xl font-bold text-brand-gold mb-4">
            我们的 AI 教学助手
          </p>
          <p className="text-xl md:text-2xl font-semibold text-slate-600 italic">
            About Dr. Infinity — Our AI Teaching Assistant
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-brand-gold/30 hover:scale-105 transition-transform duration-300">
                <img 
                  src="/Dr.Infinity1.jpeg" 
                  alt="Dr. Infinity 1" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-brand-gold/30 hover:scale-105 transition-transform duration-300">
                <img 
                  src="/Dr.Infinity2.jpeg" 
                  alt="Dr. Infinity 2" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-brand-gold/30 hover:scale-105 transition-transform duration-300">
                <img 
                  src="/Dr.Infinity3.jpeg" 
                  alt="Dr. Infinity 3" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-brand-gold/30 hover:scale-105 transition-transform duration-300">
                <img 
                  src="/Dr.Infinity4.jpeg" 
                  alt="Dr. Infinity 4" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Description */}
          <div className="flex flex-col justify-center">
            <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-gold/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🤖</span>
                <h3 className="text-2xl font-black text-brand-navy">
                  孩子们的互动 AI 伙伴
                </h3>
              </div>
              
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                Dr. Infinity 是孩子们的互动 AI 伙伴。
              </p>

              <div className="bg-gradient-to-r from-brand-navy to-brand-navy/90 rounded-xl p-6 mb-6">
                <p className="text-lg font-bold text-white leading-relaxed">
                  他不仅仅是一个聊天机器人——<br />
                  他是一位<span className="text-brand-gold">学习教练</span>，<br />
                  帮助每个孩子按照自己的节奏成长。
                </p>
              </div>

              <p className="text-base text-slate-600 italic">
                He is not just a chatbot — he is a learning coach who helps each child grow at their own pace.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-8">
          <h3 className="text-2xl md:text-3xl font-black text-brand-navy text-center mb-8">
            Dr. Infinity 将会：
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md border-2 border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden"
              >
                <div className={`${feature.color} text-white px-6 py-4 flex items-center gap-3`}>
                  <span className="text-3xl">{feature.icon}</span>
                  <span className="text-sm font-black">功能 {index + 1}</span>
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-black text-slate-900 mb-3 leading-tight">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dr. Infinity's Teaching Philosophy */}
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-black text-brand-navy text-center mb-4">
            Dr. Infinity 的教学方法
          </h3>
          <div className="h-1 w-20 bg-brand-gold mx-auto rounded-full mb-10"></div>
          
          <div className="bg-white rounded-2xl shadow-xl border-2 border-brand-navy/20 p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Left Column */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold text-white flex items-center justify-center text-2xl font-black">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      永远不会立即给出答案
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      他首先反思孩子的问题，然后提出引导性问题。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-navy text-brand-gold flex items-center justify-center text-2xl font-black">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      提供提示，而非结论
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      引导孩子自己找到答案，培养独立思考能力。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold text-white flex items-center justify-center text-2xl font-black">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      使用简单、儿童友好的类比解释
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      将复杂概念转化为孩子能理解的生动比喻。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-navy text-brand-gold flex items-center justify-center text-2xl font-black">
                    4
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      适应孩子的年龄、好奇心和学习风格
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      个性化互动，因材施教。
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold text-white flex items-center justify-center text-2xl font-black">
                    5
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      鼓励更深层次的提问
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      建议"我们还可以问什么？"激发持续探索。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-navy text-brand-gold flex items-center justify-center text-2xl font-black">
                    6
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      目标是让孩子思考、探索和好奇
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      而不是死记硬背。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold text-white flex items-center justify-center text-2xl font-black">
                    7
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">
                      温暖、支持，庆祝努力和好奇心
                    </h4>
                    <p className="text-base text-slate-700 leading-relaxed">
                      每一次尝试都值得鼓励。
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-brand-gold to-amber-500 rounded-xl p-6 mt-4">
                  <p className="text-lg font-black text-brand-navy text-center leading-relaxed">
                    💡 "不要告诉我答案，<br />让我自己发现！"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-brand-navy to-brand-navy/90 rounded-2xl shadow-xl p-8 md:p-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl">🚀</span>
            <h3 className="text-2xl md:text-3xl font-black text-white">
              随时随地，AI 助力学习
            </h3>
          </div>
          <p className="text-base md:text-lg font-semibold text-slate-200 max-w-3xl mx-auto mb-4">
            Dr. Infinity 在每节课中陪伴孩子们，回答问题、提供灵感、鼓励探索——让每个孩子都能在 AI 时代自信成长！
          </p>
          <p className="text-sm text-brand-gold italic">
            Dr. Infinity never gives the answer immediately. He guides, hints, and celebrates curiosity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DrInfinity;

