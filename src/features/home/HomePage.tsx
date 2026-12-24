import { ArrowRight, Code2, Globe2, GraduationCap, MessageSquare, Image, Sparkles, Search } from 'lucide-react';
import { LEAD_MODELS, MODELS, modelsByCategory } from '../../data/models';
import { PROMPTS } from '../../data/prompts';
import { GUIDES } from '../../data/guides';
import { useFavorites } from '../../lib/storage';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ModelCard } from '../../components/ui/ModelCard';
import { PromptCard } from '../../components/ui/PromptCard';
import styles from './HomePage.module.css';

interface HomePageProps {
  onNavigate: (href: string) => void;
}

const USE_CASES = [
  {
    category: 'coding' as const,
    icon: Code2,
    title: 'Программирование',
    text: 'Модели, которые уверенно держат большой код, делают рефакторинг и пишут тесты.',
  },
  {
    category: 'sites' as const,
    icon: Globe2,
    title: 'Создание сайтов',
    text: 'Быстрый запуск лендингов, портфолио и веб-приложений по описанию задачи.',
  },
  {
    category: 'learning' as const,
    icon: GraduationCap,
    title: 'Обучение',
    text: 'Разбор сложных тем простыми словами, проверка знаний и подготовка к интервью.',
  },
  {
    category: 'chat' as const,
    icon: MessageSquare,
    title: 'Общение',
    text: 'Быстрые ответы на бытовые и рабочие вопросы, переписка и черновики текстов.',
  },
  {
    category: 'images' as const,
    icon: Image,
    title: 'Изображения',
    text: 'Генерация и редактирование иллюстраций, макетов и обложек по описанию.',
  },
];

const STEPS = [
  {
    title: 'Выберите нейросеть',
    text: 'Сравните модели по коду, контексту и цене — без домыслов, только проверяемые характеристики.',
  },
  {
    title: 'Возьмите готовый промпт',
    text: 'Библиотека ТЗ для магазина, SaaS, игр, ботов и дашбордов: скопируйте и подставьте свои данные.',
  },
  {
    title: 'Соберите свой промпт',
    text: 'Конструктор формирует структурированное ТЗ: роль, функции, дизайн, стек, критерии готовности.',
  },
  {
    title: 'Итерируйте с умом',
    text: 'Руководства объясняют, как работать этапами и тратить меньше токенов на каждую задачу.',
  },
];

/** Landing page: hero, lead models, use-case picks, popular prompts and how it works. */
export function HomePage({ onNavigate }: HomePageProps) {
  const { has, toggle } = useFavorites();
  const popularPrompts = PROMPTS.slice(0, 3);
  const guides = GUIDES.slice(0, 3);

  return (
    <>
      <section className={styles.hero}>
        <span className={styles.heroBadge}>
          <Sparkles size={13} /> Платформа для вайбкодинга
        </span>
        <h1 className={styles.heroTitle}>
          Создавай больше. <span className={styles.heroAccent}>Кодируй с ИИ</span>
        </h1>
        <p className={styles.heroLead}>
          VIBECODING — это навигатор по нейросетям: каталог актуальных моделей, библиотека технических
          промптов, обучение промптингу и конструктор ТЗ. Один сайт вместо десятка вкладок.
        </p>

        <div className={styles.heroActions}>
          <Button size="lg" icon={<Sparkles size={17} />} onClick={() => onNavigate('#/catalog')}>
            Исследовать нейросети
          </Button>
          <Button
            size="lg"
            variant="secondary"
            icon={<Search size={17} />}
            onClick={() => onNavigate('#/prompts')}
          >
            Найти промпт
          </Button>
        </div>

        <div className={styles.heroStats}>
          <div className={styles.stat}>
            <p className={styles.statValue}>{MODELS.length}</p>
            <p className={styles.statLabel}>актуальных моделей</p>
          </div>
          <div className={styles.stat}>
            <p className={styles.statValue}>{PROMPTS.length}</p>
            <p className={styles.statLabel}>готовых технических ТЗ</p>
          </div>
          <div className={styles.stat}>
            <p className={styles.statValue}>{GUIDES.length}</p>
            <p className={styles.statLabel}>практических руководств</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Три модели, которые задают темп</h2>
            <p className={styles.sectionSub}>
              Передовые модели для кода и проектов с ИИ. Полный список с фильтрами — в каталоге.
            </p>
          </div>
          <Button variant="ghost" icon={<ArrowRight size={16} />} onClick={() => onNavigate('#/catalog')}>
            Все нейросети
          </Button>
        </div>
        <div className={styles.grid3}>
          {LEAD_MODELS.map((model) => (
            <ModelCard key={model.id} model={model} favorite={has(model.id)} onToggleFavorite={toggle} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Лучший ИИ под вашу задачу</h2>
            <p className={styles.sectionSub}>
              Подборки по сценариям: от программирования до изображений. Клик открывает сразу отфильтрованный каталог.
            </p>
          </div>
        </div>
        <div className={styles.grid4}>
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const picks = modelsByCategory(item.category).slice(0, 3);
            return (
              <a
                key={item.category}
                className={styles.useCase}
                href={`#/catalog/${item.category}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`#/catalog/${item.category}`);
                }}
              >
                <span className={styles.useCaseIcon}>
                  <Icon size={19} />
                </span>
                <h3 className={styles.useCaseTitle}>{item.title}</h3>
                <p className={styles.useCaseText}>{item.text}</p>
                <div className={styles.useCaseList}>
                  {picks.map((model) => (
                    <span key={model.id} className={styles.chip}>
                      {model.name}
                    </span>
                  ))}
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Популярные промпты</h2>
            <p className={styles.sectionSub}>
              Готовые ТЗ с ролью ИИ, функциями, архитектурой и критериями готовности. Каждый — под свой проект.
            </p>
          </div>
          <Button variant="ghost" icon={<ArrowRight size={16} />} onClick={() => onNavigate('#/prompts')}>
            Вся библиотека
          </Button>
        </div>
        <div className={styles.grid3}>
          {popularPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} favorite={has(prompt.id)} onToggleFavorite={toggle} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Как работает платформа</h2>
            <p className={styles.sectionSub}>Четыре шага от идеи до работающего проекта с ИИ.</p>
          </div>
        </div>
        <div className={styles.steps}>
          {STEPS.map((step) => (
            <div key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Начните с практики</h2>
            <p className={styles.sectionSub}>Короткие руководства, которые сразу окупаются в работе с моделями.</p>
          </div>
          <Button variant="ghost" icon={<ArrowRight size={16} />} onClick={() => onNavigate('#/learn')}>
            Все руководства
          </Button>
        </div>
        <div className={styles.grid3}>
          {guides.map((guide) => (
            <a
              key={guide.id}
              className={styles.useCase}
              href={`#/guide/${guide.id}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(`#/guide/${guide.id}`);
              }}
            >
              <Badge tone="accent">{guide.minutes} мин</Badge>
              <h3 className={styles.useCaseTitle}>{guide.title}</h3>
              <p className={styles.useCaseText}>{guide.summary}</p>
              <span className={styles.chip}>Читать руководство</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
