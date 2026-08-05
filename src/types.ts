export type Category = 'All' | 'AI & ML' | 'Cloud & DevOps' | 'Cybersecurity' | 'Full Stack' | 'Data & Analytics';

export type PageRoute = 'home' | 'skills' | 'calculator' | 'roadmaps' | 'role-detail';

export interface MarketRole {
  id: string;
  title: string;
  category: Category;
  demandScore: number; // 0 - 100
  growthRate: string; // e.g. "+142%"
  avgSalary: string; // e.g. "$130k - $185k"
  description: string;
  whyInDemand: string;
  keyTools: string[];
  learningRoadmap: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  remoteFriendly: boolean;
}

export interface DeploymentPlatform {
  name: string;
  badge: string;
  freeDomainExample: string;
  buildCmd: string;
  outputDir: string;
  steps: string[];
  recommendedFor: string;
}

