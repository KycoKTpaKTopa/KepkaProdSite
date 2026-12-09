import { Bot, Code2, LayoutDashboard, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SpotlightCard from './ui/SpotlightCard';

type Project = {
  icon: LucideIcon;
  badge: string;
  title: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    icon: Bot,
    badge: 'Telegram Bot',
    title: 'Telegram RPG & Utility Bot',
    description:
      'Учебно-практический бот на Python: обработка команд, работа с данными и основы автоматизации.',
    tags: ['Python', 'Telegram API', 'Automation'],
  },
  {
    icon: LayoutDashboard,
    badge: 'AI / LLM',
    title: 'AI Workflow & Web Dashboard',
    description:
      'Учебный веб-интерфейс для отправки запросов к LLM API и отображения ответов.',
    tags: ['React', 'TypeScript', 'LLM API'],
  },
  {
    icon: Code2,
    badge: 'Web',
    title: 'kepka prod Portfolio',
    description:
      'Адаптивный статический сайт-визитка с простыми проверками в GitHub Actions.',
    tags: ['Vite', 'Tailwind', 'GitHub Actions'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">Проекты</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={80 + i * 80} className="h-full">
              <SpotlightCard className="h-full">
                <article className="group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-950 text-zinc-50 transition-transform duration-300 group-hover:scale-105">
                      <project.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {project.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-zinc-50">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 text-xs font-medium text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-5">
                    <Link
                      to="/details"
                      className="inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-zinc-200"
                    >
                      Подробнее
                    </Link>
                  </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={260}>
          <div className="mt-10 flex justify-center">
            <Link
              to="/details"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-zinc-200"
            >
              Подробнее о проектах и опыте →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
