import { Instagram } from 'lucide-react';
import { Reveal } from './Reveal';
import { IMG } from '../lib/gym';

const TRAINERS = [
  {
    name: 'Rohit Negi',
    specialty: 'Strength & Powerlifting',
    img: IMG.trainers[0],
  },
  {
    name: 'Anjali Rawat',
    specialty: 'Weight Loss & Beginner Form',
    img: IMG.trainers[1],
  },
  {
    name: 'Vikas Chauhan',
    specialty: 'Hypertrophy & Bodybuilding',
    img: IMG.trainers[2],
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-[11vw] uppercase leading-[0.95] tracking-tight sm:text-8xl">
            Meet our trainers
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} scale>
              <div className="group relative overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-6 py-5">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-black">
                      {t.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                      {t.specialty}
                    </p>
                  </div>
                  <span className="rounded-full border border-black/10 p-2 text-black transition-colors group-hover:border-black group-hover:bg-black group-hover:text-lime-electric">
                    <Instagram size={16} />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
