import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="https://static.tildacdn.pub/tila6136-3364-4835-b164-376261656166/__2_3.png"
          alt="Архивный кадр исторического костюма"
          className="h-full w-full object-cover opacity-40 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/50 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="mb-8 animate-fade-in font-mono text-xs uppercase tracking-ultrawide text-gold-500 opacity-0 [animation-delay:200ms]">
          Культурно-образовательный проект · Пять сцен · Два фильма
        </p>

        <h1 className="font-serif text-5xl font-light leading-[1.05] text-ink-50 opacity-0 animate-fade-up sm:text-7xl lg:text-8xl [animation-delay:400ms]">
          Исторический костюм
          <span className="mt-3 block italic text-gold-400">как язык эпохи</span>
        </h1>

        <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-ink-200 opacity-0 animate-fade-up sm:text-lg [animation-delay:700ms]">
          Выставка по материалам фильмов
          <span className="text-ink-50"> «Суворовец. 1944»</span> и
          <span className="text-ink-50"> «Суворовец. День Победы»</span>.
        </p>

        <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic text-ink-300 opacity-0 animate-fade-up [animation-delay:900ms]">
          «У каждой эпохи свой язык. Всегда он начинается с одежды.»
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 opacity-0 animate-fade-up [animation-delay:1100ms] sm:flex-row sm:justify-center">
          <a
            href="#idea"
            className="group inline-flex items-center gap-3 border border-gold-500/60 px-8 py-4 font-mono text-xs uppercase tracking-widest text-gold-500 transition-all duration-300 hover:bg-gold-500 hover:text-ink-950"
          >
            Смотреть проект
            <ChevronDown size={14} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#collaboration"
            className="inline-flex items-center gap-3 px-8 py-4 font-mono text-xs uppercase tracking-widest text-ink-300 transition-colors hover:text-gold-500"
          >
            Сотрудничество
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-ultrawide text-ink-400">
            Прокрутите вниз
          </span>
          <div className="h-12 w-px overflow-hidden bg-ink-700">
            <div className="h-1/2 w-full animate-[fade-in_1.4s_ease_infinite_alternate] bg-gold-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
