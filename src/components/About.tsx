import { GraduationCap, Sparkles, Clapperboard } from 'lucide-react';
import Reveal from './Reveal';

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
    <section id="about" className="bg-paper">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Обо мне</h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-ink" />
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal delay={80}>
            <p className="text-base leading-relaxed text-steel sm:text-lg">
              Я изучаю IT и практикуюсь в разработке: собираю учебные веб-приложения на React,
              TypeScript и Vite, а также Telegram-ботов на Python.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel sm:text-lg">
              Работаю с API языковых моделей для небольших учебных задач: вызываю API,
              обрабатываю ответы и добавляю их в интерфейсы или ботов.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel sm:text-lg">
              Есть практический опыт монтажа видео: подбор динамики кадра, работа со звуком
              и базовая подготовка материалов для публикации.
            </p>
          </Reveal>

          <div className="space-y-7">
            {groups.map((group, i) => (
              <Reveal key={group.title} delay={120 + i * 80}>
                <div>
                  <div className="flex items-center gap-2">
                    <group.icon className="h-4 w-4 text-ink" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-ink">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-ink/15 bg-mist px-3.5 py-1.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
