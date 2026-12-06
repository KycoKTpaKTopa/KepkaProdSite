import { Code2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

const projects = [
  {
    title: 'Telegram RPG & Utility Bot',
    description:
      'Многофункциональный бот для ролевых игр и комьюнити со сложной системой бросков кубиков, статистикой и автоматизацией.',
    tags: ['Python', 'Telegram API', 'Automation'],
  },
  {
    title: 'AI Workflow & Web Dashboard',
    description:
      'Веб-интерфейс для работы с языковыми моделями, анализа логов и генерации контента.',
    tags: ['React', 'TypeScript', 'AI API'],
  },
  {
    title: 'kepka prod Portfolio',
    description:
      'Минималистичный адаптивный сайт-визитка с настроенным CI/CD и сканерами безопасности.',
    tags: ['Vite', 'Tailwind', 'GitHub Actions'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-mist">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Проекты</h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-ink" />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={80 + i * 80}>
              <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition-transform duration-300 group-hover:scale-105">
                  <Code2 className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2 border-t border-ink/10 pt-5">
                  <Link
                    to="/details"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
                  >
                    Подробнее
                  </Link>
                  <Link
                    to="/details"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Демо
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={260}>
          <div className="mt-10 flex justify-center">
            <Link
              to="/details"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-black hover:shadow-lg"
            >
              Подробнее о проектах и опыте →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
