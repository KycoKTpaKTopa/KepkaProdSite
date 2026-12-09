import { Github, Mail, Send, Youtube } from 'lucide-react';
import Reveal from './Reveal';

const contactLinks = [
  {
    icon: Send,
    label: 'Telegram',
    href: 'https://t.me/kycoktpaktopa',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/KycoKTpaKTopa',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://www.youtube.com/@KycoKTpaKTopa',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:tpaktopakycok@gmail.com',
  },
];

export default function Contacts() {
  return (
    <section id="contacts" className="bg-paper">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Контакты</h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-ink" />
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal delay={80}>
            <p className="text-base leading-relaxed text-steel sm:text-lg">
              Связаться со мной можно напрямую по Telegram или Email. Код, публикации и видео
              доступны на GitHub и YouTube.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-3 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-white"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-2xl border border-ink/10 bg-mist p-6 sm:p-8">
              <h3 className="text-lg font-bold">О сайте</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel sm:text-base">
                Это статический сайт, размещённый на GitHub Pages. Форма обратной связи не
                используется: для связи есть прямые ссылки рядом.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
