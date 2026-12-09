import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { href: '#about', label: 'Обо мне' },
  { href: '#projects', label: 'Проекты' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-6 py-4">
        <Link
          to="/"
          className="whitespace-nowrap text-sm font-bold tracking-tight text-zinc-50 sm:text-base"
        >
          kepka<span className="text-zinc-400"> prod</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex sm:gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                to={{ pathname: '/', hash: link.href }}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:bg-white/10 hover:text-zinc-50 sm:px-4"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            to="/details"
            className="whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors duration-200 hover:bg-zinc-200 sm:px-4 sm:text-sm"
          >
            Подробнее
          </Link>
        </div>
      </nav>
    </header>
  );
}
