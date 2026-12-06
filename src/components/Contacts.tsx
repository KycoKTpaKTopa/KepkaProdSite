import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Mail, Send, TriangleAlert } from 'lucide-react';
import Reveal from './Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const contactLinks = [
  {
    icon: Send,
    label: 'Telegram',
    href: 'https://t.me/@kycoktpaktopa',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/KycoKTpaKTopa',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:tpaktopakycok@gmail.com',
  },
];

export default function Contacts() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    window.setTimeout(() => {
      setStatus('sent');
      setName('');
      setContact('');
      setMessage('');
    }, 600);
  }

  const inputClasses =
    'w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-steel/60 outline-none transition-colors duration-200 focus:border-ink focus:ring-2 focus:ring-ink/10';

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
              Есть идея, проект или просто хотите сказать привет? Пишите в мессенджеры или
              оставьте сообщение через форму — я отвечу.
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
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ink/10 bg-mist p-6 sm:p-8"
            >
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
                    Имя
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ваше имя"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="contact" className="mb-1.5 block text-sm font-semibold">
                    Контакт / Email
                  </label>
                  <input
                    id="contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@example.com или @telegram"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Кратко опишите задачу или идею"
                    className={`${inputClasses} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>Отправка...</>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Отправить
                  </>
                )}
              </button>

              {status === 'sent' && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-ink">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Сообщение отправлено. Спасибо!
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-ink">
                  <TriangleAlert className="h-4 w-4 shrink-0" />
                  Не удалось отправить. Попробуйте ещё раз.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
