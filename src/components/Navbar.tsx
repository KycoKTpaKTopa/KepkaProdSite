import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { href: '#about', label: 'Обо мне' },
  { href: '#projects', label: 'Проекты' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-paper/90 backdrop-blur border-ink/10'
          : 'bg-transparent border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-4 sm:px-8">
        <Link
          to="/"
          className={`whitespace-nowrap text-sm font-extrabold tracking-tight sm:text-base ${
            scrolled ? 'text-ink' : 'text-white'
          }`}
        >
          kepka<span className={scrolled ? 'text-steel' : 'text-white/80'}> prod</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex sm:gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                to={{ pathname: '/', hash: link.href }}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 sm:px-4 ${
                  scrolled
                    ? 'text-steel hover:bg-mist hover:text-ink'
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            to="/details"
            className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm ${
              location.pathname === '/details'
                ? 'bg-ink text-white'
                : 'bg-ink text-white hover:bg-black'
            }`}
          >
            Подробнее
          </Link>
        </div>
      </nav>
    </header>
  );
}
