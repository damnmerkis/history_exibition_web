import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '#idea', label: 'Идея' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#process', label: 'Процесс' },
  { href: '#space', label: 'Пространство' },
  { href: '#audience', label: 'Зрители' },
  { href: '#collaboration', label: 'Сотрудничество' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-950/90 backdrop-blur-md border-b border-ink-700/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-8xl items-center justify-between px-6 py-5 lg:px-12">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-gold-500/60 font-serif text-lg italic text-gold-500 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
            К
          </span>
          <span className="hidden font-serif text-sm leading-tight text-ink-100 sm:block">
            Исторический костюм
            <span className="block text-xs text-ink-400">как язык эпохи</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative font-mono text-xs uppercase tracking-widest text-ink-200 transition-colors hover:text-gold-500"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="text-ink-100 transition-colors hover:text-gold-500 lg:hidden"
          aria-label="Меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-ink-700/40 bg-ink-950/95 backdrop-blur-md transition-all duration-500 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-4">
          {LINKS.map((l) => (
            <li key={l.href} className="border-b border-ink-800/60 last:border-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-mono text-xs uppercase tracking-widest text-ink-200 transition-colors hover:text-gold-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
