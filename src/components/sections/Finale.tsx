import { Reveal } from '@/components/Reveal';
import { ArrowUpRight } from 'lucide-react';

export function Finale() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-32 lg:py-48">
      {/* Subtle background */}
      <div className="absolute inset-0">
        <img
          src="https://static.tildacdn.pub/tila6139-3334-4636-a232-633965643333/_2_.png"
          alt=""
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/80 to-ink-950" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-ultrawide text-gold-500">
            Финал — Память
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="mt-8 font-serif text-3xl font-light leading-[1.15] text-ink-50 sm:text-5xl lg:text-6xl">
            История сохраняется не только в документах.
            <span className="mt-4 block italic text-gold-400">
              Она остаётся в вещах, деталях и семейной памяти
            </span>
          </h2>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-14">
            <a
              href="https://vk.ru/wall-56295827_6020"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border-b border-gold-500/40 pb-2 font-serif text-lg text-ink-100 transition-colors hover:text-gold-400"
            >
              Студия игрового кино «Краски»
              <ArrowUpRight
                size={18}
                className="text-gold-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-16 h-px w-full origin-center animate-line-grow bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
        </Reveal>
      </div>
    </section>
  );
}
