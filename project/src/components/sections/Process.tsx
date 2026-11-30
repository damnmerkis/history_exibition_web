import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { Search, Layers, Scissors, CheckCheck, Camera } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    title: 'Изучение референсов',
    text: 'Поиск исторических источников, фотографий и изображений эпохи для понимания фасона и контекста.',
  },
  {
    icon: Layers,
    title: 'Подбор материалов',
    text: 'Выбор тканей, фурнитуры и деталей, которые соответствуют времени и социальному положению персонажа.',
  },
  {
    icon: Scissors,
    title: 'Создание костюма',
    text: 'Покрой и пошив с учётом того, как одежда будет выглядеть и двигаться в движении актёра.',
  },
  {
    icon: CheckCheck,
    title: 'Проверка исторических деталей',
    text: 'Сверка костюма с источниками: фасон, длина, строчка, головные уборы, обувь, аксессуары.',
  },
  {
    icon: Camera,
    title: 'Работа одежды в кадре',
    text: 'Проверка того, как костюм читается в свете, в движении и в общем плане сцены.',
  },
];

export function Process() {
  return (
    <section id="process" className="relative bg-ink-950 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="04" label="Процесс" />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 max-w-3xl font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            От исторического источника
            <span className="italic text-gold-400"> до кадра</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-300">
            Путь костюма начинается с архива и заканчивается тем, как ткань и
            силуэт ведут себя под светом камеры.
          </p>
        </Reveal>

        {/* Steps timeline */}
        <div className="mt-20 grid gap-px bg-ink-700/40 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 100}>
                <article className="group relative h-full bg-ink-950 p-8 transition-colors duration-500 hover:bg-ink-900">
                  <span className="font-mono text-xs text-gold-500/60">
                    0{i + 1}
                  </span>
                  <Icon
                    className="mt-6 text-gold-500 transition-transform duration-500 group-hover:scale-110"
                    size={28}
                  />
                  <h3 className="mt-5 font-serif text-lg leading-snug text-ink-50">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-400">
                    {step.text}
                  </p>
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Process images */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <Reveal>
            <figure className="group relative aspect-[16/10] overflow-hidden">
              <img
                src="https://static.tildacdn.pub/tila3463-6461-4530-a561-633165333666/noroot.png"
                alt="Работа с костюмом на съёмочной площадке"
                className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
            </figure>
          </Reveal>
          <Reveal delay={150}>
            <figure className="group relative aspect-[16/10] overflow-hidden">
              <img
                src="https://static.tildacdn.pub/tila3066-3261-4035-b838-623365393461/DSC00094.jpg"
                alt="Руки мастера за шитьём"
                className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
            </figure>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p className="mt-10 max-w-2xl border-l-2 border-gold-500/40 pl-5 font-serif text-base italic leading-relaxed text-ink-400">
            Примечание: этапы описывают работу над костюмом для кино. Эти этапы
            производства представлены в экспозиции выставки — состав
            подтверждается по материалам проекта.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
