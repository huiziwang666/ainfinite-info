import React from 'react';
import { COMPARISON_DATA } from '../constants';

const ComparisonTable: React.FC = () => {
  return (
    <div id="comparison" className="py-20 bg-gradient-to-br from-white via-slate-50 to-white border-t-2 border-brand-gold/20 print:break-inside-avoid print:py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center mb-12 print:mb-8">
             <h2 className="text-4xl md:text-5xl font-black text-brand-navy print:text-3xl print:text-black mb-4 leading-tight text-center">
                核心竞争力分析：AI vs. Future Kids
            </h2>
            <div className="h-1 w-24 bg-brand-gold rounded-full print:bg-black mb-4"></div>
            <p className="text-lg md:text-xl text-slate-700 max-w-3xl text-center font-semibold print:text-base print:text-black">
                AInfinite 的五大模块专注于培养 AI 无法复制的"元能力"与"人性价值"
            </p>
        </div>

        <div className="overflow-hidden rounded-xl shadow-lg border-2 border-slate-300 bg-white print:shadow-none print:border-2 print:border-black">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-navy text-white print:bg-gray-200 print:text-black">
                <th className="py-4 px-4 font-black text-sm border-r border-white/20 print:border-black print:text-base">核心能力模块</th>
                <th className="py-4 px-4 font-bold text-sm text-slate-200 border-r border-white/20 print:text-black print:border-black print:text-base">AI 的能力边界</th>
                <th className="py-4 px-4 font-bold text-sm text-red-200 border-r border-white/20 text-center print:text-black print:border-black print:text-base">可替代性</th>
                <th className="py-4 px-4 font-black text-sm text-brand-gold print:text-black print:text-base">人类独有价值</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPARISON_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors print:hover:bg-transparent">
                  <td className="py-4 px-4 font-black text-sm text-brand-navy border-r border-slate-200 print:text-base print:text-black print:border-black">
                    {row.capability}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600 border-r border-slate-200 print:text-base print:text-black print:border-black">
                    {row.aiCanDo}
                  </td>
                  <td className="py-4 px-4 text-center border-r border-slate-200 print:border-black">
                    <span className="inline-flex items-center gap-1 text-red-600 font-bold text-xs bg-red-50 px-3 py-1 rounded-full border border-red-200 print:bg-transparent print:text-black print:text-sm">
                         ❌ 不可替代
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-800 font-bold bg-brand-gold/10 print:bg-gray-100 print:text-base print:text-black">
                    {row.humanValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-5 text-center print:mt-6">
            <p className="text-sm font-semibold text-slate-600 italic print:text-base print:text-black print:not-italic">
                💡 结论：培养 AI 时代不可替代的核心竞争力
            </p>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;