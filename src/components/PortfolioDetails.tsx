import {
  ArrowLeft,
  CheckCircle2,
  Clapperboard,
  Code2,
  ExternalLink,
  Github,
  LayoutDashboard,
  Mail,
  Send,
  Trophy,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

const githubUrl = 'https://github.com/KycoKTpaKTopa';

const projects = [
  {
    icon: Send,
    category: 'Telegram Bot',
    title: 'Telegram RPG & Utility Bot',
    description:
      'Бот для автоматизации игровых сессий и управления комьюнити: система бросков кубиков, ролевые механики и админ-панель.',
    tags: ['Python', 'Telegram API', 'SQLite'],
  },
  {
    icon: LayoutDashboard,
    category: 'AI',
    title: 'AI Workflow & Log Analyzer',
    description:
      'Веб-инструмент для работы с LLM: разбор технических логов, генерация промптов и структурирование текста.',
    tags: ['React', 'TypeScript', 'LLM API'],
  },
  {
    icon: Code2,
    category: 'Web',
    title: 'kepka prod Portfolio & CI/CD',
    description:
      'Адаптивный сайт-портфолио с монохромным UI, динамической навигацией и автоматизированным пайплайном проверки безопасности.',
    tags: ['React', 'Vite', 'Tailwind', 'GitHub Actions'],
  },
  {
    icon: Clapperboard,
    category: 'Video',
    title: 'Video Editing & Motion Showcase',
    description:
      'Подборка смонтированных роликов, работа со звуком, динамикой кадра и визуальным ритмом.',
    tags: ['Premiere Pro', 'After Effects'],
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
    title: 'Внедрение DevSecOps-практик',
    description:
      'Настройка автоматического аудита зависимостей (npm audit) и статического анализа кода (SAST) в GitHub Actions.',
  },
  {
    icon: Trophy,
    title: 'Создание контента и видеомонтаж',
    description:
      'Опыт полного цикла производства видеороликов: от сценария и монтажа до саунд-дизайна.',
  },
  {
    icon: CheckCircle2,
    title: 'Настройка и администрирование',
    description:
      'Опыт развертывания игровых серверов, работы с сетями и Linux-окружением.',
  },
];

export default function PortfolioDetails() {
  return (
    <div className="bg-paper">
      <section className="bg-steel pt-32 text-white sm:pt-40">
        <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-24">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
              Портфолио и опыт
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
              Проекты, обучение и достижения
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Подробный обзор моих практических навыков в IT, разработке и креативе
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">01</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Расширенные проекты
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={70 + index * 60}>
                <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-xl sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white">
                      <project.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-ink/15 bg-mist px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-2 border-t border-ink/10 pt-5">
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <Link
                      to="/"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
                    >
                      Демо
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">02</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Обучение и пройденные курсы
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {courses.map((course, index) => (
              <Reveal key={course.title} delay={70 + index * 70}>
                <article className="rounded-2xl border border-ink/10 bg-mist p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:bg-paper hover:shadow-lg">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {course.status}
                    </span>
                    <span className="text-sm font-bold text-steel">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold leading-snug">{course.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{course.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">03</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Практические достижения и бэкграунд
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.title} delay={70 + index * 70}>
                <article className="h-full rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-lg">
                  <achievement.icon className="h-7 w-7 text-ink" />
                  <h3 className="mt-6 text-lg font-bold leading-snug">{achievement.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{achievement.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">04</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Соцсети и площадки
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-steel">
              Быстрый способ связаться, посмотреть код или открыть площадку с работами.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://t.me/kycoktpaktopa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.youtube.com/@KycoKTpaKTopa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
              >
                <Youtube className="h-4 w-4" />
                YouTube
              </a>
              <a
                href="mailto:tpaktopakycok@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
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
