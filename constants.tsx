import React from 'react';
import { ModuleData, ModuleType, ComparisonRow } from './types';
import { Palette, Hammer, Terminal, Brain, FlaskConical } from 'lucide-react';

export const MODULES: ModuleData[] = [
  {
    id: ModuleType.Creator,
    title: "AInfinite Creator",
    subtitle: "创意 × AIGC × 多模态表达",
    color: "bg-pink-600",
    iconName: "Palette",
    description: "借助 AIGC 工具，将抽象想象转化为具体作品。",
    whatIsIt: "聚焦于多模态数字表达与叙事逻辑。不只是绘画，而是通过 AI 工具将想象力转化为视觉、文本与视频作品，培养未来的“超级创作者”。",
    examples: [
      "AI 辅助视觉创作",
      "交互式绘本出版与数字发行",
      "多媒体叙事脚本与分镜设计",
      "生成式动画与角色开发"
    ],
    skills: ["AIGC 协同创作力", "视觉审美与设计思维", "结构化叙事逻辑", "数字内容产品化"],
    whyEssential: "AI 时代，想法比技能更稀缺。学会“指挥”AI，赋予作品独特的人文内核。"
  },
  {
    id: ModuleType.Maker,
    title: "AInfinite Maker",
    subtitle: "工程 × 机器人 × 物理计算",
    color: "bg-amber-600",
    iconName: "Hammer",
    description: "构建连接数字代码与物理世界的桥梁。",
    whatIsIt: "从“积木搭建”跃升至“工程创造”。通过传感器、电机与微控制器，让孩子亲手构建能够与现实世界互动的智能硬件系统。",
    examples: [
      "智能机器人控制",
      "物联网 (IoT) 传感器应用",
      "自动化机械结构设计",
      "机电一体化项目原型制作"
    ],
    skills: ["工程系统思维", "物理计算 (Physical Computing)", "硬件调试与问题解决", "设计-构建-测试闭环"],
    whyEssential: "理解 AI 如何控制物理世界，是掌握未来自动化与智能硬件产业的基础。"
  },
  {
    id: ModuleType.Coder,
    title: "AInfinite Coder",
    subtitle: "逻辑 × 算法 × 计算思维",
    color: "bg-blue-600",
    iconName: "Terminal",
    description: "奠定与机器对话的逻辑基石。",
    whatIsIt: "超越单纯的语法记忆，侧重于计算思维 (Computational Thinking)。学习如何拆解复杂问题，并通过算法策略构建高效的解决方案。",
    examples: [
      "算法逻辑可视化 (Scratch 高阶)",
      "游戏化编程与交互设计",
      "复杂系统模拟与建模",
      "策略算法与条件逻辑"
    ],
    skills: ["抽象逻辑思维", "算法设计与优化", "模块化问题拆解", "因果推理能力"],
    whyEssential: "编程是 AI 时代的通用语。懂代码逻辑，才能理解数字世界的底层运行规则。"
  },
  {
    id: ModuleType.Thinker,
    title: "AInfinite Thinker",
    subtitle: "AI 原理 × 模型思维 × 数据",
    color: "bg-violet-700",
    iconName: "Brain",
    description: "从 AI 使用者跃升为 AI 理解者。",
    whatIsIt: "体系中最高阶的认知模块。通过亲手训练模型，理解机器学习 (Machine Learning) 的黑盒原理，建立对数据的敏感度与批判性思维。",
    examples: [
      "机器学习全流程 (采集-训练-测试)",
      "图像/语音/文本模型训练",
      "数据偏差与伦理分析",
      "AI 决策机制探究"
    ],
    skills: ["模型思维 (Model Thinking)", "数据科学基础", "AI 原理认知", "人机协作元认知"],
    whyEssential: "Thinker 是大脑的中枢。理解 AI “如何思考”，才能更好地驾驭 AI 进行决策。"
  },
  {
    id: ModuleType.Lab,
    title: "AInfinite Lab",
    subtitle: "科学探究 × 假设验证",
    color: "bg-emerald-600",
    iconName: "FlaskConical",
    description: "保持对未知世界的敏锐好奇。",
    whatIsIt: "体系中的科学探究模块。通过跨学科的微实验与现象观察，培养'假设-验证'的科学思维。探索技术背后的物理与自然原理，建立逻辑推理能力与批判性思维。",
    examples: [
      "电子电路与导电性探索",
      "传感器与物理量化实验",
      "自然现象的科学解释",
      "探究式微课题研究"
    ],
    skills: ["科学探究精神", "敏锐观察力", "批判性提问能力", "第一性原理思考"],
    whyEssential: "好奇心是创新的源头，是驱动终身学习的内在动力。科学思维让孩子不仅知其然，更知其所以然。"
  }
];

export const COMPARISON_DATA: ComparisonRow[] = [
  {
    capability: "创造力 (Creator)",
    aiCanDo: "高效生成海量素材",
    aiCanReplace: false,
    humanValue: "赋予作品“意义”与“审美方向”"
  },
  {
    capability: "工程力 (Maker)",
    aiCanDo: "模拟与计算",
    aiCanReplace: false,
    humanValue: "物理世界的真实构建与交互"
  },
  {
    capability: "逻辑力 (Coder)",
    aiCanDo: "生成代码片段",
    aiCanReplace: false,
    humanValue: "制定系统规则与架构设计"
  },
  {
    capability: "思辨力 (Thinker)",
    aiCanDo: "基于数据推理",
    aiCanReplace: false,
    humanValue: "价值判断、伦理决策与目标设定"
  },
  {
    capability: "探索力 (Lab)",
    aiCanDo: "检索已知知识",
    aiCanReplace: false,
    humanValue: "对未知的渴望与提出好问题"
  }
];

export const ICONS: Record<string, React.FC<any>> = {
  Palette,
  Hammer,
  Terminal,
  Brain,
  FlaskConical
};