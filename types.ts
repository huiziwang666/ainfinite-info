export enum ModuleType {
  Creator = 'Creator',
  Maker = 'Maker',
  Coder = 'Coder',
  Thinker = 'Thinker',
  Lab = 'Lab',
}

export interface ModuleData {
  id: ModuleType;
  title: string;
  subtitle: string;
  color: string;
  iconName: string;
  description: string;
  whatIsIt: string;
  examples: string[];
  skills: string[];
  whyEssential: string;
}

export interface ComparisonRow {
  capability: string;
  aiCanDo: string;
  aiCanReplace: boolean;
  humanValue: string;
}