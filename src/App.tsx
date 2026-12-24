import { Suspense, lazy } from 'react';
import { useRoute } from './app/useRoute';
import { NAV_ITEMS } from './app/navigation';
import { Shell } from './components/layout/Shell';
import { HomePage } from './features/home/HomePage';
import { NotFoundPage } from './features/common/NotFoundPage';
import styles from './App.module.css';

const CatalogPage = lazy(() =>
  import('./features/catalog/CatalogPage').then((m) => ({ default: m.CatalogPage })),
);
const ModelPage = lazy(() =>
  import('./features/catalog/ModelPage').then((m) => ({ default: m.ModelPage })),
);
const PromptsPage = lazy(() =>
  import('./features/prompts/PromptsPage').then((m) => ({ default: m.PromptsPage })),
);
const PromptPage = lazy(() =>
  import('./features/prompts/PromptPage').then((m) => ({ default: m.PromptPage })),
);
const LearnPage = lazy(() =>
  import('./features/learn/LearnPage').then((m) => ({ default: m.LearnPage })),
);
const GuidePage = lazy(() =>
  import('./features/learn/GuidePage').then((m) => ({ default: m.GuidePage })),
);
const BuilderPage = lazy(() =>
  import('./features/builder/BuilderPage').then((m) => ({ default: m.BuilderPage })),
);
const ComparePage = lazy(() =>
  import('./features/compare/ComparePage').then((m) => ({ default: m.ComparePage })),
);
const ExamplesPage = lazy(() =>
  import('./features/examples/ExamplesPage').then((m) => ({ default: m.ExamplesPage })),
);
const ExamplePage = lazy(() =>
  import('./features/examples/ExamplePage').then((m) => ({ default: m.ExamplePage })),
);
const FavoritesPage = lazy(() =>
  import('./features/common/FavoritesPage').then((m) => ({ default: m.FavoritesPage })),
);
const RecentPage = lazy(() =>
  import('./features/common/RecentPage').then((m) => ({ default: m.RecentPage })),
);

const KNOWN_ROUTES = new Set([
  '',
  'home',
  'catalog',
  'model',
  'prompts',
  'prompt',
  'learn',
  'guide',
  'examples',
  'example',
  'builder',
  'compare',
  'favorites',
  'recent',
]);

/** Resolves the active nav item id for header highlighting (param routes map to their section). */
function activeNavId(routeName: string): string {
  if (routeName === 'model') return 'catalog';
  if (routeName === 'prompt') return 'prompts';
  if (routeName === 'guide') return 'learn';
  if (routeName === 'example') return 'examples';
  if (routeName === 'home') return '';
  return NAV_ITEMS.some((item) => item.id === routeName) || routeName === '' ? routeName : 'notfound';
}

export default function App() {
  const [route, navigate] = useRoute();

  const renderPage = () => {
    const { name, param } = route;
    if (name !== '' && !KNOWN_ROUTES.has(name)) return <NotFoundPage onNavigate={navigate} />;

    switch (name) {
      case 'catalog':
        return <CatalogPage initialCategory={param} onNavigate={navigate} />;
      case 'model':
        return <ModelPage id={param} onNavigate={navigate} />;
      case 'prompts':
        return <PromptsPage onNavigate={navigate} />;
      case 'prompt':
        return <PromptPage id={param} onNavigate={navigate} />;
      case 'learn':
        return <LearnPage onNavigate={navigate} />;
      case 'guide':
        return <GuidePage id={param} onNavigate={navigate} />;
      case 'examples':
        return <ExamplesPage onNavigate={navigate} />;
      case 'example':
        return <ExamplePage id={param} onNavigate={navigate} />;
      case 'builder':
        return <BuilderPage />;
      case 'compare':
        return <ComparePage onNavigate={navigate} />;
      case 'favorites':
        return <FavoritesPage onNavigate={navigate} />;
      case 'recent':
        return <RecentPage onNavigate={navigate} />;
      case '':
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Shell activeId={activeNavId(route.name)} onNavigate={navigate}>
      <Suspense fallback={<div className={styles.loader}>Загрузка…</div>}>{renderPage()}</Suspense>
    </Shell>
  );
}
