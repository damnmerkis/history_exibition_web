export function Footer() {
  return (
    <footer className="border-t border-ink-700/40 bg-ink-950 py-10">
      <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">
          Исторический костюм как язык эпохи
        </p>
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">
          Культурно-образовательный проект · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
