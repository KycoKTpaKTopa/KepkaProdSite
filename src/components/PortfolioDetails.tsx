import {
  ArrowLeft,
  CheckCircle2,
  Clapperboard,
  Code2,
  Github,
  LayoutDashboard,
  Mail,
  Send,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import PillarGrid from './ui/pillar-grid';
import SpotlightCard from './ui/SpotlightCard';

const githubUrl = 'https://github.com/KycoKTpaKTopa';

const projects = [
  {
    icon: Send,
    category: 'Telegram Bot',
    title: 'Telegram RPG & Utility Bot',
    description:
      'Учебно-практический бот на Python для обработки команд и простых игровых сценариев.',
    tags: ['Python', 'Telegram API', 'SQLite'],
  },
  {
    icon: LayoutDashboard,
    category: 'AI',
    title: 'AI Workflow & Log Analyzer',
    description:
      'Учебный инструмент для отправки запросов к LLM API и структурированного отображения ответов.',
    tags: ['React', 'TypeScript', 'LLM API'],
  },
  {
    icon: Code2,
    category: 'Web',
    title: 'kepka prod Portfolio & CI/CD',
    description:
      'Адаптивный статический сайт-портфолио на React и Vite с простыми проверками в GitHub Actions.',
    tags: ['React', 'Vite', 'Tailwind', 'GitHub Actions'],
  },
  {
    icon: Clapperboard,
    category: 'Video',
    title: 'Video Editing & Motion Showcase',
    description:
      'Практика монтажа учебных роликов: динамика кадра, работа со звуком и подготовка к публикации.',
    tags: ['Монтаж видео', 'Звук', 'Подготовка контента'],
  },
];

const courses = [
  {
    title: 'Профильное IT-обучение (Колледж)',
    description:
      'Изучение программирования, проектирования баз данных, архитектуры ПО и компьютерных сетей.',
    status: 'База',
  },
  {
    title: 'Современный фронтенд: React, TypeScript и Tailwind',
    description:
      'Самостоятельное изучение компонентного подхода, адаптивной верстки и сборки проектов через Vite.',
    status: 'Практика',
  },
  {
    title: 'Разработка Telegram-ботов и интеграция AI',
    description:
      'Практика работы с Python, REST API, языковыми моделями и автоматизацией задач.',
    status: 'В процессе',
  },
];

const achievements = [
  {
    icon: CheckCircle2,
    title: 'Проверки в GitHub Actions',
    description:
      'Настройка учебного workflow для запуска проверок сборки и линтера при изменениях проекта.',
  },
  {
    icon: Clapperboard,
    title: 'Монтаж видео',
    description:
      'Практика монтажа учебных видеороликов и работы со звуковыми дорожками.',
  },
  {
    icon: CheckCircle2,
    title: 'Основы администрирования',
    description:
      'Практическое знакомство с сетями, Linux-окружением и настройкой учебных сервисов.',
  },
];

export default function PortfolioDetails() {
  return (
    <div className="bg-zinc-950">
      <section className="relative overflow-hidden pt-32 sm:pt-40">
        <PillarGrid className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-zinc-950/90" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 pb-20 sm:pb-24">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-4 py-2 text-sm font-semibold text-zinc-50 transition-colors duration-200 hover:border-white/25 hover:bg-zinc-900"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Портфолио и опыт
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
              Проекты, обучение и практический опыт
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Подробный обзор моих практических навыков в IT, разработке и креативе
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">01</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Расширенные проекты
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={70 + index * 60} className="h-full">
                <SpotlightCard className="h-full">
                  <article className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-950 text-zinc-50">
                        <project.icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-400">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold leading-snug text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1.5 text-xs font-semibold text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">02</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Обучение и направления практики
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {courses.map((course, index) => (
              <Reveal key={course.title} delay={70 + index * 70} className="h-full">
                <SpotlightCard className="h-full">
                  <article className="h-full p-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-950">
                        {course.status}
                      </span>
                      <span className="text-sm font-bold text-zinc-400">0{index + 1}</span>
                    </div>
                    <h3 className="mt-8 text-lg font-bold leading-snug text-zinc-50">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{course.description}</p>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">03</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Практические достижения и бэкграунд
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.title} delay={70 + index * 70} className="h-full">
                <SpotlightCard className="h-full">
                  <article className="h-full p-6">
                    <achievement.icon className="h-7 w-7 text-zinc-50" />
                    <h3 className="mt-6 text-lg font-bold leading-snug text-zinc-50">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {achievement.description}
                    </p>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">04</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Соцсети и площадки
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              Быстрый способ связаться, посмотреть код или открыть площадку с работами.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://t.me/kycoktpaktopa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-zinc-200"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-zinc-50 transition-colors duration-300 hover:border-white hover:bg-white hover:text-zinc-950"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.youtube.com/@KycoKTpaKTopa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-zinc-50 transition-colors duration-300 hover:border-white hover:bg-white hover:text-zinc-950"
              >
                <Youtube className="h-4 w-4" />
                YouTube
              </a>
              <a
                href="mailto:tpaktopakycok@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-zinc-50 transition-colors duration-300 hover:border-white hover:bg-white hover:text-zinc-950"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
