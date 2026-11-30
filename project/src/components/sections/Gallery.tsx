import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';

const SCENES = [
  {
    img: 'https://static.tildacdn.pub/tila6136-3364-4835-b164-376261656166/__2_3.png',
    title: 'Сцена I',
    note: 'Архивный кадр',
  },
  {
    img: 'https://static.tildacdn.pub/tila3235-6464-4533-b837-316364346164/photo-1760612314892-.jpg',
    title: 'Сцена II',
    note: 'Деталь головного убора',
  },
  {
    img: 'https://static.tildacdn.pub/tila3166-6338-4639-b163-316230376234/__2_6.png',
    title: 'Сцена IV',
    note: 'Тёмный зал с точечным светом',
  },
  {
    img: 'https://static.tildacdn.pub/tila6139-3334-4636-a232-633965643333/_2_.png',
    title: 'Сцена V',
    note: 'Ряд костюмов в закулисье',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative border-y border-ink-700/40 bg-ink-900 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="03" label="Галерея" />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 max-w-4xl font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            Пять сцен. Два фильма.
            <span className="italic text-gold-400"> Одна эпоха</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-300">
            Каждая сцена — отдельная глава выставки: свой масштаб кадра, свои
            детали костюма, свой предметный реквизит. Тексты ниже заполняются по
            подтверждённым материалам фильмов.
          </p>
        </Reveal>

        {/* Scene grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SCENES.map((scene, i) => (
            <Reveal key={scene.title} delay={i * 120}>
              <figure className="group relative aspect-[3/4] overflow-hidden">
                <img
                  src={scene.img}
                  alt={scene.note}
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <span className="font-mono text-[10px] uppercase tracking-ultrawide text-gold-500">
                    {scene.title}
                  </span>
                  <p className="mt-1 font-serif text-sm italic text-ink-100 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {scene.note}
                  </p>
                </figcaption>
                <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
