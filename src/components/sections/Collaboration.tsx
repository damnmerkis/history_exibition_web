import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { HandHeart, Presentation, Route, Megaphone, Sparkles } from 'lucide-react';

const COLLABORATIONS = [
  {
    icon: HandHeart,
    title: 'Поддержка экспозиции',
    text: 'Помощь в подготовке и показе выставки.',
  },
  {
    icon: Presentation,
    title: 'Образовательные мероприятия',
    text: 'Занятия и программы для школьников, студентов и педагогов.',
  },
  {
    icon: Route,
    title: 'Специальные экскурсии',
    text: 'Отдельные маршруты по сценам для групп и партнёров.',
  },
  {
    icon: Megaphone,
    title: 'Информационное партнёрство',
    text: 'Размещение новостей и анонсов проекта у ваших аудиторий.',
  },
  {
    icon: Sparkles,
    title: 'Совместные активности',
    text: 'Общие события, конкурсы и инициативы на базе выставки.',
  },
];

export function Collaboration() {
  return (
    <section
      id="collaboration"
      className="relative border-y border-ink-700/40 bg-ink-900 py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="07" label="Сотрудничество" />
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-6 font-mono text-xs uppercase tracking-ultrawide text-ink-400">
            Кино · история · музей
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="mt-6 max-w-3xl font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            Станьте <span className="italic text-gold-400">частью проекта</span>
          </h2>
        </Reveal>

        <Reveal delay={250}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-300">
            Выставка — культурно-образовательная инициатива, которая соединяет
            кино, историю и музейный опыт. Мы открыты к сотрудничеству на разных
            уровнях.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <Reveal>
            <figure className="group relative aspect-[4/5] overflow-hidden">
              <img
                src="https://static.tildacdn.pub/tila3234-6665-4737-b765-383439343966/_1.PNG"
                alt="Посетители рассматривают экспозицию"
                className="h-full w-full object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
            </figure>
          </Reveal>

          {/* Collaboration list */}
          <div className="flex flex-col justify-center">
            <ul className="space-y-px">
              {COLLABORATIONS.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={i * 100}>
                    <li className="group flex items-start gap-5 border-b border-ink-700/50 py-6 transition-colors hover:bg-ink-950/40">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink-600 text-gold-500 transition-colors group-hover:border-gold-500/60 group-hover:bg-gold-500/10">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="font-serif text-lg text-ink-50">{c.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{c.text}</p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={550}>
              <div className="mt-10 border-l-2 border-gold-500 pl-5">
                <p className="font-serif text-lg italic text-ink-100">
                  Расскажите, что вас интересует — мы обсудим формат участия.
                </p>
                <p className="mt-3 text-sm text-ink-400">
                  Контактные данные и ссылки появятся на финальном экране после
                  подтверждения.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
