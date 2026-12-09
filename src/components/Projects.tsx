import { Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

const projects = [
  {
    title: 'Telegram RPG & Utility Bot',
    description:
      'Учебно-практический бот на Python: обработка команд, работа с данными и основы автоматизации.',
    tags: ['Python', 'Telegram API', 'Automation'],
  },
  {
    title: 'AI Workflow & Web Dashboard',
    description:
      'Учебный веб-интерфейс для отправки запросов к LLM API и отображения ответов.',
    tags: ['React', 'TypeScript', 'LLM API'],
  },
  {
    title: 'kepka prod Portfolio',
    description:
      'Адаптивный статический сайт-визитка с простыми проверками в GitHub Actions.',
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
                    className="inline-flex w-full items-center justify-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
                  >
                    Подробнее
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
