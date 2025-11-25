import React from 'react';
import { ModuleData } from '../types';
import { ICONS } from '../constants';

interface ModuleCardProps {
  data: ModuleData;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ data }) => {
  const IconComponent = ICONS[data.iconName];
  // Extract text color class (e.g., text-pink-600)
  const textColorClass = data.color.replace('bg-', 'text-');
  const borderColorClass = data.color.replace('bg-', 'border-');
  
  return (
    <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 flex flex-col overflow-hidden hover:shadow-2xl hover:border-brand-gold/30 transition-all duration-300 print:shadow-none print:border print:border-black print:break-inside-avoid print:compact-card h-full">
      {/* Header Section */}
      <div className={`px-6 py-5 border-b-2 ${borderColorClass} bg-gradient-to-r ${data.color} bg-opacity-5 flex items-center print:bg-gray-100 print:border-b print:border-black min-h-[110px] print:compact-header`}>
         <div className="flex items-center gap-4 w-full">
            <div className={`p-3 rounded-xl ${data.color} text-white shadow-lg print:shadow-none flex-shrink-0 print:bg-black`}>
                {IconComponent && <IconComponent size={26} strokeWidth={2.5} className="print:hidden" />}
                <span className="hidden print:inline-block text-white font-black text-xs">{data.iconName[0]}</span>
            </div>
            <div className="flex flex-col justify-center flex-grow min-w-0">
                 <h2 className="text-lg md:text-xl font-black text-slate-900 leading-snug print:text-black whitespace-nowrap overflow-hidden text-ellipsis">
                    {data.title}
                </h2>
                <p className={`text-sm md:text-base font-bold ${textColorClass} tracking-normal print:text-black mt-1.5 leading-tight`}>
                    {data.subtitle}
                </p>
            </div>
         </div>
      </div>

      <div className="p-6 flex flex-col flex-grow print:compact-card">
        {/* Definition */}
        <div className="mb-5 min-h-[90px] print:compact-section print:min-h-0">
            <h3 className="text-sm font-black text-slate-600 uppercase mb-3 tracking-wide flex items-center gap-2 print:text-black">
              <span className={`w-1.5 h-5 ${data.color} rounded-full print:bg-black print:w-1 print:h-3`}></span>
              模块定义
            </h3>
            <p className="text-base text-slate-800 leading-relaxed font-medium print:text-black print:leading-snug">
                {data.whatIsIt}
            </p>
        </div>

        {/* Curriculum Scope */}
        <div className="mb-5 min-h-[130px] print:compact-section print:min-h-0">
            <h3 className="text-sm font-black text-slate-600 uppercase mb-3 tracking-wide flex items-center gap-2 print:text-black">
              <span className={`w-1.5 h-5 ${data.color} rounded-full print:bg-black print:w-1 print:h-3`}></span>
              核心课程范畴
            </h3>
            <ul className="space-y-2 print:space-y-0.5">
                {data.examples.map((item, idx) => (
                    <li key={idx} className="text-base text-slate-700 flex items-start leading-relaxed print:text-black print:leading-snug">
                        <span className={`mr-2.5 mt-1 w-2 h-2 rounded-full ${data.color} flex-shrink-0 print:bg-black print:w-1 print:h-1 print:mt-1`}></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        {/* Competencies */}
        <div className="mb-5 min-h-[110px] print:compact-section print:min-h-0">
             <h3 className="text-sm font-black text-slate-600 uppercase mb-3 tracking-wide flex items-center gap-2 print:text-black">
               <span className={`w-1.5 h-5 ${data.color} rounded-full print:bg-black print:w-1 print:h-3`}></span>
               核心素养
             </h3>
             <ul className="space-y-2 print:space-y-0.5">
                {data.skills.map((skill, idx) => (
                    <li key={idx} className="text-base text-slate-700 flex items-start leading-relaxed print:text-black print:leading-snug">
                        <span className={`mr-2.5 mt-1 w-2 h-2 rounded-full ${data.color} flex-shrink-0 print:bg-black print:w-1 print:h-1 print:mt-1`}></span>
                        {skill}
                    </li>
                ))}
             </ul>
        </div>
      </div>

      {/* Footer: Value Proposition */}
      <div className={`${data.color} bg-opacity-10 border-t-2 ${borderColorClass} p-5 mt-auto min-h-[80px] print:bg-gray-100 print:border-t print:border-black print:compact-footer print:min-h-0`}>
         <div className="flex items-start gap-2.5">
            <span className={`text-xs font-black ${textColorClass} uppercase whitespace-nowrap mt-0.5 tracking-wide print:text-black`}>
                核心价值
            </span>
            <p className="text-base text-slate-800 leading-relaxed font-semibold italic print:text-black print:leading-snug print:not-italic print:font-bold">
                {data.whyEssential}
            </p>
         </div>
      </div>
    </div>
  );
};

export default ModuleCard;