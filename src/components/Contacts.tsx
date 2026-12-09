import { ArrowUpRight, Github, Mail, Send, Youtube } from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './ui/SpotlightCard';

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
    <section id="contacts" className="bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">Контакты</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactLinks.map((link, i) => (
            <Reveal key={link.label} delay={80 + i * 70} className="h-full">
              <SpotlightCard className="h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between p-6"
                >
                  <div className="flex items-center justify-between">
                    <link.icon className="h-6 w-6 text-zinc-50" />
                    <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-50" />
                  </div>
                  <span className="mt-8 text-sm font-semibold text-zinc-50">{link.label}</span>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
