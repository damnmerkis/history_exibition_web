import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { Layers, Users, Lightbulb, Sun, Images, Hand } from 'lucide-react';

const FEATURES = [
  {
    icon: Layers,
    title: 'Пять сюжетных сцен',
    text: 'Пять глав вместо единой витрины: у каждой своя композиция и свой масштаб.',
  },
  {
    icon: Users,
    title: 'Манекены в костюмах персонажей',
    text: 'Одежда показана в объёме — так видны фасон, длина и посадка.',
  },
  {
    icon: Lightbulb,
    title: 'Реквизит и предметная среда',
    text: 'Вещи вокруг костюма задают бытовой и исторический контекст.',
  },
  {
    icon: Sun,
    title: 'Точный верхний свет',
    text: 'Точечное освещение выделяет детали: строчку, фактуру, фурнитуру.',
  },
  {
    icon: Images,
    title: 'Информационные материалы и фотографии из фильмов',
    text: 'Текст и кадры связывают экспозицию с исходным материалом.',
  },
];

export function Space() {
  return (
    <section id="space" className="relative border-y border-ink-700/40 bg-ink-900 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="05" label="Пространство" />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 max-w-3xl font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            Не просто смотреть.
            <span className="italic text-gold-400"> Исследовать</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-300">
            Экспозиция устроена как последовательность сцен: посетитель проходит
            от одной главы к другой и рассматривает детали вблизи — манекены,
            реквизит и предметную среду под точечным светом.
          </p>
        </Reveal>

        {/* Feature image + interactive items */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <figure className="group relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-full">
              <img
                src="https://static.tildacdn.pub/tila3139-6161-4735-a133-303263373733/_1.JPG"
                alt="Зал выставки с манекеном под точечным светом"
                className="h-full w-full object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
            </figure>
          </Reveal>

          <div className="flex flex-col justify-center">
            <ul className="space-y-px">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.title} delay={i * 100}>
                    <li className="group flex items-start gap-5 border-b border-ink-700/50 py-6 transition-colors hover:bg-ink-950/40">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink-600 text-gold-500 transition-colors group-hover:border-gold-500/60 group-hover:bg-gold-500/10">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="font-serif text-lg text-ink-50">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{f.text}</p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ul>

            {/* Interactive note */}
            <Reveal delay={500}>
              <div className="mt-8 flex items-start gap-4 rounded-sm border border-gold-500/30 bg-gold-500/5 p-5">
                <Hand className="mt-0.5 shrink-0 text-gold-500" size={20} />
                <div>
                  <h3 className="font-serif text-base text-gold-400">
                    Интерактивные элементы
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-300">
                    Эти элементы обозначены в документах проекта как возможные.
                    Их наличие в экспозиции не подтверждено и уточняется.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
