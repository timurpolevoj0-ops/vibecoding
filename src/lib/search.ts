import { MODELS } from '../data/models';
import { PROMPTS, promptTypeLabel } from '../data/prompts';
import { GUIDES } from '../data/guides';
import { CATEGORY_LABELS } from '../data/models';

export interface SearchResult {
  id: string;
  title: string;
  meta: string;
  group: 'Нейросети' | 'Промпты' | 'Обучение';
  href: string;
  haystack: string;
}

function buildIndex(): SearchResult[] {
  const models: SearchResult[] = MODELS.map((model) => ({
    id: `model:${model.id}`,
    title: `${model.name} — ${model.vendor}`,
    meta: `${model.categories.map((c) => CATEGORY_LABELS[c]).join(', ')} · ${model.tagline}`,
    group: 'Нейросети',
    href: `#/model/${model.id}`,
    haystack: [model.name, model.vendor, model.tagline, model.description, ...model.strengths, ...model.bestFor]
      .join(' ')
      .toLowerCase(),
  }));

  const prompts: SearchResult[] = PROMPTS.map((prompt) => ({
    id: `prompt:${prompt.id}`,
    title: prompt.title,
    meta: `${promptTypeLabel(prompt.projectType)} · ${prompt.tags.join(', ')}`,
    group: 'Промпты',
    href: `#/prompt/${prompt.id}`,
    haystack: [prompt.title, prompt.summary, promptTypeLabel(prompt.projectType), ...prompt.tags]
      .join(' ')
      .toLowerCase(),
  }));

  const guides: SearchResult[] = GUIDES.map((guide) => ({
    id: `guide:${guide.id}`,
    title: guide.title,
    meta: `${guide.minutes} мин чтения · ${guide.summary}`,
    group: 'Обучение',
    href: `#/guide/${guide.id}`,
    haystack: [guide.title, guide.summary, ...guide.sections.map((s) => s.heading)].join(' ').toLowerCase(),
  }));

  return [...models, ...prompts, ...guides];
}

const INDEX = buildIndex();

/** Full-text-ish search across models, prompts and guides (all client-side). */
export function searchAll(query: string, limit = 12): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const words = q.split(/\s+/).filter(Boolean);

  const scored = INDEX.map((item) => {
    let score = 0;
    const title = item.title.toLowerCase();
    for (const word of words) {
      if (title.startsWith(word)) score += 5;
      else if (title.includes(word)) score += 3;
      if (item.haystack.includes(word)) score += 1;
    }
    return { item, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((entry) => entry.item);
}
