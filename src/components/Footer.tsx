import { Github, Mail, Send, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerLinks = [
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

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-400">
            © 2026 kepka prod (Кепка). Статический сайт на React и Vite.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold text-zinc-400 transition-colors duration-200 hover:border-white/25 hover:text-zinc-50"
              >
                <link.icon className="h-3.5 w-3.5" />
                {link.label}
              </a>
            ))}
            <Link
              to="/details"
              className="rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors duration-200 hover:bg-zinc-200"
            >
              Подробнее
            </Link>
          </div>
        </div>
        <div className="mt-6 border-t border-white/10 pt-5">
          <Link
            to="/"
            className="text-sm font-semibold text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            На главную
          </Link>
        </div>
      </div>
    </footer>
  );
}
