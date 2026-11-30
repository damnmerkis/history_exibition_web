import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { Shirt, Clapperboard } from 'lucide-react';

export function Idea() {
  return (
    <section id="idea" className="relative bg-ink-950 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="02" label="Идея проекта" />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 max-w-3xl font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            Одежда хранит больше,
            <span className="italic text-gold-400"> чем кажется</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Images */}
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal delay={150}>
              <div className="group relative aspect-[3/4] overflow-hidden">
                <img
                  src="https://static.tildacdn.pub/tila6438-6135-4465-b338-346364323062/__2_5_1.png"
                  alt="Манекен в историческом костюме в экспозиции"
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
              </div>
            </Reveal>
            <Reveal delay={300} className="sm:mt-12">
              <div className="group relative aspect-[3/4] overflow-hidden">
                <img
                  src="https://static.tildacdn.pub/tila6239-6662-4538-b035-323134653065/noroot.png"
                  alt="Крупный план пуговицы и шерстяной ткани"
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <Reveal delay={200}>
              <p className="text-lg leading-relaxed text-ink-200">
                Фасон, ткань, пуговица, потёртость — по таким деталям читается
                эпоха: социальная роль человека, его быт, привычки и характер.
                <span className="mt-4 block font-serif text-xl italic text-ink-100">
                  Костюм — это документ времени,
                </span>
                <span className="text-ink-300">
                  {' '}только написанный не словами, а силуэтом и строчкой.
                </span>
              </p>
            </Reveal>

            <div className="mt-12 space-y-px border-y border-ink-700/50">
              <Reveal delay={350}>
                <article className="group flex items-start gap-5 border-b border-ink-700/50 py-7 transition-colors hover:bg-ink-900/40">
                  <Shirt className="mt-1 shrink-0 text-gold-500" size={22} />
                  <div>
                    <h3 className="font-serif text-xl text-ink-50">
                      Историческая одежда 1940–1950-х годов
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">
                      Фасоны, материалы, детали и их культурные значения — как
                      одежда рассказывает о своём времени.
                    </p>
                  </div>
                </article>
              </Reveal>
              <Reveal delay={450}>
                <article className="group flex items-start gap-5 py-7 transition-colors hover:bg-ink-900/40">
                  <Clapperboard className="mt-1 shrink-0 text-gold-500" size={22} />
                  <div>
                    <h3 className="font-serif text-xl text-ink-50">
                      Создание костюма для кино
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">
                      Поиск референсов, работа с исторической достоверностью и
                      адаптация одежды для экрана.
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
