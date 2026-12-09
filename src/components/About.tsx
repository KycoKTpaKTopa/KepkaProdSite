import { GraduationCap, Sparkles, Clapperboard } from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './ui/SpotlightCard';

const groups = [
  {
    icon: GraduationCap,
    title: 'Web & Code',
    skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'GitHub Actions'],
  },
  {
    icon: Sparkles,
    title: 'AI & Bots',
    skills: ['Telegram Bot API', 'LLM API', 'Python', 'Автоматизация'],
  },
  {
    icon: Clapperboard,
    title: 'Creative',
    skills: ['Монтаж видео', 'Аудиодорожки', 'UI-прототипы'],
  },
];

export default function About() {
  return (
    <section id="about" className="bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">Обо мне</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal delay={80}>
            <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
              Я изучаю IT и практикуюсь в разработке: собираю учебные веб-приложения на React,
              TypeScript и Vite, а также Telegram-ботов на Python.
            </p>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Работаю с API языковых моделей для небольших учебных задач: вызываю API,
              обрабатываю ответы и добавляю их в интерфейсы или ботов.
            </p>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Есть практический опыт монтажа видео: подбор динамики кадра, работа со звуком
              и базовая подготовка материалов для публикации.
            </p>
          </Reveal>

          <div className="flex flex-col gap-3">
            {groups.map((group, i) => (
              <Reveal key={group.title} delay={120 + i * 80}>
                <SpotlightCard>
                  <div className="p-5">
                    <div className="flex items-center gap-2">
                      <group.icon className="h-4 w-4 text-zinc-50" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-50">
                        {group.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-zinc-950/60 px-3.5 py-1.5 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:border-white/25 hover:text-zinc-50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
