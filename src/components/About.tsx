import { GraduationCap, Sparkles, Clapperboard } from 'lucide-react';
import Reveal from './Reveal';

const groups = [
  {
    icon: GraduationCap,
    title: 'Web & Code',
    skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'Git'],
  },
  {
    icon: Sparkles,
    title: 'AI & Bots',
    skills: ['Telegram Bot API', 'LLM Integration', 'Prompt Engineering', 'Automation'],
  },
  {
    icon: Clapperboard,
    title: 'Creative',
    skills: ['Video Editing', 'UI/UX Prototyping'],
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
              Я изучаю IT и параллельно собираю собственные проекты: веб-приложения на React и
              TypeScript, а также Telegram-ботов, которые решают реальные задачи — от ролевых
              игр до автоматизации рутины.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel sm:text-lg">
              Активно интегрирую LLM и AI-инструменты в рабочий процесс: подбираю промпты,
              связываю модели с интерфейсами и превращаю нейросети в практичного помощника.
            </p>
            <p className="mt-5 text-base leading-relaxed text-steel sm:text-lg">
              Опыт монтажа видео дал мне сильное чувство визуального ритма и внимания к
              деталям — это заметно в интерфейсах, которые я проектирую.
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
