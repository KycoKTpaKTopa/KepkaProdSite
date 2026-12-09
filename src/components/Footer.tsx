import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="border-t border-white/5 bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-400">
          © 2026 kepka prod (Кепка). Статический сайт на React и Vite.
        </p>
        {pathname === '/details' && (
          <Link
            to="/"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            ← На главную
          </Link>
        )}
      </div>
    </footer>
  );
}
