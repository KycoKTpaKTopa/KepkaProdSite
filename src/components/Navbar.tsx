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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-paper/90 backdrop-blur border-b border-ink/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="text-base font-extrabold tracking-tight">
          kepka<span className="text-steel"> prod</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              to={{ pathname: '/', hash: link.href }}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-steel transition-colors duration-200 hover:bg-mist hover:text-ink sm:px-4"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/details"
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-200 sm:px-4 ${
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
