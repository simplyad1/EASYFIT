import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { IMG } from '../lib/gym';

type Tile =
  | { kind: 'heading' }
  | { kind: 'text'; title: string; detail: string; img: string };

const TILES: Tile[] = [
  { kind: 'heading' },
  { kind: 'text', title: 'Cardio Equipment', detail: 'Treadmills, cross-trainers & spin bikes for fat loss and stamina.', img: IMG.cardio },
  { kind: 'text', title: 'Free Weights', detail: 'Dumbbells to 50kg, Olympic bars, and a full power rack for heavy days.', img: IMG.freeWeights },
  { kind: 'text', title: 'Resistance Machines', detail: 'Branded plate-loaded & pin machines for every muscle group.', img: IMG.machines },
  { kind: 'text', title: 'Personal Training', detail: '1-on-1 coaching for strength, hypertrophy, and fat loss.', img: IMG.personal },
  { kind: 'text', title: 'Functional Area', detail: 'Open turf for HIIT, mobility, and core conditioning circuits.', img: IMG.functional },
  { kind: 'text', title: 'GBPIET Perks', detail: 'Student ID specials — flexible batches around lecture hours.', img: IMG.barbell },
];

function PhotoTile({ title, detail, img }: { title: string; detail: string; img: string }) {
  return (
    <div className="group relative h-full min-h-[220px] cursor-default overflow-hidden rounded-2xl border border-white/10">
      <img
        src={img}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-card transition-opacity duration-500 group-hover:opacity-60" />
      <div className="relative flex h-full min-h-[220px] flex-col justify-between p-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-lime-electric">
          easyFit
        </span>
        <div>
          <h3 className="font-display text-2xl uppercase tracking-wide">{title}</h3>
          <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-neutral-400 transition-colors group-hover:text-neutral-200">
            {detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map((t, i) =>
            t.kind === 'heading' ? (
              <Reveal
                key="heading"
                className="rounded-2xl bg-card p-7 ring-1 ring-white/10 sm:min-h-[220px] lg:col-span-2"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-lime-electric">
                  Amenities
                </span>
                <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl">
                  Built for
                  <br />
                  real gains
                </h2>
                <p className="mt-4 max-w-[30ch] text-xs leading-relaxed text-neutral-400">
                  Every corner of the floor is built around one thing — your next
                  personal best.
                </p>
              </Reveal>
            ) : (
              <Reveal key={t.title} delay={i * 0.05}>
                <PhotoTile {...t} />
              </Reveal>
            )
          )}
        </div>

        <Reveal className="mt-10 flex justify-end" delay={0.1}>
          <a
            href="#membership"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 transition-colors hover:text-lime-electric"
          >
            Claim a free trial <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
