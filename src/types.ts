export type ModelId =
  | 'claude'
  | 'chatgpt'
  | 'gemini'
  | 'grok'
  | 'deepseek'
  | 'mistral'
  | 'perplexity'
  | 'llama'
  | 'qwen'
  | 'copilot'
  | 'midjourney';

export type Category =
  | 'coding'
  | 'sites'
  | 'learning'
  | 'chat'
  | 'images';

export interface ModelFeature {
  title: string;
  description: string;
}

export interface ModelLimitation {
  title: string;
  description: string;
}

export interface Model {
  id: ModelId;
  name: string;
  vendor: string;
  tagline: string;
  description: string;
  categories: Category[];
  /** Short badge such as "Новейшая версия". */
  badge?: string;
  /** Tailwind-free brand color used for logo tile. */
  brandColor: string;
  /** Two-letter mark shown inside the logo tile. */
  mark: string;
  contextWindow: string;
  strengths: string[];
  features: ModelFeature[];
  limitations: ModelLimitation[];
  bestFor: string[];
  website: string;
  pricing: string;
  availability: string;
  /** Practical instructions rendered on the model page. */
  howTo: string[];
  /** Prompt tips specific to the model. */
  promptTips: string[];
  /** ISO date of "last reviewed" label. */
  updated: string;
}

export type ProjectType =
  | 'shop'
  | 'cashback'
  | 'saas'
  | 'finance'
  | 'portfolio'
  | 'game2d'
  | 'strategy'
  | 'aibot'
  | 'tgbot'
  | 'habits'
  | 'finance-manager'
  | 'landing'
  | 'visiting-card'
  | 'corporate'
  | 'blog'
  | 'food-delivery'
  | 'crm';

export interface Prompt {
  id: string;
  title: string;
  summary: string;
  projectType: ProjectType;
  models: ModelId[];
  tags: string[];
  /** Full technical specification prompt. */
  body: string;
  updated: string;
}

export interface Guide {
  id: string;
  model: ModelId | 'general';
  title: string;
  summary: string;
  minutes: number;
  sections: GuideSection[];
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  example?: string;
}
