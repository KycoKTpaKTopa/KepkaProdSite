import { ArrowDown, Send } from 'lucide-react';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="top" className="bg-steel">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 pt-32 text-center sm:px-8 sm:pb-28 sm:pt-40">
        <Reveal>
          <div className="rounded-full bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
            <div className="h-28 w-28 overflow-hidden rounded-full bg-mist sm:h-32 sm:w-32">
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="Стикер-аватар Кепки"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Кепка</h1>
            <span className="rounded-full border border-white/60 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              kepka prod
            </span>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 text-base font-medium text-white/90 sm:text-lg">
            IT-студент • Веб-разработка, работа с LLM API и Telegram-боты
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Изучаю и создаю веб-интерфейсы, Telegram-ботов и небольшие инструменты с Python
            и API языковых моделей. Практикуюсь в React, TypeScript и монтаже видео.
          </p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:gap-3 hover:bg-black hover:shadow-lg"
            >
              Смотреть проекты
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contacts"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-ink"
            >
              Связаться
              <Send className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
