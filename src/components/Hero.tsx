import { ArrowDown, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import PillarGrid from './ui/pillar-grid';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-zinc-950">
      <PillarGrid className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-36 sm:pb-32 sm:pt-48">
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            kepka prod
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
            Кепка
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 text-base font-semibold text-zinc-50 sm:text-xl">
            IT-студент • Веб-разработка, работа с LLM API и Telegram-боты
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Строю приватные и неопубликованные проекты руками: от веб-приложений и
            Telegram-ботов до интеграций с API языковых моделей.
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/projects"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:gap-3 hover:bg-zinc-200"
            >
              Смотреть проекты
              <ArrowDown className="h-4 w-4" />
            </Link>
            <Link
              to="/contacts"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-50 transition-colors duration-200 hover:border-white/25 hover:bg-zinc-900"
            >
              Связаться
              <Send className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
