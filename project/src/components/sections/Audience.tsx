import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { GraduationCap, Shield, Users, BookOpen, Landmark, Film } from 'lucide-react';

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: 'Школьники',
    text: 'История через визуальные образы и детали — то, что легко рассмотреть и запомнить.',
  },
  {
    icon: Shield,
    title: 'Суворовцы и кадеты',
    text: 'Связь с темой фильма, формой и военной историей через предметы и кадр.',
  },
  {
    icon: Users,
    title: 'Семьи',
    text: 'Совместный просмотр деталей и разговор между поколениями о времени и памяти.',
  },
  {
    icon: BookOpen,
    title: 'Педагоги',
    text: 'Наглядный материал для уроков: костюм как вход в социальную и бытовую историю.',
  },
  {
    icon: Landmark,
    title: 'Военные историки',
    text: 'Прикладной взгляд на историческую достоверность одежды и предметной среды.',
  },
  {
    icon: Film,
    title: 'Любители кино и исторического костюма',
    text: 'Как из источника рождается костюм, который работает в кадре.',
  },
];

export function Audience() {
  return (
    <section id="audience" className="relative bg-ink-950 py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <SectionLabel index="06" label="Зрители" />
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <Reveal delay={100}>
            <h2 className="font-serif text-4xl font-light leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
              История, понятная
              <span className="italic text-gold-400"> разным поколениям</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-base leading-relaxed text-ink-300 lg:pb-2">
              Выставка даёт разным поколениям общий язык: образы, детали и
              активное взаимодействие вместо дат в учебнике.
            </p>
          </Reveal>
        </div>

        {/* Audience image banner */}
        <Reveal delay={150}>
          <figure className="group relative mt-14 aspect-[21/9] overflow-hidden">
            <img
              src="https://static.tildacdn.pub/tila3663-6638-4735-a661-386130386161/photo-1764032758859-.jpg"
              alt="Посетители в музейном пространстве"
              className="h-full w-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-ink-200/10" />
          </figure>
        </Reveal>

        {/* Audience cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal key={a.title} delay={i * 90}>
                <article className="group relative h-full border border-ink-700/50 p-7 transition-all duration-500 hover:border-gold-500/40 hover:bg-ink-900/50">
                  <span className="flex h-12 w-12 items-center justify-center border border-ink-600 text-gold-500 transition-all duration-500 group-hover:border-gold-500/60 group-hover:bg-gold-500/10">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-ink-50">{a.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-400">{a.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-12 max-w-3xl font-serif text-xl italic leading-relaxed text-ink-200">
            «Смотреть, трогать глазами, сравнивать детали, задавать вопросы —
            выставка устроена на активном взаимодействии.»
          </p>
        </Reveal>
      </div>
    </section>
  );
}
